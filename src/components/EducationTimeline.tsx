import { useState } from 'react';
import { ArrowLeft, ArrowRight, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function EducationTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + EDUCATION.length) % EDUCATION.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % EDUCATION.length);
  };

  const currentEdu = EDUCATION[activeIndex];

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Periwinkle Dotted Container (#E7ECFF) */}
      <div className="reveal-block kenter-dotted-lavender rounded-[2rem] px-4 py-12 sm:rounded-[2.25rem] sm:px-10 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl leading-tight font-bold text-[#0D0D12] sm:text-5xl">
            Academic journey
            <br />
            &amp; milestones
          </h2>
        </div>

        {/* Desktop: Flanking Arrows | Mobile: Full-Width Card + Bottom Arrows */}
        <div className="relative mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:gap-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous education milestone"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#0D0D12] shadow-sm transition-colors hover:bg-white sm:flex"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="relative w-full pb-5 sm:pb-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-0 h-12 rounded-3xl bg-white/45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-2.5 h-12 rounded-3xl bg-white/70 sm:bottom-3"
            />

            <div className="relative rounded-[1.5rem] bg-[#FAF7FF] px-5 py-7 text-center shadow-lg sm:rounded-[1.75rem] sm:px-12 sm:py-10">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#E7ECFF] text-[#0D0D12] sm:h-12 sm:w-12">
                <GraduationCap className="h-5 w-5" />
              </div>

              <h3 className="mt-3 font-display text-base font-bold text-[#0D0D12] sm:text-lg">
                {currentEdu.institution}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#666670]">
                {currentEdu.qualification} · {currentEdu.scoreLabel}: {currentEdu.scoreValue} (
                {currentEdu.period})
              </p>

              <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-[#5A5A66] sm:mt-5 sm:text-sm">
                {currentEdu.quote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next education milestone"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#CEB8FF] text-[#0D0D12] shadow-sm transition-transform hover:scale-105 sm:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Mobile Arrow Controls */}
          <div className="flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous education milestone mobile"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 text-[#0D0D12] shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-semibold text-[#5A5A66]">
              {activeIndex + 1} / {EDUCATION.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next education milestone mobile"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CEB8FF] text-[#0D0D12] shadow-sm"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Direct Selector Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-7">
          {EDUCATION.map((edu, idx) => (
            <button
              key={edu.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ${
                idx === activeIndex
                  ? 'bg-[#0D0D12] text-white'
                  : 'bg-white/80 text-[#5A5A66] hover:bg-white'
              }`}
            >
              {edu.id === 'bscit'
                ? 'C.U. Shah University · 6.76 SGPA'
                : edu.id === 'hsc'
                ? 'HSC · 73.57%'
                : 'SSC · 65.17%'}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
