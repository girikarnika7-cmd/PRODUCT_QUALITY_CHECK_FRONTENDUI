# PRODUCT QUALITY CHECK
### Inspect. Measure. Validate Quality.

**An intelligent industrial quality inspection platform for precision-machined and sheet-metal components.**

PRODUCT QUALITY CHECK is a modern industrial inspection platform designed to help hardware manufacturing companies evaluate component quality using ordinary photographs and engineering drawings.

The platform focuses on identifying components, matching photographs with engineering drawings, aligning geometric features and evaluating dimensional deviations against specified tolerances.

---

## About the Project

Traditional component inspection can require considerable manual effort and specialised measurement equipment.

PRODUCT QUALITY CHECK aims to simplify visual quality inspection through an intelligent image-processing pipeline that examines machined and sheet-metal components.

The system supports two inspection approaches:

**1. Drawing-Based Inspection**
- Automatic part detection.
- Engineering drawing recognition.
- Photo-to-drawing matching.
- Rotation, scaling and perspective alignment.
- Hole, bore, ring, notch and opening detection.
- Feature-level dimensional verification.
- Tolerance and deviation analysis.

**2. Drawing-Free Inspection**
- Component outline detection.
- Hole and hole-pattern detection.
- Ring and notch identification.
- Geometric feature measurement.
- Pixel-based measurements or millimetre measurements when a known reference size is provided.

---

## Key Features

### Intelligent Visual Inspection
Visual inspection of machined and sheet-metal components using photographs and engineering drawings.

### 3D Hardware Visualisation
Interactive 3D representations of industrial components, including rotating hardware models, exploded mechanical assemblies and technical feature annotations.

### Drawing Alignment
Visual demonstration of drawing rotation, scaling, mirroring and perspective correction.

### Feature Detection
Identification and visualisation of:
- Outer outlines
- Central bores
- Peripheral holes
- Bolt-hole patterns
- Concentric rings
- Notches
- Rectangular openings
- Irregular geometries

### Tolerance Analysis
Visual representation of dimensional deviations, detection tolerance and measurement uncertainty.

### Inspection Results
Five feature-level inspection statuses:

| Status | Meaning |
|---|---|
| OK | Found and within dimensional tolerance |
| DETECTED | Found but outside tolerance or too close to confirm |
| DEVIATES | Present but beyond detection tolerance |
| MISSING | Feature not found at its expected location |
| NOT MEASURED | Listed in the drawing but not measurable from the available top view |

### Reports and Analytics
Frontend interfaces for inspection summaries, feature measurements, deviation charts and CSV/JSON report demonstrations.

### Multilingual Interface
Planned language support:
- English
- Kannada
- Hindi

---

## Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- React Router
- shadcn/ui
- Recharts

### 3D Visualisation and Animation
- Three.js
- React Three Fiber
- @react-three/drei
- GSAP
- GSAP ScrollTrigger
- Framer Motion

### Existing Backend
The inspection backend is developed independently using Python and image-processing technologies.

The frontend is maintained as a separate project for future integration with the existing backend repository.

---

## Design Philosophy

PRODUCT QUALITY CHECK follows an Industrial Precision visual design system.

**Brand direction:** Graphite + Industrial Teal + Titanium.

| Design Element | Colour |
|---|---|
| Main Background | `#F2F5F7` |
| Card Surface | `#FFFFFF` |
| Secondary Surface | `#E9EFF2` |
| Primary Teal | `#087E8B` |
| Graphite | `#17232D` |
| Body Text | `#455563` |
| Metallic Silver | `#B8C2CC` |
| Teal Highlight | `#35D0BE` |

The interface is designed to be responsive across desktop, laptop, tablet and mobile devices.

---

## Project Architecture

This repository contains the independent frontend application.

The frontend is designed to remain separate from the existing Python inspection backend.

It currently uses frontend demonstration data for features that have not yet been connected to the backend.

Future integration will connect the frontend with the existing inspection pipeline without replacing its algorithms or data structures.

**Backend Repository:**  
https://github.com/DevTeam-SVCE/PRODUCT_QUALITY_CHECK

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the frontend repository:

```bash
git
