import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  CalendarCheck,
  MessageCircle,
  Bot,
  ClipboardList,
  PhoneCall,
  MessageSquareHeart,
  Check,
  ArrowRight,
  Send,
  Sparkles,
  Search,
  Building2,
} from 'lucide-react';
import { KEY_DIGITAL_SERVICES, PATIENT_JOURNEY_STEPS } from '../../data/homepageData';
import { ScrollReveal, SectionHeader } from '../motion/MotionPrimitives';

const SERVICE_ICONS = {
  CalendarCheck,
  MessageCircle,
  Bot,
  ClipboardList,
  PhoneCall,
  MessageSquareHeart,
};

const DEMO_SLOTS = ['09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM'];

export const DigitalCareAndChannelsSection: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState('Cardiology');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');

  return (
    <>
      {/* 9. Digital Patient Journey */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Connected Experience"
            title="A Simple & Seamless Patient Journey"
            description="Every touchpoint — online portal, WhatsApp simulator, AI assistant, and reception desk — keeps your care timeline synchronized."
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.06}>
                <div className="glass-panel glass-panel-hover relative h-full rounded-2xl p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488] to-[#063D3B] text-xs font-extrabold text-[#F8FAFC] border border-[#2DD4BF]/40">
                      {item.step}
                    </span>
                    {idx < PATIENT_JOURNEY_STEPS.length - 1 && (
                      <ArrowRight className="hidden lg:block w-4 h-4 text-[#2DD4BF]/50" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* 6 Digital Service Quick Tiles */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {KEY_DIGITAL_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.icon];
              return (
                <Link
                  key={svc.id}
                  to={svc.href}
                  className="glass-panel glass-panel-hover group flex flex-col items-center text-center rounded-2xl p-4"
                >
                  <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#2DD4BF]/25 bg-[#063D3B]/60 text-[#2DD4BF] group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC] group-hover:text-[#2DD4BF]">
                    {svc.title}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#94A3B8]">{svc.subtitle}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Online Appointment Experience Preview */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/70 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5 space-y-5">
              <SectionHeader
                eyebrow="Smart Scheduling Preview"
                title="Online Appointment Experience"
                description="Patients pick their specialty, specialist, and preferred slot — reception verifies live doctor availability and sends instant confirmation."
              />
              <div className="rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 px-4 py-3 text-xs text-[#FED7AA]">
                <strong>V1 Interactive Preview:</strong> Full backend booking submission, transaction
                locking &amp; reception confirmation queue will go live in <strong>V3–V4</strong>.
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/appointments/book"
                  className="teal-glow-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold"
                >
                  <span>Open Booking Preview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/appointments/manage"
                  className="teal-outline-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                >
                  <span>Manage Appointments</span>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-5 sm:p-7 border border-[#2DD4BF]/30">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#2DD4BF]/15 pb-4">
                  <span className="text-sm font-bold text-[#F8FAFC]">
                    Book an Appointment (UI Preview)
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                    {['1. Dept', '2. Doctor', '3. Time', '4. Confirm'].map((step, i) => (
                      <span
                        key={step}
                        className={`rounded-full px-2.5 py-0.5 ${
                          i < 3
                            ? 'bg-[#0D9488]/25 text-[#2DD4BF] border border-[#2DD4BF]/30'
                            : 'bg-[#091D20] text-[#64748B]'
                        }`}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="preview-dept"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Select Department
                    </label>
                    <select
                      id="preview-dept"
                      value={selectedDept}
                      onChange={(e) => setSelectedDept(e.target.value)}
                      className="w-full rounded-xl border border-[#2DD4BF]/25 bg-[#051215] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#2DD4BF] focus:outline-none"
                    >
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>Orthopaedics</option>
                      <option>General Medicine</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="preview-doctor"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Specialist Doctor
                    </label>
                    <select
                      id="preview-doctor"
                      className="w-full rounded-xl border border-[#2DD4BF]/25 bg-[#051215] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#2DD4BF] focus:outline-none"
                      defaultValue="Dr. Aarav Menon"
                    >
                      <option>Dr. Aarav Menon ({selectedDept})</option>
                      <option>Dr. Kavya Rao</option>
                      <option>Dr. Rohan Iyer</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-2">
                    Preferred Slot Preview
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {DEMO_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                            active
                              ? 'bg-[#0D9488] text-[#041517] shadow-[0_0_20px_rgba(13,148,136,0.5)]'
                              : 'border border-[#2DD4BF]/20 bg-[#051215] text-[#CBD5E1] hover:border-[#2DD4BF]/50'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2DD4BF]/15 pt-4">
                  <span className="text-xs text-[#94A3B8]">
                    Selected: <strong className="text-[#DDF5ED]">{selectedDept}</strong> ·{' '}
                    <strong className="text-[#2DD4BF]">{selectedSlot}</strong>
                  </span>
                  <Link
                    to="/appointments/book"
                    className="teal-glow-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                  >
                    <span>Continue in Booking Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 11. WhatsApp Digital Assistance & 12. AI-Powered Website Assistant */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* 11. WhatsApp Digital Assistance */}
          <ScrollReveal className="lg:col-span-6">
            <div className="glass-panel h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#2DD4BF]/25">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#0D9488]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF] mb-4">
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Simulator (Scheduled V7)
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  7-in-1 WhatsApp Digital Assistant
                </h2>
                <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  Realistic patient messaging simulator supporting English, Telugu, and Hindi —
                  connecting directly to reception confirmations.
                </p>

                {/* Mobile Chat Mockup */}
                <div className="mt-6 rounded-2xl border border-[#2DD4BF]/30 bg-[#041412] overflow-hidden shadow-inner">
                  <div className="flex items-center justify-between bg-[#064E3B] px-4 py-2.5 text-xs text-white">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                      <span className="font-bold">ABC Hospital · AI Simulator (Demo)</span>
                    </div>
                    <span className="text-[10px] text-[#A7F3D0]">EN / TE / HI</span>
                  </div>
                  <div className="p-4 space-y-2.5 text-xs">
                    <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-[#092924] border border-[#2DD4BF]/20 p-3 text-[#E2E8F0]">
                      <p className="font-semibold text-[#DDF5ED] mb-1.5">
                        Welcome to ABC Hospital! How may I assist you today?
                      </p>
                      <ol className="space-y-1 text-[11px] text-[#CBD5E1]">
                        <li>1. Book an Appointment</li>
                        <li>2. Share Feedback</li>
                        <li>3. Locate Hospital</li>
                        <li>4. Manage Appointments</li>
                        <li>5. Change Language (EN / తెలుగు / हिन्दी)</li>
                        <li>6. Request a Callback</li>
                        <li>7. Find a Doctor</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    Cloud API Adapter Ready
                  </span>
                </div>
                <Link
                  to="/whatsapp-demo"
                  className="teal-glow-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold"
                >
                  <span>Preview Simulator Route</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 12. AI-Powered Website Assistant Intro */}
          <ScrollReveal delay={0.1} id="ai-assistant" className="lg:col-span-6">
            <div className="glass-panel h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#2DD4BF]/25">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/35 bg-[#F97316]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FDBA74] mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                  Powered by STIF AI (Full Tools in V8)
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  AI-Powered Website Assistant
                </h2>
                <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  Guided hospital concierge grounded strictly in approved hospital records —
                  never inventing doctors or giving medical diagnoses.
                </p>

                {/* Live Chat Card Preview */}
                <div className="mt-6 rounded-2xl border border-[#2DD4BF]/30 bg-[#051619] overflow-hidden">
                  <div className="flex items-center gap-3 border-b border-[#2DD4BF]/20 bg-[#063D3B]/70 px-4 py-3">
                    <img
                      src="/assets/ai-bot-avatar.jpg"
                      alt="ABC Hospital AI Concierge"
                      className="h-10 w-10 rounded-full object-cover border border-[#2DD4BF]/50"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">ABC Hospital AI</div>
                      <div className="text-[11px] text-[#DDF5ED]/80">
                        Optional Gemini API + Rule-Based Fallback
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="rounded-xl bg-[#092427] border border-[#2DD4BF]/20 p-3 text-xs text-[#E2E8F0]">
                      Hello! I can help you explore departments, check doctor consultation hours, or
                      guide your appointment booking.
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      {[
                        { label: 'Find a Doctor', icon: Search },
                        { label: 'Book Appointment', icon: CalendarCheck },
                        { label: 'Hospital Info', icon: Building2 },
                        { label: 'Talk to Reception', icon: PhoneCall },
                      ].map((chip) => {
                        const Icon = chip.icon;
                        return (
                          <div
                            key={chip.label}
                            className="flex items-center gap-1.5 rounded-lg border border-[#2DD4BF]/20 bg-[#071A1D] px-2.5 py-2 text-[#DDF5ED]"
                          >
                            <Icon className="w-3.5 h-3.5 text-[#2DD4BF]" />
                            <span>{chip.label}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[#2DD4BF]/20 bg-[#041013] px-3 py-2 text-xs text-[#64748B]">
                      <span>Ask anything (click “Ask ABC AI” bottom-right)...</span>
                      <Send className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#94A3B8]">
                  Server-validated tools &amp; explicit confirmation
                </span>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => {
                    const btn = document.querySelector<HTMLButtonElement>(
                      'button[aria-label="Open ABC Hospital AI Assistant"]'
                    );
                    btn?.click();
                  }}
                  className="teal-outline-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  <Bot className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  <span>Open Floating AI Preview</span>
                </motion.button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};
