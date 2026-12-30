import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const LEFT_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print relative z-40 bg-[#060409] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        {/* Left Plain-Text Navigation Links (Matches Kenter Screenshot 1) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
          {LEFT_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium text-[#D0CFD6] transition-colors hover:text-[#CEB8FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Center Brand Wordmark (Matches Kenter. Screenshot 1) */}
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-white md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          {PROFILE.brandMark}
        </a>

        {/* Right Minimalist Hamburger Menu (Matches Kenter Screenshot 1) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Smooth Slide-Down Quick Drawer */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0D0B14] px-4 py-5 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-5">
              {[
                ...LEFT_LINKS,
                { id: 'interests', label: 'Interests' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-[#D0CFD6] transition-colors hover:text-[#CEB8FF]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="rounded-full bg-[#CEB8FF] px-5 py-2 text-xs font-bold text-[#060409] transition-transform hover:scale-[1.02]"
              >
                View Resume
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white hover:border-[#CEB8FF]"
              >
                Let&apos;s Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
