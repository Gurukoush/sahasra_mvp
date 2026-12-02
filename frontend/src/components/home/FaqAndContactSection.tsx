import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Phone, Mail, MapPin, CalendarPlus, ArrowRight, ShieldCheck } from 'lucide-react';
import { HOME_FAQS, HOSPITAL_INFO } from '../../data/homepageData';
import { ScrollReveal, SectionHeader } from '../motion/MotionPrimitives';

export const FaqAndContactSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(HOME_FAQS[0].id);

  return (
    <>
      {/* 16. Frequently Asked Questions */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Patient Guidance"
            title="Frequently Asked Questions"
            description="Quick answers on appointment booking, rescheduling, insurance support, and emergency care."
            className="mb-10"
          />

          <div className="space-y-3">
            {HOME_FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="glass-panel overflow-hidden rounded-2xl border border-[#2DD4BF]/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#F8FAFC] hover:text-[#2DD4BF] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#2DD4BF]/30 bg-[#063D3B]/60 text-[#2DD4BF]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#2DD4BF]/15 px-5 py-4 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 17. Contact & Appointment Call-to-Action */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#2DD4BF]/30">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#0D9488]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    Get in Touch
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                    Ready for Connected, Compassionate Care?
                  </h2>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    Schedule a specialist consultation, request a reception callback, or explore our
                    interactive executive demonstration portals.
                  </p>

                  <div className="space-y-3 text-sm text-[#DDF5ED]">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                      <span>{HOSPITAL_INFO.phoneDisplay}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                      <span>{HOSPITAL_INFO.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                      <span>{HOSPITAL_INFO.address}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/appointments/book"
                      className="teal-glow-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Book Appointment</span>
                    </Link>
                    <Link
                      to="/contact"
                      className="teal-outline-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
                    >
                      <span>Request Callback</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Styled Hospital Campus Locator Card (Zero External API Cost) */}
                <div className="lg:col-span-6">
                  <div className="relative overflow-hidden rounded-2xl border border-[#2DD4BF]/30 bg-[#041215] p-6">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(45,212,191,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.2) 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#0D9488]/25 border border-[#2DD4BF]/35 px-3 py-1 text-[11px] font-semibold text-[#DDF5ED]">
                          Campus Locator (Demo Map)
                        </span>
                        <span className="text-[11px] text-[#94A3B8]">12.91° N · 80.22° E</span>
                      </div>

                      <div className="flex items-center justify-center py-8">
                        <div className="relative flex flex-col items-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0D9488] text-[#041517] shadow-[0_0_30px_rgba(45,212,191,0.75)]">
                            <MapPin className="w-6 h-6" />
                          </span>
                          <div className="mt-3 rounded-xl border border-[#2DD4BF]/40 bg-[#05181B]/95 px-4 py-2 text-center shadow-xl">
                            <div className="text-xs font-bold text-white">ABC Hospital Campus</div>
                            <div className="text-[11px] text-[#2DD4BF]">
                              Tech Park Road · Chennai (Demo)
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 px-3.5 py-2.5 text-xs text-[#FED7AA]">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                          <span>Role Portals &amp; Launch Guide</span>
                        </span>
                        <Link to="/demo" className="font-bold text-white hover:underline">
                          Open /demo →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};
