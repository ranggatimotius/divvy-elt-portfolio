"use client";

import { useMemo, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatCompact, formatDec, formatInt } from "@/lib/format";
import { warehouseData } from "@/lib/warehouseTypes";

interface AnalysisSectionProps {
  locale: Locale;
  dict: Dictionary["analysis"];
}

export function AnalysisSection({ locale, dict }: AnalysisSectionProps) {
  // Chart 1: Monthly state
  const [monthlyMode, setMonthlyMode] = useState<"total" | "member" | "bike">("total");
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(7); // August 2026 peak (index 7)

  // Chart 2: Hourly state
  const [hourlyMode, setHourlyMode] = useState<"weekSplit" | "riderSplit">("weekSplit");
  const [selectedHour, setSelectedHour] = useState(17); // 17:00 peak

  // Chart 3: Daily GBFS state
  const [selectedDayIdx, setSelectedDayIdx] = useState(warehouseData.gbfsDaily.length - 1);

  // Module 4: Station explorer state (includes explicit Loading, Empty, and Error states per R-27)
  const [stationMode, setStationMode] = useState<"morning" | "hubs">("morning");
  const [searchQuery, setSearchQuery] = useState("");
  const [minCapacity, setMinCapacity] = useState("all");
  const [isLoadingStations, setIsLoadingStations] = useState(false);
  const [hasErrorState, setHasErrorState] = useState(false);

  const selectedMonth = warehouseData.monthly[selectedMonthIdx] ?? warehouseData.monthly[0];
  const selectedHourRow = warehouseData.hourly[selectedHour] ?? warehouseData.hourly[0];
  const selectedDayRow = warehouseData.gbfsDaily[selectedDayIdx] ?? warehouseData.gbfsDaily[0];

  const maxMonthlyVal = useMemo(
    () => Math.max(...warehouseData.monthly.map((m) => m.total)),
    []
  );

  const maxHourlyVal = useMemo(() => {
    if (hourlyMode === "weekSplit") {
      return Math.max(...warehouseData.hourly.flatMap((h) => [h.weekday, h.weekend]));
    }
    return Math.max(...warehouseData.hourly.flatMap((h) => [h.member, h.casual]));
  }, [hourlyMode]);

  const filteredMorningStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const minCapNum = minCapacity === "all" ? 0 : Number(minCapacity);
    return warehouseData.morningPriorityStations.filter((st) => {
      const matchesName =
        q === "" ||
        st.stationName.toLowerCase().includes(q) ||
        st.stationId.toLowerCase().includes(q);
      const matchesCap = st.capacity >= minCapNum;
      return matchesName && matchesCap;
    });
  }, [searchQuery, minCapacity]);

  const filteredHubStations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return warehouseData.topTripStations.filter(
      (st) =>
        q === "" ||
        st.stationName.toLowerCase().includes(q) ||
        st.stationId.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeRowsCount =
    stationMode === "morning" ? filteredMorningStations.length : filteredHubStations.length;

  function triggerRefresh() {
    setHasErrorState(false);
    setIsLoadingStations(true);
    setTimeout(() => {
      setIsLoadingStations(false);
    }, 320);
  }

  function resetStationFilters() {
    setSearchQuery("");
    setMinCapacity("all");
    setHasErrorState(false);
  }

  // Helper for SVG polyline coordinates (24 points over plot x: 56..684, y: 210..24)
  function buildHourlyPath(key: "weekday" | "weekend" | "member" | "casual"): string {
    return warehouseData.hourly
      .map((pt, idx) => {
        const x = 56 + (idx / 23) * (684 - 56);
        const y = 210 - (pt[key] / maxHourlyVal) * (210 - 24);
        return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  }

  const gbfs = warehouseData.reconciliation.gbfs;
  const freshSharePct = (100 * gbfs.freshObs) / gbfs.inWindowObs;

  return (
    <section id="analysis" className="section-paper" aria-labelledby="analysis-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-code">{dict.sectionLabel}</span>
          <h2 id="analysis-heading">{dict.heading}</h2>
          <p className="section-intro">{dict.intro}</p>
        </div>

        <div className="analysis-stack">
          {/* PLATE 1: Full-width Monthly Demand Growth */}
          <article className="analysis-plate" aria-labelledby="monthly-chart-title">
            <div className="plate-header">
              <div className="plate-title-group">
                <h3 id="monthly-chart-title">{dict.monthly.questionTitle}</h3>
                <p className="plate-subtitle">{dict.monthly.subtitle}</p>
              </div>
              <div className="segmented-group" role="group" aria-label={dict.monthly.questionTitle}>
                {dict.monthly.modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={monthlyMode === m.id}
                    onClick={() => setMonthlyMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <svg
                viewBox="0 0 820 265"
                width="100%"
                role="img"
                aria-label={dict.monthly.questionTitle}
                style={{ display: "block", height: "auto" }}
              >
                {/* Horizontal Reference Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                  const y = 225 - step * 190;
                  const val = Math.round(step * maxMonthlyVal);
                  return (
                    <g key={step}>
                      <line
                        x1="62"
                        y1={y}
                        x2="800"
                        y2={y}
                        stroke="var(--border)"
                        strokeWidth="1"
                        strokeDasharray={step === 0 ? undefined : "3 3"}
                      />
                      <text
                        x="54"
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--ink-muted)"
                        fontSize="11"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {formatCompact(val, locale)}
                      </text>
                    </g>
                  );
                })}

                {warehouseData.monthly.map((m, idx) => {
                  const slotW = (800 - 72) / 9;
                  const barW = slotW * 0.62;
                  const x = 72 + idx * slotW + (slotW - barW) / 2;
                  const totalH = (m.total / maxMonthlyVal) * 190;
                  const isSel = idx === selectedMonthIdx;

                  const segTopKey = monthlyMode === "member" ? "casual" : "classic";
                  const segBotKey = monthlyMode === "member" ? "member" : "ebike";
                  const botH = (m[segBotKey] / maxMonthlyVal) * 190;
                  const topH = (m[segTopKey] / maxMonthlyVal) * 190;

                  return (
                    <g key={m.month}>
                      {isSel && (
                        <rect
                          x={x - 5}
                          y={26}
                          width={barW + 10}
                          height={210}
                          rx="4"
                          fill="var(--accent-soft)"
                          stroke="var(--accent)"
                          strokeWidth="1.2"
                        />
                      )}

                      {monthlyMode === "total" ? (
                        <rect
                          x={x}
                          y={225 - totalH}
                          width={barW}
                          height={totalH}
                          rx="3"
                          fill="var(--accent)"
                        />
                      ) : (
                        <>
                          <rect
                            x={x}
                            y={225 - botH}
                            width={barW}
                            height={botH}
                            fill="var(--accent)"
                          />
                          <rect
                            x={x}
                            y={225 - botH - topH}
                            width={barW}
                            height={topH}
                            fill="var(--bronze)"
                          />
                        </>
                      )}

                      <text
                        x={x + barW / 2}
                        y={246}
                        textAnchor="middle"
                        fill={isSel ? "var(--ink)" : "var(--ink-muted)"}
                        fontSize="11"
                        fontWeight={isSel ? "700" : "500"}
                        fontFamily="var(--font-mono), monospace"
                      >
                        {m.month.slice(5)}/{m.month.slice(2, 4)}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Clickable native month column overlay buttons */}
              <div
                style={{
                  position: "absolute",
                  top: "8%",
                  left: "8.8%",
                  width: "88.7%",
                  height: "84%",
                  display: "grid",
                  gridTemplateColumns: "repeat(9, minmax(0, 1fr))",
                }}
              >
                {warehouseData.monthly.map((m, idx) => (
                  <button
                    key={m.month}
                    type="button"
                    aria-label={`${m.month}: ${formatInt(m.total, locale)}`}
                    aria-pressed={idx === selectedMonthIdx}
                    onClick={() => setSelectedMonthIdx(idx)}
                    style={{
                      background: "transparent",
                      border: "none",
                      width: "100%",
                      height: "100%",
                    }}
                  />
                ))}
              </div>
            </div>

            {monthlyMode !== "total" && (
              <div style={{ display: "flex", gap: "18px", marginTop: "8px", fontSize: "0.84rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: 12, height: 12, background: "var(--accent)", display: "inline-block", borderRadius: 2 }} />
                  {monthlyMode === "member" ? dict.monthly.memberLabel : dict.monthly.ebikeLabel}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: 12, height: 12, background: "var(--bronze)", display: "inline-block", borderRadius: 2 }} />
                  {monthlyMode === "member" ? dict.monthly.casualLabel : dict.monthly.classicLabel}
                </span>
              </div>
            )}

            <div className="chart-readout" aria-live="polite" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 22px", alignItems: "center" }}>
                <span>
                  {dict.monthly.selectedMonthLabel}:{" "}
                  <strong className="mono">{selectedMonth.month}</strong>
                </span>
                <span>
                  {dict.monthly.totalTripsLabel}:{" "}
                  <strong className="num">{formatInt(selectedMonth.total, locale)}</strong>
                </span>
                <span>
                  {dict.monthly.memberLabel}:{" "}
                  <strong className="num">{formatInt(selectedMonth.member, locale)}</strong>
                </span>
                <span>
                  {dict.monthly.casualLabel}:{" "}
                  <strong className="num">{formatInt(selectedMonth.casual, locale)}</strong>
                </span>
                <span>
                  {dict.monthly.ebikeLabel}:{" "}
                  <strong className="num">{formatInt(selectedMonth.ebike, locale)}</strong>
                </span>
                <span>
                  {dict.monthly.avgDurationLabel}:{" "}
                  <strong className="num">{formatDec(selectedMonth.avgMin, locale, 2)} min</strong>
                </span>
              </div>
              <div style={{ display: "inline-flex", gap: "8px" }}>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={dict.monthly.prevMonth}
                  disabled={selectedMonthIdx === 0}
                  onClick={() => setSelectedMonthIdx((i) => Math.max(0, i - 1))}
                >
                  &lt;
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={dict.monthly.nextMonth}
                  disabled={selectedMonthIdx === warehouseData.monthly.length - 1}
                  onClick={() =>
                    setSelectedMonthIdx((i) => Math.min(warehouseData.monthly.length - 1, i + 1))
                  }
                >
                  &gt;
                </button>
              </div>
            </div>

            <div style={{ marginTop: "22px" }}>
              <h4 style={{ fontSize: "1.02rem", marginBottom: "10px" }}>{dict.monthly.mixTitle}</h4>
              <div className="table-plate">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>{dict.monthly.mixColumns.segment}</th>
                      <th>{dict.monthly.mixColumns.trips}</th>
                      <th>{dict.monthly.mixColumns.share}</th>
                      <th>{dict.monthly.mixColumns.avgMin}</th>
                      <th>{dict.monthly.mixColumns.medianMin}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {warehouseData.memberRideable.map((row) => (
                      <tr key={`${row.riderType}-${row.bikeType}`}>
                        <td className="mono" style={{ fontWeight: 600 }}>
                          {row.riderType} / {row.bikeType}
                        </td>
                        <td className="num">{formatInt(row.trips, locale)}</td>
                        <td className="num">{formatDec(row.sharePct, locale, 2)}%</td>
                        <td className="num">{formatDec(row.avgMin, locale, 2)}</td>
                        <td className="num">{formatDec(row.medMin, locale, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          {/* PLATE 2: Asymmetric 7:5 Split (24-Hour Commuter vs Leisure Rhythm) */}
          <article className="analysis-plate" aria-labelledby="hourly-chart-title">
            <div className="plate-header">
              <div className="plate-title-group">
                <h3 id="hourly-chart-title">{dict.hourly.questionTitle}</h3>
                <p className="plate-subtitle">{dict.hourly.subtitle}</p>
              </div>
              <div className="segmented-group" role="group" aria-label={dict.hourly.questionTitle}>
                {dict.hourly.modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={hourlyMode === m.id}
                    onClick={() => setHourlyMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="asymmetric-split">
              <div>
                <svg
                  viewBox="0 0 710 245"
                  width="100%"
                  role="img"
                  aria-label={dict.hourly.questionTitle}
                  style={{ display: "block", height: "auto" }}
                >
                  {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                    const y = 210 - step * (210 - 24);
                    const val = Math.round(step * maxHourlyVal);
                    return (
                      <g key={step}>
                        <line
                          x1="56"
                          y1={y}
                          x2="684"
                          y2={y}
                          stroke="var(--border)"
                          strokeWidth="1"
                          strokeDasharray={step === 0 ? undefined : "3 3"}
                        />
                        <text
                          x="48"
                          y={y + 4}
                          textAnchor="end"
                          fill="var(--ink-muted)"
                          fontSize="10.5"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {formatCompact(val, locale)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Selected hour cursor vertical line */}
                  <line
                    x1={56 + (selectedHour / 23) * (684 - 56)}
                    y1={20}
                    x2={56 + (selectedHour / 23) * (684 - 56)}
                    y2={210}
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />

                  <path
                    d={buildHourlyPath(hourlyMode === "weekSplit" ? "weekday" : "member")}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d={buildHourlyPath(hourlyMode === "weekSplit" ? "weekend" : "casual")}
                    fill="none"
                    stroke="var(--bronze)"
                    strokeWidth="2.8"
                    strokeDasharray="6 4"
                    strokeLinejoin="round"
                  />

                  {/* Highlight dots for selected hour */}
                  {(hourlyMode === "weekSplit" ? ["weekday", "weekend"] : ["member", "casual"]).map(
                    (k, idx) => {
                      const val = selectedHourRow[k as keyof typeof selectedHourRow] as number;
                      const cx = 56 + (selectedHour / 23) * (684 - 56);
                      const cy = 210 - (val / maxHourlyVal) * (210 - 24);
                      return (
                        <circle
                          key={k}
                          cx={cx}
                          cy={cy}
                          r="5"
                          fill={idx === 0 ? "var(--accent)" : "var(--bronze)"}
                          stroke="var(--surface)"
                          strokeWidth="2"
                        />
                      );
                    }
                  )}

                  {[0, 4, 8, 12, 16, 20, 23].map((hr) => {
                    const x = 56 + (hr / 23) * (684 - 56);
                    return (
                      <text
                        key={hr}
                        x={x}
                        y={232}
                        textAnchor="middle"
                        fill="var(--ink-muted)"
                        fontSize="11"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {String(hr).padStart(2, "0")}:00
                      </text>
                    );
                  })}
                </svg>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "8px", fontSize: "0.84rem" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: 16, height: 3, background: "var(--accent)", display: "inline-block" }} />
                    {hourlyMode === "weekSplit" ? dict.hourly.weekdayLabel : dict.hourly.memberLabel}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: 16, height: 3, background: "var(--bronze)", display: "inline-block" }} />
                    {hourlyMode === "weekSplit" ? dict.hourly.weekendLabel : dict.hourly.casualLabel}
                  </span>
                </div>

                {/* Accessible Hour Slider & Peak Jump Controls */}
                <div style={{ marginTop: "14px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                  <label htmlFor="hourly-slider" className="field-label" style={{ marginRight: "6px" }}>
                    {dict.hourly.selectedHourPrefix}:{" "}
                    <span className="mono">{String(selectedHour).padStart(2, "0")}:00</span>
                  </label>
                  <input
                    id="hourly-slider"
                    type="range"
                    min={0}
                    max={23}
                    value={selectedHour}
                    onChange={(e) => setSelectedHour(Number(e.target.value))}
                    style={{ flex: "1 1 160px", minHeight: "36px" }}
                  />
                  <button
                    type="button"
                    className="seg-btn"
                    onClick={() => setSelectedHour(8)}
                  >
                    {dict.hourly.jumpMorning}
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    onClick={() => setSelectedHour(17)}
                  >
                    {dict.hourly.jumpEvening}
                  </button>
                </div>

                <div className="chart-readout" aria-live="polite">
                  <span>
                    {dict.hourly.selectedHourPrefix}:{" "}
                    <strong className="mono">{String(selectedHour).padStart(2, "0")}:00</strong>
                  </span>
                  {hourlyMode === "weekSplit" ? (
                    <>
                      <span>
                        {dict.hourly.weekdayLabel}:{" "}
                        <strong className="num">{formatInt(selectedHourRow.weekday, locale)}</strong>
                      </span>
                      <span>
                        {dict.hourly.weekendLabel}:{" "}
                        <strong className="num">{formatInt(selectedHourRow.weekend, locale)}</strong>
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        {dict.hourly.memberLabel}:{" "}
                        <strong className="num">{formatInt(selectedHourRow.member, locale)}</strong>
                      </span>
                      <span>
                        {dict.hourly.casualLabel}:{" "}
                        <strong className="num">{formatInt(selectedHourRow.casual, locale)}</strong>
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="spec-box" style={{ padding: "18px" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "12px" }}>
                  {dict.hourly.interpretationHeading}
                </h4>
                <ul className="mech-list" style={{ marginTop: 0 }}>
                  {dict.hourly.interpretations.map((text, idx) => (
                    <li key={idx}>{text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* PLATE 3: Flipped 5:7 Split (GBFS Freshness-Gate Bias Audit) */}
          <article className="analysis-plate" aria-labelledby="freshness-title">
            <div className="plate-header">
              <div className="plate-title-group">
                <h3 id="freshness-title">{dict.freshness.questionTitle}</h3>
                <p className="plate-subtitle">{dict.freshness.subtitle}</p>
              </div>
            </div>

            <div className="flipped-split">
              <div className="meter-stack">
                <div className="meter-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{dict.freshness.rawValidLabel}</span>
                    <strong className="num mono" style={{ color: "var(--bronze)", fontSize: "1.15rem" }}>
                      {formatDec(gbfs.allValidLowStockPct, locale, 2)}%
                    </strong>
                  </div>
                  <div className="meter-track">
                    <div className="meter-fill-bronze" style={{ width: `${gbfs.allValidLowStockPct}%` }} />
                  </div>
                  <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>{dict.freshness.rawValidNote}</span>
                </div>

                <div className="meter-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{dict.freshness.freshOpLabel}</span>
                    <strong className="num mono" style={{ color: "var(--green)", fontSize: "1.15rem" }}>
                      {formatDec(gbfs.freshOpLowStockPct, locale, 2)}%
                    </strong>
                  </div>
                  <div className="meter-track">
                    <div className="meter-fill-green" style={{ width: `${gbfs.freshOpLowStockPct}%` }} />
                  </div>
                  <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>{dict.freshness.freshOpNote}</span>
                </div>

                <div className="meter-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{dict.freshness.staleShareLabel}</span>
                    <strong className="num mono" style={{ color: "var(--accent)", fontSize: "1.15rem" }}>
                      {formatDec(100 - freshSharePct, locale, 2)}%
                    </strong>
                  </div>
                  <div className="meter-track">
                    <div className="meter-fill-accent" style={{ width: `${100 - freshSharePct}%` }} />
                  </div>
                  <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>{dict.freshness.staleShareNote}</span>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: "1rem", marginBottom: "4px" }}>{dict.freshness.dailyTitle}</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-muted)", marginBottom: "10px" }}>
                  {dict.freshness.dailyHint}
                </p>

                <div style={{ position: "relative" }}>
                  <svg
                    viewBox="0 0 660 220"
                    width="100%"
                    role="img"
                    aria-label={dict.freshness.dailyTitle}
                    style={{ display: "block", height: "auto" }}
                  >
                    {[0, 25, 50, 75, 100].map((pct) => {
                      const y = 185 - (pct / 100) * 160;
                      return (
                        <g key={pct}>
                          <line
                            x1="44"
                            y1={y}
                            x2="646"
                            y2={y}
                            stroke="var(--border)"
                            strokeWidth="1"
                            strokeDasharray={pct === 0 ? undefined : "3 3"}
                          />
                          <text
                            x="38"
                            y={y + 4}
                            textAnchor="end"
                            fill="var(--ink-muted)"
                            fontSize="10"
                            fontFamily="var(--font-mono), monospace"
                          >
                            {pct}%
                          </text>
                        </g>
                      );
                    })}

                    {warehouseData.gbfsDaily.map((d, idx) => {
                      const slotW = (646 - 50) / warehouseData.gbfsDaily.length;
                      const barW = slotW * 0.72;
                      const x = 50 + idx * slotW + (slotW - barW) / 2;
                      const rawH = (d.allValidLowPct / 100) * 160;
                      const freshH = (d.freshOpLowPct / 100) * 160;
                      const isSel = idx === selectedDayIdx;

                      return (
                        <g key={d.dateWib}>
                          {isSel && (
                            <rect
                              x={x - 2}
                              y={20}
                              width={barW + 4}
                              height={170}
                              fill="var(--accent-soft)"
                              stroke="var(--accent)"
                              strokeWidth="1"
                            />
                          )}
                          <rect
                            x={x}
                            y={185 - rawH}
                            width={barW}
                            height={rawH}
                            fill="var(--bronze)"
                            opacity="0.42"
                          />
                          <rect
                            x={x}
                            y={185 - freshH}
                            width={barW}
                            height={freshH}
                            fill="var(--accent)"
                          />
                        </g>
                      );
                    })}

                    <text x="56" y="205" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                      2026-10-17
                    </text>
                    <text x="348" y="205" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                      2026-11-01
                    </text>
                    <text x="640" y="205" textAnchor="end" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                      2026-11-18
                    </text>
                  </svg>

                  {/* Native button overlay per day */}
                  <div
                    style={{
                      position: "absolute",
                      top: "8%",
                      left: "7.5%",
                      width: "90.3%",
                      height: "78%",
                      display: "grid",
                      gridTemplateColumns: `repeat(${warehouseData.gbfsDaily.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {warehouseData.gbfsDaily.map((d, idx) => (
                      <button
                        key={d.dateWib}
                        type="button"
                        aria-label={`${d.dateWib}: ${d.freshOpLowPct}% fresh low-stock`}
                        aria-pressed={idx === selectedDayIdx}
                        onClick={() => setSelectedDayIdx(idx)}
                        style={{
                          background: "transparent",
                          border: "none",
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="chart-readout" aria-live="polite" style={{ justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", alignItems: "center" }}>
                    <span>
                      {dict.freshness.dayLabel}: <strong className="mono">{selectedDayRow.dateWib}</strong>
                    </span>
                    <span>
                      {dict.freshness.snapshotsLabel}: <strong className="num">{formatInt(selectedDayRow.snapshots, locale)}</strong>
                    </span>
                    <span>
                      {dict.freshness.freshRateLabel}: <strong className="num">{formatDec(selectedDayRow.freshPct, locale, 2)}%</strong>
                    </span>
                    <span>
                      Unfiltered / Gated:{" "}
                      <strong className="num">
                        {formatDec(selectedDayRow.allValidLowPct, locale, 2)}% /{" "}
                        {formatDec(selectedDayRow.freshOpLowPct, locale, 2)}%
                      </strong>
                    </span>
                  </div>
                  <div style={{ display: "inline-flex", gap: "8px" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={dict.freshness.prevDay}
                      disabled={selectedDayIdx === 0}
                      onClick={() => setSelectedDayIdx((i) => Math.max(0, i - 1))}
                    >
                      &lt;
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={dict.freshness.nextDay}
                      disabled={selectedDayIdx === warehouseData.gbfsDaily.length - 1}
                      onClick={() =>
                        setSelectedDayIdx((i) =>
                          Math.min(warehouseData.gbfsDaily.length - 1, i + 1)
                        )
                      }
                    >
                      &gt;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PLATE 4: Interactive Station Explorer with Full R-27 UI States */}
          <article className="analysis-plate" aria-labelledby="station-explorer-title">
            <div className="plate-header">
              <div className="plate-title-group">
                <h3 id="station-explorer-title">{dict.stations.questionTitle}</h3>
                <p className="plate-subtitle">{dict.stations.subtitle}</p>
              </div>
              <div className="segmented-group" role="group" aria-label={dict.stations.questionTitle}>
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={stationMode === "morning"}
                  onClick={() => {
                    setStationMode("morning");
                    setHasErrorState(false);
                  }}
                >
                  {dict.stations.modeMorning}
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={stationMode === "hubs"}
                  onClick={() => {
                    setStationMode("hubs");
                    setHasErrorState(false);
                  }}
                >
                  {dict.stations.modeHubs}
                </button>
              </div>
            </div>

            <div className="explorer-controls">
              <div className="field-group">
                <label htmlFor="station-search-input" className="field-label">
                  {dict.stations.searchLabel}
                </label>
                <input
                  id="station-search-input"
                  type="search"
                  className="text-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.stations.searchPlaceholder}
                />
              </div>

              <div className="field-group">
                <label htmlFor="station-capacity-select" className="field-label">
                  {dict.stations.capacityLabel}
                </label>
                <select
                  id="station-capacity-select"
                  className="select-input"
                  value={minCapacity}
                  disabled={stationMode === "hubs"}
                  onChange={(e) => setMinCapacity(e.target.value)}
                >
                  {dict.stations.capacityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button type="button" className="btn-secondary" onClick={triggerRefresh}>
                  {dict.stations.refreshBtn}
                </button>
              </div>
            </div>

            <div aria-live="polite" style={{ marginBottom: "12px", fontSize: "0.86rem", color: "var(--ink-muted)" }}>
              {!isLoadingStations && !hasErrorState && (
                <span className="mono">
                  {dict.stations.countSummary.replace("{count}", String(activeRowsCount))}
                </span>
              )}
            </div>

            {/* State 1: Error State */}
            {hasErrorState || !Array.isArray(warehouseData.morningPriorityStations) ? (
              <div className="state-box" role="alert">
                <strong style={{ color: "var(--bronze)", fontSize: "1rem" }}>
                  {dict.stations.errorTitle}
                </strong>
                <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem", maxWidth: "60ch" }}>
                  {dict.stations.errorBody}
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setHasErrorState(false)}
                >
                  {dict.stations.restoreDataBtn}
                </button>
              </div>
            ) : isLoadingStations ? (
              /* State 2: Loading State */
              <div className="state-box" role="status" aria-live="polite">
                <strong className="mono">{dict.stations.refreshingText}</strong>
              </div>
            ) : activeRowsCount === 0 ? (
              /* State 3: Empty State */
              <div className="state-box">
                <strong style={{ fontSize: "1rem" }}>{dict.stations.emptyTitle}</strong>
                <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                  {dict.stations.emptyReason}
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={resetStationFilters}
                >
                  {dict.stations.emptyAction}
                </button>
              </div>
            ) : stationMode === "morning" ? (
              <>
                <div className="explorer-desktop-table table-plate">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>{dict.stations.columnsMorning.station}</th>
                        <th>{dict.stations.columnsMorning.capacity}</th>
                        <th>{dict.stations.columnsMorning.avgBikes}</th>
                        <th>{dict.stations.columnsMorning.lowStock}</th>
                        <th>{dict.stations.columnsMorning.histDep}</th>
                        <th>{dict.stations.columnsMorning.netFlow}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMorningStations.map((st) => (
                        <tr key={st.stationId}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{st.stationName}</div>
                            <div className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                              {st.stationId}
                            </div>
                          </td>
                          <td className="num">{st.capacity}</td>
                          <td className="num">{formatDec(st.avgBikes, locale, 2)}</td>
                          <td className="num" style={{ color: "var(--bronze)", fontWeight: 600 }}>
                            {formatDec(st.lowStockPct, locale, 2)}%
                          </td>
                          <td className="num">{formatDec(st.avgHistDep, locale, 2)}</td>
                          <td className="num">
                            {st.avgHistNetOutflow > 0 ? "+" : ""}
                            {formatDec(st.avgHistNetOutflow, locale, 2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Reflowed Mobile Cards (< 780px) */}
                <div className="explorer-mobile-cards">
                  {filteredMorningStations.map((st) => (
                    <div key={st.stationId} className="station-card-mobile">
                      <strong style={{ fontSize: "0.96rem" }}>{st.stationName}</strong>
                      <div className="station-card-stats">
                        <span>
                          {dict.stations.columnsMorning.capacity}:{" "}
                          <strong className="num">{st.capacity}</strong>
                        </span>
                        <span>
                          {dict.stations.columnsMorning.avgBikes}:{" "}
                          <strong className="num">{formatDec(st.avgBikes, locale, 2)}</strong>
                        </span>
                        <span>
                          {dict.stations.columnsMorning.lowStock}:{" "}
                          <strong className="num" style={{ color: "var(--bronze)" }}>
                            {formatDec(st.lowStockPct, locale, 2)}%
                          </strong>
                        </span>
                        <span>
                          {dict.stations.columnsMorning.histDep}:{" "}
                          <strong className="num">{formatDec(st.avgHistDep, locale, 2)}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="explorer-desktop-table table-plate">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>{dict.stations.columnsHubs.station}</th>
                        <th>{dict.stations.columnsHubs.starts}</th>
                        <th>{dict.stations.columnsHubs.ends}</th>
                        <th>{dict.stations.columnsHubs.totalEvents}</th>
                        <th>{dict.stations.columnsHubs.netFlow}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHubStations.map((st) => (
                        <tr key={st.stationId}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{st.stationName}</div>
                            <div className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                              {st.stationId}
                            </div>
                          </td>
                          <td className="num">{formatInt(st.tripsStarted, locale)}</td>
                          <td className="num">{formatInt(st.tripsEnded, locale)}</td>
                          <td className="num" style={{ fontWeight: 700, color: "var(--accent)" }}>
                            {formatInt(st.totalEvents, locale)}
                          </td>
                          <td className="num">
                            {st.netFlow > 0 ? "+" : ""}
                            {formatInt(st.netFlow, locale)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Reflowed Mobile Cards (< 780px) */}
                <div className="explorer-mobile-cards">
                  {filteredHubStations.map((st) => (
                    <div key={st.stationId} className="station-card-mobile">
                      <strong style={{ fontSize: "0.96rem" }}>{st.stationName}</strong>
                      <div className="station-card-stats">
                        <span>
                          {dict.stations.columnsHubs.totalEvents}:{" "}
                          <strong className="num" style={{ color: "var(--accent)" }}>
                            {formatInt(st.totalEvents, locale)}
                          </strong>
                        </span>
                        <span>
                          {dict.stations.columnsHubs.netFlow}:{" "}
                          <strong className="num">
                            {st.netFlow > 0 ? "+" : ""}
                            {formatInt(st.netFlow, locale)}
                          </strong>
                        </span>
                        <span>
                          {dict.stations.columnsHubs.starts}:{" "}
                          <strong className="num">{formatInt(st.tripsStarted, locale)}</strong>
                        </span>
                        <span>
                          {dict.stations.columnsHubs.ends}:{" "}
                          <strong className="num">{formatInt(st.tripsEnded, locale)}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
