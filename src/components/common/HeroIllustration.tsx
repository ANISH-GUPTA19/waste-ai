import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg select-none">
      <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-elevated">
        <svg
          viewBox="0 0 460 360"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of smart AI waste scanning, recycling leaves, and color-coded segregation bins"
        >
          <defs>
            <linearGradient id="bgMint" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F0FDF4" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
            <linearGradient id="scanBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Background Rounded Canvas */}
          <rect x="10" y="10" width="440" height="340" rx="24" fill="url(#bgMint)" />

          {/* Decorative Organic Leaves */}
          <path
            d="M48 92 C48 56, 84 42, 106 42 C106 78, 78 96, 48 92 Z"
            fill="#22C55E"
            opacity="0.22"
          />
          <path
            d="M362 56 C392 44, 418 64, 422 96 C386 102, 366 84, 362 56 Z"
            fill="#166534"
            opacity="0.16"
          />

          {/* AI Scanner Frame Card */}
          <rect
            x="128"
            y="42"
            width="204"
            height="172"
            rx="18"
            fill="#FFFFFF"
            stroke="#166534"
            strokeWidth="2.5"
          />
          {/* Corner Brackets */}
          <path d="M148 76 V62 H162" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M312 76 V62 H298" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M148 180 V194 H162" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M312 180 V194 H298" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />

          {/* Bottle & Leaf Silhouette inside Scanner */}
          <rect x="208" y="84" width="44" height="84" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <rect x="220" y="72" width="20" height="14" rx="4" fill="#0284C7" />
          <path
            d="M222 126 C222 114, 234 108, 240 108 C240 120, 232 128, 222 126 Z"
            fill="#22C55E"
          />

          {/* Scan Beam & Line */}
          <rect x="148" y="114" width="164" height="44" fill="url(#scanBeam)" />
          <line x1="146" y1="114" x2="314" y2="114" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />

          {/* Floating AI Confidence Pill */}
          <rect x="268" y="30" width="136" height="34" rx="17" fill="#166534" />
          <circle cx="288" cy="47" r="6" fill="#22C55E" />
          <text x="301" y="51" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
            Smart Classifier
          </text>

          {/* 3 Segregation Bins at Bottom */}
          {/* Bin 1: Recyclable (Sky/Blue) */}
          <g transform="translate(68, 238)">
            <rect x="0" y="12" width="90" height="82" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            <rect x="-4" y="4" width="98" height="12" rx="6" fill="#0284C7" />
            <text x="45" y="49" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
              DRY
            </text>
            <text x="45" y="67" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Inter, sans-serif">
              Recyclables
            </text>
          </g>

          {/* Bin 2: Organic (Green) */}
          <g transform="translate(185, 238)">
            <rect x="0" y="12" width="90" height="82" rx="12" fill="#FFFFFF" stroke="#166534" strokeWidth="2.5" />
            <rect x="-4" y="4" width="98" height="12" rx="6" fill="#166534" />
            <text x="45" y="49" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
              WET
            </text>
            <text x="45" y="67" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Inter, sans-serif">
              Compostable
            </text>
          </g>

          {/* Bin 3: E-Waste (Red/Special) */}
          <g transform="translate(302, 238)">
            <rect x="0" y="12" width="90" height="82" rx="12" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
            <rect x="-4" y="4" width="98" height="12" rx="6" fill="#DC2626" />
            <text x="45" y="49" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
              E-WASTE
            </text>
            <text x="45" y="67" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="Inter, sans-serif">
              Authorized
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
