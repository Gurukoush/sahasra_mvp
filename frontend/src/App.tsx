import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';
import { PhasePlaceholderPage } from './pages/PhasePlaceholderPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* V2 Public Website Routes */}
          <Route
            path="/about"
            element={
              <PhasePlaceholderPage
                title="About ABC Hospital"
                routePath="/about"
                scheduledVersion="V2"
                summary="Hospital vision, clinical governance, accreditations showcase, and leadership team."
                plannedCapabilities={[
                  'Multispecialty clinical mission & story',
                  'Hospital infrastructure highlights',
                  'Quality & patient safety metrics',
                  'STIF AI digital partnership overview',
                ]}
              />
            }
          />
          <Route
            path="/departments"
            element={
              <PhasePlaceholderPage
                title="Medical Departments"
                routePath="/departments"
                scheduledVersion="V2"
                summary="Explore all 12 clinical centers of excellence with specialty services and care teams."
                plannedCapabilities={[
                  '12 searchable medical departments',
                  'Specialty procedures & treatments',
                  'Department-level doctor links',
                  'Direct consultation booking shortcuts',
                ]}
              />
            }
          />
          <Route
            path="/departments/:slug"
            element={
              <PhasePlaceholderPage
                title="Department Details"
                routePath="/departments/:slug"
                scheduledVersion="V2"
                summary="Dedicated specialty overview, diagnostic facilities, procedures, and assigned consultants."
                plannedCapabilities={[
                  'Overview, Services, Doctors & Facilities tabs',
                  'Specialist profiles filtered by department',
                  'Department-specific FAQs',
                  'Instant booking pre-filled with department',
                ]}
              />
            }
          />
          <Route
            path="/doctors"
            element={
              <PhasePlaceholderPage
                title="Find a Doctor"
                routePath="/doctors"
                scheduledVersion="V2 & V3"
                summary="Searchable directory of 24 fictional demonstration specialists across all 12 departments."
                plannedCapabilities={[
                  'Filter by specialty, availability & search query',
                  '24 seeded doctor biographies (V3)',
                  'Consultation fee & schedule overview',
                  'Direct profile and slot booking links',
                ]}
              />
            }
          />
          <Route
            path="/doctors/:slug"
            element={
              <PhasePlaceholderPage
                title="Doctor Profile"
                routePath="/doctors/:slug"
                scheduledVersion="V2 & V3"
                summary="Complete specialist profile with qualifications, approved biography, consultation schedule, and slot preview."
                plannedCapabilities={[
                  'Approved fictional doctor biography',
                  'Weekly consultation timetable',
                  'Patient rating summary',
                  'One-click slot booking pre-selection',
                ]}
              />
            }
          />
          <Route
            path="/facilities"
            element={
              <PhasePlaceholderPage
                title="Facilities & Infrastructure"
                routePath="/facilities"
                scheduledVersion="V2"
                summary="Detailed showcase of modular operating theatres, ICU, 3T MRI/CT diagnostics, 24/7 pharmacy, and smart rooms."
                plannedCapabilities={[
                  'Surgical suites & ICU capabilities',
                  'Imaging & NABL laboratory overview',
                  'In-patient room categories',
                  '24/7 pharmacy & emergency access',
                ]}
              />
            }
          />
          <Route
            path="/emergency"
            element={
              <PhasePlaceholderPage
                title="24/7 Emergency & Trauma Care"
                routePath="/emergency"
                scheduledVersion="V2"
                summary="Rapid emergency contact guidance, ambulance desk, triage overview, and non-clinical demonstration disclaimer."
                plannedCapabilities={[
                  '24/7 emergency helpline & trauma bay overview',
                  'Stroke & cardiac golden-hour readiness',
                  'Campus ambulance entrance directions',
                  'Clear demonstration safety notice',
                ]}
              />
            }
          />
          <Route
            path="/patient-services"
            element={
              <PhasePlaceholderPage
                title="Patient Services"
                routePath="/patient-services"
                scheduledVersion="V2"
                summary="Central hub for appointments, health packages, cashless insurance, visitor guidance, and patient support."
                plannedCapabilities={[
                  'Digital booking & management links',
                  'Preventive checkup packages',
                  'Insurance & TPA desk guidance',
                  'Feedback & callback support',
                ]}
              />
            }
          />
          <Route
            path="/packages"
            element={
              <PhasePlaceholderPage
                title="Health Checkup Packages"
                routePath="/packages"
                scheduledVersion="V2"
                summary="Preventive checkup comparisons covering Basic, Executive Full-Body, and Comprehensive Cardiac packages."
                plannedCapabilities={[
                  'Side-by-side test panel breakdown',
                  'Fasting & preparation instructions',
                  'Transparent demonstration pricing',
                  'Package enquiry integration',
                ]}
              />
            }
          />
          <Route
            path="/insurance"
            element={
              <PhasePlaceholderPage
                title="Insurance & Cashless Desk"
                routePath="/insurance"
                scheduledVersion="V2"
                summary="Cashless TPA network guidance, pre-authorization checklist, and billing support."
                plannedCapabilities={[
                  'Sample empaneled TPA directory',
                  'Admission documentation checklist',
                  'Corporate wellness tie-ups',
                  'Billing desk callback link',
                ]}
              />
            }
          />
          <Route
            path="/gallery"
            element={
              <PhasePlaceholderPage
                title="Hospital Gallery"
                routePath="/gallery"
                scheduledVersion="V2"
                summary="Visual tour of ABC Hospital architecture, clinical suites, diagnostic wings, and patient lounges."
                plannedCapabilities={[
                  'Filterable campus & clinical photo gallery',
                  'Lightbox preview',
                  'Facility caption metadata',
                  'Zero broken image guarantees',
                ]}
              />
            }
          />
          <Route
            path="/blogs"
            element={
              <PhasePlaceholderPage
                title="Health Insights & Articles"
                routePath="/blogs"
                scheduledVersion="V2"
                summary="Preventive healthcare articles curated by ABC Hospital clinical departments."
                plannedCapabilities={[
                  'Department-tagged health education articles',
                  'Full editorial reader view',
                  'Related specialist links',
                  'Search & category filters',
                ]}
              />
            }
          />
          <Route
            path="/feedback"
            element={
              <PhasePlaceholderPage
                title="Patient Feedback"
                routePath="/feedback"
                scheduledVersion="V2 & V4"
                summary="Share demonstration visit feedback routed directly to administration and reception review queues."
                plannedCapabilities={[
                  'Department & rating submission form',
                  'Persistent SQLite feedback storage (V3–V4)',
                  'Reception forwarding workflow (V6)',
                  'Admin feedback analytics (V5)',
                ]}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PhasePlaceholderPage
                title="Contact & Callback Request"
                routePath="/contact"
                scheduledVersion="V2 & V4"
                summary="Hospital contact details, campus map, and callback request intake synchronized with reception."
                plannedCapabilities={[
                  'Callback request form',
                  'Persistent queue visible to reception (V4/V6)',
                  'Department & helpdesk contacts',
                  'Campus directions & visiting hours',
                ]}
              />
            }
          />
          <Route
            path="/faqs"
            element={
              <PhasePlaceholderPage
                title="Frequently Asked Questions"
                routePath="/faqs"
                scheduledVersion="V2"
                summary="Searchable knowledge base covering appointments, diagnostics, insurance, and hospital policies."
                plannedCapabilities={[
                  'Categorized patient FAQs',
                  'Keyword filtering',
                  'Direct AI assistant & booking links',
                  'Emergency escalation disclaimer',
                ]}
              />
            }
          />
          <Route
            path="/careers"
            element={
              <PhasePlaceholderPage
                title="Careers — Join ABC Hospital"
                routePath="/careers"
                scheduledVersion="V2"
                summary="Explore clinical, nursing, allied health, and healthcare technology openings (demonstration listings)."
                plannedCapabilities={[
                  'Open clinical & admin roles',
                  'Hospital culture & values',
                  'Application enquiry modal',
                  'STIF AI innovation team spotlight',
                ]}
              />
            }
          />
          <Route
            path="/privacy-terms"
            element={
              <PhasePlaceholderPage
                title="Privacy Policy & Demonstration Terms"
                routePath="/privacy-terms"
                scheduledVersion="V2"
                summary="Platform privacy notice, fictional data policy, and non-clinical demonstration terms."
                plannedCapabilities={[
                  'Demonstration-only data disclaimer',
                  'Patient verification policy',
                  'No external patient messaging guarantee',
                  'Terms of platform preview',
                ]}
              />
            }
          />

          {/* V4 Appointment Routes */}
          <Route
            path="/appointments/book"
            element={
              <PhasePlaceholderPage
                title="Book an Appointment"
                routePath="/appointments/book"
                scheduledVersion="V2 UI · V4 Live API"
                summary="Guided 5-step appointment request flow backed by transaction-safe SQLite slot validation."
                plannedCapabilities={[
                  'Department, doctor, date & slot selection',
                  'Unique appointment reference generation',
                  'Double-booking prevention (V4)',
                  'Reception verification & confirmation (V6)',
                ]}
              />
            }
          />
          <Route
            path="/appointments/manage"
            element={
              <PhasePlaceholderPage
                title="Manage Appointments"
                routePath="/appointments/manage"
                scheduledVersion="V2 UI · V4 Live API"
                summary="Verified patient self-service portal to check status, reschedule, or cancel appointments."
                plannedCapabilities={[
                  'Reference + demo identity verification',
                  'Live status synced with reception',
                  'Reschedule & cancellation requests',
                  'Channel notification history',
                ]}
              />
            }
          />

          {/* V5–V9 Operational & Simulator Portals */}
          <Route
            path="/whatsapp-demo"
            element={
              <PhasePlaceholderPage
                title="WhatsApp Automation Simulator"
                routePath="/whatsapp-demo"
                scheduledVersion="V7"
                summary="7-in-1 mobile messaging simulator supporting English, Telugu, and Hindi with full backend synchronization."
                plannedCapabilities={[
                  'Online appointment booking & management',
                  'Multilingual EN / Telugu / Hindi menus',
                  'Doctor search, location, callback & feedback',
                  'Live reception confirmation notifications',
                ]}
              />
            }
          />
          <Route
            path="/reception"
            element={
              <PhasePlaceholderPage
                title="Receptionist Operations Dashboard"
                routePath="/reception"
                scheduledVersion="V6"
                summary="Role-restricted front-desk command center for verifying, confirming, rescheduling, and checking in patients."
                plannedCapabilities={[
                  'Unified Web + WhatsApp + AI request queue',
                  'Confirm, suggest alternatives, reschedule, cancel',
                  'Arrival, visit completion & no-show tracking',
                  'Callback queue & authorized appointment lookup',
                ]}
              />
            }
          />
          <Route
            path="/admin"
            element={
              <PhasePlaceholderPage
                title="Hospital Administration Dashboard"
                routePath="/admin"
                scheduledVersion="V5"
                summary="Executive operations portal with live database analytics, doctors/departments CRUD, audit logs, and demo reset."
                plannedCapabilities={[
                  'Real-time SQLite KPI & Recharts analytics',
                  'Doctors, departments & schedule management',
                  'WhatsApp & AI conversation transcripts',
                  'Staff RBAC, audit logs & controlled demo reset',
                ]}
              />
            }
          />
          <Route
            path="/demo"
            element={
              <PhasePlaceholderPage
                title="CEO & Executive Demo Launch Centre"
                routePath="/demo"
                scheduledVersion="V9"
                summary="Single launchpad for demonstrating every connected channel, staff credentials, architecture diagram, and DB reset."
                plannedCapabilities={[
                  'Launch cards for Website, WhatsApp, AI, Reception & Admin',
                  'Documented demo patient & staff credentials',
                  'Step-by-step executive walkthrough script',
                  'Controlled SQLite demonstration reset',
                ]}
              />
            }
          />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <PhasePlaceholderPage
                title="Page Not Found"
                routePath="404"
                scheduledVersion="V1"
                summary="The requested route does not exist. Return to the ABC Hospital homepage to explore our digital healthcare platform."
                plannedCapabilities={[
                  'Navigate via top menu or footer links',
                  'Explore 18 homepage showcase sections',
                ]}
              />
            }
          />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  );
}

export default App;
