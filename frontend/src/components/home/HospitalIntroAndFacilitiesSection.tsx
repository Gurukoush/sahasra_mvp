import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  HeartHandshake,
  Scan,
  Pill,
  FlaskConical,
  BedDouble,
  CheckCircle2,
  ArrowRight,
  Award,
} from 'lucide-react';
import { HOSPITAL_FACILITIES } from '../../data/homepageData';
import { ScrollReveal, SectionHeader } from '../motion/MotionPrimitives';

const FACILITY_ICONS = {
  Activity,
  HeartHandshake,
  Scan,
  Pill,
  FlaskConical,
  BedDouble,
};

export const HospitalIntroAndFacilitiesSection: React.FC = () => {
  return (
    <>
      {/* 7. Hospital Introduction */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="About ABC Hospital"
                title="A Multispecialty Hospital Built for Tomorrow"
                description="ABC Hospital combines modern tertiary clinical care, compassionate medical teams, and AI-enabled digital workflows — eliminating waiting-room friction from discovery to follow-up."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  '12 Specialized Clinical Centers',
                  'Real-Time Reception Slot Sync',
                  '24/7 Trauma, ICU & Diagnostics',
                  'Multilingual Digital Concierge',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-[#2DD4BF]/20 bg-[#071D20]/80 px-3.5 py-2.5 text-xs sm:text-sm text-[#DDF5ED]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="teal-glow-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-bold"
                >
                  <span>Discover Our Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="inline-flex items-center gap-2 text-xs text-[#94A3B8]">
                  <Award className="w-4 h-4 text-[#F97316]" />
                  <span>Quality &amp; Digital Excellence Showcase</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="lg:col-span-6">
              <div className="glass-panel relative overflow-hidden rounded-3xl p-2 border border-[#2DD4BF]/30">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/assets/hospital-building.jpg"
                    alt="ABC Hospital modern twilight architectural exterior"
                    className="h-72 sm:h-88 w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#051114]/90 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                        Flagship Campus (Demo)
                      </span>
                      <p className="text-sm font-bold text-white">
                        Tech Park Road · Smart Multispecialty Tower
                      </p>
                    </div>
                    <Link
                      to="/gallery"
                      className="rounded-full border border-[#2DD4BF]/40 bg-[#051417]/80 px-3.5 py-1.5 text-xs font-semibold text-[#DDF5ED] backdrop-blur-md hover:bg-[#0D9488]/30 transition-colors"
                    >
                      View Gallery
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 8. Advanced Facilities */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/70 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <SectionHeader
              eyebrow="Clinical Infrastructure"
              title="World-Class Facilities"
              description="Advanced surgical, intensive care, and diagnostic infrastructure engineered for safer clinical outcomes."
            />
            <Link
              to="/facilities"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4BF] hover:text-[#DDF5ED] transition-colors shrink-0"
            >
              <span>All Facilities &amp; Tech</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <ScrollReveal className="lg:col-span-6">
              <div className="glass-panel relative overflow-hidden rounded-3xl p-2 border border-[#2DD4BF]/30">
                <img
                  src="/assets/facility-ot.jpg"
                  alt="ABC Hospital modular hybrid robotic operating theatre"
                  className="h-72 sm:h-96 w-full rounded-2xl object-cover"
                />
                <div className="mt-2 flex items-center justify-between px-3 py-2 text-xs text-[#94A3B8]">
                  <span>Hybrid Robotic Surgical Suite &amp; Laminar Flow OT</span>
                  <span className="font-semibold text-[#2DD4BF]">ISO Class-5 Sterile</span>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HOSPITAL_FACILITIES.map((facility, idx) => {
                const Icon = FACILITY_ICONS[facility.iconName];
                return (
                  <ScrollReveal key={facility.id} delay={idx * 0.05}>
                    <div className="glass-panel glass-panel-hover h-full rounded-2xl p-4">
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2DD4BF]/25 bg-[#063D3B]/60 text-[#2DD4BF]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#F8FAFC]">{facility.title}</h3>
                      <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
