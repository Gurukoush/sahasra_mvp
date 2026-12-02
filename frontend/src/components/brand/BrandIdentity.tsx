import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const AbcHospitalLogo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
}) => {
  const iconDims = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`${iconDims} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488]/30 via-[#063D3B] to-[#051114] border border-[#2DD4BF]/40 shadow-[0_0_20px_rgba(13,148,136,0.35)]`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path
            d="M15 6H21V15H30V21H21V30H15V21H6V15H15V6Z"
            fill="url(#abcTealGrad)"
            stroke="#DDF5ED"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M7 18H12.5L15 13.5L18.5 22.5L21.5 16L23.5 18H29"
            stroke="#041517"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="abcTealGrad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2DD4BF" />
              <stop offset="1" stopColor="#0D9488" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="leading-tight">
        <span className={`block font-bold tracking-tight text-[#F8FAFC] ${titleSize}`}>
          ABC Hospital
        </span>
        {showTagline && (
          <span className="block text-[11px] font-medium tracking-wide text-[#2DD4BF]">
            Advanced Care. Better Lives.
          </span>
        )}
      </div>
    </div>
  );
};

interface StifAiBadgeProps {
  compact?: boolean;
  className?: string;
}

export const StifAiBadge: React.FC<StifAiBadgeProps> = ({ compact = false, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl border border-[#F97316]/35 bg-[#091D20]/90 px-3 py-2 shadow-[0_6px_22px_rgba(249,115,22,0.12)] ${className}`}
    >
      <img
        src="/assets/stif-ai-logo.jpg"
        alt="STIF AI — Smarter Together"
        className={`${compact ? 'h-9 w-9' : 'h-11 w-11'} rounded-lg object-cover border border-[#F97316]/40 shrink-0`}
      />
      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#94A3B8]">
            Developed by
          </span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F97316]" />
        </div>
        <div className="text-sm font-bold tracking-tight text-[#F8FAFC]">
          STIF <span className="text-[#F97316]">AI</span>
        </div>
        <div className="text-[11px] font-medium text-[#DDF5ED]/80">Smarter Together</div>
      </div>
    </div>
  );
};

export const DemoPlatformBanner: React.FC<{
  className?: string;
  hideOnMobile?: boolean;
}> = ({ className = '', hideOnMobile = false }) => {
  return (
    <div
      className={`${
        hideOnMobile ? 'hidden sm:inline-flex' : 'inline-flex'
      } items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1 text-[11px] font-medium text-[#FED7AA] ${className}`}
      role="note"
      aria-label="Demonstration platform notice"
    >
      <ShieldAlert className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
      <span>Demo MVP · Fictional Data Only · V1 Showcase</span>
    </div>
  );
};
