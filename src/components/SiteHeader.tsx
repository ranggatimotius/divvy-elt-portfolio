"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface SiteHeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  theme: "light" | "dark";
  onThemeToggle: () => void;
  dict: Dictionary;
}

const REPO_URL = "https://github.com/ranggatimotius/divvy-big-data-kelompok-1";

export function SiteHeader({
  locale,
  onLocaleChange,
  theme,
  onThemeToggle,
  dict,
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drawerOpen || !drawerRef.current) return;

    const drawerEl = drawerRef.current;
    const focusables = drawerEl.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setDrawerOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || focusables.length === 0) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  function closeDrawer() {
    setDrawerOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link">
          <span className="brand-title">{dict.brandTitle}</span>
          <span className="brand-sub">{dict.brandAuthor}</span>
        </a>

        <nav className="desktop-nav" aria-label={dict.nav.menuHeading}>
          <a href="#plant" className="nav-link">
            {dict.nav.plant}
          </a>
          <a href="#analysis" className="nav-link">
            {dict.nav.analysis}
          </a>
          <a href="#outputs" className="nav-link">
            {dict.nav.outputs}
          </a>
          <a href="#quality" className="nav-link">
            {dict.nav.quality}
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            {dict.nav.repoLink}
          </a>
        </nav>

        <div className="header-controls">
          <div
            className="lang-switch"
            role="group"
            aria-label={dict.nav.langGroupLabel}
          >
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "id"}
              onClick={() => onLocaleChange("id")}
            >
              ID
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "en"}
              onClick={() => onLocaleChange("en")}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onThemeToggle}
            aria-label={theme === "light" ? dict.nav.themeToDark : dict.nav.themeToLight}
            aria-pressed={theme === "dark"}
          >
            {theme === "light" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
            <span className="mono theme-text-label" style={{ fontSize: "0.78rem" }}>
              {theme === "light" ? "Dark" : "Light"}
            </span>
          </button>

          <button
            ref={triggerRef}
            type="button"
            className="icon-btn mobile-menu-trigger"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>{dict.nav.menuOpen}</span>
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.menuHeading}
          >
            <div className="mobile-drawer-header">
              <strong style={{ fontSize: "1rem" }}>{dict.nav.menuHeading}</strong>
              <button type="button" className="icon-btn" onClick={closeDrawer}>
                {dict.nav.menuClose}
              </button>
            </div>
            <nav className="mobile-nav-list" aria-label={dict.nav.menuHeading}>
              <a href="#plant" className="mobile-nav-link" onClick={closeDrawer}>
                {dict.nav.plant}
              </a>
              <a href="#analysis" className="mobile-nav-link" onClick={closeDrawer}>
                {dict.nav.analysis}
              </a>
              <a href="#outputs" className="mobile-nav-link" onClick={closeDrawer}>
                {dict.nav.outputs}
              </a>
              <a href="#quality" className="mobile-nav-link" onClick={closeDrawer}>
                {dict.nav.quality}
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-link"
                onClick={closeDrawer}
              >
                {dict.nav.repoLink}
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
