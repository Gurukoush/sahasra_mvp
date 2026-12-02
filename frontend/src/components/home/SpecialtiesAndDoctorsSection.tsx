import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Activity,
  Wind,
  ShieldPlus,
  Eye,
  Ear,
  Sparkles,
  Droplets,
  Star,
  Clock,
  ArrowRight,
  CalendarCheck,
} from 'lucide-react';
import { MEDICAL_DEPARTMENTS, FEATURED_DOCTORS } from '../../data/homepageData';
import { ScrollReveal, SectionHeader } from '../motion/MotionPrimitives';

const DEPT_ICON_MAP = {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Activity,
  Wind,
  ShieldPlus,
  Eye,
  Ear,
  Sparkles,
  Droplets,
};

export const SpecialtiesAndDoctorsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* 5. Medical Specialties Grid */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <SectionHeader
              eyebrow="12 Centers of Excellence"
              title="Our Medical Specialties"
              description="Comprehensive multidisciplinary care backed by sub-specialty consultants, precision diagnostics, and evidence-based clinical protocols."
            />
            <Link
              to="/departments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4BF] hover:text-[#DDF5ED] transition-colors shrink-0"
            >
              <span>Explore All 12 Departments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {MEDICAL_DEPARTMENTS.map((dept, index) => {
              const Icon = DEPT_ICON_MAP[dept.iconName];
              return (
                <motion.div
                  key={dept.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.35) }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4, rotateX: 2, rotateY: -2 }}
                  style={{ transformPerspective: 900 }}
                >
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-4 sm:p-5"
                  >
                    <div>
                      <div className="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#2DD4BF]/25 bg-[#063D3B]/60 text-[#2DD4BF] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0D9488]/25">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#2DD4BF] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                        {dept.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-[#2DD4BF]/90">
                      <span>
                        {dept.doctorsCount} {dept.doctorsCount === 1 ? 'Specialist' : 'Specialists'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Doctors Showcase */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/70 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <SectionHeader
              eyebrow="Specialist Leadership"
              title="Featured Doctors"
              description="Consult experienced board-certified specialists across 12 clinical departments (demonstration profiles; full 24-doctor directory in V2/V3)."
            />
            <Link
              to="/doctors"
              className="teal-outline-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shrink-0"
            >
              <span>View Full 24-Doctor Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_DOCTORS.map((doc, idx) => (
              <ScrollReveal key={doc.id} delay={idx * 0.08}>
                <article className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative h-64 overflow-hidden bg-[#041013]">
                    <img
                      src={doc.image}
                      alt={`${doc.name} — ${doc.specialty}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#06181B] via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/40 bg-[#041417]/85 px-3 py-1 text-[11px] font-semibold text-[#DDF5ED] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                      {doc.availabilityBadge}
                    </span>
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#041417]/85 px-2.5 py-1 text-[11px] font-semibold text-[#FDE68A] border border-[#F59E0B]/30">
                      <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                      {doc.rating}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#2DD4BF] transition-colors">
                        {doc.name}
                      </h3>
                      <p className="text-sm font-medium text-[#2DD4BF]">{doc.specialty}</p>
                      <p className="mt-1.5 text-xs text-[#94A3B8]">{doc.qualification}</p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#2DD4BF]/15 pt-3 text-xs text-[#CBD5E1]">
                        <span>{doc.experienceYears}+ Years Exp.</span>
                        <span className="font-semibold text-[#DDF5ED]">
                          ₹{doc.consultationFee} (Demo)
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                        <Clock className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                        <span>{doc.availabilityHours}</span>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      <Link
                        to={`/doctors/${doc.slug}`}
                        className="teal-outline-btn text-center rounded-xl py-2.5 text-xs font-semibold"
                      >
                        View Profile
                      </Link>
                      <Link
                        to={`/appointments/book?doctor=${doc.slug}`}
                        className="teal-glow-btn inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>Book Slot</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
