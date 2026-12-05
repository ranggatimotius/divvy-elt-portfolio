# Divvy Big Data ELT Warehouse Portfolio

Interactive bilingual (`ID` / `EN`) case-study portfolio documenting an in-storage **DuckDB 2.0.0 Medallion ELT Data Warehouse** engineered by **Rangga Timotius** to process **5,028,584 raw Divvy Chicago trip records** and **4,647 GBFS station snapshots** (**9,652,644 station-time rows**) within a strict **2 GB memory budget**.

## Highlights
- **Architectural Shift (ETL to ELT):** Preserves raw CSV (`VARCHAR`) and nested-STRUCT GBFS payloads verbatim inside `raw.*` Bronze tables before in-storage DuckDB SQL transformations build `core.*` Silver facts/dimensions (including SCD Type 2 and 250 m spatial ID reconciliation) and `mart.*` Gold reporting views.
- **Real Warehouse Snapshot:** All metrics, charts, station rankings, schema counts, SQL excerpts, and 16 automated QA validation checks in `src/data/warehouseSnapshot.json` are exported directly from the production `divvy_elt.duckdb` database via `scripts/export_warehouse_data.py`.
- **Interactive Plant Schematic & Analysis Views:** Includes an interactive Bronze/Silver/Gold refinery schematic, monthly and 24-hour Chicago commuter trend charts, a GBFS freshness-bias audit (`67.58%` raw vs `42.52%` fresh operational low stock), a searchable station rebalancing explorer, and a schema/SQL inspector.

## Local Development

```bash
npm install
npm run build
npm run start
```

Open `http://localhost:3000` (or `npx next start -p 3030`).

## Refreshing Snapshot Data (Optional)
If a local `divvy_elt.duckdb` and `elt_audit.json` exist, run:

```bash
python scripts/export_warehouse_data.py --db ../divvy-big-data-kelompok-1/output/minggu11_elt/full_2026-11-18/divvy_elt.duckdb --audit ../divvy-big-data-kelompok-1/output/minggu11_elt/full_2026-11-18/elt_audit.json
```

## Deploying to Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Next.js`, default `npm run build` and output settings).
3. All runtime data is statically bundled in `src/data/warehouseSnapshot.json`, requiring no external database connection at request time.
