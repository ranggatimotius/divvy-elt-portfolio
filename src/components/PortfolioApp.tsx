"use client";

import { useEffect, useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n";
import { SiteHeader } from "./SiteHeader";
import { WarehousePlant } from "./WarehousePlant";
import { AnalysisSection } from "./AnalysisSection";
import { OutputsAndQuality } from "./OutputsAndQuality";

const REPO_URL = "https://github.com/ranggatimotius/divvy-big-data-kelompok-1";

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("id");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("divvy_portfolio_lang");
      if (savedLang === "id" || savedLang === "en") {
        setLocale(savedLang);
        document.documentElement.lang = savedLang;
      }
      const attrTheme = document.documentElement.getAttribute("data-theme");
      if (attrTheme === "dark" || attrTheme === "light") {
        setTheme(attrTheme);
      }
    } catch {
      // Ignore storage access restriction
    }
  }, []);

  function handleLocaleChange(next: Locale) {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("divvy_portfolio_lang", next);
    } catch {
      // Ignore storage errors
    }
  }

  function handleThemeToggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("divvy_portfolio_theme", next);
    } catch {
      // Ignore storage errors
    }
  }

  const dict = dictionaries[locale];

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        {dict.skipToContent}
      </a>

      <SiteHeader
        locale={locale}
        onLocaleChange={handleLocaleChange}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        dict={dict}
      />

      <main id="main-content" tabIndex={-1}>
        {/* Editorial Split Hero (7:5) */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-heading">{dict.hero.title}</h1>
              <p className="hero-lead">{dict.hero.lead}</p>
              <div className="cta-row">
                <a href="#plant" className="btn-primary">
                  {dict.hero.ctaPrimary}
                </a>
                <a href="#analysis" className="btn-secondary">
                  {dict.hero.ctaSecondary}
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {dict.hero.ctaGithub}
                </a>
              </div>
            </div>

            <aside className="run-ledger" aria-label={dict.hero.ledgerTitle}>
              <div className="ledger-head">
                <span className="ledger-head-title">{dict.hero.ledgerTitle}</span>
                <span className="ledger-head-tag">{dict.hero.ledgerRunTag}</span>
              </div>
              <div className="ledger-list">
                {dict.hero.ledgerRows.map((row) => (
                  <div key={row.label} className="ledger-row">
                    <div className="ledger-row-top">
                      <span className="ledger-label">{row.label}</span>
                      <span className="ledger-val">{row.value}</span>
                    </div>
                    <span className="ledger-note">{row.note}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <WarehousePlant locale={locale} dict={dict.plant} />
        <AnalysisSection locale={locale} dict={dict.analysis} />
        <OutputsAndQuality
          locale={locale}
          outputsDict={dict.outputs}
          qualityDict={dict.quality}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", maxWidth: "62ch" }}>
            <strong>{dict.footer.authorLine}</strong>
            <span style={{ fontSize: "0.88rem", color: "var(--ink-muted)" }}>
              {dict.footer.summaryLine}
            </span>
          </div>
          <div className="footer-links">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              {dict.footer.repoLabel}
            </a>
            <a href="#top" className="btn-secondary">
              {dict.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
