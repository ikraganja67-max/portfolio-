import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { ProjectShowcase } from './components/ProjectShowcase';
import { EducationTimeline } from './components/EducationTimeline';
import { InterestsSection } from './components/InterestsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Animate transform only (never trap elements at opacity: 0 on mobile)
      gsap.from('.hero-stagger', {
        y: 18,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.hero-float', {
        y: -7,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3000);
  };

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-hidden bg-white text-[#0D0D12]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />
        <AboutBento onOpenResume={() => setResumeOpen(true)} />
        <ProjectShowcase />
        <EducationTimeline />
        <InterestsSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ContactSection onNotify={showToast} onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div
          role="status"
          className="no-print fixed right-4 bottom-4 z-50 rounded-full bg-[#060409] px-5 py-2.5 text-xs font-semibold text-[#CEB8FF] shadow-xl ring-1 ring-[#CEB8FF]/30 sm:right-5 sm:bottom-5"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
