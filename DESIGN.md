# Design Direction: Divvy ELT Data Warehouse Case Study Portfolio

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2
Mode: DURING (session override)

## Design Read
Reading this as: Editorial Data Engineering case-study portfolio for hiring managers and technical reviewers, combining warm archival data-journalism with industrial data-warehouse plant schematics (intake hoppers, raw silos, SQL refinery chambers, mart dispatch), dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Palette & Contrast Verification (WCAG AA Checked via contrast-check.py)
Core palette capped at 2 core tones + 1 deliberate accent (`#0A5C8A` in Light, `#58B8E8` in Dark), plus neutral paper/slate base and functional plant material status markers (`bronze` for Bronze Raw Silo and low-stock risk, `green` for QA pass verification).

### Light Mode (Default)
- `--bg`: `#F6F3EC` (Warm archival drafting paper background)
- `--surface`: `#FFFFFF` (Crisp chart and specification plate surface)
- `--surface-alt`: `#ECE7DC` (Recessed factory chamber bay surface)
- `--ink`: `#161A1D` (Primary ink, 15.80:1 on `--bg`)
- `--ink-muted`: `#4B525A` (Secondary copy, 7.14:1 on `--bg`, 7.91:1 on `--surface`, 6.42:1 on `--surface-alt`)
- `--border`: `#D4CEC0` (Subtle drafting divider)
- `--border-strong`: `#6E685C` (Interactive border/control edge, >= 4.48:1 against surfaces)
- `--accent`: `#0A5C8A` (Deliberate Chicago Transit Blue accent, 6.51:1 on `--bg`, 7.21:1 on `--surface`, 5.85:1 on `--surface-alt`)
- `--accent-ink`: `#FFFFFF` (7.21:1 on `--accent`)
- `--bronze`: `#9A4315` (Bronze layer & stock-risk status marker, 5.94:1 on `--bg`)
- `--green`: `#146348` (Validation pass marker, 6.52:1 on `--bg`, 7.22:1 on `--surface`)

### Dark Mode (`[data-theme="dark"]`)
- `--bg`: `#121518` (Slate technical ledger background)
- `--surface`: `#1A1F24` (Primary card/panel surface)
- `--surface-alt`: `#22282F` (Recessed plant chamber bay)
- `--ink`: `#F0EDE6` (15.67:1 on `--bg`, 12.72:1 on `--surface-alt`)
- `--ink-muted`: `#A8B0BA` (8.36:1 on `--bg`, 7.57:1 on `--surface`, 6.78:1 on `--surface-alt`)
- `--border`: `#313942`
- `--border-strong`: `#84909E` (4.58:1 on `--surface-alt`)
- `--accent`: `#58B8E8` (8.23:1 on `--bg`, 7.46:1 on `--surface`, 6.68:1 on `--surface-alt`)
- `--accent-ink`: `#0E1418` (8.34:1 on `--accent`)
- `--bronze`: `#F09A5E` (8.28:1 on `--bg`, 7.50:1 on `--surface`, 6.72:1 on `--surface-alt`)
- `--green`: `#5CD1A1` (9.68:1 on `--bg`, 8.76:1 on `--surface`, 7.85:1 on `--surface-alt`)

## R-31 Written Design Reasons
- **Color:** Warm archival drafting paper paired with Chicago transit blue references real transit engineering sheets while giving high contrast against data lines without resorting to purple-cyan neon gradients.
- **Layout & Rhythm (RHYTHM 3):** Every major section uses a distinct structure matching its content: 7:5 split hero + run ledger, interactive factory schematic bay + chamber specification plate, full-width monthly volume chart, 7:5 asymmetric commuter rhythm split, flipped 5:7 GBFS freshness discovery split, searchable station explorer with reflowed mobile cards, tabbed DuckDB warehouse catalog, and filterable 16-check QA rack.
- **Typography (`Fraunces` + `Plus Jakarta Sans` + `IBM Plex Mono`):** `Fraunces` anchors editorial section claims, `Plus Jakarta Sans` gives clean tabular readability in Indonesian and English, and `IBM Plex Mono` isolates SQL/schema identifiers and numeric readouts.
- **Radius & Shadows:** Crisp technical 2px-6px corners distinguish cards, inputs, and buttons from each other while matching drafting plates; borders establish elevation instead of uniform drop shadows.
- **Motion (MOTION 2):** Conduit dash flow in the Warehouse Plant SVG guides visual material direction from Intake through Bronze and Silver to Gold, respects `prefers-reduced-motion: reduce`, and includes an explicit Pause/Resume Flow control.
- **Icons & Badges:** Custom industrial geometry in the plant diagram replaces generic stock icons, and small badges are restricted to real verification states (`PASS`, `Bronze`, `Silver`, `Gold`).
