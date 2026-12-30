import { KPI_STATS, PROFILE } from '../data/portfolioData';

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3 2L14.5 7.5L9.2 9.5L7 14.8L3 2Z"
        fill={color}
        stroke="#060409"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlossyPurpleShield() {
  return (
    <svg
      viewBox="0 0 96 108"
      className="pointer-events-none absolute -top-6 right-2 h-16 w-14 drop-shadow-[0_12px_20px_rgba(147,118,220,0.38)] sm:-top-9 sm:right-4 sm:h-28 sm:w-24"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shieldGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5EEFF" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#CEB8FF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#8E6AE6" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="shieldRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9376DC" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <path
        d="M48 6L84 20V50C84 74 68 92 48 102C28 92 12 74 12 50V20L48 6Z"
        fill="url(#shieldGlass)"
        stroke="url(#shieldRim)"
        strokeWidth="2.5"
      />
      <path
        d="M48 16L74 26V49C74 68 62 82 48 90C34 82 22 68 22 49V26L48 16Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
      />
    </svg>
  );
}

function GlossyBlueSprout() {
  return (
    <svg
      viewBox="0 0 110 110"
      className="pointer-events-none absolute -bottom-1 left-1.5 h-16 w-16 drop-shadow-[0_10px_18px_rgba(137,184,255,0.35)] sm:-bottom-2 sm:left-2 sm:h-24 sm:w-24"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="blueGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6F2FF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#9BC7FF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#5D9DF5" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <ellipse cx="46" cy="92" rx="32" ry="12" fill="url(#blueGlass)" stroke="#FFFFFF" strokeWidth="1.8" />
      <rect x="14" y="64" width="64" height="28" rx="4" fill="url(#blueGlass)" fillOpacity="0.6" />
      <ellipse cx="46" cy="64" rx="32" ry="11" fill="#EAF4FF" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M46 66V38" stroke="#76B0FA" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M46 44C30 42 18 30 16 18C30 18 42 28 46 44Z"
        fill="url(#blueGlass)"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <path
        d="M46 40C62 36 78 26 84 14C68 12 52 22 46 40Z"
        fill="url(#blueGlass)"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative">
      {/* Upper Clean Deep Obsidian Hero (#060409) */}
      <div className="relative overflow-hidden bg-[#060409] pt-8 pb-28 text-white sm:pt-20 sm:pb-44">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          {/* Client Identity Eyebrow */}
          <p className="hero-stagger mb-3 text-[11px] font-medium tracking-widest text-[#D0CFD6]/85 uppercase sm:text-sm">
            {PROFILE.name} &nbsp;·&nbsp; {PROFILE.location}
          </p>

          {/* Compact Mobile Status Badges (< sm) */}
          <div className="hero-stagger mb-4 flex items-center justify-center gap-2 sm:hidden">
            <span className="rounded-full bg-[#CEB8FF] px-3 py-1 text-[11px] font-semibold text-[#060409]">
              BSc.IT &apos;27
            </span>
            <span className="rounded-full bg-[#F51646] px-3 py-1 text-[11px] font-semibold text-white">
              Available
            </span>
          </div>

          {/* Centered Kenter Display Headline with Floating Pointer Tags */}
          <div className="hero-stagger relative mx-auto max-w-xl">
            <div className="hero-float pointer-events-none absolute top-3 -left-6 hidden items-center gap-0.5 sm:flex md:-left-10">
              <CursorArrow color="#CEB8FF" />
              <span className="mt-4 rounded-full bg-[#CEB8FF] px-4 py-1 text-xs font-semibold text-[#060409] shadow-lg">
                BSc.IT &apos;27
              </span>
            </div>

            <div className="hero-float pointer-events-none absolute top-1/2 -right-6 hidden -translate-y-1/2 items-center gap-0.5 sm:flex md:-right-12">
              <CursorArrow color="#CEB8FF" />
              <span className="mt-5 rounded-full bg-[#F51646] px-4 py-1 text-xs font-semibold text-white shadow-lg">
                Available
              </span>
            </div>

            <h1 className="font-display text-[2.85rem] leading-[1.03] font-semibold tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
              Web
              <br />
              Developer
            </h1>
          </div>

          {/* Centered Bio Summary */}
          <p className="hero-stagger mx-auto mt-5 max-w-lg text-xs leading-relaxed text-[#B4B3BC] sm:mt-6 sm:text-sm">
            {PROFILE.summary}
          </p>

          {/* Centered White Pill CTA */}
          <div className="hero-stagger mt-7 flex justify-center sm:mt-8">
            <a
              href="#contact"
              className="kenter-pill-btn bg-white px-7 py-3.5 text-sm text-[#111111]"
            >
              <span>Let&apos;s Contact</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#CEB8FF]" />
            </a>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column KPI Stat Row (2x2 on Mobile, 4-Col on Desktop) */}
      <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {KPI_STATS.map((stat) => (
            <div
              key={stat.id}
              className="hero-stagger kenter-kpi-card relative flex min-h-[142px] flex-col justify-between overflow-visible rounded-2xl p-4 sm:min-h-[168px] sm:p-6"
            >
              {stat.motif === 'shield' && <GlossyPurpleShield />}
              {stat.motif === 'sprout' && <GlossyBlueSprout />}

              <div className="relative z-10 flex items-baseline gap-0.5 sm:gap-1">
                <span className="font-display text-3xl font-bold text-[#0D0D12] sm:text-[2.75rem]">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="font-display text-xl font-bold text-[#B5B5C0] sm:text-2xl">
                    {stat.suffix}
                  </span>
                )}
              </div>

              <p className="relative z-10 mt-6 text-right text-[10px] font-semibold whitespace-pre-line tracking-wide text-[#5A5A66] uppercase sm:mt-8 sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
