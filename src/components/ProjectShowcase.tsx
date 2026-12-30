import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { LANGUAGES, PROJECT_DETAILS, TECH_STRIP } from '../data/portfolioData';

const GlassSculpture3D = lazy(() =>
  import('./GlassSculpture3D').then((m) => ({ default: m.GlassSculpture3D }))
);

function LazyGlass3D({ variant }: { variant: 'pie' | 'planter' }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallbackBox = (
    <div
      aria-hidden="true"
      className="mx-auto flex h-[220px] w-full max-w-[360px] items-center justify-center rounded-3xl bg-gradient-to-br from-[#F1E9FF] to-[#E7ECFF] sm:h-[320px]"
    >
      <div className="h-24 w-24 rounded-full bg-[#CEB8FF]/70 blur-xl" />
    </div>
  );

  return (
    <div ref={containerRef}>
      {shouldLoad ? <Suspense fallback={fallbackBox}><GlassSculpture3D variant={variant} /></Suspense> : fallbackBox}
    </div>
  );
}

function ProjectArtwork({ art }: { art: 'teal' | 'iridescent' | 'peach' | 'mosaic' }) {
  if (art === 'teal') {
    return (
      <div
        className="relative h-52 w-full overflow-hidden rounded-[1.5rem] sm:h-72"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, #2dd4bf 0%, #0f4c5c 42%, #051821 100%)',
        }}
      >
        <div
          className="absolute -right-10 -bottom-12 h-64 w-64 rounded-full opacity-50 blur-xl"
          style={{
            background: 'linear-gradient(135deg, #5eead4 0%, #0f766e 60%, transparent 100%)',
          }}
        />
        <div className="absolute top-1/3 -left-8 h-48 w-[120%] -rotate-12 rounded-[100%] border border-white/15 bg-gradient-to-r from-teal-300/20 via-cyan-500/10 to-transparent backdrop-blur-sm" />
      </div>
    );
  }

  if (art === 'iridescent') {
    return (
      <div
        className="relative h-52 w-full overflow-hidden rounded-[1.5rem] sm:h-72"
        style={{
          background:
            'linear-gradient(135deg, #dbeafe 0%, #93c5fd 35%, #c4b5fd 70%, #e0e7ff 100%)',
        }}
      >
        {[0, 1, 2, 3, 4].map((ribbon) => (
          <div
            key={ribbon}
            className="absolute inset-y-0 w-24 rounded-full border border-white/50 bg-white/25 backdrop-blur-md"
            style={{
              left: `${ribbon * 21 - 6}%`,
              transform: `rotate(${16 + ribbon * 3}deg) scaleY(1.4)`,
            }}
          />
        ))}
      </div>
    );
  }

  if (art === 'peach') {
    return (
      <div
        className="relative h-52 w-full overflow-hidden rounded-[1.5rem] sm:h-72"
        style={{
          background:
            'linear-gradient(125deg, #fce7f3 0%, #fed7aa 45%, #fef3c7 85%, #ffffff 100%)',
        }}
      >
        <div className="absolute -bottom-8 left-8 h-72 w-48 rounded-t-[4rem] border border-white/60 bg-white/35 shadow-xl backdrop-blur-sm" />
        <div className="absolute -bottom-12 left-36 h-72 w-48 rounded-t-[4rem] border border-white/60 bg-[#fde68a]/35 shadow-xl backdrop-blur-sm" />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-[1.5rem] sm:h-72"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, #93c5fd 0%, #60a5fa 45%, #3b82f6 100%)',
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
        backgroundColor: '#7cb5ec',
      }}
    >
      <div
        className="h-20 w-20 rounded-full shadow-2xl sm:h-24 sm:w-24"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #fda4af 0%, #e11d48 70%, #881337 100%)',
        }}
      />
    </div>
  );
}

export function ProjectShowcase() {
  const [selectedCard, setSelectedCard] = useState<
    (typeof PROJECT_DETAILS.showcaseCards)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCard]);

  return (
    <>
      {/* Split 1: Library Management System + Lazy Three.js 3D Pie Chart */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="reveal-block grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-tight font-bold text-[#0D0D12] sm:text-5xl">
              Library Management
              <br />
              System in PHP
            </h2>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
              {PROJECT_DETAILS.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {PROJECT_DETAILS.bullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs text-[#0D0D12] sm:text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B6A1E8] text-[#9376DC]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 sm:mt-8">
              <a
                href="#contact"
                className="kenter-pill-btn bg-[#CEB8FF] px-6 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
              >
                <span>Let&apos;s Contact</span>
                <span className="h-2 w-2 rounded-full bg-white/85" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LazyGlass3D variant="pie" />
          </div>
        </div>
      </section>

      {/* Split 2 (Reversed): Lazy Three.js 3D Planter + Adaptable Growth */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="reveal-block grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <LazyGlass3D variant="planter" />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <h2 className="font-display text-3xl leading-tight font-bold text-[#0D0D12] sm:text-5xl">
              Partner in modern
              <br />
              web development
            </h2>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
              Eager to kickstart my career and contribute positively to a forward-thinking organization with clean code, adaptability, and clear communication.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Pursuing BSc.IT (2024–27) at C.U. Shah University, Surendranagar',
                `Fluent communication in ${LANGUAGES.map((l) => l.name).join(', ')}`,
                'Hands-on foundation in HTML, CSS, JavaScript, Python, PHP & MySQL',
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-xs text-[#0D0D12] sm:text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B6A1E8] text-[#9376DC]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 sm:mt-8">
              <a
                href="#contact"
                className="kenter-pill-btn bg-[#CEB8FF] px-6 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
              >
                <span>Let&apos;s Contact</span>
                <span className="h-2 w-2 rounded-full bg-white/85" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Logo / Tech Marquee */}
      <div className="my-4 w-full overflow-hidden bg-white py-5 sm:my-6 sm:py-6">
        <div className="animate-marquee flex items-center gap-10 sm:gap-14">
          {[...TECH_STRIP, ...TECH_STRIP].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="font-display text-base font-extrabold tracking-tight text-[#0D0D12] sm:text-lg"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* 2x2 Projects Grid */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="reveal-block mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#0D0D12] sm:text-5xl">Projects</h2>
          <p className="mt-3 text-xs text-[#5A5A66] sm:text-sm">
            Organized, digital, and error-free software craftsmanship.
          </p>
        </div>

        <div className="reveal-block mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {PROJECT_DETAILS.showcaseCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="group text-left"
            >
              <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                <ProjectArtwork art={card.art} />
              </div>
              <div className="mt-3.5 flex items-center justify-between sm:mt-4">
                <div className="flex items-baseline gap-1.5">
                  <h3 className="font-display text-lg font-bold text-[#0D0D12] transition-colors group-hover:text-[#9376DC] sm:text-xl">
                    {card.title}
                  </h3>
                  <sup className="text-[11px] font-medium text-[#8A8996]">{card.tag}</sup>
                </div>
                {card.hasArrow && (
                  <ArrowUpRight className="h-4 w-4 text-[#B5B5C0] transition-colors group-hover:text-[#0D0D12]" />
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="reveal-block mt-9 text-center sm:mt-10">
          <button
            type="button"
            onClick={() => setSelectedCard(PROJECT_DETAILS.showcaseCards[0])}
            className="kenter-pill-btn bg-[#CEB8FF] px-6 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
          >
            <span>Project Overview</span>
            <span className="h-2 w-2 rounded-full bg-white/85" />
          </button>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060409]/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#F1E9FF] px-3 py-1 text-[11px] font-bold text-[#0D0D12]">
                  {PROJECT_DETAILS.stackLabel}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0D0D12]">
                  {selectedCard.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Close project detail"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F7FA] text-[#0D0D12]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5A66]">{selectedCard.summary}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#5A5A66]">{PROJECT_DETAILS.summary}</p>
            <div className="mt-6 flex justify-end">
              <a
                href="#contact"
                onClick={() => setSelectedCard(null)}
                className="kenter-pill-btn bg-[#CEB8FF] px-5 py-2.5 text-xs font-semibold text-[#0D0D12]"
              >
                <span>Inquire About Project</span>
                <span className="h-2 w-2 rounded-full bg-white/85" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
