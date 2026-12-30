import { useState } from 'react';
import { Crosshair, FileText, Plus } from 'lucide-react';
import { CAPABILITIES, PASTEL_SKILL_CARDS, PROFILE } from '../data/portfolioData';

interface AboutBentoProps {
  onOpenResume: () => void;
}

function CapabilityIcon({ id }: { id: string }) {
  if (id === 'frontend') {
    return <Crosshair className="h-6 w-6 stroke-[1.5] text-[#9376DC]" />;
  }
  if (id === 'backend') {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B6A1E8] bg-[#F5F2FF] text-[#9376DC]">
        <Plus className="h-3.5 w-3.5 stroke-[2]" />
      </span>
    );
  }
  return <FileText className="h-6 w-6 stroke-[1.5] text-[#9376DC]" />;
}

export function AboutBento({ onOpenResume }: AboutBentoProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <>
      {/* Screenshot 2 Layout: Centered Intro + 3 Borderless Columns */}
      <section id="about" className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8">
        <div className="reveal-block mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#0D0D12] sm:text-5xl">
            Passionate about web development
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5A5A66] sm:text-base">
            Currently pursuing BSc.IT at {PROFILE.university} ({PROFILE.degreeSpan}), combining strong interpersonal communication with hands-on web engineering.
          </p>
          <div className="mt-7">
            <a
              href="#contact"
              className="kenter-pill-btn bg-[#CEB8FF] px-6 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
            >
              <span>Let&apos;s Contact</span>
              <span className="h-2 w-2 rounded-full bg-white/85" />
            </a>
          </div>
        </div>

        <div className="reveal-block mt-16 grid gap-10 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div key={cap.id} className="text-center md:text-left">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F4FF] md:mx-0">
                <CapabilityIcon id={cap.id} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[#0D0D12] sm:text-xl">
                {cap.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Screenshot 3 Layout: 3 Pastel Rounded Cards (#EAF0FF, #FFF1DF, #F1E9FF) */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="reveal-block mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl leading-tight font-bold text-[#0D0D12] sm:text-5xl">
            Technical skills &amp;
            <br />
            development solutions
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
            A focused toolkit spanning frontend web interfaces, server-side scripting, relational databases, and modern tooling.
          </p>
        </div>

        <div className="reveal-block mt-12 grid gap-6 md:grid-cols-3">
          {PASTEL_SKILL_CARDS.map((card) => {
            const isOpen = expandedId === card.id;
            return (
              <div
                key={card.id}
                style={{ backgroundColor: card.bgHex }}
                className="flex min-h-[300px] flex-col justify-between rounded-[1.75rem] p-7 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#8A8996]">{card.index}</span>
                  <h3 className="mt-3 font-display text-2xl leading-snug font-bold whitespace-pre-line text-[#0D0D12]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
                    {card.description}
                  </p>

                  {isOpen && (
                    <div className="mt-4 rounded-2xl bg-white/85 p-3.5 text-xs text-[#0D0D12]">
                      <div className="flex flex-wrap gap-1.5">
                        {card.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-[#CEB8FF]/45 px-2.5 py-0.5 font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2 leading-relaxed text-[#5A5A66]">{card.details}</p>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : card.id)}
                    className="kenter-pill-btn bg-white px-5 py-2.5 text-xs font-semibold text-[#0D0D12]"
                  >
                    <span>{isOpen ? 'Hide Details' : 'View Details'}</span>
                    <span className="h-2 w-2 rounded-full bg-[#CEB8FF]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal-block mt-10 text-center">
          <button
            type="button"
            onClick={onOpenResume}
            className="kenter-pill-btn bg-[#CEB8FF] px-6 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
          >
            <span>View Resume</span>
            <span className="h-2 w-2 rounded-full bg-white/85" />
          </button>
        </div>
      </section>
    </>
  );
}
