# PRODUCT QUALITY CHECK — Google AI Studio Build Mode Master Prompt

## BUILD A BRAND-NEW WEBSITE FROM ZERO

You are building a completely new frontend application from an empty project workspace. There is **no existing frontend, no existing UI, no existing Claude Artifact, no starter dashboard, and no components to redesign**. Do not assume that any frontend files or pages already exist.

Create the entire PRODUCT QUALITY CHECK website from scratch, including its visual design, application structure, routes, reusable components, animations, responsive layouts, demo interactions and sample data.

The target is an AI-assisted, approximately **10-hour frontend build**. Deliver a complete, polished and navigable frontend prototype. Do not spend the entire build time on the landing page; all key application screens must be included.

## IMPORTANT: HOW TO EXECUTE THIS IN GOOGLE AI STUDIO

Use **Build Mode → Create a new web app** and paste this entire document as the initial build prompt. Start from the blank workspace. There is no existing frontend to import or redesign. Create the actual application in the Build workspace and show it in Preview. Do not use Prompt/Chat-only mode to merely describe the solution. Do not choose an Android app.

Google AI Studio may offer full-stack features by default; explicitly follow Section 2 and Section 10 below to keep this project frontend-only. Do not enable Gemini, Firebase, database, authentication or server integrations.

---

# 1. PROJECT IDENTITY AND PURPOSE

**Website name:** PRODUCT QUALITY CHECK  
**Target customer:** Hardware manufacturing companies and industrial quality-control teams.  
**Product category:** Industrial machine-vision and dimensional quality-inspection software.

### Product purpose

PRODUCT QUALITY CHECK checks machined or sheet-metal parts against engineering drawings using ordinary top-down photographs.

When a drawing is available, the inspection workflow:
1. Reads the engineering drawing and extracts relevant features and dimensions.
2. Finds the physical part in the photograph.
3. Identifies which drawing corresponds to the photographed part.
4. Aligns the drawing with the photograph using rotation, scale, mirroring for the opposite face and perspective correction for angled shots.
5. Checks each drawing feature at its expected location.
6. Reports whether the feature is found, missing, dimensionally within tolerance, or deviating.
7. Produces an annotated image for each photograph, CSV, JSON and an inspection summary.

The software also supports **inspection without an engineering drawing**. In that mode it measures visible geometry such as outlines, holes, hole patterns, notches, rings and openings. Results are expressed in pixels, or in millimetres when the user supplies one known reference size.

The website must explain and demonstrate both modes clearly.

---

# 2. CRITICAL SCOPE: FRONTEND ONLY — NO BACKEND WORK

The Python backend and inspection pipeline already exist and will be integrated later by another developer.

Existing backend repository (for protection/reference only):
`https://github.com/DevTeam-SVCE/PRODUCT_QUALITY_CHECK`

**Do not open, clone, import, edit, connect to, or push anything into this repository.** Build this frontend as a completely separate project/workspace.

Strictly do not:
- Create or modify Python files.
- Modify the existing inspection algorithms or pipeline.
- Modify backend configuration, database, existing files or inspection outputs.
- Create a database or backend service.
- Add API calls, Axios requests, API routes, server actions, webhooks or environment variables for backend connectivity.
- Invent API endpoints or pretend a real inspection has run.
- Connect to the real camera server or backend.

Use realistic **frontend mock data** and local client-side interactions. The processing screen, camera screen, login and reports are demonstrations only. Clearly label simulated inspection results as **Demo data** or **Illustrative result** so nobody mistakes them for genuine backend output.

Keep the frontend architecture clean and integration-friendly. Use typed mock-data objects and a clear separation between UI components and mock data so the future integration developer can replace mock data with real backend data later.

---

# 3. VISUAL DIRECTION

Create a premium, distinctive industrial technology website. It should feel like sophisticated precision engineering, industrial automation and high-end hardware software—not a generic SaaS template and not a plain admin dashboard.

The visual identity should communicate:
- Precision
- Reliability
- Engineering intelligence
- Measurement confidence
- Industrial professionalism

Use a clean light theme, restrained teal accents, graphite typography, metallic surfaces, precise grid lines and carefully composed technical annotations. The main experience should feel elegant and spacious, with strong contrast and excellent readability.

Do not make every section a white card. Use varied layouts: full-width editorial sections, split-screen compositions, dark graphite hero artwork where appropriate, technical grids, large product imagery/3D scenes, diagrams, tables and clean dashboard panels.

---

# 4. EXACT LIGHT-THEME COLOUR SYSTEM

Follow the supplied **INDUSTRIAL PRECISION / LIGHT THEME** palette:

| Role | Hex | Use |
|---|---|---|
| Main background | `#F2F5F7` | Main page/app canvas |
| Card surface | `#FFFFFF` | Cards, panels, modals |
| Secondary surface | `#E9EFF2` | Inputs, secondary panels |
| Primary teal | `#087E8B` | Primary actions, links, selected states |
| Primary hover | `#066875` | Button hover/pressed |
| Main heading | `#17232D` | Headings and important text |
| Body text | `#455563` | Paragraphs and descriptions |
| Secondary text | `#647586` | Labels, hints, metadata |
| Border | `#DCE3E8` | Dividers, outlines, card edges |
| Disabled | `#AAB6C0` | Disabled controls |
| Metallic silver | `#B8C2CC` | Hardware/technical accents |
| Steel grey | `#8495A5` | Secondary technical graphics |
| Teal highlight | `#35D0BE` | Restrained highlights |
| Success | `#16A36A` | Positive feedback |
| Warning | `#E5A12A` | Attention/warning feedback |
| Error | `#DC5454` | Critical/error feedback |
| Information | `#3985D6` | Informational feedback |

Use the brand's light theme throughout. Do not build a theme toggle or a complete dark theme in this first version. A graphite/dark background is allowed inside selected hero artwork or technical visual sections, as the palette guide permits, but the application interface itself remains light.

### Inspection status colours

Keep the five inspection statuses visually distinct and always show the written label or an icon—not colour alone:
- **OK:** green (`#16A36A`).
- **DETECTED:** yellow-green (use an accessible yellow-green such as `#A3B832`).
- **DEVIATES:** red (`#DC5454`).
- **MISSING:** magenta (use an accessible magenta such as `#C0448A`).
- **NOT MEASURED:** grey (`#8495A5`).

Do not confuse the general warning colour with the DETECTED inspection category.

---

# 5. MANDATORY REAL 3D AND ANIMATION EXPERIENCE

3D and animation are essential product differentiators, not optional decoration. Build genuine 3D geometry or use a real 3D model. **Do not replace the main 3D experiences with a static image, a CSS-only spinning picture, or a generic stock photograph.**

Recommended libraries:
- Three.js
- React Three Fiber
- `@react-three/drei`
- GSAP and ScrollTrigger
- Framer Motion

### A. Hero: continuously rotating machined component

Create a large 3D precision-machined circular flange as the hero centrepiece. It should have a central bore, evenly spaced bolt holes and recognisable machined-metal surfaces.

Requirements:
- Continuous, smooth, slow 360-degree rotation.
- Real 3D geometry with a visibly open central bore and bolt holes.
- Brushed aluminium/titanium/steel material treatment.
- Realistic studio lighting, metallic highlights, soft shadows and depth.
- Restrained teal rim lighting or accent illumination.
- Subtle mouse-responsive parallax/rotation.
- Technical callouts for the central bore, bolt holes, outer rim and dimensions.
- The model should be large and visually dominant, not a tiny decorative object.
- Provide a graceful loading fallback and a simpler mobile version.

Build the flange using Three.js geometry if no appropriate asset is available. A ring-shaped extruded shape with holes or another genuinely hollow mesh approach is preferable to a solid cylinder with painted circles.

### B. Scroll-controlled exploded-view section

Create a dedicated section where the same component is presented as an exploded assembly. As the user scrolls:
1. The component rotates into a technical viewing angle.
2. The camera moves closer.
3. Component layers/rings/fastener elements separate along clear axes.
4. Technical labels and leader lines appear.
5. Short descriptions appear next to the corresponding part.
6. The assembly re-forms as the section ends.

Use GSAP ScrollTrigger to coordinate the progress. Keep the motion smooth and make the technical labels readable.

### C. Drawing-to-photo alignment demonstration

Create a visual demonstration in which a clean engineering drawing transitions into an aligned hardware photograph. Animate:
- Drawing fade/slide into view.
- Rotation and scale correction.
- Mirroring for the other face.
- Perspective correction for an angled shot.
- Drawing/photo overlay alignment.
- Feature markers snapping to expected positions.

This is an explanatory frontend animation only; do not claim it is running the real inspection algorithm.

### D. Inspection scanning demonstration

Create a high-quality machine-vision scanning visual over the 3D part or a technical part image:
- A teal scanning line sweeps across the component.
- Outline edges illuminate.
- Hole centres and expected feature locations receive markers.
- Measurement labels animate into view.
- Status chips reveal sequentially.
- A final sample inspection verdict appears.

### E. Supporting motion

Also include restrained, purposeful:
- Section reveal animations.
- Staggered typography.
- Smooth page transitions.
- Animated counters and charts.
- Hover depth and button feedback.
- Technical grid/line movement.
- Small floating measurement annotations.
- Modal and drawer transitions.
- Progress/loading states.

Respect `prefers-reduced-motion`. Avoid excessive particle effects, distracting loops or animations that interfere with reading and data entry. Keep performance practical, especially on mobile.

---

# 6. COMPLETE WEBSITE PAGES AND USER JOURNEY

Build all the pages below from scratch. Use a consistent public-site navigation and a separate authenticated-style application shell for the dashboard pages. Every visible navigation item and button must have a meaningful frontend action.

## PAGE 1 — PUBLIC LANDING PAGE

### Navigation
- PRODUCT QUALITY CHECK wordmark/logo.
- Home.
- Features.
- How It Works.
- Technology.
- About.
- Language selector.
- Login.
- Get Started.

### Hero
- Large rotating 3D machined flange.
- Main heading: **“Precision You Can See. Quality You Can Trust.”**
- Concise description explaining photograph-based hardware inspection against engineering drawings.
- Primary CTA: **Start Inspection**.
- Secondary CTA: **Explore the Technology**.
- Small technical callouts around the 3D part.

### Other landing-page sections
1. **The inspection challenge:** explain why manual part verification can be slow, repetitive and difficult to standardise. Do not invent quantified savings or performance claims.
2. **Two inspection modes:** drawing-based inspection and drawing-free measurement.
3. **Hardware explorer:** the scroll-controlled exploded 3D component section with callouts for outline, bore, bolt holes, rings, slots and openings.
4. **How it works:** present the actual six-stage pipeline (defined in section 7 below).
5. **Feature detection:** explain holes, openings/windows, pins/bosses, outlines, pockets, rings, bolt circles, notches and patterns where applicable.
6. **Inspection statuses:** explain all five categories with their correct meanings.
7. **Tolerance and measurement confidence:** introduce dimensional tolerance, detection tolerance, uncertainty and the guard-band principle in clear language.
8. **Reports and outputs:** explain annotated image, CSV, JSON and summary.
9. **Final CTA:** “Bring Precision Into Every Inspection.”
10. **Footer:** product links, language selector, about and contact placeholders. Do not invent real contact details.

## PAGE 2 — LOGIN

Design a polished login screen consistent with the industrial brand. Include:
- Work email.
- Password.
- Show/hide password.
- Remember me.
- Forgot password.
- Login button.
- Link to create an account.
- Validation and clear inline error states.

This is a demo-only frontend flow. The demo login button may enter the dashboard using a clearly labelled demo session. Do not add real authentication or a third-party sign-in integration.

## PAGE 3 — SIGNUP

Include:
- Full name.
- Company name.
- Work email.
- Password.
- Confirm password.
- Terms acknowledgement.
- Create account.
- Client-side validation and demo success state.

Do not persist real credentials or send them anywhere.

## PAGE 4 — APPLICATION DASHBOARD

Create a high-quality industrial inspection workspace with a collapsible sidebar and clear top navigation.

Sidebar items:
- Overview.
- New Inspection.
- Camera Inspection.
- Drawing Library.
- Inspection History.
- Analysis.
- Reports.
- Settings.

Dashboard content:
- Welcome message and quick actions.
- Total inspections.
- PERFECT results.
- NOT CONFIRMED results.
- MISMATCH results.
- Demo pass/verification rate (clearly based on sample data).
- Recent inspection activity.
- Inspection trend chart.
- Verdict/status distribution.
- Recent reports.
- Quick links to Drawing-based Inspection and Drawing-free Measurement.

Use realistic, internally consistent sample data. Do not invent customer production statistics or claims.

## PAGE 5 — NEW INSPECTION

Present two clear pathways:

**A. Drawing-based inspection**
- Upload/select a part photograph.
- Upload/select an engineering drawing.
- Show supported drawing/photo file guidance in the UI without claiming formats that have not been specified by the user.
- Image previews, filenames, file sizes, remove/replace controls.
- Drag-and-drop interaction.

**B. Drawing-free measurement**
- Upload/select a part photograph.
- Optionally enter one known reference dimension in mm.
- Show that without a known reference size the interface displays pixel measurements; with a reference size it can display estimated mm measurements.

Use browser-local file previews only. Do not upload files to a server. Include validation, empty, selected and error states.

## PAGE 6 — CAMERA INSPECTION

Build a camera workspace as a **frontend simulation**; no connection to the Python camera service.

Include:
- Large camera-preview area with a simulated sample part/frame.
- Capture and retake controls that operate on a sample preview state.
- Manual capture UI state.
- Camera status and guidance panel.
- A4 reference-frame overlay (210 × 297 mm).
- Frame-found indicator.
- All-four-edges indicator.
- Fully-visible indicator.
- A4 aspect check.
- Camera-angle/tilt indicator.
- Perspective/keystone indicator.
- Reference-frame size indicator.
- Lighting indicator.
- Steady-frame indicator.
- Sharpness indicator.

Explain the documented capture guidance in a collapsible help panel:
- A4 frame should be fully visible with a small margin.
- Camera should be square-on; documented target tilt is at most 2 degrees.
- Opposite-side perspective difference target is at most 2.5%.
- Frame should occupy at least 12% of the view and provide at least 2 px/mm.
- Lighting should be even, and the part/frame should be sharp and steady.
- The capture flow checks multiple stable frames before automatic capture.

Do not imply these checks are actually measured by the frontend. Use sample pass/fail states and mark them simulated.

## PAGE 7 — INSPECTION PROCESS

Show the six-stage pipeline as an animated progress experience:

1. **Read drawing:** extract features in millimetres and rank by prominence.
2. **Find the part:** segment and locate the part in the photograph.
3. **Match photo to drawing:** quick shape screen followed by full checks of drawing candidates; choose the best valid match or report UNKNOWN PART.
4. **Align drawing to photo:** rotation, scale, mirroring and perspective correction.
5. **Check every feature:** locate expected features and verify size/position against tolerance.
6. **Generate outputs:** one annotated image per photograph, CSV, JSON and summary.

Provide animated stage progression, elapsed-time-style demo counter, progress bar, stage descriptions and detected-feature sample counts. Every value is mock/demo data. Do not claim any actual processing is running.

## PAGE 8 — INSPECTION RESULTS

This is a core screen and needs substantial detail and polish.

Include:
- Original part photograph panel.
- Annotated inspection photograph panel.
- Drawing overlay/alignment preview.
- Interactive feature markers.
- Feature table.
- Nominal dimensions.
- Measured dimensions.
- Deviation.
- Dimensional tolerance.
- Position information.
- Measurement method.
- Feature status.
- Overall verdict.
- Measurement uncertainty information.
- Warnings, missing features and unknown features.
- Tolerance/deviation chart.

Make the table interactive: selecting a row highlights its corresponding marker and details in the image panel. Add filtering by status, search and sorting.

### Exact inspection status meanings

- **OK — green:** Feature found, and size and position are within the ± dimensional tolerance.
- **DETECTED — yellow-green:** Feature is found where the drawing puts it, but is outside the ± dimensional tolerance, or too close to the limit to confirm from this photograph. The dimension column identifies which measurement is affected.
- **DEVIATES — red:** Something is present, but further off than the detection tolerance (wrong position or size).
- **MISSING — magenta:** Nothing is found at the expected place.
- **NOT MEASURED — grey:** Listed in the drawing but not measurable from a top view, for example a counterbore ring.

### Two different tolerance concepts

Show these separately and explain their purpose:

1. **Dimensional tolerance:** `tolerance.default_mm` or `--tol`. Determines whether the measured dimension meets the specified dimensional tolerance.
2. **Detection tolerance:** `tolerance.detect_position_mm` and `tolerance.detect_size_mm`. Determines how far a feature may be off and still count as present.

Documented default detection thresholds:
- Position: within `max(1.0 mm, half its size)`.
- Size: within `max(1.5 mm, half its size)`.

### Guard band and uncertainty

Explain that the dimensional check uses a guard band. If a deviation is within the photograph's measurement uncertainty of the tolerance limit, the outcome should be “can't verify” / NOT CONFIRMED rather than a guess.

Measurement uncertainty is computed per photograph from pixel size and measured scatter. Display an illustrative uncertainty value only when clearly marked as demo data.

### Soft hole walls

Explain that a hole wall which appears much wider than the photograph's own sharp hole walls (for example because of a lit chamfer, rounded edge or soft shadow) has uncertain diameter. Its size uncertainty is widened by the extra apparent width, so the result should say “can't verify” rather than confidently calling it OK or DEVIATES. Display a sample warning such as:
“Soft wall detected — diameter uncertainty increased.”

The reference for this check is the photograph's own sharp walls, not the drawing. Straight-down, even lighting helps reduce this issue.

### Overall verdicts

- **PERFECT:** Every feature and centre-to-centre distance is within tolerance.
- **NOT CONFIRMED:** Nothing is confirmed out of tolerance, but one or more measurements are too close to the limit for the photograph's accuracy to decide.
- **MISMATCH:** Something is out of tolerance or missing; show the reasons.

Also show:
- **UNKNOWN feature:** An extra hole/opening or other detected feature not present in the matched drawing. Use a red outline/marker and show it in a warning list.
- **UNKNOWN PART:** No drawing meets the matching requirements. Show the part's visible features as a drawing-free result.

## PAGE 9 — DRAWING LIBRARY

Create a drawing library with:
- Drawing cards/table.
- Drawing thumbnail/preview.
- Drawing/part name.
- Drawing identifier.
- Drawing type.
- Added date (demo data).
- Search, sorting and filters.
- Add drawing UI (local-only selection).
- Empty state and selected state.

Do not imply that files are actually stored on a backend.

## PAGE 10 — INSPECTION HISTORY

Include a searchable, sortable and filterable table/list with:
- Inspection ID.
- Part name.
- Date and time (demo data).
- Inspection mode (drawing-based/drawing-free).
- Overall verdict.
- Number of features.
- Status summary.
- Action to open the sample result.

## PAGE 11 — ANALYSIS

Use interactive Recharts visualisations with sample data:
- Inspection volume trend.
- PERFECT / NOT CONFIRMED / MISMATCH distribution.
- Feature status distribution.
- Dimensional deviation distribution.
- Common sample defect categories.
- Tolerance analysis.

Include chart legends, tooltips, responsive sizing and understandable labels. Mark the page as sample analytics.

## PAGE 12 — REPORTS

Create a report centre with:
- Inspection summary preview.
- Overall verdict.
- Annotated image preview.
- Feature-level table.
- Measurement and tolerance details.
- Warnings and unknown features.
- CSV export generated locally from sample data.
- JSON export generated locally from sample data.
- Print-friendly report layout.

Clearly label all generated reports and data as demo/sample outputs.

## PAGE 13 — SETTINGS

Include frontend settings for:
- Profile display (demo profile only).
- Company details (editable demo fields).
- Language.
- Notification preference toggles (local UI state only).
- Display preferences.
- About PRODUCT QUALITY CHECK.

Keep the application light theme only. Do not add a dark-mode toggle in this version.

---

# 7. PIPELINE AND FEATURE LOGIC TO REPRESENT ACCURATELY

The frontend is not implementing this algorithm, but its explanations, diagrams and mock results must represent the supplied pipeline faithfully.

### Six pipeline stages

`photos/drawings → read drawing → find part → match photo↔drawing → align drawing→photo → check every feature → outputs`

### Feature families and applicability

Represent these categories accurately:
- `part` and `outline`: always apply. The outline classifies the part as round, rectangular, polygon or irregular.
- `bore`, `round_rim`, `bolt_circle`, `rim_notches`, `rings`: apply when the part is round.
- `holes`, `patterns`: apply when the part is not round, or when it is round but no bolt circle was found.
- `pockets`, `scale`, `ratios`: always apply.

If the results UI shows skipped analysis steps, label them “Skipped for this part shape” and explain that the matched drawing's outline determines round/non-round classification in batch matching.

### Hole/window/pin detection explanation

For educational content or a technical details accordion, describe the three candidate sources:
- `background`: regions of background colour inside the part; useful for through-openings with a lit backdrop.
- `surface`: areas darker or brighter than the surrounding metal; useful for holes and blind holes.
- `edges`: regions enclosed by a sharp edge; useful for windows in shadows, pins and bosses.

After candidate detection, features are measured consistently. Round candidates use circle fitting; rectangular candidates use four-edge line fitting. Edge regions are only counted when the fit succeeds, helping reject ragged scratch texture. Avoid overwhelming the main interface with internal implementation jargon; place details in expandable technical explanations.

### Drawing matching

Explain that matching first performs a quick shape screen, then fully checks a shortlist of candidates. The full match considers outline overlap, hole agreement, hole coverage and detected features. If no candidate meets the matching requirements, the result is UNKNOWN PART.

### Alignment

Show rotation, scale, mirroring and perspective correction. The documented alignment uses outline evidence and hole-pair evidence, then refines the fit using measured edges, holes and openings. Perspective correction may be fitted when enough measured holes are available.

### Drawing-free mode

In drawing-free mode show measurable visible geometry and label measurements as pixels unless a known reference size is provided for millimetre estimates.

---

# 8. LANGUAGE SUPPORT

Provide a working language selector for:
1. English (default).
2. Kannada.
3. Hindi.

Use a central translation dictionary/i18n structure. Translate the major public navigation, dashboard navigation, page headings, labels, buttons, forms, statuses, guidance and important messages. Do not merely change the language label while leaving the entire UI in English.

Use natural, readable Kannada and Hindi. Keep engineering symbols, units and feature IDs such as H1, W1, `mm`, CSV and JSON unchanged where appropriate.

---

# 9. TECHNICAL IMPLEMENTATION

Use the standard web-app project that Google AI Studio Build Mode supports. React is the default web frontend in Build Mode. Prefer a React + TypeScript + Vite-style client application if the environment offers that scaffold. Use React Router for navigation in a Vite app. If Build Mode selects a different supported React scaffold automatically, keep its existing routing convention rather than forcing an incompatible framework.

Required frontend libraries:
- React.
- TypeScript.
- Tailwind CSS (or the supported utility-CSS setup in the generated scaffold).
- React Router when using Vite.
- shadcn/ui where compatible with the scaffold.
- Lucide React icons.
- Three.js.
- React Three Fiber.
- `@react-three/drei`.
- GSAP + ScrollTrigger.
- Framer Motion.
- Recharts.

Use the project's existing build system and package manager. Install only packages that are actually used. Keep code organised, reusable and type-safe. Do not replace the platform's working scaffold merely to match a preferred folder structure.

Suggested structure (adapt to the generated scaffold):
- `src/pages/` or the framework's route folder for pages.
- `src/components/` for shared UI, navigation, tables, charts and 3D scenes.
- `src/components/three/` for the flange model, exploded view and scan scene.
- `src/data/` for typed mock datasets.
- `src/i18n/` for English/Kannada/Hindi dictionaries.
- `src/lib/` for local-only helpers such as CSV/JSON generation and formatting.
- `src/types/` for inspection, feature, report and drawing types.

### Google AI Studio Build Mode restrictions

Google AI Studio Build Mode can generate full-stack projects, but this project must remain a frontend-only client application. Do not use the full-stack features.

Do NOT create or use:
- Gemini API calls, the Google GenAI SDK, `GEMINI_API_KEY`, `geminiService.ts`, model calls or AI-generated runtime features.
- Firebase, Firestore, Realtime Database, Firebase Authentication or Firebase Storage.
- Supabase or any other database/backend service.
- Node.js API endpoints, server routes, server actions, webhooks or custom backend functions.
- OAuth, Google sign-in, Workspace integrations or third-party authentication.
- Secrets, API keys, environment variables or external service credentials.
- Cloud Run deployment configuration or paid cloud services.

If the initial scaffold automatically adds a Gemini service, server route, Firebase setup or API integration, remove it and replace it with local React state and mock data. Do not ask the user to provide an API key. The website must run in Preview without any API key, account configuration, backend or database.

The only runtime behaviour should be client-side UI, local mock data, browser-local file previews, local state and locally generated downloadable sample reports. Build tooling may use the platform's normal development runtime, but that runtime must not become an application backend.

### Google AI Studio project-generation requirements

- Create the complete application directly in the Build Mode workspace; do not return only a plan, pseudo-code or a few disconnected snippets.
- Generate and edit all required project files.
- Install the compatible packages needed for the requested 3D scenes, animations, charts and routing.
- Run the app in the live Preview and resolve dependency, TypeScript, runtime and rendering errors.
- Ensure all pages are reachable through the application's navigation and direct route loading works where supported.
- Keep the project independent of the protected Python backend repository.
- When finished, ensure the project can be exported as a ZIP and developed outside AI Studio. Do not publish or deploy it automatically.

### Frontend-only interaction rules

- Use React state/context for demo interactions.
- Local sample data can update charts, tables and counters.
- Use browser-local file selection and `URL.createObjectURL` for image previews, with cleanup of object URLs.
- Use Blob downloads for demo CSV/JSON exports.
- Demo login should only switch the local UI into a demo dashboard state.
- No credentials may be sent or stored as real authentication data.
- The simulated inspection flow should reveal predetermined sample data and clear demo labels.
- Every button must work meaningfully or be visibly disabled with an explanation. No dead buttons.

---

# 10. RESPONSIVE DESIGN AND ACCESSIBILITY

The complete site must work on:
- Desktop monitors.
- Laptops.
- Tablets.
- Mobile phones.

Requirements:
- Desktop: full navigation, spacious dashboard, side-by-side image/result panels and full 3D scenes.
- Tablet: reorganised cards, collapsible sidebar and stacked technical panels.
- Mobile: compact navigation, readable tables/cards, simplified 3D scenes and touch-friendly controls.
- No horizontal overflow.
- Accessible contrast and focus states.
- Keyboard-operable navigation, dialogs and controls.
- Labels for inputs.
- Status never communicated by colour alone.
- Respect `prefers-reduced-motion` and offer reduced animation intensity.

---

# 11. TEN-HOUR BUILD PRIORITIES

Aim for the following time allocation. This is a prioritisation guide, not a reason to omit required pages:

| Time | Priority |
|---|---|
| 0–1 hour | New project foundation, theme, typography, routing and shared components |
| 1–3 hours | Landing page, genuine 3D flange hero and scroll/exploded animation |
| 3–4 hours | Login, signup and language selector |
| 4–6 hours | Dashboard, new inspection and camera simulation |
| 6–7.5 hours | Inspection pipeline and detailed results |
| 7.5–8.5 hours | Drawing library, history, analysis, reports and settings |
| 8.5–9.5 hours | Scanning/alignment animations, mobile responsiveness and interactions |
| 9.5–10 hours | Build checks, bug fixes and final polish |

The build must not spend all available time on the public landing page. Create all routes and essential screen content before doing final visual polish.

If a secondary decorative animation needs simplification, simplify that—not the core 3D flange hero, exploded view or inspection scanning demonstration.

---

# 12. FINAL ACCEPTANCE CHECKLIST

Before presenting the result, verify:

- [ ] This is a completely new frontend project created from a blank workspace.
- [ ] The site name is PRODUCT QUALITY CHECK.
- [ ] The audience and product purpose are hardware manufacturing/quality inspection.
- [ ] The exact supplied light-theme palette is applied.
- [ ] The landing page has a real continuously rotating 3D machined component.
- [ ] The flange visibly has a central bore and bolt holes.
- [ ] The scroll-controlled exploded-view section works.
- [ ] The drawing-to-photo alignment demonstration works.
- [ ] The animated inspection scan works.
- [ ] All 13 page areas described in this prompt are created.
- [ ] Login and signup demo flows work locally.
- [ ] English, Kannada and Hindi switching works across key screens.
- [ ] Drawing-based and drawing-free inspection flows are both represented.
- [ ] Camera page is a frontend simulation and not connected to the real camera server.
- [ ] All six inspection pipeline stages are represented accurately.
- [ ] The five statuses use the correct meanings and clear labels.
- [ ] Dimensional tolerance and detection tolerance are explained separately.
- [ ] Guard band, uncertainty and soft-wall explanations are included.
- [ ] PERFECT, NOT CONFIRMED, MISMATCH, UNKNOWN and UNKNOWN PART are represented correctly.
- [ ] Sample results are explicitly marked as demo/illustrative.
- [ ] Feature selection highlights its matching image marker.
- [ ] Charts, filters, local image previews and demo CSV/JSON export work.
- [ ] Desktop, tablet and mobile layouts are usable.
- [ ] No dead buttons or broken routes.
- [ ] No backend/API/database/authentication integration has been added.
- [ ] The existing backend GitHub repository has not been accessed or modified.
- [ ] The frontend builds without avoidable TypeScript or compilation errors.

---

# FINAL INSTRUCTION TO GOOGLE AI STUDIO

Start from the blank project workspace and **create the entire PRODUCT QUALITY CHECK frontend from scratch**.

Do not ask for an existing frontend, Claude Artifact, source UI, or existing components. There are none. Do not merely describe a plan or produce a wireframe. Implement the actual website, routes, components, animations, local interactions and mock data.

The final result must be a complete, dynamic, responsive frontend prototype for a premium industrial inspection product. Its three signature experiences are:

1. A large, realistic, continuously rotating 3D metallic machined component.
2. A scroll-controlled exploded-view animation with technical callouts.
3. A drawing-alignment and inspection-scanning demonstration.

Build every major application page, not just the landing page. Keep the entire frontend separate from the existing Python backend so that another developer can integrate it later.


---

# 12. FINAL DELIVERY AND HANDOFF

When the complete frontend has been created and checked in Preview:

1. Confirm that the complete app opens without API keys, database setup or backend services.
2. Confirm that the landing page, dashboard and every required application route are accessible.
3. Confirm that the 3D flange, exploded-view animation and inspection scanning demonstration render and animate.
4. Confirm that all demo interactions use local mock data only.
5. Confirm that no Gemini API, Firebase, database, authentication provider, server endpoint or external backend integration remains in the project.
6. Resolve build and runtime errors before handing over.
7. Keep the code organised and exportable as a ZIP for a separate developer to integrate later.

Do not automatically connect a GitHub repository. In particular, never connect to or push into the protected backend repository. The frontend should be exported as a separate project.

**Now build the full PRODUCT QUALITY CHECK website from scratch in Google AI Studio Build Mode. Implement the application—not just a plan.**
