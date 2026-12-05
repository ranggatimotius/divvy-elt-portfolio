"use client";

import { useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatInt } from "@/lib/format";
import { warehouseData } from "@/lib/warehouseTypes";

interface WarehousePlantProps {
  locale: Locale;
  dict: Dictionary["plant"];
}

export function WarehousePlant({ locale, dict }: WarehousePlantProps) {
  const [activeIndex, setActiveIndex] = useState(1); // Highlight Bronze STRUCT innovation or stage 0..3
  const [flowPaused, setFlowPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStage = dict.stages[activeIndex] ?? dict.stages[0];

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % dict.stages.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (index - 1 + dict.stages.length) % dict.stages.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <section id="plant" className="section-bay" aria-labelledby="plant-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-code">{dict.sectionLabel}</span>
          <h2 id="plant-heading">{dict.heading}</h2>
          <p className="section-intro">{dict.intro}</p>
        </div>

        <div className="plant-toolbar">
          <div
            className="stage-tablist"
            role="tablist"
            aria-label={dict.tablistLabel}
          >
            {dict.stages.map((st, idx) => (
              <button
                key={st.code}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`plant-tab-${idx}`}
                aria-selected={activeIndex === idx}
                aria-controls="plant-spec-panel"
                className="stage-tab"
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {st.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-btn"
            aria-pressed={flowPaused}
            onClick={() => setFlowPaused((p) => !p)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {flowPaused ? (
                <path d="M8 5v14l11-7z" />
              ) : (
                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
              )}
            </svg>
            <span>{flowPaused ? dict.resumeFlow : dict.pauseFlow}</span>
          </button>
        </div>

        <div
          className="plant-frame"
          data-flow-paused={flowPaused ? "true" : "false"}
        >
          {/* Desktop & Tablet Industrial Data Warehouse Plant Schematic */}
          <div className="plant-svg-wrap" style={{ position: "relative" }}>
            <svg
              viewBox="0 0 1120 390"
              width="100%"
              role="img"
              aria-label={dict.heading}
              style={{ display: "block", height: "auto" }}
            >
              {/* Plant Base Concrete Floor Line */}
              <line
                x1="20"
                y1="348"
                x2="1100"
                y2="348"
                stroke="var(--border-strong)"
                strokeWidth="2"
              />
              {/* Support Stanchions */}
              {[132, 394, 682, 978].map((cx) => (
                <g key={cx}>
                  <line x1={cx - 42} y1="306" x2={cx - 42} y2="348" stroke="var(--border-strong)" strokeWidth="3" />
                  <line x1={cx + 42} y1="306" x2={cx + 42} y2="348" stroke="var(--border-strong)" strokeWidth="3" />
                  <rect x={cx - 50} y="344" width="16" height="6" fill="var(--border-strong)" />
                  <rect x={cx + 34} y="344" width="16" height="6" fill="var(--border-strong)" />
                </g>
              ))}

              {/* Industrial Connecting Pipes */}
              {/* 01 Intake -> 02 Bronze */}
              <path d="M236 135 H288" stroke="var(--border-strong)" strokeWidth="10" fill="none" />
              <path
                d="M236 135 H288"
                stroke="var(--accent)"
                strokeWidth="4"
                fill="none"
                className="flow-pipe-active"
              />
              <path d="M236 225 H288" stroke="var(--border-strong)" strokeWidth="10" fill="none" />
              <path
                d="M236 225 H288"
                stroke="var(--bronze)"
                strokeWidth="4"
                fill="none"
                className="flow-pipe-active"
              />

              {/* 02 Bronze -> 03 Silver */}
              <path d="M500 135 H552" stroke="var(--border-strong)" strokeWidth="10" fill="none" />
              <path
                d="M500 135 H552"
                stroke="var(--accent)"
                strokeWidth="4"
                fill="none"
                className="flow-pipe-active"
              />
              <path d="M500 225 H552" stroke="var(--border-strong)" strokeWidth="10" fill="none" />
              <path
                d="M500 225 H552"
                stroke="var(--bronze)"
                strokeWidth="4"
                fill="none"
                className="flow-pipe-active"
              />

              {/* 03 Silver -> 04 Gold */}
              <path d="M812 175 H864" stroke="var(--border-strong)" strokeWidth="12" fill="none" />
              <path
                d="M812 175 H864"
                stroke="var(--accent)"
                strokeWidth="5"
                fill="none"
                className="flow-pipe-active"
              />

              {/* Chamber 01: Twin Intake Hoppers & SHA-256 Gate */}
              <g>
                <rect
                  x="28"
                  y="44"
                  width="208"
                  height="262"
                  rx="6"
                  fill={activeIndex === 0 ? "var(--accent-soft)" : "var(--bg)"}
                  stroke={activeIndex === 0 ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={activeIndex === 0 ? "2.5" : "1.5"}
                />
                {/* Hopper geometry */}
                <polygon
                  points="48,96 216,96 196,138 68,138"
                  fill="var(--surface)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
                <rect x="48" y="150" width="168" height="46" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
                <text x="58" y="170" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  CSV Trip Streams
                </text>
                <text x="58" y="186" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  9 files | 5,028,584 rows
                </text>

                <rect x="48" y="206" width="168" height="46" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
                <text x="58" y="226" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  GBFS .json.gz Feeds
                </text>
                <text x="58" y="242" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  4,647 snaps | 564.8 MB
                </text>

                {/* SHA-256 Valve Seal */}
                <rect x="48" y="264" width="168" height="28" rx="3" fill="var(--green-soft)" stroke="var(--green)" strokeWidth="1" />
                <text x="132" y="282" textAnchor="middle" fill="var(--green)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  SHA-256 & 29 Logs Checked
                </text>

                <text x="44" y="70" fill="var(--accent)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  {dict.svgLabels.intakeTitle}
                </text>
                <text x="44" y="86" fill="var(--ink-muted)" fontSize="11" fontFamily="var(--font-sans), sans-serif">
                  {dict.svgLabels.intakeSub}
                </text>
              </g>

              {/* Chamber 02: Bronze Raw Silos + XOR Immutability Lock */}
              <g>
                <rect
                  x="288"
                  y="44"
                  width="212"
                  height="262"
                  rx="6"
                  fill={activeIndex === 1 ? "var(--bronze-soft)" : "var(--bg)"}
                  stroke={activeIndex === 1 ? "var(--bronze)" : "var(--border-strong)"}
                  strokeWidth={activeIndex === 1 ? "2.5" : "1.5"}
                />
                {/* Silo Tank 1 */}
                <rect x="306" y="102" width="176" height="58" rx="8" fill="var(--surface)" stroke="var(--bronze)" strokeWidth="1.5" />
                <ellipse cx="394" cy="102" rx="88" ry="8" fill="var(--surface-alt)" stroke="var(--bronze)" strokeWidth="1.3" />
                <text x="318" y="128" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  raw.trip_rows
                </text>
                <text x="318" y="146" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  5,028,584 VARCHAR rows
                </text>

                {/* Silo Tank 2 */}
                <rect x="306" y="178" width="176" height="68" rx="8" fill="var(--surface)" stroke="var(--bronze)" strokeWidth="1.5" />
                <ellipse cx="394" cy="178" rx="88" ry="8" fill="var(--surface-alt)" stroke="var(--bronze)" strokeWidth="1.3" />
                <text x="318" y="206" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  raw.gbfs_payloads
                </text>
                <text x="318" y="222" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                  4,647 nested STRUCT
                </text>
                <text x="318" y="236" fill="var(--bronze)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  ~7.2 GB -&gt; ~158 MB (45x)
                </text>

                {/* XOR Seal Gauge */}
                <rect x="306" y="260" width="176" height="32" rx="3" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
                <text x="394" y="274" textAnchor="middle" fill="var(--ink)" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  BIT_XOR Bronze Seal
                </text>
                <text x="394" y="286" textAnchor="middle" fill="var(--green)" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
                  Preserved Pre/Post SQL
                </text>

                <text x="304" y="70" fill="var(--bronze)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  {dict.svgLabels.bronzeTitle}
                </text>
                <text x="304" y="86" fill="var(--ink-muted)" fontSize="11" fontFamily="var(--font-sans), sans-serif">
                  {dict.svgLabels.bronzeSub}
                </text>
              </g>

              {/* Chamber 03: Three-Stage SQL Silver Refinery + Reject Chute */}
              <g>
                <rect
                  x="552"
                  y="44"
                  width="260"
                  height="262"
                  rx="6"
                  fill={activeIndex === 2 ? "var(--accent-soft)" : "var(--bg)"}
                  stroke={activeIndex === 2 ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={activeIndex === 2 ? "2.5" : "1.5"}
                />
                {/* Refinery Unit A */}
                <rect x="570" y="100" width="224" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="582" y="122" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  core.fact_trip (01_sql)
                </text>
                <text x="582" y="140" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  4,895,598 clean (1..1440m)
                </text>

                {/* Refinery Unit B */}
                <rect x="570" y="162" width="224" height="56" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="582" y="184" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  core.fact_station_snapshot
                </text>
                <text x="582" y="202" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  UNNEST -&gt; 9,652,644 obs
                </text>

                {/* Refinery Unit C */}
                <rect x="570" y="228" width="224" height="62" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="582" y="250" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  dim_station_version + map
                </text>
                <text x="582" y="266" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                  2,166 SCD2 | 1,865 mapped
                </text>
                <text x="582" y="280" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono), monospace">
                  313,320 Chicago hr profiles
                </text>

                <text x="568" y="70" fill="var(--accent)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  {dict.svgLabels.silverTitle}
                </text>
                <text x="568" y="86" fill="var(--ink-muted)" fontSize="11" fontFamily="var(--font-sans), sans-serif">
                  {dict.svgLabels.silverSub}
                </text>
              </g>

              {/* Reject Filter Chute beneath Silver Refinery */}
              <path d="M682 306 V352" stroke="var(--bronze)" strokeWidth="2" strokeDasharray="4 3" fill="none" />
              <rect x="539" y="352" width="286" height="28" rx="4" fill="var(--bronze-soft)" stroke="var(--bronze)" strokeWidth="1" />
              <text x="682" y="370" textAnchor="middle" fill="var(--bronze)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
                {dict.svgLabels.rejectChute}
              </text>

              {/* Chamber 04: Gold Manifold & QA Verification Rack */}
              <g>
                <rect
                  x="864"
                  y="44"
                  width="228"
                  height="262"
                  rx="6"
                  fill={activeIndex === 3 ? "var(--accent-soft)" : "var(--bg)"}
                  stroke={activeIndex === 3 ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={activeIndex === 3 ? "2.5" : "1.5"}
                />
                <rect x="882" y="102" width="192" height="58" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="894" y="124" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  mart.station_morning
                </text>
                <text x="894" y="142" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  2,083 rows (1,865 profiled)
                </text>

                <rect x="882" y="170" width="192" height="54" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x="894" y="192" fill="var(--ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  5 Gold Views (mart.v_*)
                </text>
                <text x="894" y="210" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono), monospace">
                  Monthly, Hourly, Station
                </text>

                <rect x="882" y="236" width="192" height="54" rx="4" fill="var(--green-soft)" stroke="var(--green)" strokeWidth="1.5" />
                <text x="978" y="258" textAnchor="middle" fill="var(--green)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  {dict.svgLabels.qaGate}
                </text>
                <text x="978" y="276" textAnchor="middle" fill="var(--green)" fontSize="10" fontFamily="var(--font-mono), monospace">
                  divvy_elt.duckdb (1.03 GB)
                </text>

                <text x="880" y="70" fill="var(--accent)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">
                  {dict.svgLabels.goldTitle}
                </text>
                <text x="880" y="86" fill="var(--ink-muted)" fontSize="11" fontFamily="var(--font-sans), sans-serif">
                  {dict.svgLabels.goldSub}
                </text>
              </g>
            </svg>

            {/* Accessible transparent native button hotspots aligned to each chamber */}
            {[
              { left: "2.5%", width: "18.6%", stage: dict.stages[0] },
              { left: "25.7%", width: "18.9%", stage: dict.stages[1] },
              { left: "49.3%", width: "23.2%", stage: dict.stages[2] },
              { left: "77.1%", width: "20.4%", stage: dict.stages[3] },
            ].map((pos, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`${pos.stage.code}: ${pos.stage.title}`}
                onClick={() => setActiveIndex(idx)}
                style={{
                  position: "absolute",
                  left: pos.left,
                  top: "11%",
                  width: pos.width,
                  height: "68%",
                  background: "transparent",
                  border: "none",
                  borderRadius: "6px",
                }}
              />
            ))}
          </div>

          {/* Dedicated Vertical Plant Stack for Mobile Viewports (< 720px) */}
          <div className="plant-mobile-stack">
            {dict.stages.map((st, idx) => (
              <div key={st.code}>
                <button
                  type="button"
                  aria-selected={activeIndex === idx}
                  className="mobile-chamber-btn"
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="mono" style={{ fontSize: "0.78rem", color: "var(--accent)", fontWeight: 700 }}>
                    {st.code}
                  </span>
                  <strong style={{ fontSize: "0.96rem" }}>{st.title}</strong>
                  <span className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                    {st.durationLabel}
                  </span>
                </button>
                {idx < dict.stages.length - 1 && <div className="mobile-conduit" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>

        {/* Active Chamber Specification Plate */}
        <div
          id="plant-spec-panel"
          role="tabpanel"
          aria-labelledby={`plant-tab-${activeIndex}`}
          className="spec-plate"
        >
          <div>
            <span className="mono" style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)" }}>
              {activeStage.code} | {activeStage.durationLabel}
            </span>
            <h3 style={{ marginTop: "6px", marginBottom: "8px" }}>{activeStage.title}</h3>
            <p style={{ color: "var(--ink-muted)", fontSize: "0.95rem" }}>{activeStage.subtitle}</p>

            <div className="spec-meta-grid">
              <div className="spec-box">
                <div className="spec-box-label">{dict.specInputLabel}</div>
                <div className="spec-box-value">{activeStage.inputSpec}</div>
              </div>
              <div className="spec-box">
                <div className="spec-box-label">{dict.specOutputLabel}</div>
                <div className="spec-box-value">{activeStage.outputSpec}</div>
              </div>
            </div>

            <ul className="mech-list">
              {activeStage.mechanisms.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="engineering-callout">
              <span className="callout-label">{dict.specChallengeLabel}</span>
              <strong style={{ fontSize: "0.98rem" }}>{activeStage.engineeringNoteTitle}</strong>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.55 }}>{activeStage.engineeringNote}</p>
            </div>

            <div className="spec-box">
              <div className="spec-box-label">{dict.specRuntimeLabel}</div>
              <div className="meter-track" style={{ marginTop: "6px", marginBottom: "6px" }}>
                <div
                  className="meter-fill-accent"
                  style={{
                    width:
                      activeIndex === 0
                        ? "9%"
                        : activeIndex === 1
                        ? "54%"
                        : activeIndex === 2
                        ? "31%"
                        : "6%",
                  }}
                />
              </div>
              <div className="mono" style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>
                Extract 52.28s | Load Raw 320.27s | Silver 186.28s | Gold+QA 37.34s
              </div>
            </div>
          </div>
        </div>

        {/* ETL vs ELT Architectural Comparison & 5/5 Cross-Check */}
        <div className="shift-section">
          <div style={{ maxWidth: "70ch" }}>
            <h3 style={{ marginBottom: "6px" }}>{dict.shiftHeading}</h3>
            <p style={{ color: "var(--ink-muted)", fontSize: "0.94rem" }}>{dict.shiftIntro}</p>
          </div>

          <div className="table-plate">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{dict.shiftHeaders.aspect}</th>
                  <th>{dict.shiftHeaders.etlBefore}</th>
                  <th>{dict.shiftHeaders.eltNow}</th>
                </tr>
              </thead>
              <tbody>
                {dict.shiftRows.map((row) => (
                  <tr key={row.aspect}>
                    <td style={{ fontWeight: 600 }}>{row.aspect}</td>
                    <td style={{ color: "var(--ink-muted)" }}>{row.etlBefore}</td>
                    <td style={{ fontWeight: 500 }}>{row.eltNow}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "4px" }}>{dict.crossCheckHeading}</h3>
            <p style={{ color: "var(--ink-muted)", fontSize: "0.88rem", marginBottom: "12px" }}>
              {dict.crossCheckNote}
            </p>
            <div className="crosscheck-strip">
              {warehouseData.reconciliation.crossCheck.map((item) => (
                <div key={item.metric} className="crosscheck-cell">
                  <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                    {item.metric}
                  </span>
                  <strong className="num" style={{ fontSize: "1.15rem" }}>
                    {formatInt(item.eltWarehouse, locale)}
                  </strong>
                  <span className="status-badge-pass" style={{ width: "fit-content", marginTop: "2px" }}>
                    ETL == ELT MATCH
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
