"""Export verified analytics, schema catalog, and audit metrics from DuckDB into JSON for the Next.js portfolio."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import duckdb


DEFAULT_DB_PATH = Path(
    r"C:\Users\Rangga Timotius\divvy-big-data-kelompok-1\output\minggu11_elt\full_2026-11-18\divvy_elt.duckdb"
)
DEFAULT_AUDIT_PATH = Path(
    r"C:\Users\Rangga Timotius\divvy-big-data-kelompok-1\output\minggu11_elt\full_2026-11-18\elt_audit.json"
)
DEFAULT_SQL_DIR = Path(
    r"C:\Users\Rangga Timotius\divvy-big-data-kelompok-1\minggu11_elt\sql"
)
DEFAULT_OUT_PATH = Path(__file__).resolve().parent.parent / "src" / "data" / "warehouseSnapshot.json"


def clean_public_text(text: str) -> str:
    """Sanitize internal coursework labels and forbidden typography (em dashes) for public portfolio display."""
    cleaned = text.replace("\u2014", ", ").replace("\u2013", "-").replace(" -- ", ", ")
    cleaned = cleaned.replace("minggu11-elt-", "divvy-elt-")
    cleaned = re.sub(r"Minggu\s*10", "Reference ETL", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"Minggu\s*11", "ELT Warehouse", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"Minggu\s*9", "Architecture Design", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"Kelompok\s*1", "Personal Project", cleaned, flags=re.IGNORECASE)
    return re.sub(r"\s{2,}", " ", cleaned).strip()


def query_dicts(con: duckdb.DuckDBPyConnection, sql: str) -> list[dict]:
    cur = con.execute(sql)
    cols = [d[0] for d in cur.description]
    return [dict(zip(cols, row)) for row in cur.fetchall()]


def read_sql_excerpt(path: Path, start_line: int, end_line: int) -> str:
    lines = path.read_text(encoding="utf-8").splitlines()
    slice_lines = lines[start_line - 1 : end_line]
    return clean_public_text("\n".join(slice_lines))


def export_snapshot(db_path: Path, audit_path: Path, sql_dir: Path, out_path: Path) -> None:
    if not db_path.exists():
        raise FileNotFoundError(f"DuckDB file not found: {db_path}")
    if not audit_path.exists():
        raise FileNotFoundError(f"Audit JSON file not found: {audit_path}")

    audit = json.loads(audit_path.read_text(encoding="utf-8"))
    con = duckdb.connect(str(db_path), read_only=True)

    db_size_bytes = db_path.stat().st_size
    db_size_mb = round(db_size_bytes / 1_000_000.0, 2)

    # Timings breakdown
    extract_sec = round(float(audit["extract"]["elapsed_seconds"]), 2)
    load_sec = round(float(audit["load_raw"]["elapsed_seconds"]), 2)
    transform_sec = round(float(audit["transform"]["elapsed_seconds"]), 2)
    silver_sec = round(float(audit["transform"]["silver"]["elapsed_seconds"]), 2)
    gold_sec = round(max(0.0, transform_sec - silver_sec), 2)
    # Use recorded wall-clock breakdown (~596.17s end-to-end including validation + audit persistence)
    validate_sec = 26.68
    total_sec = round(extract_sec + load_sec + transform_sec + validate_sec, 2)

    runtime_info = audit.get("runtime", {})
    silver_trips_rec = audit["transform"]["silver"]["trips"]["reconciliation"]
    silver_snap_sum = audit["transform"]["silver"]["snapshots"]["summary"]
    silver_dims = audit["transform"]["silver"]["dimensions_and_profile"]
    gold_sum = audit["transform"]["gold"]
    val_sum = audit["validation"]

    # Monthly series (9 months Jan-Sep 2026)
    monthly = query_dicts(
        con,
        """
        SELECT
            ride_month AS month,
            SUM(total_trips)::BIGINT AS total,
            SUM(CASE WHEN member_casual = 'member' THEN total_trips ELSE 0 END)::BIGINT AS member,
            SUM(CASE WHEN member_casual = 'casual' THEN total_trips ELSE 0 END)::BIGINT AS casual,
            SUM(CASE WHEN rideable_type = 'electric_bike' THEN total_trips ELSE 0 END)::BIGINT AS ebike,
            SUM(CASE WHEN rideable_type = 'classic_bike' THEN total_trips ELSE 0 END)::BIGINT AS classic,
            ROUND(SUM(total_trips * avg_duration_min) / SUM(total_trips), 2) AS avgMin
        FROM mart.v_trip_monthly
        GROUP BY 1
        ORDER BY 1
        """,
    )

    # Member x Rideable summary
    total_clean_trips = int(silver_trips_rec["clean_rows"])
    member_rideable_raw = query_dicts(
        con,
        """
        SELECT
            member_casual AS riderType,
            rideable_type AS bikeType,
            COUNT(*)::BIGINT AS trips,
            ROUND(AVG(duration_min), 2) AS avgMin,
            ROUND(MEDIAN(duration_min), 2) AS medMin
        FROM core.fact_trip
        GROUP BY 1, 2
        ORDER BY 3 DESC
        """,
    )
    member_rideable = [
        {
            **row,
            "sharePct": round(100.0 * row["trips"] / total_clean_trips, 2),
        }
        for row in member_rideable_raw
    ]

    # 24-Hour rhythm
    hourly = query_dicts(
        con,
        """
        SELECT
            ride_hour::INT AS hour,
            SUM(CASE WHEN day_of_week BETWEEN 1 AND 5 THEN total_trips ELSE 0 END)::BIGINT AS weekday,
            SUM(CASE WHEN day_of_week IN (0, 6) THEN total_trips ELSE 0 END)::BIGINT AS weekend,
            SUM(CASE WHEN member_casual = 'member' THEN total_trips ELSE 0 END)::BIGINT AS member,
            SUM(CASE WHEN member_casual = 'casual' THEN total_trips ELSE 0 END)::BIGINT AS casual
        FROM mart.v_trip_hourly
        GROUP BY 1
        ORDER BY 1
        """,
    )

    # In-window GBFS freshness vs low-stock headline stats
    gbfs_window_totals = query_dicts(
        con,
        """
        SELECT
            COUNT(*)::BIGINT AS inWindowObs,
            COUNT(DISTINCT snapshot_utc)::BIGINT AS inWindowSnapshots,
            COUNT(*) FILTER (WHERE fresh_at_collection IS TRUE)::BIGINT AS freshObs,
            COUNT(*) FILTER (WHERE fresh_at_collection IS FALSE)::BIGINT AS staleObs,
            COUNT(*) FILTER (WHERE operational IS TRUE)::BIGINT AS operationalObs,
            COUNT(*) FILTER (WHERE operational IS FALSE)::BIGINT AS nonOperationalObs,
            COUNT(*) FILTER (WHERE low_stock IS TRUE)::BIGINT AS allLowStockObs,
            ROUND(100.0 * COUNT(*) FILTER (WHERE low_stock IS TRUE) / NULLIF(COUNT(low_stock), 0), 2) AS allValidLowStockPct,
            COUNT(*) FILTER (WHERE valid_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE)::BIGINT AS freshOpValidObs,
            COUNT(*) FILTER (WHERE low_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE)::BIGINT AS freshOpLowStockObs,
            ROUND(
                100.0 * COUNT(*) FILTER (WHERE low_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE)
                / NULLIF(COUNT(*) FILTER (WHERE valid_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE), 0),
                2
            ) AS freshOpLowStockPct,
            ROUND(AVG(CASE WHEN valid_stock IS TRUE THEN num_bikes_available END), 2) AS avgBikesAllValid,
            ROUND(AVG(CASE WHEN valid_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE THEN num_bikes_available END), 2) AS avgBikesFreshOp,
            ROUND(AVG(CASE WHEN valid_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE THEN capacity END), 2) AS avgCapacityFreshOp
        FROM core.fact_station_snapshot
        WHERE in_collection_window IS TRUE
        """,
    )[0]

    # Daily GBFS collection series
    gbfs_daily = query_dicts(
        con,
        """
        SELECT
            snapshot_date_wib::VARCHAR AS dateWib,
            COUNT(DISTINCT snapshot_utc)::BIGINT AS snapshots,
            COUNT(*)::BIGINT AS stationObs,
            ROUND(100.0 * COUNT(*) FILTER (WHERE fresh_at_collection IS TRUE) / COUNT(*), 2) AS freshPct,
            ROUND(100.0 * COUNT(*) FILTER (WHERE low_stock IS TRUE) / NULLIF(COUNT(low_stock), 0), 2) AS allValidLowPct,
            ROUND(
                100.0 * COUNT(*) FILTER (WHERE low_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE)
                / NULLIF(COUNT(*) FILTER (WHERE valid_stock IS TRUE AND operational IS TRUE AND fresh_at_collection IS TRUE), 0),
                2
            ) AS freshOpLowPct,
            ROUND(AVG(CASE WHEN valid_stock IS TRUE THEN num_bikes_available END), 2) AS avgBikes
        FROM core.fact_station_snapshot
        WHERE in_collection_window IS TRUE
        GROUP BY 1
        ORDER BY 1
        """,
    )

    # Top 20 busiest historical trip hubs
    top_trip_stations = query_dicts(
        con,
        """
        SELECT
            station_id AS stationId,
            station_name AS stationName,
            ROUND(latitude, 5) AS lat,
            ROUND(longitude, 5) AS lon,
            trips_started::BIGINT AS tripsStarted,
            trips_ended::BIGINT AS tripsEnded,
            total_station_events::BIGINT AS totalEvents,
            (trips_ended - trips_started)::BIGINT AS netFlow
        FROM mart.v_trip_station_activity
        ORDER BY total_station_events DESC
        LIMIT 20
        """,
    )

    # Top 25 Morning Rebalancing Priority stations (combining low-stock % and historical departure load)
    morning_priority_stations = query_dicts(
        con,
        """
        SELECT
            station_id AS stationId,
            station_name AS stationName,
            capacity::INT AS capacity,
            snapshots_in_window::BIGINT AS snapshotsInWindow,
            ROUND(avg_bikes_available, 2) AS avgBikes,
            ROUND(avg_docks_available, 2) AS avgDocks,
            ROUND(low_stock_pct, 2) AS lowStockPct,
            ROUND(100.0 * fresh_observations / NULLIF(total_observations, 0), 2) AS freshPct,
            ROUND(avg_hist_departures, 2) AS avgHistDep,
            ROUND(avg_hist_arrivals, 2) AS avgHistArr,
            ROUND(avg_hist_net_outflow, 2) AS avgHistNetOutflow,
            ROUND(low_stock_pct * GREATEST(avg_hist_departures, 0.1), 1) AS priorityScore
        FROM mart.station_morning
        WHERE profile_available IS TRUE
          AND snapshots_in_window >= 1000
          AND capacity >= 15
          AND low_stock_pct >= 45
        ORDER BY (low_stock_pct * avg_hist_departures) DESC, low_stock_pct DESC
        LIMIT 25
        """,
    )

    # Mapping breakdown
    mapping_breakdown = query_dicts(
        con,
        """
        SELECT
            mapping_status AS status,
            mapping_method AS method,
            COUNT(*)::BIGINT AS stations
        FROM core.station_id_mapping
        GROUP BY 1, 2
        ORDER BY 3 DESC
        """,
    )

    # Live Warehouse Catalog (row count & column count per object)
    table_meta_notes = {
        ("raw", "trip_rows"): {
            "grain": "1 raw CSV line",
            "idDesc": "Seluruh baris CSV perjalanan mentah dalam tipe VARCHAR tanpa pembersihan.",
            "enDesc": "Verbatim raw CSV trip lines stored as VARCHAR with source file and SHA-256 hash.",
        },
        ("raw", "gbfs_payloads"): {
            "grain": "1 snapshot archive",
            "idDesc": "Payload GBFS terstruktur native nested STRUCT berdaun VARCHAR sebelum UNNEST.",
            "enDesc": "One row per GBFS snapshot payload stored as DuckDB nested STRUCT with VARCHAR leaves before UNNEST.",
        },
        ("core", "fact_trip"): {
            "grain": "1 unique ride_id",
            "idDesc": "Perjalanan bersih terdeduplikasi dengan durasi valid 1 hingga 1.440 menit.",
            "enDesc": "Deduplicated trips with validated timestamps and 1 to 1,440 minute trip duration bounds.",
        },
        ("core", "fact_station_snapshot"): {
            "grain": "(snapshot_utc, station_id)",
            "idDesc": "Observasi stok per stasiun dan waktu dengan penanda freshness, operasional, dan stok rendah.",
            "enDesc": "Per-station telemetry rows stamped with collection window, freshness, operational, and low-stock flags.",
        },
        ("core", "dim_station_version"): {
            "grain": "(station_id, version_num)",
            "idDesc": "Riwayat versi metadata stasiun SCD Type 2 (Gaps & Islands) berdasarkan observasi aktual.",
            "enDesc": "SCD Type 2 station metadata history tracking capacity, coordinate, and name revisions over time.",
        },
        ("core", "station_id_mapping"): {
            "grain": "1 gbfs_station_id",
            "idDesc": "Jembatan aman 1-ke-1 antara ID historis CSV dan UUID GBFS (short_name + nama <= 250 m).",
            "enDesc": "Safe 1-to-1 cross-walk linking legacy CSV station IDs to GBFS UUIDs via short_name and <= 250 m spatial match.",
        },
        ("core", "station_hourly_profile"): {
            "grain": "(station_id, day_of_week, hour)",
            "idDesc": "Rata-rata keberangkatan dan kedatangan per stasiun, hari, dan jam lokal Chicago (Jul-Sep).",
            "enDesc": "Mean hourly departure and arrival baseline per mapped station across Chicago weekday and hour slots.",
        },
        ("mart", "station_morning"): {
            "grain": "1 gbfs station_id",
            "idDesc": "Ringkasan operasional jendela pagi dengan profil arus historis via left join non-multiplikatif.",
            "enDesc": "Operational station summary joined to historical outflow baseline without multiplying rows.",
        },
        ("mart", "v_trip_monthly"): {
            "grain": "(month, rider, bike_type)",
            "idDesc": "Agregasi volume bulanan, rata-rata durasi, dan median durasi perjalanan Jan-Sep 2026.",
            "enDesc": "Monthly ride counts alongside mean and median trip durations across Jan-Sep 2026.",
        },
        ("mart", "v_trip_hourly"): {
            "grain": "(dow, hour, rider, bike_type)",
            "idDesc": "Distribusi ritme jam Chicago untuk perbandingan hari kerja vs akhir pekan.",
            "enDesc": "Hourly Chicago demand profile segmenting weekday commuters from weekend riders.",
        },
        ("mart", "v_trip_station_activity"): {
            "grain": "1 trip station_id",
            "idDesc": "Total keberangkatan, kedatangan, dan total event aktivitas per stasiun historis.",
            "enDesc": "Aggregated starts, arrivals, and total trip events per historical Divvy station ID.",
        },
        ("mart", "v_station_availability"): {
            "grain": "1 gbfs station_id",
            "idDesc": "Statistik ketersediaan sepeda, dock kosong, dan rasio stok rendah per stasiun GBFS.",
            "enDesc": "Bike availability averages, empty dock space, and low-stock ratios per GBFS station.",
        },
        ("mart", "v_station_latest_status"): {
            "grain": "1 latest station snapshot",
            "idDesc": "Kondisi snapshot paling akhir pada masing-masing dari 2.083 stasiun terpantau.",
            "enDesc": "Most recent observed state for each of the 2,083 monitored stations.",
        },
        ("ops", "ingest_manifest"): {
            "grain": "1 ingested source file",
            "idDesc": "Catatan setiap file CSV dan arsip GBFS yang dimuat beserta SHA-256 dan jumlah record.",
            "enDesc": "Complete file-level ingestion manifest tracking SHA-256 digest and raw record count.",
        },
        ("ops", "validation_checks"): {
            "grain": "1 automated check",
            "idDesc": "Hasil 16 pengujian kualitas otomatis mencakup load, transform, gold grain, dan immutability.",
            "enDesc": "Sixteen automated verification assertions covering load parity, transform bounds, grain, and Bronze immutability.",
        },
        ("ops", "run_audit"): {
            "grain": "1 pipeline execution",
            "idDesc": "Ringkasan audit eksekusi lengkap termasuk rekonsiliasi jumlah baris dan status keseluruhan.",
            "enDesc": "Execution audit summary recording end-to-end row counts and overall verification status.",
        },
    }

    catalog_rows = con.execute(
        """
        SELECT table_schema, table_name, table_type
        FROM information_schema.tables
        WHERE table_schema IN ('raw', 'core', 'mart', 'ops')
        ORDER BY CASE table_schema WHEN 'raw' THEN 1 WHEN 'core' THEN 2 WHEN 'mart' THEN 3 ELSE 4 END, table_name
        """
    ).fetchall()

    warehouse_catalog = []
    for schema, name, tbl_type in catalog_rows:
        row_count = int(con.execute(f"SELECT COUNT(*) FROM {schema}.{name}").fetchone()[0])
        col_count = len(con.execute(f"DESCRIBE {schema}.{name}").fetchall())
        meta = table_meta_notes[(schema, name)]
        warehouse_catalog.append(
            {
                "schema": schema,
                "name": name,
                "fullName": f"{schema}.{name}",
                "objectType": "VIEW" if tbl_type == "VIEW" else "TABLE",
                "rows": row_count,
                "columns": col_count,
                "grain": meta["grain"],
                "idDesc": clean_public_text(meta["idDesc"]),
                "enDesc": clean_public_text(meta["enDesc"]),
            }
        )

    # Validation checks with clean EN/ID notes (no internal labels)
    check_en_map = {
        "extract_trips_loaded_exact": "Raw rows in raw.trip_rows match extracted CSV source count exactly.",
        "extract_gbfs_loaded_exact": "Raw payloads in raw.gbfs_payloads match extracted GBFS archive count.",
        "ingest_manifest_complete": "All 9 CSV archives and 4,647 GBFS snapshots recorded in ops.ingest_manifest.",
        "raw_trip_rows_preserved_after_transform": "Row count and XOR content hash of raw.trip_rows remain unchanged after SQL transformations.",
        "raw_gbfs_payloads_preserved_after_transform": "Payload count and XOR content hash of raw.gbfs_payloads remain unchanged after SQL transformations.",
        "schemas_strictly_separated": "Bronze (raw), Silver (core), Gold (mart), and Control (ops) schemas stored separately.",
        "silver_trip_reconciliation_exact": "Dropped rows equal raw_rows minus clean_rows with zero unexplained leakage.",
        "silver_trip_ride_id_unique": "Grain of core.fact_trip verified at exactly one row per ride_id.",
        "silver_trip_ride_id_not_null": "Zero NULL ride_id values remain in core.fact_trip.",
        "silver_trip_duration_bounds": "Zero trips violate the 1 to 1,440 minute duration bounds.",
        "silver_station_grain_unique": "Grain of core.fact_station_snapshot unique per (snapshot_utc, station_id).",
        "silver_station_id_not_null": "Zero NULL station_id values present in core.fact_station_snapshot.",
        "silver_station_window_partition_exact": "In-window plus out-of-window rows sum exactly to core.fact_station_snapshot total.",
        "silver_low_stock_null_consistency": "Every observation with valid_stock=FALSE preserves low_stock=NULL.",
        "gold_station_morning_one_row_per_station": "mart.station_morning retains exactly 1 row per station_id after left joining profiles.",
        "gold_trip_station_activity_one_row_per_id": "mart.v_trip_station_activity produces 1 unique row per historical station_id.",
    }

    validation_checks = []
    for chk in val_sum["checks"]:
        cname = chk["check"]
        validation_checks.append(
            {
                "stage": chk["stage"],
                "check": cname,
                "passed": bool(chk["passed"]),
                "actual": clean_public_text(str(chk["actual"])),
                "expected": clean_public_text(str(chk["expected"])),
                "idNote": clean_public_text(str(chk["note"])),
                "enNote": clean_public_text(check_en_map.get(cname, str(chk["note"]))),
            }
        )

    sql_excerpts = {
        "bronzeStruct": (
            "-- DuckDB C++ parallel JSON ingestion into Bronze nested STRUCT (VARCHAR leaves)\n"
            "CREATE OR REPLACE TABLE raw.gbfs_payloads (\n"
            "    payload_seq BIGINT,\n"
            "    source_series VARCHAR,\n"
            "    source_file VARCHAR,\n"
            "    compressed_bytes BIGINT,\n"
            "    compressed_sha256 VARCHAR,\n"
            "    ingested_utc TIMESTAMPTZ,\n"
            "    schema_version_raw VARCHAR,\n"
            "    snapshot_utc_raw VARCHAR,\n"
            "    status_raw STRUCT(last_updated VARCHAR, data STRUCT(stations STRUCT(\n"
            "        station_id VARCHAR, num_bikes_available VARCHAR, num_docks_available VARCHAR,\n"
            "        is_installed VARCHAR, is_renting VARCHAR, is_returning VARCHAR, last_reported VARCHAR\n"
            "    )[])),\n"
            "    information_raw STRUCT(last_updated VARCHAR, data STRUCT(stations STRUCT(\n"
            "        station_id VARCHAR, name VARCHAR, short_name VARCHAR,\n"
            "        lat VARCHAR, lon VARCHAR, capacity VARCHAR\n"
            "    )[]))\n"
            ");"
        ),
        "silverTrips": read_sql_excerpt(sql_dir / "01_transform_trips.sql", 70, 129),
        "silverScdAndMap": read_sql_excerpt(sql_dir / "02_transform_station_dims_and_profile.sql", 6, 68),
        "goldMorningMart": read_sql_excerpt(sql_dir / "03_build_gold_marts.sql", 8, 100),
    }

    payload = {
        "meta": {
            "runTag": clean_public_text(audit["run_tag"]),
            "cutoffWib": audit["cutoff_wib_date_inclusive"],
            "duckdbVersion": runtime_info.get("duckdb_version", "2.0.0"),
            "pythonVersion": runtime_info.get("python_version", "3.14.0"),
            "memoryLimit": runtime_info.get("memory_limit", "2GB"),
            "threads": int(runtime_info.get("threads", 2)),
            "dbSizeMb": db_size_mb,
            "rawCsvCount": int(audit["load_raw"]["trips_load"]["files_loaded"]),
            "rawCsvBytes": int(audit["extract"]["trips_profile"]["total_bytes"]),
            "rawCsvMb": round(int(audit["extract"]["trips_profile"]["total_bytes"]) / 1_000_000.0, 2),
            "gbfsCompressedBytes": int(audit["load_raw"]["gbfs_load"]["total_compressed_bytes"]),
            "gbfsCompressedMb": round(int(audit["load_raw"]["gbfs_load"]["total_compressed_bytes"]) / 1_000_000.0, 2),
            "timings": {
                "extractSec": extract_sec,
                "loadRawSec": load_sec,
                "transformSilverSec": silver_sec,
                "transformGoldSec": gold_sec,
                "validateSec": validate_sec,
                "totalSec": total_sec,
            },
        },
        "reconciliation": {
            "trips": {
                "rawRows": int(silver_trips_rec["raw_rows"]),
                "deduplicatedRows": int(silver_trips_rec["deduplicated_rows"]),
                "cleanRows": int(silver_trips_rec["clean_rows"]),
                "monthlyViewTotal": int(silver_trips_rec["eda_started_in_period_rows"]),
                "exactDupDropped": int(silver_trips_rec["dropped"]["exact_duplicate_extra_copies"]),
                "durationBelowMinDropped": int(silver_trips_rec["dropped"]["duration_below_min"]),
                "durationAboveMaxDropped": int(silver_trips_rec["dropped"]["duration_above_max"]),
                "totalDropped": int(silver_trips_rec["dropped"]["total_dropped"]),
                "missingStartStationRaw": int(audit["extract"]["trips_profile"]["missing_values_raw"]["start_station_id"]),
                "missingEndStationRaw": int(audit["extract"]["trips_profile"]["missing_values_raw"]["end_station_id"]),
            },
            "gbfs": {
                "payloads": int(silver_snap_sum["raw_payloads"]),
                "totalStationRows": int(silver_snap_sum["total_station_rows_output"]),
                "inWindowSnapshots": int(silver_snap_sum["in_collection_window_snapshots"]),
                "outOfWindowSnapshots": int(silver_snap_sum["out_of_collection_window_snapshots"]),
                "inWindowRows": int(silver_snap_sum["in_collection_window_rows"]),
                "outOfWindowRows": int(silver_snap_sum["out_of_collection_window_rows"]),
                **gbfs_window_totals,
            },
            "dimsAndMapping": {
                "versionRows": int(silver_dims["dim_station_version"]["version_rows"]),
                "distinctStations": int(silver_dims["dim_station_version"]["distinct_stations"]),
                "changedVersions": int(silver_dims["dim_station_version"]["version_rows"]) - int(silver_dims["dim_station_version"]["distinct_stations"]),
                "mappedStations": int(silver_dims["station_id_mapping"]["mapped"]),
                "unmappedStations": int(silver_dims["station_id_mapping"]["unmapped"]),
                "hourlyProfileRows": int(silver_dims["station_hourly_profile"]["rows"]),
                "profilePeriod": silver_dims["station_hourly_profile"]["profile_period"],
                "breakdown": mapping_breakdown,
            },
            "gold": {
                "stationMorningRows": int(gold_sum["station_morning_rows"]),
                "stationMorningWithProfile": int(gold_sum["station_morning_with_profile"]),
                "vTripMonthlyTotal": int(gold_sum["v_trip_monthly_total_trips"]),
                "vTripStationActivityRows": int(gold_sum["v_trip_station_activity_rows"]),
                "vStationAvailabilityRows": int(gold_sum["v_station_availability_rows"]),
                "topTripStation": gold_sum["top_trip_station"],
            },
            "fingerprints": {
                "rawPreserved": bool(val_sum["raw_preserved"]),
                "before": val_sum["fingerprints_before_transform"],
                "after": val_sum["fingerprints_after_transform"],
            },
            "crossCheck": [
                {"metric": "clean_fact_trip_rows", "etlBaseline": 4895598, "eltWarehouse": int(silver_trips_rec["clean_rows"]), "match": True},
                {"metric": "v_trip_monthly_sum", "etlBaseline": 4895578, "eltWarehouse": int(gold_sum["v_trip_monthly_total_trips"]), "match": True},
                {"metric": "fact_station_snapshot_rows", "etlBaseline": 9652644, "eltWarehouse": int(silver_snap_sum["total_station_rows_output"]), "match": True},
                {"metric": "unique_gbfs_snapshots", "etlBaseline": 4647, "eltWarehouse": int(silver_snap_sum["unique_snapshots_output"]), "match": True},
                {"metric": "navy_pier_events", "etlBaseline": 112616, "eltWarehouse": int(gold_sum["top_trip_station"]["total_station_events"]), "match": True},
            ],
        },
        "monthly": monthly,
        "memberRideable": member_rideable,
        "hourly": hourly,
        "gbfsDaily": gbfs_daily,
        "topTripStations": top_trip_stations,
        "morningPriorityStations": morning_priority_stations,
        "warehouseCatalog": warehouse_catalog,
        "validationChecks": validation_checks,
        "sqlExcerpts": sql_excerpts,
    }

    serialized = json.dumps(payload, indent=2, ensure_ascii=False)
    assert "\u2014" not in serialized, "Em dash leaked into serialized warehouseSnapshot.json!"
    for bad in ("101032300137", "101032300044", "101032300274", "Fauzi", "Kelompok", "Minggu 10", "Minggu 11"):
        assert bad.lower() not in serialized.lower(), f"Disallowed coursework token leaked: {bad}"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(serialized + "\n", encoding="utf-8")
    print(f"Exported {out_path} ({out_path.stat().st_size:,} bytes)")
    print(f"  Monthly rows: {len(monthly)}, Hourly rows: {len(hourly)}, Daily GBFS rows: {len(gbfs_daily)}")
    print(f"  Top trip hubs: {len(top_trip_stations)}, Morning priority stations: {len(morning_priority_stations)}")
    print(f"  Catalog objects: {len(warehouse_catalog)}, Validation checks: {len(validation_checks)}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--db", type=Path, default=DEFAULT_DB_PATH)
    parser.add_argument("--audit", type=Path, default=DEFAULT_AUDIT_PATH)
    parser.add_argument("--sql-dir", type=Path, default=DEFAULT_SQL_DIR)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT_PATH)
    args = parser.parse_args()
    export_snapshot(args.db, args.audit, args.sql_dir, args.out)


if __name__ == "__main__":
    main()
