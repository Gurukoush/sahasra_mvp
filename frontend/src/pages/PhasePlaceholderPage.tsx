import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarClock, Layers, ShieldAlert } from 'lucide-react';
import { StifAiBadge } from '../components/brand/BrandIdentity';

interface PhasePlaceholderPageProps {
  title: string;
  routePath: string;
  scheduledVersion: string;
  summary: string;
  plannedCapabilities: string[];
}

export const PhasePlaceholderPage: React.FC<PhasePlaceholderPageProps> = ({
  title,
  routePath,
  scheduledVersion,
  summary,
  plannedCapabilities,
}) => {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#2DD4BF]/30">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FED7AA]">
              <CalendarClock className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Scheduled for {scheduledVersion}</span>
            </span>
            <code className="rounded-lg border border-[#2DD4BF]/25 bg-[#041013] px-3 py-1 text-xs text-[#2DD4BF]">
              {routePath}
            </code>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC]">{title}</h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">{summary}</p>

          <div className="mt-6 rounded-2xl border border-[#2DD4BF]/20 bg-[#051417]/90 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2DD4BF] mb-3">
              <Layers className="w-4 h-4" />
              <span>Planned Capabilities ({scheduledVersion})</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#DDF5ED]">
              {plannedCapabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-[#2DD4BF]/15 bg-[#081F22]/70 px-3 py-2"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2DD4BF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 px-4 py-3 text-xs text-[#FED7AA]">
            <ShieldAlert className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
            <span>
              <strong>V1 Scope Notice:</strong> This V1 release establishes the design system,
              homepage showcase, navigation, and route structure. Backend persistence and operational
              workflows for this module are scheduled for {scheduledVersion}.
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#2DD4BF]/15 pt-6">
            <Link
              to="/"
              className="teal-glow-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
            <StifAiBadge compact />
          </div>
        </div>
      </div>
    </section>
  );
};
