"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatInt } from "@/lib/format";
import { warehouseData } from "@/lib/warehouseTypes";

interface OutputsAndQualityProps {
  locale: Locale;
  outputsDict: Dictionary["outputs"];
  qualityDict: Dictionary["quality"];
}

export function OutputsAndQuality({
  locale,
  outputsDict,
  qualityDict,
}: OutputsAndQualityProps) {
  const [activeSchema, setActiveSchema] = useState<"raw" | "core" | "mart" | "ops">("core");
  const [activeSql, setActiveSql] = useState<
    "bronzeStruct" | "silverTrips" | "silverScdAndMap" | "goldMorningMart"
  >("silverTrips");
  const [activeStageFilter, setActiveStageFilter] = useState<string>("ALL");

  const schemaItems = warehouseData.warehouseCatalog.filter(
    (item) => item.schema === activeSchema
  );

  const visibleChecks =
    activeStageFilter === "ALL"
      ? warehouseData.validationChecks
      : warehouseData.validationChecks.filter((c) => c.stage === activeStageFilter);

  const fpBefore = warehouseData.reconciliation.fingerprints.before;
  const fpAfter = warehouseData.reconciliation.fingerprints.after;

  return (
    <>
      {/* SECTION 03: Warehouse Outputs, Catalog, SQL & Reconciliation */}
      <section id="outputs" className="section-bay" aria-labelledby="outputs-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-code">{outputsDict.sectionLabel}</span>
            <h2 id="outputs-heading">{outputsDict.heading}</h2>
            <p className="section-intro">{outputsDict.intro}</p>
          </div>

          <div className="segmented-group" role="group" aria-label={outputsDict.heading} style={{ marginBottom: "16px" }}>
            {outputsDict.schemaTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                className="seg-btn"
                aria-pressed={activeSchema === t.id}
                onClick={() => setActiveSchema(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="explorer-desktop-table table-plate" style={{ marginBottom: "28px" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>{outputsDict.catalogColumns.object}</th>
                  <th>{outputsDict.catalogColumns.type}</th>
                  <th>{outputsDict.catalogColumns.rows}</th>
                  <th>{outputsDict.catalogColumns.columns}</th>
                  <th>{outputsDict.catalogColumns.grain}</th>
                  <th>{outputsDict.catalogColumns.role}</th>
                </tr>
              </thead>
              <tbody>
                {schemaItems.map((item) => (
                  <tr key={item.fullName}>
                    <td className="mono" style={{ fontWeight: 700, color: "var(--accent)" }}>
                      {item.fullName}
                    </td>
                    <td className="mono" style={{ fontSize: "0.78rem" }}>{item.objectType}</td>
                    <td className="num" style={{ fontWeight: 600 }}>{formatInt(item.rows, locale)}</td>
                    <td className="num">{item.columns}</td>
                    <td className="mono" style={{ fontSize: "0.8rem" }}>{item.grain}</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      {locale === "id" ? item.idDesc : item.enDesc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Schema Cards */}
          <div className="explorer-mobile-cards" style={{ marginBottom: "28px" }}>
            {schemaItems.map((item) => (
              <div key={item.fullName} className="station-card-mobile" style={{ background: "var(--surface)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <strong className="mono" style={{ color: "var(--accent)", fontSize: "0.94rem" }}>
                    {item.fullName}
                  </strong>
                  <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                    {item.objectType}
                  </span>
                </div>
                <div className="station-card-stats">
                  <span>
                    {outputsDict.catalogColumns.rows}:{" "}
                    <strong className="num">{formatInt(item.rows, locale)}</strong>
                  </span>
                  <span>
                    {outputsDict.catalogColumns.columns}: <strong className="num">{item.columns}</strong>
                  </span>
                </div>
                <div className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                  {outputsDict.catalogColumns.grain}: {item.grain}
                </div>
                <p style={{ fontSize: "0.88rem" }}>{locale === "id" ? item.idDesc : item.enDesc}</p>
              </div>
            ))}
          </div>

          {/* SQL & Waterfall 7:5 Split */}
          <div className="outputs-grid">
            <div className="analysis-plate" style={{ padding: "20px" }}>
              <h3 style={{ fontSize: "1.15rem", marginBottom: "12px" }}>{outputsDict.sqlHeading}</h3>
              <div className="segmented-group" role="group" aria-label={outputsDict.sqlHeading} style={{ marginBottom: "12px" }}>
                {outputsDict.sqlTabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={activeSql === t.id}
                    onClick={() => setActiveSql(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <pre className="sql-pre">
                <code>{warehouseData.sqlExcerpts[activeSql]}</code>
              </pre>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div className="analysis-plate" style={{ padding: "20px" }}>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "12px" }}>{outputsDict.waterfallHeading}</h3>
                <div className="waterfall-list">
                  {outputsDict.waterfallSteps.map((step, idx) => (
                    <div key={idx} className="waterfall-item" style={{ background: "var(--bg)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                        <strong className="num mono" style={{ fontSize: "1.08rem", color: "var(--accent)" }}>
                          {formatInt(step.total, locale)}
                        </strong>
                        <span className="mono" style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--bronze)" }}>
                          {step.delta}
                        </span>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{step.label}</div>
                      <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>{step.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="analysis-plate" style={{ padding: "20px" }}>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "8px" }}>{outputsDict.mappingHeading}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--ink-muted)", marginBottom: "12px" }}>
                  {outputsDict.mappingNote}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {warehouseData.reconciliation.dimsAndMapping.breakdown.map((b) => (
                    <div
                      key={`${b.status}-${b.method}`}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "8px 10px",
                        borderRadius: "4px",
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        fontSize: "0.86rem",
                      }}
                    >
                      <span className="mono">{b.method} ({b.status})</span>
                      <strong className="num">{formatInt(b.stations, locale)}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: Quality Checks & Cryptographic Bronze Proof */}
      <section id="quality" className="section-paper" aria-labelledby="quality-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-code">{qualityDict.sectionLabel}</span>
            <h2 id="quality-heading">{qualityDict.heading}</h2>
            <p className="section-intro">{qualityDict.intro}</p>
          </div>

          <div className="segmented-group" role="group" aria-label={qualityDict.filterLabel}>
            {qualityDict.filterStages.map((st) => (
              <button
                key={st.id}
                type="button"
                className="seg-btn"
                aria-pressed={activeStageFilter === st.id}
                onClick={() => setActiveStageFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="checks-grid">
            {visibleChecks.map((chk) => (
              <div key={chk.check} className="check-card">
                <div className="check-top">
                  <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                    {chk.stage}
                  </span>
                  <span className="status-badge-pass">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {chk.passed ? qualityDict.statusPass : qualityDict.statusFail}
                  </span>
                </div>
                <strong className="mono" style={{ fontSize: "0.86rem", wordBreak: "break-word" }}>
                  {chk.check}
                </strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
                  {locale === "id" ? chk.idNote : chk.enNote}
                </p>
                <div className="mono" style={{ fontSize: "0.76rem", background: "var(--bg)", padding: "8px", borderRadius: "3px", border: "1px solid var(--border)", overflowWrap: "anywhere" }}>
                  <div>
                    {qualityDict.actualPrefix}: <strong>{chk.actual}</strong>
                  </div>
                  <div>
                    {qualityDict.expectedPrefix}: {chk.expected}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="analysis-plate" style={{ marginTop: "28px" }}>
            <h3 style={{ fontSize: "1.15rem", marginBottom: "6px" }}>{qualityDict.xorHeading}</h3>
            <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)" }}>{qualityDict.xorBody}</p>
            <div className="xor-proof-grid">
              <div className="spec-box">
                <div className="spec-box-label">{qualityDict.xorBeforeLabel}</div>
                <div className="mono" style={{ fontSize: "0.82rem", marginTop: "6px" }}>
                  <div>raw.trip_rows ({formatInt(fpBefore.raw_trip_rows.rows, locale)}): {fpBefore.raw_trip_rows.content_fingerprint}</div>
                  <div style={{ marginTop: "4px" }}>raw.gbfs_payloads ({formatInt(fpBefore.raw_gbfs_payloads.rows, locale)}): {fpBefore.raw_gbfs_payloads.content_fingerprint}</div>
                </div>
              </div>
              <div className="spec-box" style={{ borderColor: "var(--green)" }}>
                <div className="spec-box-label" style={{ color: "var(--green)" }}>
                  {qualityDict.xorAfterLabel}
                </div>
                <div className="mono" style={{ fontSize: "0.82rem", marginTop: "6px" }}>
                  <div>raw.trip_rows ({formatInt(fpAfter.raw_trip_rows.rows, locale)}): {fpAfter.raw_trip_rows.content_fingerprint}</div>
                  <div style={{ marginTop: "4px" }}>raw.gbfs_payloads ({formatInt(fpAfter.raw_gbfs_payloads.rows, locale)}): {fpAfter.raw_gbfs_payloads.content_fingerprint}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
