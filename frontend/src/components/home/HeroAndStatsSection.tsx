import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import {
  CalendarPlus,
  Search,
  Stethoscope,
  Building2,
  Heart,
  Clock,
  Sparkles,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { HERO_STATS } from '../../data/homepageData';
import { AmbientTealField, AnimatedCounter } from '../motion/MotionPrimitives';

const STAT_ICONS = {
  Stethoscope,
  Building2,
  Heart,
  Clock,
};

export const HeroAndStatsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion || !floatingCardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(floatingCardRef.current, {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section className="relative overflow-hidden border-b border-[#2DD4BF]/15 bg-[#051114]">
      {/* Background Hero Composite Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero-hospital-doctor.jpg"
          alt="ABC Hospital physician with modern twilight hospital facade and holographic heart"
          className="h-full w-full object-cover object-center lg:object-right opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051114] via-[#051114]/88 to-[#051114]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#051114] via-transparent to-[#051114]/45"
          aria-hidden="true"
        />
      </div>

      {/* Subtle 3D Particle Accent */}
      <AmbientTealField />

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-24 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Typography Block */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#063D3B]/60 px-3.5 py-1.5 text-xs font-medium text-[#DDF5ED] backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2DD4BF]" />
              <span>AI-Powered Multispecialty Healthcare · Powered by STIF AI</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08]"
            >
              Advanced Care.
              <span className="block bg-gradient-to-r from-[#DDF5ED] via-[#2DD4BF] to-[#0D9488] bg-clip-text text-transparent">
                Better Lives.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-xl text-base sm:text-lg text-[#CBD5E1] leading-relaxed"
            >
              A next-generation hospital experience powered by AI and connected digital care —
              uniting specialist clinicians, instant slot scheduling, WhatsApp assistance, and
              hospital operations on one platform.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                to="/appointments/book"
                className="teal-glow-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/doctors"
                className="teal-outline-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                <Search className="w-4 h-4 text-[#2DD4BF]" />
                <span>Find a Doctor</span>
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/35 bg-[#F97316]/10 px-4 py-3 text-xs font-semibold text-[#FED7AA] hover:bg-[#F97316]/20 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                <span>Explore Demo Hub</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Floating Telemetry Accent Card */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end pb-2">
            <div
              ref={floatingCardRef}
              className="glass-panel max-w-[265px] rounded-2xl p-3.5 border border-[#2DD4BF]/30"
            >
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                  <Activity className="w-3.5 h-3.5" />
                  Connected Care Sync
                </span>
                <span className="rounded-full bg-[#0D9488]/25 px-2 py-0.5 text-[10px] font-semibold text-[#DDF5ED]">
                  24/7 Active
                </span>
              </div>
              <svg viewBox="0 0 240 42" className="w-full h-10 mb-2" aria-hidden="true">
                <path
                  d="M0 22 H48 L60 8 L72 35 L84 12 L96 28 L108 22 H152 L162 10 L172 32 L184 18 L194 22 H240"
                  fill="none"
                  stroke="#2DD4BF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-ecg"
                />
              </svg>
              <p className="text-xs text-[#CBD5E1] leading-snug">
                Web, WhatsApp Simulator &amp; Reception queues sync to one authoritative clinical
                platform (full live DB in V3).
              </p>
            </div>
          </div>
        </div>

        {/* 4. Animated Hospital Statistics Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5"
        >
          {HERO_STATS.map((stat) => {
            const Icon = STAT_ICONS[stat.icon];
            return (
              <div
                key={stat.label}
                className="glass-panel glass-panel-hover flex items-center gap-3.5 rounded-2xl px-4 py-4 sm:px-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2DD4BF]/30 bg-[#0D9488]/15 text-[#2DD4BF]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs font-medium text-[#94A3B8]">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
