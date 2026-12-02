# ABC Hospital — Phased Implementation Plan (V1–V10)

**Hospital:** ABC Hospital (*Advanced Care. Better Lives.*)  
**Technology Partner:** STIF AI (*Smarter Together*)

---

## Phase Overview

| Version | Scope | Status |
|---|---|---|
| **V1** | Project foundation, design system, ABC Hospital & STIF AI identity, local visual assets, responsive navigation, complete 18-section cinematic homepage, footer, initial route placeholders, desktop/mobile visual QA | **In Progress** |
| **V2** | Complete public website (20 pages: About, Departments, Department Detail, Find a Doctor, Doctor Profile, Book Appointment UI, Manage Appointments UI, Facilities, Emergency, Patient Services, Health Packages, Insurance, Gallery, Health Blogs, Feedback, Contact, FAQs, Careers, Privacy & Terms) | Planned |
| **V3** | Python FastAPI backend, SQLite database schema, deterministic resettable seed data (12 departments, 24 doctors, schedules, slots, patients, appointments, logs), staff authentication & RBAC | Planned |
| **V4** | End-to-end appointment lifecycle API integration, transaction-safe double-booking prevention, demo patient identity verification, Manage Appointments live workflows | Planned |
| **V5** | Admin dashboard (`/admin`) with live DB analytics (Recharts), Doctors/Departments/Schedules CRUD, Content/Staff/Settings management, Audit logs, Demo Reset | Planned |
| **V6** | Receptionist dashboard (`/reception`) with today's queue, pending request confirmation, manual booking, rescheduling, cancellation, arrival/completion/no-show, callback queue | Planned |
| **V7** | WhatsApp Automation Simulator (`/whatsapp-demo`) with 7 services, EN/TE/HI multilingual support, transport adapter, real-time notifications from reception decisions | Planned |
| **V8** | Floating Website AI Assistant with server-validated tool execution, optional Gemini Developer API integration, graceful rule-based fallback, safety guardrails | Planned |
| **V9** | Cross-platform SSE/polling synchronization, security hardening, RBAC boundary tests, full E2E verification & `/demo` launch centre | Planned |
| **V10** | Final visual polish, accessibility/reduced-motion audit, CEO demonstration guide, testing checklist, and production-grade demo readiness | Planned |

---

## V1 Detailed Deliverables (Current Phase)

1. **Design System & Brand Tokens:**
   - Dark cinematic theme matching the approved ABC Hospital UI/UX reference: midnight canvas (`#0F172A` / `#061316`), deep emerald surfaces (`#063D3B`), medical teal accents & glowing borders (`#0D9488`), soft mint highlights (`#DDF5ED`), cloud white typography (`#F8FAFC`), and STIF AI orange (`#F97316`).
   - Font setup: `Manrope` for headings, `Inter` for body text, with local font fallbacks.
   - Reduced-motion support (`prefers-reduced-motion`) and accessible focus rings.
2. **Brand Identity & Local Visual Assets:**
   - Custom ABC Hospital vector emblem + wordmark (*Advanced Care. Better Lives.*).
   - Original STIF AI logo integrated from supplied asset with *Smarter Together* branding.
   - Bespoke locally stored healthcare photography/visuals (hero clinician + hospital exterior + glowing holographic heart, doctor portraits, surgical theater / ICU / diagnostic facilities, patient portrait, health insights visuals) with zero broken external URLs.
3. **Navigation & Page Structure:**
   - Top utility bar (24/7 Emergency helpline, Demo Notice badge, Quick Portals & Demo link, language/accessibility cue).
   - Sticky glassmorphic main navbar with animated route/section underline, Book Appointment CTA, and responsive mobile drawer.
   - Initial route placeholders for all V2–V8 routes (`/about`, `/departments`, `/doctors`, `/appointments/book`, `/appointments/manage`, `/facilities`, `/emergency`, `/packages`, `/contact`, `/whatsapp-demo`, `/admin`, `/reception`, `/demo`, etc.) clearly labelled as scheduled for upcoming phases.
4. **All 18 Homepage Sections:**
   1. Top utility navigation
   2. Sticky premium navbar
   3. Cinematic hero section with 3D/holographic medical accent & floating stats bar
   4. Animated hospital statistics (`24+ Specialist Doctors`, `12 Departments`, `50K+ Happy Patients`, `24/7 Emergency Care`)
   5. Medical specialties grid (12 specialties with interactive hover tilt & glow)
   6. Featured doctors showcase (with hover zoom & availability badges)
   7. Hospital introduction ("A Multispecialty Hospital Built for Tomorrow")
   8. Advanced facilities showcase (Operation Theatres, ICU, Diagnostics, 24/7 Pharmacy, Lab, Rooms)
   9. Digital patient journey (5-step animated flow)
   10. Online appointment experience preview (interactive V1 preview clearly tagged as live in V4)
   11. WhatsApp digital assistance preview (7-in-1 mobile mockup)
   12. AI-powered website assistant introduction (chat preview card + non-intrusive floating launcher preview)
   13. Health packages (Basic, Executive, Cardiac Checkup cards)
   14. Sample patient feedback carousel
   15. Health awareness articles (3-card insights strip)
   16. Frequently asked questions accordion
   17. Contact and appointment call-to-action + hospital map preview
   18. Premium footer with STIF AI branding and demo disclaimer
5. **V1 Verification:**
   - Local Vite dev server run and inspected on desktop and mobile viewports via browser subagent.
   - Zero console errors, zero broken images, zero horizontal overflow, visual parity check against reference image.
