import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOBBIES } from '../data/portfolioData';

interface InterestsSectionProps {
  onOpenResume: () => void;
}

const ART_GRADIENTS: Record<string, string> = {
  lavender: 'linear-gradient(135deg, #f3e8ff 0%, #ceb8ff 55%, #9376dc 100%)',
  sky: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 55%, #89b8ff 100%)',
  peach: 'linear-gradient(135deg, #fff1df 0%, #fed7aa 55%, #fda4af 100%)',
  teal: 'linear-gradient(135deg, #ccfbf1 0%, #99f6e4 55%, #5eead4 100%)',
  rose: 'linear-gradient(135deg, #ffe4e6 0%, #fecdd3 55%, #e7ecff 100%)',
};

export function InterestsSection({ onOpenResume }: InterestsSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const slide = (dir: 'left' | 'right') => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir === 'right' ? 300 : -300,
      behavior: 'smooth',
    });
  };

  return (
    <section id="interests" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
      <div className="reveal-block flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold text-[#0D0D12] sm:text-5xl">
            Hobbies &amp; interests
          </h2>
          <p className="mt-2.5 max-w-md text-xs text-[#5A5A66] sm:mt-3 sm:text-sm">
            Garba culture, photography, Gujarati music, typing precision, and traveling.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="kenter-pill-btn bg-[#CEB8FF] px-5 py-2.5 text-xs font-semibold text-[#0D0D12]"
          >
            <span>View Resume</span>
            <span className="h-2 w-2 rounded-full bg-white/85" />
          </button>

          <button
            type="button"
            onClick={() => slide('left')}
            aria-label="Previous hobbies"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7FA] text-[#0D0D12] hover:bg-[#E7ECFF]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => slide('right')}
            aria-label="Next hobbies"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CEB8FF] text-[#0D0D12] hover:opacity-90"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Smooth Touch Horizontal Card Row */}
      <div
        ref={trackRef}
        className="reveal-block no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-10 sm:gap-6"
      >
        {HOBBIES.map((hobby) => (
          <article key={hobby.id} className="w-[260px] shrink-0 snap-start sm:w-[300px]">
            <div
              className="h-40 w-full rounded-[1.5rem] p-5 sm:h-44"
              style={{ background: ART_GRADIENTS[hobby.artStyle] }}
            >
              <span className="inline-block rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#0D0D12]">
                {hobby.dateLabel}
              </span>
            </div>

            <h3 className="mt-4 font-display text-base leading-snug font-bold text-[#0D0D12] sm:text-lg">
              {hobby.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A5A66]">{hobby.description}</p>
            <a
              href="#contact"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0D0D12] hover:text-[#9376DC]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
