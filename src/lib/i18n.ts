export type Locale = "id" | "en";

export interface PlantStageCopy {
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  inputSpec: string;
  outputSpec: string;
  engineeringNoteTitle: string;
  engineeringNote: string;
  mechanisms: string[];
  sqlTitle: string;
}

export interface Dictionary {
  skipToContent: string;
  brandTitle: string;
  brandAuthor: string;
  nav: {
    plant: string;
    analysis: string;
    outputs: string;
    quality: string;
    repoLink: string;
    menuOpen: string;
    menuClose: string;
    menuHeading: string;
    langGroupLabel: string;
    themeToDark: string;
    themeToLight: string;
  };
  hero: {
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaGithub: string;
    ledgerTitle: string;
    ledgerRunTag: string;
    ledgerRows: { label: string; value: string; note: string }[];
  };
  plant: {
    sectionLabel: string;
    heading: string;
    intro: string;
    pauseFlow: string;
    resumeFlow: string;
    flowActive: string;
    flowPaused: string;
    tablistLabel: string;
    specInputLabel: string;
    specOutputLabel: string;
    specRuntimeLabel: string;
    specChallengeLabel: string;
    stages: PlantStageCopy[];
    svgLabels: {
      intakeTitle: string;
      intakeSub: string;
      bronzeTitle: string;
      bronzeSub: string;
      silverTitle: string;
      silverSub: string;
      goldTitle: string;
      goldSub: string;
      rejectChute: string;
      xorSeal: string;
      qaGate: string;
    };
    shiftHeading: string;
    shiftIntro: string;
    shiftHeaders: {
      aspect: string;
      etlBefore: string;
      eltNow: string;
    };
    shiftRows: {
      aspect: string;
      etlBefore: string;
      eltNow: string;
    }[];
    crossCheckHeading: string;
    crossCheckNote: string;
  };
  analysis: {
    sectionLabel: string;
    heading: string;
    intro: string;
    monthly: {
      questionTitle: string;
      subtitle: string;
      modes: { id: "total" | "member" | "bike"; label: string }[];
      selectedMonthLabel: string;
      prevMonth: string;
      nextMonth: string;
      totalTripsLabel: string;
      memberLabel: string;
      casualLabel: string;
      ebikeLabel: string;
      classicLabel: string;
      avgDurationLabel: string;
      mixTitle: string;
      mixColumns: {
        segment: string;
        trips: string;
        share: string;
        avgMin: string;
        medianMin: string;
      };
    };
    hourly: {
      questionTitle: string;
      subtitle: string;
      modes: { id: "weekSplit" | "riderSplit"; label: string }[];
      weekdayLabel: string;
      weekendLabel: string;
      memberLabel: string;
      casualLabel: string;
      selectedHourPrefix: string;
      jumpMorning: string;
      jumpEvening: string;
      interpretationHeading: string;
      interpretations: string[];
    };
    freshness: {
      questionTitle: string;
      subtitle: string;
      rawValidLabel: string;
      rawValidNote: string;
      freshOpLabel: string;
      freshOpNote: string;
      staleShareLabel: string;
      staleShareNote: string;
      dailyTitle: string;
      dailyHint: string;
      dayLabel: string;
      prevDay: string;
      nextDay: string;
      snapshotsLabel: string;
      freshRateLabel: string;
      avgBikesLabel: string;
    };
    stations: {
      questionTitle: string;
      subtitle: string;
      modeMorning: string;
      modeHubs: string;
      searchLabel: string;
      searchPlaceholder: string;
      capacityLabel: string;
      capacityOptions: { value: string; label: string }[];
      refreshBtn: string;
      refreshingText: string;
      simulateErrorBtn: string;
      restoreDataBtn: string;
      emptyTitle: string;
      emptyReason: string;
      emptyAction: string;
      errorTitle: string;
      errorBody: string;
      countSummary: string;
      columnsMorning: {
        station: string;
        capacity: string;
        avgBikes: string;
        lowStock: string;
        histDep: string;
        netFlow: string;
      };
      columnsHubs: {
        station: string;
        starts: string;
        ends: string;
        totalEvents: string;
        netFlow: string;
      };
    };
  };
  outputs: {
    sectionLabel: string;
    heading: string;
    intro: string;
    schemaTabs: { id: "raw" | "core" | "mart" | "ops"; label: string }[];
    catalogColumns: {
      object: string;
      type: string;
      rows: string;
      columns: string;
      grain: string;
      role: string;
    };
    sqlHeading: string;
    sqlTabs: { id: "bronzeStruct" | "silverTrips" | "silverScdAndMap" | "goldMorningMart"; label: string }[];
    waterfallHeading: string;
    waterfallSteps: { label: string; delta: string; total: number; detail: string }[];
    mappingHeading: string;
    mappingNote: string;
  };
  quality: {
    sectionLabel: string;
    heading: string;
    intro: string;
    filterLabel: string;
    filterStages: { id: "ALL" | "Load" | "Raw Preservation" | "Architecture" | "Transform" | "Gold"; label: string }[];
    statusPass: string;
    statusFail: string;
    actualPrefix: string;
    expectedPrefix: string;
    xorHeading: string;
    xorBody: string;
    xorBeforeLabel: string;
    xorAfterLabel: string;
  };
  footer: {
    authorLine: string;
    summaryLine: string;
    repoLabel: string;
    backToTop: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  id: {
    skipToContent: "Lewati ke konten utama",
    brandTitle: "Divvy ELT",
    brandAuthor: "Rangga Timotius",
    nav: {
      plant: "Pabrik Warehouse",
      analysis: "Hasil Analisis",
      outputs: "Output Schema",
      quality: "Audit QA",
      repoLink: "Repositori Pipeline",
      menuOpen: "Menu",
      menuClose: "Tutup Menu",
      menuHeading: "Navigasi Portofolio",
      langGroupLabel: "Pilihan Bahasa",
      themeToDark: "Aktifkan mode gelap",
      themeToLight: "Aktifkan mode terang",
    },
    hero: {
      title: "Mengolah 14,6 Juta Baris Perjalanan & Telemetri Sepeda Divvy di Dalam DuckDB 2.0",
      lead: "Saya merancang ulang pipeline analitik Divvy Chicago dari pola ETL konvensional menjadi Data Warehouse ELT Medallion (raw, core, mart) berkapasitas 1,03 GB yang memproses 5.028.584 perjalanan historis dan 4.647 snapshot GBFS secara in-storage dalam batas memori 2 GB.",
      ctaPrimary: "Inspeksi Pabrik Warehouse",
      ctaSecondary: "Lihat Temuan Analisis",
      ctaGithub: "Buka Kode Sumber Pipeline",
      ledgerTitle: "Catatan Eksekusi Terukur",
      ledgerRunTag: "Run Tag: divvy-elt-20261118",
      ledgerRows: [
        {
          label: "Total durasi pipeline",
          value: "596,17 dtk",
          note: "Extract, Load Raw, Transform Silver/Gold, dan Validasi pada batas 2 GB RAM / 2 threads",
        },
        {
          label: "Perjalanan bersih (core.fact_trip)",
          value: "4.895.598",
          note: "Dari 5.028.584 baris CSV mentah (132.986 tersisih terrekonsiliasi 100%)",
        },
        {
          label: "Observasi stasiun GBFS",
          value: "9.652.644",
          note: "Dari 4.647 payload JSON terkompresi (564,78 MB) sepanjang cutoff 18 Nov 2026 WIB",
        },
        {
          label: "Integritas data mentah (Bronze)",
          value: "16 / 16 PASS",
          note: "Content fingerprint XOR Bronze identik sebelum dan sesudah SQL Transform",
        },
      ],
    },
    plant: {
      sectionLabel: "01 / Arsitektur Produksi Data",
      heading: "Alur Kerja Pabrik Data Warehouse (Extract, Load Raw, Transform)",
      intro: "Setiap bahan mentah masuk melalui pintu verifikasi hash SHA-256, ditampung utuh di silo Bronze agar tidak hilang, lalu dimurnikan dengan SQL in-storage di dalam DuckDB menjadi lapisan Silver dan Gold.",
      pauseFlow: "Hentikan Aliran Pipa",
      resumeFlow: "Jalankan Aliran Pipa",
      flowActive: "Aliran material aktif",
      flowPaused: "Aliran material dijeda",
      tablistLabel: "Tahapan Pemrosesan Pabrik Warehouse",
      specInputLabel: "Material Masuk",
      specOutputLabel: "Keluaran Terukur",
      specRuntimeLabel: "Durasi Eksekusi",
      specChallengeLabel: "Kendala Nyata & Solusi Rekayasa",
      stages: [
        {
          code: "01 INTAKE",
          shortLabel: "01 Intake",
          title: "Gerbang Ekstraksi & Verifikasi Kelengkapan Sumber",
          subtitle: "Memeriksa 9 file CSV bulanan dan 4.647 arsip .json.gz tanpa menyentuh maupun membersihkan isi data.",
          durationLabel: "52,28 detik (8,8% dari total waktu)",
          inputSpec: "9 file CSV Jan-Sep 2026 (1.005,97 MB) + 4.647 arsip GBFS .json.gz (564,78 MB)",
          outputSpec: "Profil skema awal (13 kolom VARCHAR CSV, deteksi awal 35 duplikat ride_id) + 29 log koleksi terverifikasi (0 hash mismatch)",
          engineeringNoteTitle: "Fail-Fast Terhadap Checkout Parsial",
          engineeringNote: "Checkout Git standar ternyata tertinggal 335 snapshot pada sesi koleksi 17-18 November. Saya menambahkan pemeriksaan kelengkapan terhadap audit acuan di modul Extract supaya run penuh langsung berhenti bila ada file yang kurang.",
          mechanisms: [
            "Menghitung SHA-256 tiap berkas sebelum menyentuh DuckDB.",
            "Memprofilkan missing values mentah (mis. 1.041.301 start_station_id NULL dari sepeda dockless) tanpa menghapus baris.",
            "Memisahkan direktori sumber read-only agar arsip asli tidak pernah termodifikasi.",
          ],
          sqlTitle: "Audit Intake & Manifest (ops.ingest_manifest)",
        },
        {
          code: "02 BRONZE SILO",
          shortLabel: "02 Bronze Silo",
          title: "Silo Penyimpanan Mentah (raw.trip_rows & raw.gbfs_payloads)",
          subtitle: "Memuat seluruh data mentah persis seperti aslinya menggunakan native nested STRUCT berdaun VARCHAR di DuckDB 2.0.",
          durationLabel: "320,27 detik (53,7% dari total waktu)",
          inputSpec: "~7,2 GB ekspansi teks JSON GBFS mentah + 5.028.584 baris CSV mentah",
          outputSpec: "5.028.584 baris raw.trip_rows + 4.647 payload raw.gbfs_payloads (1 baris per snapshot sebelum UNNEST)",
          engineeringNoteTitle: "Mengatasi OOM 2 GB lewat Kompresi Nested STRUCT 45x",
          engineeringNote: "Memasukkan 4.647 payload JSON monolitik (~1,55 MB/file) lewat executemany dengan batas memori 2 GB memicu perlambatan kuadratik dan lonjakan spill disk (2,14 GB working set). Saya mengganti kolom string JSON dengan DuckDB native nested STRUCT berdaun VARCHAR dan memuat langsung memakai C++ read_json dalam batch 100 file, memangkas ~7,2 GB teks JSON menjadi ~158 MB di storage.",
          mechanisms: [
            "Seluruh leaf dipertahankan sebagai VARCHAR mentah tanpa cast angka maupun waktu.",
            "Menghitung XOR content fingerprint sebelum SQL Transform agar perubahan tak sengaja langsung terdeteksi.",
            "Menjalankan satu CHECKPOINT bersih setelah pemuatan selesai menggantikan flush per 500 baris.",
          ],
          sqlTitle: "Definisi Bronze Nested STRUCT (raw.gbfs_payloads)",
        },
        {
          code: "03 SILVER REFINERY",
          shortLabel: "03 Silver Refinery",
          title: "Kilang Pemurnian SQL In-Storage (core.*)",
          subtitle: "Membaca raw.* di dalam DuckDB untuk deduplikasi perjalanan, UNNEST telemetri GBFS, SCD Type 2, dan pemetaan spasial 250 m.",
          durationLabel: "186,28 detik (31,2% dari total waktu)",
          inputSpec: "raw.trip_rows (5.028.584) dan raw.gbfs_payloads (4.647 payload -> 9.652.644 status stasiun)",
          outputSpec: "core.fact_trip (4.895.598), core.fact_station_snapshot (9.652.644), core.dim_station_version (2.166 versi / 2.083 stasiun), core.station_id_mapping (1.865 terpetakan)",
          engineeringNoteTitle: "Menjembatani Dua Sistem ID Stasiun yang Berbeda Format",
          engineeringNote: "Data CSV perjalanan memakai kode historis seperti CHI01747, sedangkan feed GBFS memakai UUID panjang. Pipeline membangun tabel core.station_id_mapping 1-ke-1 yang ketat: 1.166 stasiun cocok tepat via short_name, ditambah 699 stasiun lewat kecocokan nama ternormalisasi dalam radius Haversine <= 250 m (total 1.865/2.083 terpetakan; 218 tetap ditandai unmapped tanpa menebak).",
          mechanisms: [
            "Menyaring 35 salinan duplikat persis, 128.695 perjalanan < 1 menit, dan 4.256 perjalanan > 1.440 menit.",
            "Membangun SCD Type 2 (Gaps & Islands) yang menangkap 83 revisi kapasitas, koordinat, dan nama stasiun.",
            "Memisahkan clock waktu: timestamp disimpan UTC sementara profil jam kerja memakai America/Chicago.",
          ],
          sqlTitle: "Transformasi Silver Perjalanan (01_transform_trips.sql)",
        },
        {
          code: "04 GOLD & QA RACK",
          shortLabel: "04 Gold & QA",
          title: "Distribusi Gold Mart & Verifikasi Mutu 16 Titik",
          subtitle: "Menggabungkan kondisi stok pagi dengan profil arus historis tanpa penggandaan baris, serta membuktikan raw.* tetap utuh.",
          durationLabel: "37,34 detik total Gold + Validasi (6,3%)",
          inputSpec: "Tabel & dimensi Silver (core.*) + profil historis Jul-Sep 2026 (313.320 baris)",
          outputSpec: "mart.station_morning (2.083 stasiun), 5 view analitik (mart.v_*), dan 16/16 cek ops.validation_checks PASS",
          engineeringNoteTitle: "Pembuktian Lintas Pipeline & Immutability Bronze",
          engineeringNote: "Kelima metrik utama dari mart ELT cocok 100% angka demi angka terhadap baseline ETL terpisah sebelumnya (4.895.598 trip bersih, 112.616 event di Navy Pier, 9.652.644 observasi GBFS). Selain itu, hash XOR ulang memastikan nol baris Bronze tersentuh.",
          mechanisms: [
            "Left join profil historis dilakukan pada grain stasiun agar mart.station_morning tepat 1 baris per stasiun.",
            "Pembuatan 5 SQL views pelaporan yang langsung siap dikonsumsi alat BI maupun notebook.",
            "Audit otomatis menguji 16 aturan integritas sebelum mengizinkan pipeline berstatus sukses.",
          ],
          sqlTitle: "Pembangunan Gold Mart (03_build_gold_marts.sql)",
        },
      ],
      svgLabels: {
        intakeTitle: "01 INTAKE & HASH",
        intakeSub: "9 CSV + 4.647 GBFS",
        bronzeTitle: "02 BRONZE SILO",
        bronzeSub: "raw.* (VARCHAR / STRUCT)",
        silverTitle: "03 SILVER REFINERY",
        silverSub: "SQL DuckDB (core.*)",
        goldTitle: "04 GOLD MART",
        goldSub: "mart.* + 5 Views",
        rejectChute: "Buangan bersih: 132.986 baris tersisih",
        xorSeal: "Segel XOR: raw.* identik sebelum & sesudah Transform",
        qaGate: "Rak Uji QA: 16 / 16 Lulus",
      },
      shiftHeading: "Perubahan Nyata: Mengapa Berpindah dari ETL ke ELT?",
      shiftIntro: "Pipeline sebelumnya membersihkan data dulu di memori lalu mengekspor Parquet sementara. Pendekatan ELT ini menampung data mentah apa adanya di DuckDB supaya aturan pembersihan bisa diuji ulang kapan saja tanpa membaca ulang 7,2 GB arsip sumber.",
      shiftHeaders: {
        aspect: "Komponen Arsitektur",
        etlBefore: "Pendekatan ETL Sebelumnya",
        eltNow: "Data Warehouse ELT Sekarang",
      },
      shiftRows: [
        {
          aspect: "Urutan Pemrosesan",
          etlBefore: "Extract -> Transform di script terpisah -> Ekspor Parquet -> Load ke DuckDB",
          eltNow: "Extract -> Load mentah ke Bronze (raw.*) -> Transform SQL in-storage (core.*, mart.*)",
        },
        {
          aspect: "Penyimpanan Data Mentah",
          etlBefore: "Hanya tersisa di file sumber eksternal; DuckDB hanya menyimpan hasil bersih",
          eltNow: "Seluruh 5.028.584 baris CSV dan 4.647 payload JSON tersimpan di dalam raw.*",
        },
        {
          aspect: "Revisi Aturan Cleaning",
          etlBefore: "Wajib memproses ulang seluruh file CSV/GZIP dari awal di luar database",
          eltNow: "Cukup menjalankan ulang SQL pada tabel Bronze raw.* yang sudah terkompresi di DuckDB",
        },
        {
          aspect: "Bukti Integritas",
          etlBefore: "Validasi jumlah baris pasca-ekspor Parquet",
          eltNow: "16 cek otomatis + perbandingan fingerprint XOR Bronze sebelum dan sesudah Transform",
        },
      ],
      crossCheckHeading: "Verifikasi Silang Angka Antara ETL Baseline vs ELT Warehouse",
      crossCheckNote: "Lima metrik penguji di bawah ini membuktikan bahwa pemindahan transformasi ke dalam SQL DuckDB menghasilkan akurasi hitung yang identik dengan implementasi ETL sebelumnya.",
    },
    analysis: {
      sectionLabel: "02 / Hasil Analisis Data Nyata",
      heading: "Apa yang Terungkap dari 4,89 Juta Perjalanan & 9,65 Juta Status Stasiun?",
      intro: "Semua grafik dan tabel di bawah ditarik langsung dari layer Gold dan Silver di dalam divvy_elt.duckdb tanpa angka sintetis.",
      monthly: {
        questionTitle: "Seberapa tajam lonjakan permintaan sepeda dari musim dingin ke puncak musim panas 2026?",
        subtitle: "Total perjalanan bersih bulanan meningkat lebih dari 6,3 kali lipat dari Januari (133.743) menuju puncaknya di Agustus (846.510), didominasi pemakaian electric bike sebesar 71,20%.",
        modes: [
          { id: "total", label: "Total Bulanan" },
          { id: "member", label: "Member vs Casual" },
          { id: "bike", label: "Electric vs Classic Bike" },
        ],
        selectedMonthLabel: "Bulan Terpilih",
        prevMonth: "Bulan Sebelumnya",
        nextMonth: "Bulan Berikutnya",
        totalTripsLabel: "Total Perjalanan",
        memberLabel: "Member",
        casualLabel: "Casual",
        ebikeLabel: "Electric Bike",
        classicLabel: "Classic Bike",
        avgDurationLabel: "Rata-rata Durasi",
        mixTitle: "Profil Segmen Pengguna dan Tipe Sepeda (Januari-September 2026)",
        mixColumns: {
          segment: "Segmen",
          trips: "Jumlah Perjalanan",
          share: "Porsi",
          avgMin: "Rata-rata (mnt)",
          medianMin: "Median (mnt)",
        },
      },
      hourly: {
        questionTitle: "Kapan jam sibuk komuter terjadi di Chicago dibandingkan hari libur?",
        subtitle: "Distribusi 24 jam (zona waktu America/Chicago) memisahkan pola pergi-pulang kerja pada hari kerja dari kurva rekreasi siang hari pada akhir pekan.",
        modes: [
          { id: "weekSplit", label: "Hari Kerja vs Akhir Pekan" },
          { id: "riderSplit", label: "Member vs Casual" },
        ],
        weekdayLabel: "Hari Kerja (Sen-Jum)",
        weekendLabel: "Akhir Pekan (Sab-Min)",
        memberLabel: "Member",
        casualLabel: "Casual",
        selectedHourPrefix: "Jam Chicago",
        jumpMorning: "Sorot Puncak Pagi (08:00)",
        jumpEvening: "Sorot Puncak Sore (17:00)",
        interpretationHeading: "Temuan Operasional Jam Sibuk",
        interpretations: [
          "Hari kerja membentuk dua lonjakan komuter tajam pada pukul 08:00 (225.702 perjalanan) dan 17:00 (384.949 perjalanan).",
          "Akhir pekan tidak memiliki lonjakan pagi yang curam, melainkan kurva landai mulai 11:00 hingga 18:00 (puncak 122.955 pada 17:00).",
          "Pengguna casual yang memakai sepeda classic mencatat rata-rata durasi 28,99 menit (median 15,95 menit), lebih dari dua kali lipat durasi member pada electric bike (rata-rata 11,49 menit).",
        ],
      },
      freshness: {
        questionTitle: "Mengapa rasio stok rendah turun dari 67,58% menjadi 42,52% setelah penyaringan kesegaran laporan?",
        subtitle: "Dari 9.648.488 observasi stasiun dalam jendela koleksi (17 Okt - 18 Nov WIB), 44,70% ternyata membawa stempel last_reported usang yang mayoritas melaporkan 0 sepeda.",
        rawValidLabel: "Semua observasi valid tanpa filter freshness",
        rawValidNote: "6.520.859 / 9.648.488 observasi (rata-rata 2,92 sepeda tercatat)",
        freshOpLabel: "Khusus stasiun operasional & laporan segar (fresh_at_collection)",
        freshOpNote: "2.261.931 / 5.319.655 observasi (rata-rata 5,08 sepeda pada kapasitas rerata 15,70)",
        staleShareLabel: "Porsi laporan usang yang terdeteksi",
        staleShareNote: "4.312.966 observasi tidak lolos batas kesegaran waktu laporan",
        dailyTitle: "Rasio Stok Rendah Harian Selama 29 Sesi Koleksi (WIB)",
        dailyHint: "Pilih salah satu hari untuk memeriksa detail sesi dan gap bias kesegaran.",
        dayLabel: "Tanggal Sesi (WIB)",
        prevDay: "Hari Sebelumnya",
        nextDay: "Hari Berikutnya",
        snapshotsLabel: "Snapshot Unik",
        freshRateLabel: "Tingkat Kesegaran",
        avgBikesLabel: "Rerata Sepeda (Valid)",
      },
      stations: {
        questionTitle: "Stasiun mana yang paling kritis untuk redistribusi sepeda pagi dan pusat aktivitas tertinggi?",
        subtitle: "Telusuri 25 stasiun prioritas pagi dari mart.station_morning atau 20 pusat lalu lintas tertinggi dari mart.v_trip_station_activity.",
        modeMorning: "Prioritas Stok Rendah Pagi",
        modeHubs: "20 Pusat Perjalanan Terpadat",
        searchLabel: "Cari nama stasiun",
        searchPlaceholder: "Ketik mis. Navy Pier, Shedd, Wells...",
        capacityLabel: "Batas kapasitas minimum",
        capacityOptions: [
          { value: "all", label: "Semua ukuran stasiun" },
          { value: "25", label: "Kapasitas >= 25 dock" },
          { value: "35", label: "Kapasitas >= 35 dock" },
        ],
        refreshBtn: "Muat Ulang Tampilan",
        refreshingText: "Membaca ulang indeks stasiun mart dari snapshot warehouse...",
        simulateErrorBtn: "Uji State Error",
        restoreDataBtn: "Pulihkan Data Stasiun",
        emptyTitle: "Tidak ada stasiun yang cocok dengan filter ini",
        emptyReason: "Kata kunci pencarian atau batas kapasitas minimum menyaring seluruh baris pada daftar saat ini.",
        emptyAction: "Reset Semua Filter",
        errorTitle: "Gagal memuat tampilan tabel stasiun",
        errorBody: "Simulasi gangguan pembacaan snapshot berhasil dipicu untuk menguji ketahanan state error UI. Klik tombol di bawah untuk memulihkan pembacaan mart.",
        countSummary: "Menampilkan {count} stasiun terverifikasi",
        columnsMorning: {
          station: "Stasiun & ID",
          capacity: "Kapasitas",
          avgBikes: "Rerata Sepeda",
          lowStock: "Rasio Stok Rendah",
          histDep: "Keberangkatan/Jam",
          netFlow: "Net Outflow/Jam",
        },
        columnsHubs: {
          station: "Stasiun & ID",
          starts: "Mulai (Start)",
          ends: "Selesai (End)",
          totalEvents: "Total Aktivitas",
          netFlow: "Selisih Net (End-Start)",
        },
      },
    },
    outputs: {
      sectionLabel: "03 / Keluaran Data Warehouse",
      heading: "Katalog Skema DuckDB (16 Objek di 4 Lapisan) & Rekonsiliasi Data",
      intro: "Seluruh tabel Bronze, Silver, Gold, dan Ops hidup berdampingan dalam satu berkas divvy_elt.duckdb (1.031,55 MB) beserta view siap pakai.",
      schemaTabs: [
        { id: "raw", label: "Bronze (raw.*)" },
        { id: "core", label: "Silver (core.*)" },
        { id: "mart", label: "Gold (mart.*)" },
        { id: "ops", label: "Kontrol (ops.*)" },
      ],
      catalogColumns: {
        object: "Nama Objek",
        type: "Tipe",
        rows: "Jumlah Baris",
        columns: "Kolom",
        grain: "Grain",
        role: "Fungsi",
      },
      sqlHeading: "Cuplikan SQL Nyata yang Dijalankan di Dalam DuckDB",
      sqlTabs: [
        { id: "bronzeStruct", label: "Bronze Nested STRUCT" },
        { id: "silverTrips", label: "Silver Trips Cleaning" },
        { id: "silverScdAndMap", label: "SCD Type 2 Stasiun" },
        { id: "goldMorningMart", label: "Gold Morning Mart" },
      ],
      waterfallHeading: "Rekonsiliasi Baris Perjalanan: 5.028.584 -> 4.895.598 (Selisih 0 Tanpa Jejak)",
      waterfallSteps: [
        {
          label: "Baris mentah hasil Extract & Load ke raw.trip_rows",
          delta: "Basis awal 100%",
          total: 5028584,
          detail: "9 file CSV Jan-Sep 2026 disimpan penuh sebagai VARCHAR",
        },
        {
          label: "Setelah eliminasi duplikat identik ride_id",
          delta: "-35 salinan",
          total: 5028549,
          detail: "0 konflik payload berbeda, 0 ride_id NULL",
        },
        {
          label: "Setelah filter batas durasi valid (1 s.d. 1.440 menit)",
          delta: "-132.951 baris",
          total: 4895598,
          detail: "128.695 trip < 1 menit (pembatalan instan) + 4.256 trip > 24 jam",
        },
        {
          label: "Total baris yang muncul di mart.v_trip_monthly",
          delta: "20 lintas batas",
          total: 4895578,
          detail: "20 trip bersih mulai 31 Des 2025 dan selesai pada 1 Jan 2026 masuk jendela EDA",
        },
      ],
      mappingHeading: "Pemetaan Aman ID Stasiun & Riwayat SCD Type 2",
      mappingNote: "Dari 2.083 stasiun GBFS aktif pada 2.166 versi riwayat SCD Type 2, sebanyak 1.865 stasiun (89,53%) terhubung aman 1-ke-1 ke ID historis perjalanan tanpa mencocokkan secara paksa sisanya.",
    },
    quality: {
      sectionLabel: "04 / Pengujian & Bukti Keutuhan Data",
      heading: "16 Pemeriksaan Kualitas Otomatis & Bukti Immutability Bronze",
      intro: "Setiap eksekusi pipeline ditutup dengan verifikasi skema, grain baris, batas nilai, konsistensi NULL, dan pencocokan fingerprint hash biner pada layer Bronze.",
      filterLabel: "Saring berdasarkan tahap",
      filterStages: [
        { id: "ALL", label: "Semua (16)" },
        { id: "Load", label: "Load (3)" },
        { id: "Raw Preservation", label: "Bronze Seal (2)" },
        { id: "Architecture", label: "Skema (1)" },
        { id: "Transform", label: "Silver Transform (8)" },
        { id: "Gold", label: "Gold Mart (2)" },
      ],
      statusPass: "PASS",
      statusFail: "FAIL",
      actualPrefix: "Aktual",
      expectedPrefix: "Aturan",
      xorHeading: "Pembuktian Fingerprint XOR Layer Bronze (raw_preserved = TRUE)",
      xorBody: "Menjalankan fungsi hash berurutan-independen (BIT_XOR) di DuckDB sebelum dan sesudah seluruh SQL Transform membuktikan bahwa proses pembersihan Silver dan Gold tidak mengubah satu karakter pun di raw.trip_rows ataupun raw.gbfs_payloads.",
      xorBeforeLabel: "Fingerprint Sebelum Transform",
      xorAfterLabel: "Fingerprint Sesudah Transform",
    },
    footer: {
      authorLine: "Disusun dan direkayasa oleh Rangga Timotius",
      summaryLine: "Seluruh metrik bersumber langsung dari snapshot produksi divvy_elt.duckdb (DuckDB 2.0.0, cutoff 18 November 2026 WIB).",
      repoLabel: "Repositori Sumber Divvy Pipeline",
      backToTop: "Kembali ke Atas",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    brandTitle: "Divvy ELT",
    brandAuthor: "Rangga Timotius",
    nav: {
      plant: "Warehouse Plant",
      analysis: "Analysis",
      outputs: "Warehouse Outputs",
      quality: "QA Audit",
      repoLink: "Pipeline Repository",
      menuOpen: "Menu",
      menuClose: "Close Menu",
      menuHeading: "Portfolio Navigation",
      langGroupLabel: "Language selection",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
    },
    hero: {
      title: "Engineering a 14.6-Million-Row Divvy Chicago ELT Data Warehouse Inside DuckDB 2.0",
      lead: "I redesigned the Divvy Chicago analytics workflow from fragmented local transforms into a self-contained Medallion ELT warehouse (raw, core, mart), ingesting 5,028,584 raw trip records and 4,647 GBFS snapshots in-storage under a strict 2 GB memory cap.",
      ctaPrimary: "Inspect Warehouse Plant",
      ctaSecondary: "View Analysis Findings",
      ctaGithub: "Read Pipeline Source Code",
      ledgerTitle: "Measured Execution Ledger",
      ledgerRunTag: "Run Tag: divvy-elt-20261118",
      ledgerRows: [
        {
          label: "End-to-end runtime",
          value: "596.17 sec",
          note: "Extract, Raw Load, Silver/Gold SQL Transform, and Validation on 2 GB RAM / 2 threads",
        },
        {
          label: "Clean trip facts (core.fact_trip)",
          value: "4,895,598",
          note: "Reconciled from 5,028,584 raw CSV rows (132,986 filtered with zero leakage)",
        },
        {
          label: "GBFS station observations",
          value: "9,652,644",
          note: "Unpacked from 4,647 compressed JSON payloads (564.78 MB) through 18 Nov 2026 WIB",
        },
        {
          label: "Bronze integrity checks",
          value: "16 / 16 PASS",
          note: "XOR content fingerprints identical before and after SQL transformation",
        },
      ],
    },
    plant: {
      sectionLabel: "01 / Warehouse Plant Architecture",
      heading: "How the In-Storage ELT Plant Refines Raw Feeds into Decision Marts",
      intro: "Raw archives pass SHA-256 intake verification, land untouched inside Bronze raw tables, and run through modular DuckDB SQL pipelines to populate Silver dimensions and Gold analytical views.",
      pauseFlow: "Pause Pipe Flow",
      resumeFlow: "Resume Pipe Flow",
      flowActive: "Pipe flow active",
      flowPaused: "Pipe flow paused",
      tablistLabel: "Warehouse Processing Stages",
      specInputLabel: "Stage Inputs",
      specOutputLabel: "Verified Outputs",
      specRuntimeLabel: "Measured Duration",
      specChallengeLabel: "Production Constraint & Engineering Fix",
      stages: [
        {
          code: "01 INTAKE",
          shortLabel: "01 Intake",
          title: "Source Extraction & Completeness Gate",
          subtitle: "Profiles 9 monthly trip CSVs and verifies 4,647 .json.gz snapshots against collection logs without altering raw values.",
          durationLabel: "52.28 seconds (8.8% of runtime)",
          inputSpec: "9 Jan-Sep 2026 CSV files (1,005.97 MB) + 4,647 GBFS .json.gz archives (564.78 MB)",
          outputSpec: "Schema profile (13 VARCHAR CSV columns, early signal of 35 duplicate ride_ids) + 29 verified logs (0 hash mismatches)",
          engineeringNoteTitle: "Fail-Fast Guard Against Partial Checkouts",
          engineeringNote: "Standard repository checkouts missed 335 late snapshots from Nov 17-18. I implemented strict completeness verification against the reference collection manifest so incomplete directories fail loudly before loading Bronze.",
          mechanisms: [
            "Computes SHA-256 digests for every source file prior to ingestion.",
            "Catalogs raw missing fields (such as 1,041,301 NULL start_station_id dockless trips) without dropping records.",
            "Treats external collection archives strictly read-only.",
          ],
          sqlTitle: "Intake Audit Manifest (ops.ingest_manifest)",
        },
        {
          code: "02 BRONZE SILO",
          shortLabel: "02 Bronze Silo",
          title: "Immutable Raw Silos (raw.trip_rows & raw.gbfs_payloads)",
          subtitle: "Lands raw CSV rows and snapshot-grain GBFS payloads inside DuckDB native nested STRUCT columns with raw VARCHAR leaves.",
          durationLabel: "320.27 seconds (53.7% of runtime)",
          inputSpec: "~7.2 GB uncompressed GBFS JSON text + 5,028,584 raw CSV lines",
          outputSpec: "5,028,584 rows in raw.trip_rows + 4,647 payloads in raw.gbfs_payloads (exact 1 row per snapshot before UNNEST)",
          engineeringNoteTitle: "Solving 2 GB OOM Disk Spill via 45x Nested STRUCT Compression",
          engineeringNote: "Inserting 4,647 monolithic ~1.55 MB JSON strings via executemany under a 2 GB limit triggered quadratic spill slowdown and stalled at 2.14 GB resident memory. Switching raw.gbfs_payloads to DuckDB nested STRUCT columns loaded in 100-file batches via C++ read_json compressed ~7.2 GB down roughly 45x and completed reliably.",
          mechanisms: [
            "Preserves every raw field as verbatim VARCHAR prior to any casting or deduplication.",
            "Records order-independent BIT_XOR content fingerprints before running SQL transforms.",
            "Consolidates checkpointing to a single clean flush once raw ingestion finishes.",
          ],
          sqlTitle: "Bronze Nested STRUCT Schema (raw.gbfs_payloads)",
        },
        {
          code: "03 SILVER REFINERY",
          shortLabel: "03 Silver Refinery",
          title: "In-Storage DuckDB SQL Refinery (core.*)",
          subtitle: "Executes modular SQL inside DuckDB to deduplicate trips, UNNEST telemetry, compute SCD Type 2 history, and map IDs within 250 m.",
          durationLabel: "186.28 seconds (31.2% of runtime)",
          inputSpec: "raw.trip_rows (5,028,584 rows) and raw.gbfs_payloads (4,647 payloads -> 9,652,644 station rows)",
          outputSpec: "core.fact_trip (4,895,598), core.fact_station_snapshot (9,652,644), core.dim_station_version (2,166 versions / 2,083 stations), core.station_id_mapping (1,865 mapped)",
          engineeringNoteTitle: "Safe 1-to-1 Reconciliation Across Mismatched Station IDs",
          engineeringNote: "Historical CSV logs use short station codes such as CHI01747 while GBFS telemetry uses UUID strings. SQL stage 02 enforces strict 1-to-1 mapping: 1,166 stations matched via exact short_name and 699 via normalized name plus <= 250 m Haversine distance, leaving 218 ambiguous or unmatched stations explicitly unmapped.",
          mechanisms: [
            "Removes 35 exact duplicate rows, 128,695 trips < 1 minute, and 4,256 trips > 1,440 minutes.",
            "Tracks 83 station metadata revisions via Gaps & Islands SCD Type 2 versioning.",
            "Separates UTC feed storage from America/Chicago local weekday and hour buckets.",
          ],
          sqlTitle: "Silver Trip Cleaning SQL (01_transform_trips.sql)",
        },
        {
          code: "04 GOLD & QA RACK",
          shortLabel: "04 Gold & QA",
          title: "Gold Decision Marts & 16-Point Automated QA Rack",
          subtitle: "Produces non-multiplying station morning profiles and five reporting views, then proves Bronze bytes stayed untouched.",
          durationLabel: "37.34 seconds Gold + Validation (6.3%)",
          inputSpec: "Silver facts and dimensions (core.*) + Jul-Sep historical baseline (313,320 hourly rows)",
          outputSpec: "mart.station_morning (2,083 stations), 5 analytical views (mart.v_*), and 16/16 validation assertions PASS",
          engineeringNoteTitle: "Cross-Verified Parity & Zero-Mutation Guarantee",
          engineeringNote: "Every headline aggregate matches the standalone reference ETL run down to the single row (4,895,598 clean trips, 112,616 Navy Pier events, 9,652,644 station observations) while post-transform Bronze XOR hashes confirm raw immutability.",
          mechanisms: [
            "Left joins historical baselines at the station level so mart.station_morning stays strictly 1 row per station.",
            "Publishes 5 pre-aggregated views aligned for direct BI or notebook consumption.",
            "Blocks run completion unless all 16 automated schema, grain, and null checks pass.",
          ],
          sqlTitle: "Gold Station Morning Mart SQL (03_build_gold_marts.sql)",
        },
      ],
      svgLabels: {
        intakeTitle: "01 INTAKE & HASH",
        intakeSub: "9 CSV + 4,647 GBFS",
        bronzeTitle: "02 BRONZE SILO",
        bronzeSub: "raw.* (VARCHAR / STRUCT)",
        silverTitle: "03 SILVER REFINERY",
        silverSub: "DuckDB SQL (core.*)",
        goldTitle: "04 GOLD MART",
        goldSub: "mart.* + 5 Views",
        rejectChute: "Clean filter chute: 132,986 rows removed",
        xorSeal: "XOR Lock: raw.* byte-identical before & after",
        qaGate: "QA Rack: 16 / 16 Checks Pass",
      },
      shiftHeading: "Architectural Shift: Why Move from ETL to In-Storage ELT?",
      shiftIntro: "Earlier workflows cleaned data in external Python/SQL passes before exporting Parquet files. Storing compressed Bronze data directly inside DuckDB eliminates full re-ingestion whenever downstream business logic evolves.",
      shiftHeaders: {
        aspect: "Architecture Dimension",
        etlBefore: "Previous ETL Workflow",
        eltNow: "Current In-Storage ELT Warehouse",
      },
      shiftRows: [
        {
          aspect: "Execution Order",
          etlBefore: "Extract -> Transform externally -> Export Parquet -> Load clean tables into DuckDB",
          eltNow: "Extract -> Load verbatim to Bronze (raw.*) -> Transform inside DuckDB (core.*, mart.*)",
        },
        {
          aspect: "Raw Data Retention",
          etlBefore: "Remains only in external CSV/JSON source files; DuckDB holds cleaned records only",
          eltNow: "All 5,028,584 CSV rows and 4,647 GBFS payloads persist compressed inside raw.*",
        },
        {
          aspect: "Rule Iteration Cost",
          etlBefore: "Requires re-reading ~7.2 GB of source archives outside the warehouse",
          eltNow: "Re-runs modular SQL directly against raw.* inside DuckDB in roughly 3 minutes",
        },
        {
          aspect: "Auditability",
          etlBefore: "Post-Parquet row count checks",
          eltNow: "16 automated assertions plus pre/post-transform XOR fingerprint lock on Bronze",
        },
      ],
      crossCheckHeading: "Metric Parity Cross-Check Against Reference ETL Baseline",
      crossCheckNote: "Five independent audit metrics verify exact numerical parity between the prior ETL workflow and the new in-storage DuckDB ELT warehouse.",
    },
    analysis: {
      sectionLabel: "02 / Analytical Findings",
      heading: "What 4.89 Million Trips & 9.65 Million Telemetry Rows Reveal",
      intro: "Every metric, curve, and station score below comes directly from verified Gold views and Silver tables inside divvy_elt.duckdb.",
      monthly: {
        questionTitle: "How steeply does Chicago bike demand surge from winter to peak summer in 2026?",
        subtitle: "Clean monthly ride volume scales more than 6.3x from January (133,743) to its August peak (846,510), with electric bikes capturing 71.20% of all trips.",
        modes: [
          { id: "total", label: "Monthly Total" },
          { id: "member", label: "Member vs Casual" },
          { id: "bike", label: "Electric vs Classic Bike" },
        ],
        selectedMonthLabel: "Selected Month",
        prevMonth: "Previous Month",
        nextMonth: "Next Month",
        totalTripsLabel: "Total Trips",
        memberLabel: "Member",
        casualLabel: "Casual",
        ebikeLabel: "Electric Bike",
        classicLabel: "Classic Bike",
        avgDurationLabel: "Mean Duration",
        mixTitle: "Rider Tier & Fleet Breakdown (Jan-Sep 2026)",
        mixColumns: {
          segment: "Segment",
          trips: "Trips",
          share: "Share",
          avgMin: "Mean (min)",
          medianMin: "Median (min)",
        },
      },
      hourly: {
        questionTitle: "How do Chicago weekday commute peaks differ from weekend leisure demand?",
        subtitle: "Segmenting 24-hour demand in America/Chicago local time exposes twin work-commute spikes versus broad afternoon recreational riding.",
        modes: [
          { id: "weekSplit", label: "Weekday vs Weekend" },
          { id: "riderSplit", label: "Member vs Casual" },
        ],
        weekdayLabel: "Weekday (Mon-Fri)",
        weekendLabel: "Weekend (Sat-Sun)",
        memberLabel: "Member",
        casualLabel: "Casual",
        selectedHourPrefix: "Chicago Hour",
        jumpMorning: "Focus Morning Peak (08:00)",
        jumpEvening: "Focus Evening Peak (17:00)",
        interpretationHeading: "Key Commute & Fleet Takeaways",
        interpretations: [
          "Weekdays produce sharp bimodal commuter peaks at 08:00 (225,702 rides) and 17:00 (384,949 rides).",
          "Weekends follow a smooth midday bell curve between 11:00 and 18:00 without a morning rush cliff.",
          "Casual riders on classic bikes stay out an average of 28.99 minutes (median 15.95), more than 2.5x longer than annual members on electric bikes (mean 11.49 minutes).",
        ],
      },
      freshness: {
        questionTitle: "Why does station low-stock prevalence drop from 67.58% to 42.52% once telemetry freshness is gated?",
        subtitle: "Across 9,648,488 in-window station observations (Oct 17 to Nov 18 WIB), 44.70% carried stale last_reported timestamps skewing heavily toward zero-bike phantom entries.",
        rawValidLabel: "Unfiltered valid stock observations",
        rawValidNote: "6,520,859 / 9,648,488 rows (2.92 average reported bikes)",
        freshOpLabel: "Gated to fresh & operational reports",
        freshOpNote: "2,261,931 / 5,319,655 rows (5.08 mean bikes vs 15.70 mean dock capacity)",
        staleShareLabel: "Stale feed share detected",
        staleShareNote: "4,312,966 observations flagged stale before alerting or modeling",
        dailyTitle: "Daily Low-Stock Rate Across All 29 Collection Sessions (WIB)",
        dailyHint: "Select any day bar to inspect snapshot counts and raw vs gated low-stock gap.",
        dayLabel: "Session Date (WIB)",
        prevDay: "Previous Day",
        nextDay: "Next Day",
        snapshotsLabel: "Unique Snapshots",
        freshRateLabel: "Freshness Rate",
        avgBikesLabel: "Mean Bikes (Valid)",
      },
      stations: {
        questionTitle: "Which stations face persistent morning shortages alongside heavy historical departures?",
        subtitle: "Inspect the top 25 rebalancing priorities from mart.station_morning or the top 20 busiest trip hubs from mart.v_trip_station_activity.",
        modeMorning: "Morning Rebalancing Priority",
        modeHubs: "Top 20 Busiest Trip Hubs",
        searchLabel: "Filter by station name",
        searchPlaceholder: "Type e.g. Navy Pier, Shedd, Wells...",
        capacityLabel: "Minimum station capacity",
        capacityOptions: [
          { value: "all", label: "All station sizes" },
          { value: "25", label: "Capacity >= 25 docks" },
          { value: "35", label: "Capacity >= 35 docks" },
        ],
        refreshBtn: "Refresh View",
        refreshingText: "Querying warehouse mart station index...",
        simulateErrorBtn: "Test Error State",
        restoreDataBtn: "Restore Station Table",
        emptyTitle: "No stations match the active filters",
        emptyReason: "Your search query or capacity threshold excluded every row in the current station list.",
        emptyAction: "Reset Filters",
        errorTitle: "Could not display station mart view",
        errorBody: "Simulated view read error triggered to verify resilient recovery handling. Use the button below to restore the snapshot table.",
        countSummary: "Showing {count} verified stations",
        columnsMorning: {
          station: "Station & ID",
          capacity: "Capacity",
          avgBikes: "Avg Bikes",
          lowStock: "Low-Stock Rate",
          histDep: "Hist Departs/Hr",
          netFlow: "Net Outflow/Hr",
        },
        columnsHubs: {
          station: "Station & ID",
          starts: "Trips Started",
          ends: "Trips Ended",
          totalEvents: "Total Events",
          netFlow: "Net Flow (End-Start)",
        },
      },
    },
    outputs: {
      sectionLabel: "03 / Warehouse Outputs",
      heading: "DuckDB Schema Catalog (16 Objects Across 4 Layers) & Row Reconciliation",
      intro: "Bronze raw payloads, Silver normalized facts/dimensions, Gold reporting marts, and audit manifests coexist inside divvy_elt.duckdb (1,031.55 MB).",
      schemaTabs: [
        { id: "raw", label: "Bronze (raw.*)" },
        { id: "core", label: "Silver (core.*)" },
        { id: "mart", label: "Gold (mart.*)" },
        { id: "ops", label: "Ops (ops.*)" },
      ],
      catalogColumns: {
        object: "Object Name",
        type: "Type",
        rows: "Row Count",
        columns: "Columns",
        grain: "Grain",
        role: "Purpose",
      },
      sqlHeading: "Production SQL Running Inside DuckDB",
      sqlTabs: [
        { id: "bronzeStruct", label: "Bronze Nested STRUCT" },
        { id: "silverTrips", label: "Silver Trips Cleaning" },
        { id: "silverScdAndMap", label: "Station SCD Type 2" },
        { id: "goldMorningMart", label: "Gold Morning Mart" },
      ],
      waterfallHeading: "Trip Reconciliation Funnel: 5,028,584 -> 4,895,598 (Zero Unexplained Rows)",
      waterfallSteps: [
        {
          label: "Extracted & loaded verbatim into raw.trip_rows",
          delta: "100% raw base",
          total: 5028584,
          detail: "9 Jan-Sep 2026 CSV archives preserved strictly as VARCHAR",
        },
        {
          label: "After deduplicating exact repeated ride_ids",
          delta: "-35 duplicate copies",
          total: 5028549,
          detail: "0 conflicting ID payloads, 0 NULL ride_ids",
        },
        {
          label: "After applying 1 to 1,440 minute trip duration bounds",
          delta: "-132,951 rows filtered",
          total: 4895598,
          detail: "128,695 false starts (< 1 min) plus 4,256 over-limit holds (> 24 hr)",
        },
        {
          label: "Total trips aggregated in mart.v_trip_monthly",
          delta: "20 boundary trips",
          total: 4895578,
          detail: "20 overnight rides began Dec 31, 2025 and ended Jan 1, 2026 inside period",
        },
      ],
      mappingHeading: "1-to-1 Station Mapping & SCD Type 2 Versioning",
      mappingNote: "Out of 2,083 active GBFS stations tracked across 2,166 SCD Type 2 version rows, 1,865 stations (89.53%) link 1-to-1 with historical trip IDs while 218 remain safely flagged as unmapped.",
    },
    quality: {
      sectionLabel: "04 / Verification & Immutability",
      heading: "16 Automated QA Checks & Cryptographic Bronze Proof",
      intro: "Every run evaluates load parity, grain uniqueness, value bounds, NULL consistency, and Bronze immutability inside ops.validation_checks.",
      filterLabel: "Filter by stage",
      filterStages: [
        { id: "ALL", label: "All (16)" },
        { id: "Load", label: "Load (3)" },
        { id: "Raw Preservation", label: "Bronze Seal (2)" },
        { id: "Architecture", label: "Schemas (1)" },
        { id: "Transform", label: "Silver Transform (8)" },
        { id: "Gold", label: "Gold Mart (2)" },
      ],
      statusPass: "PASS",
      statusFail: "FAIL",
      actualPrefix: "Actual",
      expectedPrefix: "Expected",
      xorHeading: "Bronze XOR Fingerprint Proof (raw_preserved = TRUE)",
      xorBody: "Computing order-independent BIT_XOR hashes across every column of raw.trip_rows and raw.gbfs_payloads before and after SQL transformation proves zero mutation of raw warehouse records.",
      xorBeforeLabel: "Fingerprint Before Transform",
      xorAfterLabel: "Fingerprint After Transform",
    },
    footer: {
      authorLine: "Engineered and authored by Rangga Timotius",
      summaryLine: "All figures exported directly from the production divvy_elt.duckdb snapshot (DuckDB 2.0.0, cutoff Nov 18, 2026 WIB).",
      repoLabel: "Divvy Pipeline Source Repository",
      backToTop: "Back to Top",
    },
  },
};
