---
name: figma-wireframe
description: Design and generate clean, structured Low-Fidelity (Lo-Fi) wireframes directly inside Figma using figma-console MCP. Enforces grayscale wireframe discipline, Auto Layout, X-box media placeholders, real Indonesian UI copy, judge annotations, and visual screenshot verification. Use when creating wireframes, user flows, or low-fidelity screens in Figma.
---

# Figma Low-Fidelity Wireframe Skill

Build crisp, judge-ready **Low-Fidelity (Lo-Fi) Wireframes** directly on the Figma canvas via `figma-console` MCP (`figma_execute`, `figma_get_status`, `figma_capture_screenshot`).

---

## 1. Core Lo-Fi Rules (Anti-Hi-Fi Discipline)

Wireframes exist to prove **information architecture, user flow, and interaction clarity** — never visual polish.

### Strict Grayscale Palette Only
| Role | Hex | Usage |
| :--- | :---: | :--- |
| **Canvas / Card Base** | `#FFFFFF` | Page background, cards, inputs, secondary buttons |
| **Subtle Surface / Well** | `#F4F4F5` | Sidebar well, table headers, subtle pills, placeholder fill |
| **Muted Fill / Placeholder** | `#E4E4E7` | Avatar circles, media placeholder boxes, progress tracks |
| **Hairline Border** | `#D4D4D8` | Default 1px borders on cards, dividers, panels |
| **Strong Border** | `#71717A` | Active inputs, secondary button borders, wireframe X-lines |
| **Secondary Ink** | `#52525B` | Body text, helper labels, metadata, timestamps |
| **Primary Ink / CTA Fill** | `#18181B` | Headings, active labels, primary CTA button fill (with `#FFFFFF` text) |
| **Judge Annotation Fill** | `#FEF9C3` | Optional numbered callout badges / sticky notes (`#713F12` text, `#EAB308` border) placed *outside* the screen frame |

### Hard Bans in Lo-Fi Mode
- **NO** brand colors, gradients, drop shadows, glassmorphism, blur effects, or photos inside the screen frame.
- **NO** Lorem Ipsum — always use real, concise Bahasa Indonesia product copy (e.g., `"DEC-14 · JWT + refresh token"`, `"Ruang Pribadi (M1)"`, `"Konfirmasi Keputusan"`).
- **NO** decorative icons or complex illustrations — represent avatars/images with simple rectangles or circles containing a clean diagonal `X` (`1px` `#A1A1AA` lines) and a short label (e.g., `[Avatar]`, `[3D Agent]`, `[Heatmap 4x3]`).

---

## 2. Layout, Grid & Typography Standards

- **Desktop Frame:** `1440 × 900` (app screens) or `1440 × auto` (scrollable landing wireframe).
- **Mobile Frame:** `390 × 844`.
- **Spacing Scale:** Strict `8px` grid (`8`, `12`, `16`, `24`, `32`, `48`).
- **Border Radius:** `4px` (badges/inputs), `8px` (buttons/cards), `999px` (pills/avatars).
- **Typography (always load `Inter` before setting characters):**
  - `H1 / Page Title`: `Inter Bold`, `24–32px`
  - `H2 / Section Title`: `Inter SemiBold`, `18–20px`
  - `Card Title / Nav`: `Inter SemiBold`, `14–16px`
  - `Body / Input`: `Inter Regular`, `14px`
  - `Meta / Badge`: `Inter Medium`, `12px` (never below `12px`)
- **Auto Layout First:** Use `layoutMode = "VERTICAL"` or `"HORIZONTAL"` on every container so frames stay editable by teammates in Figma.
- **Layer Naming:** `WF / <ScreenCode> - <ScreenName>` (e.g., `WF / S3 - Ruang Tim (M2)`), arranged left-to-right on canvas with `120px` horizontal gap between screens.

---

## 3. Reusable Lo-Fi Primitives (Figma Plugin API Patterns)

When writing `figma_execute` scripts, define helper functions at the top of the script:

1. **`rgb(hex)`** — converts `#RRGGBB` to Figma `{ r, g, b }` (`0..1`).
2. **`loadFonts()`** — loads `Inter` (`Regular`, `Medium`, `SemiBold`, `Bold`) once before creating text nodes.
3. **`createAutoFrame(opts)`** — creates a `FrameNode` with `layoutMode`, `itemSpacing`, `padding*`, `fills`, `strokes`, `cornerRadius`.
4. **`createText(content, size, weight, color)`** — creates a `TextNode` with `fontName` and `fills`.
5. **`createPlaceholderBox(w, h, label)`** — creates a `#E4E4E7` frame with `1px` `#A1A1AA` border, two diagonal `VectorNode` lines forming an `X`, and a centered `[label]` text tag.
6. **`createButton(label, variant)`** — `"primary"` (`#18181B` fill, `#FFFFFF` text) or `"secondary"` (`#FFFFFF` fill, `1px` `#18181B` stroke, `#18181B` text).
7. **`createPill(label)`** — `#F4F4F5` fill, `1px` `#D4D4D8` stroke, `999px` radius, `12px` `#52525B` text.
8. **`createCallout(number, text)`** — optional competition judge annotation placed beside/below the frame (`#FEF9C3` sticky card explaining key mechanics like IFC Gate, Context Passport, BKT, or Bus Factor).

---

## 4. `figma-console` MCP Execution Workflow

Follow this sequence every time:

1. **Verify Connection:** Call `figma_get_status` first. Confirm `setup.valid === true` and check `currentFileName` (never overwrite an unintended file).
2. **Inspect Target Page:** Check existing top-level frames (`figma.currentPage.children`) so new wireframes are placed cleanly to the right (or on a dedicated `"Wireframes (Lo-Fi)"` page if requested) without overlapping existing artboards.
3. **Generate via `figma_execute`:** Build 1–2 screens per `figma_execute` call (keeps scripts atomic, fast, and easy to debug). Always set `figma.viewport.scrollAndZoomIntoView([frame])` at the end.
4. **Visual QA:** Call `figma_capture_screenshot` on the newly created frame node ID and inspect it for:
   - Text clipping or overflow
   - Broken Auto Layout alignment (`FILL` vs `HUG` sizing)
   - Accidental colors or low-contrast text
   - Clear visual hierarchy & flow arrows/annotations

---

## 5. BERSAMA Wireframe Screen Map (Quick Reference)

Use this screen map when designing BERSAMA competition wireframes:

| Code | Screen | Key Lo-Fi Blocks |
| :---: | :--- | :--- |
| **S0** | Landing Page | Top nav (`BERSAMA`, 4 links, `Coba demo`), Hero H1 + 2 CTAs + Workspace preview box, Ecosystem orbit placeholder, Decision list preview + 3 research stat boxes, 4-step Weekly Cycle bento, 4 Ethics guardrail cards, Closing CTA + footer |
| **S1** | Login & Team Select | Centered auth card (`Email`, `Password`, `Masuk`), Team switcher / create / join modal |
| **S2** | Beranda Tim (Team Home) | Left sidebar (`AppSidebar`), Greeting header, Understanding donut placeholder + 3 health KPI tiles, Weekly task checklist, Active decisions progress list |
| **S3** | Ruang Tim (`M2`) | Left sidebar, Team chat stream, Decision candidate card (`PROPOSED -> CONFIRMED`), IFC Gate block banner (`M1 terisolasi`), Chat composer |
| **S4** | Ruang Pribadi (`M1`) | Left sidebar, Private chat with Personal Agent, Context Passport drawer (`PII Redaction Preview` + explicit `Bagikan ke M2` confirm button) |
| **S5** | Project Brain | Left sidebar, Bitemporal timeline bar, Filter/search toolbar, Decision record list (`DEC-14`, `DEC-12`, etc.), Right-side Decision Detail Inspector (rationale, rejected alternatives, evidence) |
| **S6** | Peta Pemahaman | Left sidebar, Bus Factor gauge (`Bus Factor: 1`), `4×N` Coverage Matrix (Member × Knowledge Component with `1 Silo` highlight), Silo Pairing suggestion panel (`10 mnt`) |
| **S7** | Explain-Back & Tutored Briefing | Left sidebar, Socratic Tutor prompt card, Text/Voice explanation input + timer, Formative feedback & mastery delta (`Tidak untuk nilai kuliah` guardrail note) |
