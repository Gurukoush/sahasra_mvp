import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  PhoneCall,
  CalendarPlus,
  Menu,
  X,
  MessageCircle,
  LayoutDashboard,
  Sparkles,
  Ambulance,
} from 'lucide-react';
import { AbcHospitalLogo, DemoPlatformBanner } from '../brand/BrandIdentity';
import { HOSPITAL_INFO } from '../../data/homepageData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Patient Services', to: '/patient-services' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Top Utility Navigation */}
      <div className="border-b border-[#2DD4BF]/15 bg-[#041013]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1.5 font-medium text-[#FCA5A5] hover:text-white transition-colors"
            >
              <Ambulance className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>24/7 Emergency: {HOSPITAL_INFO.emergencyDisplay}</span>
            </Link>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#94A3B8]">
              <PhoneCall className="w-3 h-3 text-[#2DD4BF]" />
              <span>Helpdesk: {HOSPITAL_INFO.phoneDisplay}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <DemoPlatformBanner hideOnMobile />
            <div className="flex items-center gap-2 text-[11px]">
              <Link
                to="/whatsapp-demo"
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[#DDF5ED] hover:bg-[#0D9488]/20 transition-colors"
              >
                <MessageCircle className="w-3 h-3 text-[#2DD4BF]" />
                <span>WhatsApp Sim</span>
              </Link>
              <span className="text-[#334155]">|</span>
              <Link
                to="/demo"
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[#FDBA74] hover:bg-[#F97316]/15 transition-colors font-medium"
              >
                <LayoutDashboard className="w-3 h-3 text-[#F97316]" />
                <span>Demo Centre</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Sticky Premium Navbar */}
      <nav
        aria-label="Main navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#051417]/90 backdrop-blur-xl border-[#2DD4BF]/25 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'bg-[#061316]/75 backdrop-blur-md border-[#2DD4BF]/10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="ABC Hospital Home">
            <AbcHospitalLogo size="md" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-[#2DD4BF]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="abc-nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#0D9488] to-[#2DD4BF]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              to="/appointments/manage"
              className="teal-outline-btn rounded-full px-4 py-2 text-xs font-semibold"
            >
              Manage Booking
            </Link>
            <Link
              to="/appointments/book"
              className="teal-glow-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#2DD4BF]/25 bg-[#091D20] p-2 text-[#DDF5ED] hover:border-[#2DD4BF]/50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="lg:hidden overflow-hidden border-t border-[#2DD4BF]/15 bg-[#061619]"
            >
              <div className="space-y-1 px-4 py-4">
                <DemoPlatformBanner className="mb-3" />
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#0D9488]/20 text-[#2DD4BF] border border-[#2DD4BF]/30'
                          : 'text-[#CBD5E1] hover:bg-[#0D9488]/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#2DD4BF]/15">
                  <Link
                    to="/appointments/manage"
                    className="teal-outline-btn text-center rounded-xl px-3 py-2.5 text-xs font-semibold"
                  >
                    Manage Booking
                  </Link>
                  <Link
                    to="/appointments/book"
                    className="teal-glow-btn text-center rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    Book Appointment
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px]">
                  <Link
                    to="/whatsapp-demo"
                    className="rounded-lg border border-[#2DD4BF]/20 bg-[#091D20] py-2 text-[#DDF5ED]"
                  >
                    WhatsApp Sim
                  </Link>
                  <Link
                    to="/reception"
                    className="rounded-lg border border-[#2DD4BF]/20 bg-[#091D20] py-2 text-[#DDF5ED]"
                  >
                    Reception
                  </Link>
                  <Link
                    to="/admin"
                    className="rounded-lg border border-[#F97316]/30 bg-[#091D20] py-2 text-[#FDBA74] inline-flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-[#F97316]" />
                    Admin
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
