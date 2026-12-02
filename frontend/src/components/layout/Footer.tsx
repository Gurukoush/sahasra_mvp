import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { AbcHospitalLogo, StifAiBadge } from '../brand/BrandIdentity';
import { HOSPITAL_INFO } from '../../data/homepageData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-[#2DD4BF]/20 bg-[#040E11] text-[#CBD5E1]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2DD4BF]/60 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <AbcHospitalLogo size="lg" />
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-sm">
              A next-generation digital multispecialty healthcare demonstration platform delivering
              connected patient booking, AI assistance, and seamless clinical coordination.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl border border-[#F97316]/25 bg-[#F97316]/5 px-3 py-2 text-xs text-[#FED7AA]">
              <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <span>{HOSPITAL_INFO.demoDisclaimer}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F8FAFC] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Departments', to: '/departments' },
                { label: 'Find a Doctor', to: '/doctors' },
                { label: 'Facilities', to: '/facilities' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#94A3B8] hover:text-[#2DD4BF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F8FAFC] mb-4">
              Patient & Digital Portals
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Book Appointment', to: '/appointments/book' },
                { label: 'Manage Appointments', to: '/appointments/manage' },
                { label: 'Health Packages', to: '/packages' },
                { label: 'WhatsApp Simulator', to: '/whatsapp-demo' },
                { label: 'Receptionist Portal', to: '/reception' },
                { label: 'Admin Portal', to: '/admin' },
                { label: 'Demo Launch Centre', to: '/demo' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#2DD4BF] transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & STIF AI */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#F8FAFC] mb-4">
                Contact (Demo)
              </h3>
              <ul className="space-y-3 text-sm text-[#94A3B8]">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.address}</span>
                </li>
              </ul>
            </div>

            <StifAiBadge compact />
          </div>
        </div>

        {/* Bottom Legal & Partner Strip */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#2DD4BF]/15 pt-6 pb-10 sm:pb-4 lg:pr-36 sm:flex-row sm:items-center sm:justify-between text-xs text-[#64748B]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 ABC Hospital. Demonstration Healthcare MVP.</span>
            <Link to="/privacy-terms" className="hover:text-[#2DD4BF] transition-colors">
              Privacy Policy & Terms
            </Link>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1 hover:text-[#2DD4BF] transition-colors"
            >
              <span>FAQs</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex items-center gap-2 text-[#94A3B8]">
            <span>Powered by</span>
            <span className="font-bold text-[#F8FAFC]">
              STIF <span className="text-[#F97316]">AI</span>
            </span>
            <span className="text-[#475569]">·</span>
            <span className="text-[#DDF5ED]/80">Smarter Together</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
