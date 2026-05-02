# IBERO MAP Design System

## Overview

**Product:** Sistema web para la automatización del proceso MAP (Modelo de Autoevaluación de Programas)  
**Institution:** Corporación Universitaria Iberoamericana (IBERO)  
**Domain:** automatizacion.com (development)  
**Stack:** PHP + MySQL + Materialize CSS + PDO  

This design system documents the visual language, components, and UI patterns for the MAP Automation System — a web application that helps IBERO automate the creation of the 100–200 page self-evaluation report required by the Colombian Ministry of Education (Ministerio de Educación Nacional) every 7 years per academic program.

### Sources
- **Primary source:** Detailed product and architecture brief (no Figma or live codebase attached)
- **Framework:** Materialize CSS 1.0.0 (CDN-based)
- **Icons:** Google Material Icons (icon font, CDN)
- **Fonts:** Montserrat (already in use in role headers), sourced from Google Fonts

---

## Product Context

The system manages 4 user roles, each with a dedicated dashboard:

| Role | Spanish | Scope |
|------|---------|-------|
| Quality Assurance Leader | Líder de Aseguramiento | Full platform admin, global oversight |
| Dean | Decano | Faculty-level monitoring and reports |
| Program Director | Director de Programa | Operational management of one program |
| Professor | Docente | Evidence upload and descriptor entry |

### Core Domain Objects
- **12 Factors** (Acuerdo 01 de 2025) — top-level evaluation criteria
- **41 Characteristics** — sub-criteria under each factor
- **3 Report Types:** Accreditation, Renewal, Self-evaluation
- **Cuadro Maestro** — the master Excel report in official format IP-FT-27 V04

---

## CONTENT FUNDAMENTALS

### Tone & Voice
- **Institutional and professional**, but not cold — the system serves academics, directors, and faculty leaders
- **Spanish throughout** (Colombian Spanish) — all UI copy, labels, and status messages
- **Direct and task-oriented:** "Diligenciar," "Ver detalle," "Generar informe" — verb-first CTAs
- **Formal "usted" implied** in the system context, though UI copy uses neutral imperative ("Iniciar sesión", not "Inicia sesión" or "Inicie sesión")
- **No emoji** — the system is formal and institutional
- **Sentence case for labels, Title Case for navigation items and section headers**
- **Numbers are Spanish-formatted** (periods as thousands separators, commas as decimal)

### Copy Examples
- Hero: *"Automatización del Proceso MAP — Diligencia el informe de autoevaluación de tu programa en menos tiempo y con menos errores."*
- CTA: *"Iniciar sesión →"*
- Status: *"En progreso"*, *"Completado"*, *"Pendiente"*, *"No iniciado"*
- Feature: *"El sistema detecta el 80% de contenido compartido entre programas de la misma facultad"*

### Casing Rules
- Section headers: Title Case in Spanish ("Roles del Sistema", "¿Qué hace el sistema?")
- Buttons: Sentence case ("Iniciar sesión", "Ver detalle", "Nuevo programa")
- Status chips: Capitalized first word ("En progreso", "No iniciado")
- Table headers: Title Case ("Tipo Informe", "Estado", "Avance")

---

## VISUAL FOUNDATIONS

### Color System
The system uses **Materialize CSS color utilities** as its foundation. Core palette:

| Token | Materialize class | Hex (approx) | Usage |
|-------|-------------------|--------------|-------|
| `--color-primary` | `indigo darken-4` | `#1a237e` | Navbar, primary buttons, main brand |
| `--color-primary-light` | `light-blue accent-3` | `#29b6f6` | Navbar highlights, accents |
| `--color-role-chip` | `blue darken-4` | `#0d47a1` | Role chips on dashboards |
| `--color-success` | `green` | `#4caf50` | Completed status, success alerts |
| `--color-warning` | `orange` | `#ff9800` | In-progress status |
| `--color-neutral` | `grey` | `#9e9e9e` | Pending/not-started status |
| `--color-error` | `red` | `#f44336` | Error states, critical alerts |
| `--color-bg` | `grey lighten-5` | `#fafafa` | Page backgrounds |
| `--color-surface` | `white` | `#ffffff` | Cards, panels |

### Typography
- **Primary Font:** Montserrat (Google Fonts) — used across all role views
- **Fallback:** `'Helvetica Neue', Helvetica, Arial, sans-serif` (Materialize default)
- **No serif or monospace** fonts in the UI
- **Scale:** Materialize default scale (h1–h6 + body)

### Backgrounds
- **Page background:** Light grey (`grey lighten-5` / `#fafafa`) — never pure white for page BG
- **Cards:** White with Materialize box-shadow (`z-depth-1`)
- **Navbar:** `indigo darken-4` solid — no gradients on nav
- **Landing hero:** Could use a subtle indigo-to-blue gradient or a solid dark navy
- **No full-bleed photography** — institutional, data-focused product
- **No hand-drawn illustrations or patterns** — clean flat UI

### Spacing & Layout
- Materialize 12-column grid system
- Standard container: `class="container"` (max-width ~1280px)
- Card padding: 24px (Materialize default)
- Section spacing: 40–60px vertical padding between sections
- Navbar height: 64px (Materialize default)

### Cards
- White background, `z-depth-1` shadow (Materialize)
- `border-radius: 4px` (Materialize default — subtle rounding)
- Hover: `z-depth-2` (slightly lifted shadow)
- No colored left-border accent style

### Animation & Transitions
- Materialize defaults: subtle transitions on hover (box-shadow lift)
- SweetAlert2 for modal alerts — fade in/out
- Materialize accordion (collapsible) for factor lists — slide open/close
- No custom keyframe animations

### Hover States
- Buttons: Materialize default (slightly darker shade via Ripple effect)
- Cards: shadow deepens (`z-depth-1` → `z-depth-2`)
- Table rows: light grey highlight

### Borders
- Minimal — table borders via `striped` class
- Dividers: `<div class="divider">` (1px `#e0e0e0`)
- No card border outlines — shadow-only elevation

### Transparency & Blur
- Not used in this system — all surfaces are opaque

### Corner Radii
- `4px` default (Materialize) for cards and buttons
- Chips: fully rounded (`border-radius: 9999px`)
- Progress bars: fully rounded

### Status System (Semantic Colors)
- 🟢 Completado → `green white-text`
- 🟡 En progreso → `orange white-text`
- ⚪ Pendiente → `grey lighten-1`
- 🔵 No iniciado → `blue-grey lighten-3`

---

## ICONOGRAPHY

**System:** Google Material Icons (icon font via CDN)  
**Usage:** `<i class="material-icons">icon_name</i>`  
**Style:** Filled/solid (default Material Icons style — not outlined or sharp)  
**Size:** Inherits from context; explicit sizing via CSS `font-size`

### Key Icons Used
| Context | Icon name |
|---------|-----------|
| Forms / MAP filling | `assignment` |
| Content reuse | `content_copy` |
| Excel generation | `file_download` |
| Quality Assurance Leader | `admin_panel_settings` |
| Dean | `school` |
| Program Director | `manage_accounts` |
| Professor | `person` |
| Dashboard | `dashboard` |
| Programs table | `list` |
| Progress/stats | `bar_chart` |
| New item | `add` |
| View detail | `visibility` |
| Edit | `edit` |
| Logout | `exit_to_app` |
| Success | `check_circle` |
| Warning | `warning` |
| Error | `error` |
| Factor accordion | `expand_more` |

No custom SVG icons, no emoji, no PNG icon sprites. All icons sourced from Google Material Icons CDN.

---

## FILES IN THIS DESIGN SYSTEM

| File/Folder | Description |
|-------------|-------------|
| `README.md` | This file — full design system documentation |
| `SKILL.md` | Agent skill definition for use with Claude Code |
| `colors_and_type.css` | CSS custom properties for colors, type, spacing |
| `assets/` | Logos, brand assets |
| `fonts/` | Web fonts note (Montserrat loaded via Google Fonts CDN) |
| `preview/` | HTML preview cards for the Design System tab |
| `ui_kits/map_web/` | UI Kit for the MAP web system (index.html + JSX components) |

---

## UI KITS

| Kit | Path | Description |
|-----|------|-------------|
| MAP Web System | `ui_kits/map_web/index.html` | Interactive prototype of all 4 role dashboards + landing + login |
