---
name: ibero-map-design
description: Use this skill to generate well-branded interfaces and assets for the IBERO MAP System (Sistema de Automatización del Proceso MAP — Corporación Universitaria Iberoamericana). Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping or production work on the MAP web platform.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Key Design Decisions

- **Framework:** Materialize CSS 1.0.0 (CDN) — use Materialize utility classes for color, grid, and components
- **Font:** Montserrat (Google Fonts) — `font-family: 'Montserrat', sans-serif;`
- **Icons:** Google Material Icons (CDN icon font) — `<i class="material-icons">icon_name</i>`
- **Primary color:** `#1a237e` (indigo darken-4) — navbars, buttons, headings
- **Accent color:** `#29b6f6` (light-blue accent-3) — highlights, export button
- **Background:** `#fafafa` — never pure white for page backgrounds
- **Cards:** white + z-depth-1 shadow (4px border-radius)
- **Status colors:** green (#43a047) = Completado, orange (#fb8c00) = En progreso, grey (#e0e0e0) = Pendiente, blue-grey (#b0bec5) = No iniciado, red (#e53935) = Error
- **No emoji, no gradient backgrounds on cards, no left-border accent cards**
- **All copy in Colombian Spanish, formal institutional tone**
- **Verb-first CTAs:** "Iniciar sesión", "Diligenciar", "Ver detalle", "Generar informe"

## Role Colors
- Líder de Aseguramiento: `#1a237e`
- Decano: `#006064`
- Director de Programa: `#004d40`
- Docente: `#37474f`

## File Index
- `README.md` — Full design system documentation
- `colors_and_type.css` — All CSS custom properties (import this for any project)
- `assets/ibero-logo.svg` — Full wordmark logo
- `assets/ibero-mark.svg` — Icon/emblem only
- `ui_kits/map_web/index.html` — Interactive prototype (Landing → Login → 4 role dashboards)
- `ui_kits/map_web/Shared.jsx` — NavBar, StatusChip, RoleChip, StatCard, Card, Btn, etc.
- `ui_kits/map_web/LandingView.jsx` — Public landing page
- `ui_kits/map_web/LoginView.jsx` — Login screen with role quick-select
- `ui_kits/map_web/LiderDashboard.jsx` — Líder de Aseguramiento dashboard
- `ui_kits/map_web/DecanoDashboard.jsx` — Decano dashboard with bar chart
- `ui_kits/map_web/DirectorDashboard.jsx` — Director dashboard with 12-factor accordion
- `ui_kits/map_web/DocenteDashboard.jsx` — Docente dashboard with evidence form
- `preview/` — Individual HTML component cards for design system review
