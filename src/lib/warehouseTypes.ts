import rawData from "@/data/warehouseSnapshot.json";

export interface MonthlyPoint {
  month: string;
  total: number;
  member: number;
  casual: number;
  ebike: number;
  classic: number;
  avgMin: number;
}

export interface MemberRideableRow {
  riderType: "member" | "casual";
  bikeType: "electric_bike" | "classic_bike";
  trips: number;
  avgMin: number;
  medMin: number;
  sharePct: number;
}

export interface HourlyPoint {
  hour: number;
  weekday: number;
  weekend: number;
  member: number;
  casual: number;
}

export interface GbfsDailyPoint {
  dateWib: string;
  snapshots: number;
  stationObs: number;
  freshPct: number;
  allValidLowPct: number;
  freshOpLowPct: number;
  avgBikes: number;
}

export interface TopTripStation {
  stationId: string;
  stationName: string;
  lat: number | null;
  lon: number | null;
  tripsStarted: number;
  tripsEnded: number;
  totalEvents: number;
  netFlow: number;
}

export interface MorningPriorityStation {
  stationId: string;
  stationName: string;
  capacity: number;
  snapshotsInWindow: number;
  avgBikes: number;
  avgDocks: number;
  lowStockPct: number;
  freshPct: number;
  avgHistDep: number;
  avgHistArr: number;
  avgHistNetOutflow: number;
  priorityScore: number;
}

export interface CatalogItem {
  schema: "raw" | "core" | "mart" | "ops";
  name: string;
  fullName: string;
  objectType: "TABLE" | "VIEW";
  rows: number;
  columns: number;
  grain: string;
  idDesc: string;
  enDesc: string;
}

export interface ValidationCheckItem {
  stage: string;
  check: string;
  passed: boolean;
  actual: string;
  expected: string;
  idNote: string;
  enNote: string;
}

export interface CrossCheckItem {
  metric: string;
  etlBaseline: number;
  eltWarehouse: number;
  match: boolean;
}

export interface WarehouseSnapshot {
  meta: {
    runTag: string;
    cutoffWib: string;
    duckdbVersion: string;
    pythonVersion: string;
    memoryLimit: string;
    threads: number;
    dbSizeMb: number;
    rawCsvCount: number;
    rawCsvBytes: number;
    rawCsvMb: number;
    gbfsCompressedBytes: number;
    gbfsCompressedMb: number;
    timings: {
      extractSec: number;
      loadRawSec: number;
      transformSilverSec: number;
      transformGoldSec: number;
      validateSec: number;
      totalSec: number;
    };
  };
  reconciliation: {
    trips: {
      rawRows: number;
      deduplicatedRows: number;
      cleanRows: number;
      monthlyViewTotal: number;
      exactDupDropped: number;
      durationBelowMinDropped: number;
      durationAboveMaxDropped: number;
      totalDropped: number;
      missingStartStationRaw: number;
      missingEndStationRaw: number;
    };
    gbfs: {
      payloads: number;
      totalStationRows: number;
      inWindowSnapshots: number;
      outOfWindowSnapshots: number;
      inWindowRows: number;
      outOfWindowRows: number;
      inWindowObs: number;
      freshObs: number;
      staleObs: number;
      operationalObs: number;
      nonOperationalObs: number;
      allLowStockObs: number;
      allValidLowStockPct: number;
      freshOpValidObs: number;
      freshOpLowStockObs: number;
      freshOpLowStockPct: number;
      avgBikesAllValid: number;
      avgBikesFreshOp: number;
      avgCapacityFreshOp: number;
    };
    dimsAndMapping: {
      versionRows: number;
      distinctStations: number;
      changedVersions: number;
      mappedStations: number;
      unmappedStations: number;
      hourlyProfileRows: number;
      profilePeriod: string;
      breakdown: { status: string; method: string; stations: number }[];
    };
    gold: {
      stationMorningRows: number;
      stationMorningWithProfile: number;
      vTripMonthlyTotal: number;
      vTripStationActivityRows: number;
      vStationAvailabilityRows: number;
      topTripStation: {
        stationId?: string;
        station_id?: string;
        stationName?: string;
        station_name?: string;
        totalStationEvents?: number;
        total_station_events?: number;
      };
    };
    fingerprints: {
      rawPreserved: boolean;
      before: {
        raw_trip_rows: { rows: number; content_fingerprint: string };
        raw_gbfs_payloads: { rows: number; content_fingerprint: string };
      };
      after: {
        raw_trip_rows: { rows: number; content_fingerprint: string };
        raw_gbfs_payloads: { rows: number; content_fingerprint: string };
      };
    };
    crossCheck: CrossCheckItem[];
  };
  monthly: MonthlyPoint[];
  memberRideable: MemberRideableRow[];
  hourly: HourlyPoint[];
  gbfsDaily: GbfsDailyPoint[];
  topTripStations: TopTripStation[];
  morningPriorityStations: MorningPriorityStation[];
  warehouseCatalog: CatalogItem[];
  validationChecks: ValidationCheckItem[];
  sqlExcerpts: {
    bronzeStruct: string;
    silverTrips: string;
    silverScdAndMap: string;
    goldMorningMart: string;
  };
}

export const warehouseData = rawData as WarehouseSnapshot;
