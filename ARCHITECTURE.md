# ABC Hospital — System Architecture

**Hospital:** ABC Hospital (*Advanced Care. Better Lives.*)  
**Technology Partner:** STIF AI (*Smarter Together*)  
**Classification:** Reusable Healthcare MVP (Demonstration Platform — Fictional Data Only)  
**Infrastructure Budget:** ₹0 (100% local & free-tier compatible)

---

## 1. Architectural Vision

ABC Hospital is a unified, multi-channel digital healthcare platform connecting public patient experiences, AI-assisted conversational channels, and hospital operational dashboards to a single authoritative backend and SQLite database.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + TypeScript + Vite)                  │
├──────────────────┬──────────────────┬──────────────────┬─────────────────────┤
│  Public Website  │ WhatsApp Sim     │ Website AI       │ Operational Portals │
│  (/, /doctors,   │ (/whatsapp-demo) │ Assistant        │ /reception          │
│   /departments,  │ 7-in-1 En/Te/Hi  │ (Floating Widget)│ /admin              │
│   /book, etc.)   │                  │                  │ /demo               │
└────────┬─────────┴────────┬─────────┴────────┬─────────┴──────────┬──────────┘
         │                  │                  │                    │
         └──────────────────┴─────────┬────────┴────────────────────┘
                                      │ HTTP/JSON + SSE (Real-Time Sync)
                                      ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                     BACKEND API (Python 3.11 + FastAPI)                      │
├──────────────────┬──────────────────┬──────────────────┬─────────────────────┤
│ Auth & RBAC      │ Appointment      │ Channel Adapters │ AI Assistant Tool   │
│ (JWT / Sessions, │ Lifecycle Engine │ (WhatsApp Cloud  │ Router (Server-     │
│  Bcrypt/Argon2,  │ (Transaction-safe│  API-ready +     │  validated tools +  │
│  Admin/Reception)│  double-book lock│  Simulator)      │  Optional Gemini)   │
└────────┬─────────┴────────┬─────────┴────────┬─────────┴──────────┬──────────┘
         │                  │                  │                    │
         └──────────────────┴─────────┬────────┴────────────────────┘
                                      ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                 PERSISTENT DATABASE (SQLite — abc_hospital.db)               │
│  departments · doctors · schedules · slots · patients · appointments         │
│  callbacks · feedback · conversations · notifications · staff · audit_logs   │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Repository Structure

```text
sahasra MVP/
├── ARCHITECTURE.md               # Complete system architecture
├── IMPLEMENTATION_PLAN.md        # Phased V1–V10 roadmap
├── README.md                     # Setup, overview, and demo disclaimer
├── .env.example                  # Documented environment variables (no secrets)
├── start-dev.ps1                 # Windows PowerShell local startup script (V3+)
├── frontend/                     # React + TypeScript + Vite + Tailwind CSS
│   ├── public/assets/            # Local hospital, doctor, facility & STIF AI assets
│   └── src/
│       ├── components/           # Shared UI, layout, brand, motion & section components
│       ├── data/                 # Demonstration showcase data (V1-V2; replaced by API in V3+)
│       ├── pages/                # Route pages (Home, public pages, portals, Demo Centre)
│       ├── styles/               # Design tokens & global typography/glass utilities
│       └── App.tsx               # Route registry & layout shell
└── backend/                      # Python FastAPI + SQLite (introduced in V3)
    ├── app/
    │   ├── core/                 # Config, security, database, SSE event bus
    │   ├── models/               # SQLAlchemy / SQLite schema models
    │   ├── schemas/              # Pydantic request/response contracts
    │   ├── routers/              # Public, appointment, auth, admin, reception, WA, AI
    │   ├── services/             # Transaction-safe booking, WA engine, AI tool runtime
    │   └── seed/                 # Deterministic resettable seed data (12 depts, 24 docs)
    └── tests/                    # Automated API, RBAC, and concurrency tests
```

---

## 3. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| Frontend Framework | React 19 + TypeScript + Vite | Fast HMR, strict typing, zero-cost static bundling |
| Styling | Tailwind CSS v4 + custom CSS tokens | Dark cinematic emerald/teal aesthetic with `#063D3B`, `#0D9488`, `#DDF5ED`, `#F8FAFC`, `#0F172A`, `#F97316` |
| Typography | Manrope (headings) + Inter (body) | Editorial medical clarity with local system fallbacks |
| Animation | Motion (Framer Motion) + GSAP + CSS | Smooth reduced-motion-aware reveals, counters, parallax, micro-interactions |
| 3D / Visual Depth | Lightweight Three.js / Canvas accent | Subtle ambient molecular/neural teal backdrop without heavy GPU overhead |
| Icons & Charts | Lucide React + Recharts (V5/V6) | Consistent vector iconography and responsive analytics charts |
| Backend API (V3+) | Python 3.11 + FastAPI + Uvicorn | Async performance, OpenAPI contracts, strict Pydantic validation |
| Database (V3+) | SQLite (`abc_hospital.db`) | Zero-infrastructure, file-based ACID transactions preventing double-booking |
| Optional AI (V8) | Gemini Developer API (Free Tier) + Rule-based fallback | Server-side tool calling with zero-key deterministic fallback |

---

## 4. Key Architectural Principles

1. **Single Authoritative Data Store (V3+):** Web booking, WhatsApp simulator, Website AI assistant, Receptionist portal, and Admin dashboard all read/write to the same SQLite database. Browser `localStorage` is never used as the operational database.
2. **Transaction-Safe Appointment Lifecycle:** Patient submissions create `PENDING` requests with unique references (`ABC-YYYYMMDD-XXXX`). Receptionists verify availability and confirm, suggest alternatives, reschedule, cancel, mark arrival, complete visits, or mark no-show. Database uniqueness constraints and transactions prevent double-booking.
3. **Patient Verification Privacy:** Looking up an appointment requires both the appointment reference and an identity verification factor (e.g., registered phone last 4 digits or verification code) — a reference string alone never exposes patient details.
4. **Transport-Agnostic WhatsApp Workflow Engine:** The 7-in-1 WhatsApp workflow (EN/TE/HI) runs through a clean adapter interface so a future WhatsApp Cloud API webhook can plug in without rewriting business logic.
5. **Constrained AI Tool Execution:** Any LLM integration only proposes structured, server-validated tool calls against approved hospital records; it never generates arbitrary SQL, never fabricates doctors/slots, requires explicit user confirmation before mutations, and refuses medical diagnosis/prescriptions.
6. **Role-Based Access Control & Auditability:** Distinct `ADMIN` and `RECEPTIONIST` roles enforced server-side with hashed passwords (`bcrypt`/`argon2`), session/JWT verification, and immutable `audit_logs`.
7. **Demonstration Safety:** Clear demonstration banners across all interfaces, fictional patient/doctor records, zero external messaging by default, and a controlled `/demo` reset endpoint.
