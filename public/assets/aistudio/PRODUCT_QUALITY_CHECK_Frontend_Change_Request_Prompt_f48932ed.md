# PRODUCT QUALITY CHECK — Frontend Change Request

Apply the following changes to the **existing PRODUCT QUALITY CHECK frontend project**. This is an update to the current application, not a request to create a new project or redesign everything from scratch.

## 1. Preserve the approved design and existing work

The current main dashboard visual direction is approved. Preserve its existing visual quality, layout, 3D hardware presentation, animations, colour system and working interactions unless a change is explicitly requested below.

Keep the existing frontend stack and project architecture: React, TypeScript, Vite, Tailwind CSS, React Router, shadcn/ui, Recharts, Three.js, React Three Fiber, Drei, GSAP/ScrollTrigger and Framer Motion, where already used. Inspect the current project and `package.json` before changing dependencies. Do not migrate frameworks or unnecessarily replace working components.

Keep the Industrial Precision palette and the existing separation between the public marketing website and the authenticated inspection application. Preserve English, Kannada and Hindi support and all existing accessibility/responsive behaviours.

## 2. Replace the hamburger-first navigation with a compact taskbar

The hamburger menu is not wanted as the primary navigation pattern. Replace it with a clean, visible, horizontal taskbar/navigation bar containing **only four or five primary destinations**. The taskbar should feel like a professional industrial software interface: compact, clear, aligned, responsive and easy to scan.

Use these five primary destinations in the authenticated application:

1. **Dashboard** — overview and current workspace.
2. **New Inspection** — upload an image, capture from camera and start an inspection workflow.
3. **Parts & Drawings** — add/manage parts and upload DXF/STEP files for new modules.
4. **History & Reports** — inspection history, selected inspection details, analysis and reports in one place.
5. **Settings** — profile, language and preferences.

Do not create separate top-level menu items for Inspection History, Analysis and Reports. Those functions must be combined under **History & Reports** as described below.

For the public website, keep a simple horizontal navigation with no more than four or five primary links. Do not add a hamburger menu on desktop. On narrow mobile screens, use a compact horizontally scrollable tab bar or a small bottom navigation for the same core destinations; do not hide the whole navigation behind a hamburger by default. Keep the current brand and sign-in/get-started actions visible and uncluttered.

## 3. Add a dedicated Parts & Drawings screen for new modules

Create a full screen or prominent panel named **Parts & Drawings**. This is where a user can register a new hardware module/component and attach its engineering/design files.

The screen must support:

- Add New Part / Add New Module action.
- Part name and optional part number/ID.
- Optional revision/version and a short description.
- Component category (for example circular machined part, sheet-metal/irregular part, or other).
- Drawing upload: **DXF** (`.dxf`).
- 3D model upload: **STEP/STP** (`.step`, `.stp`).
- Optional part/photo reference upload where appropriate.
- Selected-file name, type and size.
- Drag-and-drop and browse-file interactions.
- Replace/remove selected files before submission.
- Clear validation for unsupported formats, missing required fields and upload errors.
- A saved-parts/drawings list UI with search and selection, using separately supplied demo fixtures or an empty state.

DXF and STEP are distinct file types and must be shown as separate upload fields with clear labels explaining their purpose: DXF for the 2D engineering drawing; STEP/STP for a 3D CAD model. Do not treat an image file as a DXF or STEP file. Do not claim that a drawing or CAD file has been parsed or processed unless an actual service has done so.

For now, implement client-side file selection, validation, local metadata and previews/placeholders only. Structure the screen so a future backend developer can connect the selected `File` objects to upload endpoints without rewriting the UI. Do not send files to a backend in this task.

## 4. Keep inspection inputs ready for future backend integration

The New Inspection workflow must support these user input methods:

- Image upload (at least JPG/JPEG, PNG and WEBP).
- Camera capture (camera permission, live preview and local capture where browser support permits; provide a clear fallback if camera access is unavailable).
- DXF upload for the associated 2D drawing.
- STEP/STP upload for the associated 3D CAD model.

Allow users to review selected files, see filenames and file types, replace/remove a selection and see validation messages. Keep each input clearly labelled. Do not make a real API request or connect to the Python backend yet.

Create a clean frontend integration boundary so the future integration developer can connect these inputs to the backend. Keep file handling separate from visual components. For example, use typed upload objects and an isolated service/adapter layer; do not put future API logic inside page components.

## 5. Combine History, Analysis and Reports into one screen

Create one primary screen called **History & Reports**. Do not maintain separate top-level History, Analysis and Reports menu entries.

Within this one screen, provide:

- Searchable/filterable inspection history list or table.
- Date range and status filters.
- Part name/ID and inspection ID where available.
- Overall verdict/status supplied by the data source.
- A selected inspection details panel or detail route.
- Analysis for the selected inspection and/or available history dataset, such as feature-level deviations, measurement summaries and trends, only when the underlying data supports it.
- Report preview and report export actions, such as CSV/JSON, only when the relevant data is available.

Analysis should be a section, tab or collapsible panel inside History & Reports. Reports should be accessed from the selected history item or from a reports section within this same screen. Keep the screen organised and avoid duplicating the same information in separate pages.

If there is no history or no analysis data, show a useful empty state rather than invented charts or percentages.

## 6. Do not hardcode inspection results, statistics or percentages

This is a critical requirement.

- Do not hardcode pass percentages, defect percentages, inspection counts, tolerance values, verdicts or measurement results inside UI components.
- Do not generate random numbers to make the dashboard appear live.
- Do not insert fixed success percentages or fabricated OK/DEVIATES/MISSING counts.
- Do not infer that an inspection passed or failed without a result object.
- Do not invent measurements or tolerances.

Keep all demonstration data in a clearly separate mock-data folder/provider, for example `src/mocks/`. Mark any screen populated from mock fixtures as **Demo data**. Keep mock fixtures out of production UI components so they can be replaced later.

Use computed values only when they can be derived from the supplied data. For example, calculate a status distribution from actual feature records rather than storing a made-up percentage. If a value is unavailable, display `—`, “Not available” or a suitable empty state.

Use a clear data-access boundary (for example, an inspection repository/provider and a future API adapter). Components should consume typed data objects, not their own hardcoded fixture arrays. Keep the mock provider replaceable by a backend provider later.

## 7. Make the Inspection Results page data-driven and backend-ready

The inspection results screen must be designed to render whatever structured result the future backend supplies. Do not design it around a fixed number of holes or a fixed list of features.

Support a variable-length list of matched, mismatched, missing, unknown and not-measured features, according to the actual result payload. Where supplied, display:

- Part/inspection identifiers and overall verdict.
- Matched and mismatched features.
- Missing and unknown features.
- Feature identifier/type.
- Nominal and measured dimensions.
- Deviation and applicable tolerance.
- Measurement uncertainty/guard-band information.
- Feature position/coordinates when supplied.
- Measurement method and explanatory notes when supplied.
- Original image and annotated/marked-up image(s).
- Drawing/overlay image when supplied.
- CSV/JSON/report references where supplied.

The feature table and annotation viewer must be data-driven. Selecting a feature in the table should highlight its corresponding marker in the annotated image when the payload contains the necessary identifier/coordinate mapping. Support any number of features and multiple annotated images; do not assume exactly five or eight holes.

Keep the five project status meanings and colours consistent with the existing specification:

- **OK** — green: found and within dimensional tolerance.
- **DETECTED** — yellow-green: found at the expected location but outside dimensional tolerance or too close to confirm from the photo.
- **DEVIATES** — red: present but beyond detection tolerance (wrong position or size).
- **MISSING** — magenta: nothing found at the expected location.
- **NOT MEASURED** — grey: listed in the drawing but not measurable from the available top view.

Always show status labels as well as colours. Do not invent a status when the backend result does not provide enough information.

## 8. Design explicit loading, processing, success and error states

The frontend must be ready for asynchronous backend integration. Provide consistent UI states for:

- **Idle/empty:** no file or result selected yet.
- **Selected/ready:** files have been selected and can be reviewed.
- **Loading/uploading:** a future upload is in progress.
- **Processing:** an inspection is being processed; show progress only if supplied by the service. Do not fabricate a numeric progress percentage.
- **Success/completed:** display the returned result object.
- **Error/failed:** show a clear error message, preserve the selected files where appropriate and provide retry/recovery actions.
- **Unavailable/partial data:** show which fields or visual assets have not been supplied.

For the current frontend-only build, these states may be previewed with local state and clearly labelled demo behaviour. Do not claim that an actual inspection or upload occurred.

## 9. Keep the existing public website paragraph interaction

Preserve the requested expandable paragraph interaction on appropriate public-site explanatory sections: initially show two to three lines with a down chevron; expand smoothly on pointer hover/focus; collapse on pointer leave; support tap/click on touch devices and keyboard accessibility. Do not apply this to measurement tables, status labels or critical alerts.

## 10. Backend protection and integration boundaries

This task is frontend-only. The existing Python backend repository must remain untouched.

- Do not edit or push to the backend repository.
- Do not modify Python files, algorithms, configs, database content, drawings or inspection output folders.
- Do not make API calls in this task.
- Do not add Firebase, hosted authentication, a new database or another backend.
- Do not require API keys or environment secrets for the UI to load.
- Keep Axios (if already installed) reserved for the later integration step.

Create or preserve clear typed interfaces for part records, selected files, inspection jobs, inspection results, feature measurements, annotated image assets and loading/error states. Keep the mock provider and future API adapter separate. The future integration developer should be able to replace the mock provider with a real backend provider without rewriting the page components.

## 11. Responsive and quality requirements

- Desktop: compact horizontal taskbar with four or five primary destinations.
- Tablet: taskbar adapts without hiding core navigation.
- Mobile: compact bottom navigation or horizontally scrollable tabs; no large hamburger-first navigation.
- Tables and feature lists must remain readable on small screens.
- File upload panels must work with mouse, touch and keyboard.
- Preserve the approved dashboard visual design and current 3D/animation quality.
- Keep animations purposeful and respect reduced-motion preferences.
- All visible buttons and controls must have meaningful frontend behaviour.

## 12. Implementation workflow and acceptance checklist

First inspect the existing codebase and current application. Identify the smallest set of files/components that need to change. Preserve working features and visual treatments.

Then implement the changes directly in the existing frontend.

Before finishing, verify:

1. No hamburger menu is used as the primary desktop navigation.
2. The main taskbar contains no more than five primary destinations.
3. Parts & Drawings includes separate DXF and STEP/STP upload controls for adding a new module.
4. New Inspection supports image upload and camera capture UI, with DXF/STEP association where relevant.
5. History, analysis and reports are combined into one primary screen.
6. No fabricated results, fixed percentages or random statistics appear in UI components.
7. Mock data is isolated and clearly labelled.
8. The results UI can render a variable number of backend-supplied features and measurements.
9. Annotated images and feature markers can be displayed when supplied by the backend.
10. Loading, processing, success, error, empty and partial-data states are present.
11. The future integration layer is isolated from UI components.
12. The existing dashboard look, 3D hardware and approved animations are preserved.
13. English, Kannada and Hindi continue to work.
14. The project builds without errors.
15. The Python backend and its repository remain completely untouched.

Do not return only a plan. Make these changes in the existing frontend project and then summarise which components/files were changed and which parts remain demo-only for future backend integration.
