# ABC Hospital — AI-Powered Digital Healthcare Platform

**Hospital Identity:** ABC Hospital (*Advanced Care. Better Lives.*)  
**Developed by:** STIF AI (*Smarter Together*)  
**Platform Type:** Zero-Cost Reusable Digital Healthcare Demonstration MVP  
**Current Phase:** **V1** — Project Foundation, Design System & Complete Premium Homepage

> **Demonstration Disclaimer:** All hospital, doctor, patient, pricing, and operational records in this application are fictional demonstration data. No communications are sent to real patients.

---

## Current V1 Scope

- Complete design system tokens (`#063D3B`, `#0D9488`, `#DDF5ED`, `#F8FAFC`, `#0F172A`, `#F97316`) with Manrope headings & Inter body typography.
- ABC Hospital bespoke emblem & supplied STIF AI partner logo integration.
- Sticky glassmorphic navbar, top utility bar, responsive mobile drawer, and premium footer.
- Full 18-section cinematic homepage with reduced-motion support, GSAP floating telemetry, Motion viewport reveals, and lightweight Three.js ambient particles.
- Initial route placeholders for V2–V9 modules clearly labelled with their target phase.

> Full public website pages (V2), FastAPI + SQLite backend & RBAC (V3), live appointment transactions (V4), Admin/Reception portals (V5–V6), WhatsApp Simulator (V7), Website AI Assistant (V8), and Demo Launch Centre (V9–V10) will follow sequentially per `IMPLEMENTATION_PLAN.md`.

---

## Local Setup & Startup (Windows PowerShell)

**Prerequisites checked:** Node.js `v24.20.0`, npm `11.19.0`, Python `3.11.0`

```powershell
cd "c:\Users\pguru\OneDrive\Documents\Desktop\sahasra MVP\frontend"
npm install
npm run dev
```

Open `http://127.0.0.1:5173` in your browser.

To run production typecheck & build verification:

```powershell
cd "c:\Users\pguru\OneDrive\Documents\Desktop\sahasra MVP\frontend"
npm run build
```

---

## Local Asset Inventory (`frontend/public/assets/`)

| Asset File | Purpose |
|---|---|
| `stif-ai-logo.jpg` | Supplied original STIF AI (*Smarter Together*) logo |
| `hero-hospital-doctor.jpg` | Homepage hero dark-teal clinician + hospital + holographic heart composite |
| `hospital-building.jpg` | Hospital introduction architectural twilight exterior |
| `facility-ot.jpg` | World-class hybrid robotic operating theatre facility showcase |
| `doctor-aarav.jpg` | Featured doctor studio portrait — Dr. Aarav Menon (Cardiology) |
| `doctor-kavya.jpg` | Featured doctor studio portrait — Dr. Kavya Rao (Neurology) |
| `doctor-rohan.jpg` | Featured doctor studio portrait — Dr. Rohan Iyer (Orthopaedics) |
| `patient-priya.jpg` | Sample patient testimonial portrait |
| `article-heart.jpg` | Health insight editorial visual — Cardiology |
| `article-brain.jpg` | Health insight editorial visual — Neurology |
| `article-spine.jpg` | Health insight editorial visual — Orthopaedics |
| `ai-bot-avatar.jpg` | Website AI assistant avatar |

---

## Project Documentation

- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — Complete system architecture across frontend, FastAPI backend, SQLite DB, and channels.
- [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) — V1–V10 phased delivery roadmap.
- [`.env.example`](./.env.example) — Documented environment variables (no secrets).
