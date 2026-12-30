import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { LANGUAGES, PROFILE, VELARA_CREDIT } from '../data/portfolioData';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
  onOpenResume: () => void;
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function VelaraLogoBadge() {
  return (
    <span className="inline-flex items-center rounded-xl bg-[#11060D] px-3 py-1.5 shadow-sm ring-1 ring-black/10">
      <img
        src={VELARA_CREDIT.logoSrc}
        alt="Velara.ai official logo"
        className="h-6 w-auto object-contain sm:h-7"
      />
    </span>
  );
}

export function ContactSection({ onNotify, onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState<'email' | 'phone' | 'velara' | null>(null);

  const copyText = async (val: string, key: 'email' | 'phone' | 'velara', label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      onNotify(`${label} copied to clipboard`);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      onNotify(val);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#E6E2D8] text-[#0D0D12]"
      style={{
        backgroundColor: '#F5F2EA',
        backgroundImage: 'radial-gradient(rgba(13, 13, 18, 0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Upper Contact Zone for Client (Ikra Ganja) */}
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 lg:px-8">
        <div className="reveal-block flex flex-col justify-between gap-8 rounded-[2rem] border border-[#E5E0D5] bg-white/85 p-7 shadow-[0_20px_50px_-24px_rgba(13,13,18,0.12)] backdrop-blur-sm sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9FF] px-3.5 py-1 text-[11px] font-bold text-[#0D0D12]">
              <span className="h-2 w-2 rounded-full bg-[#9376DC]" />
              Available for Web Development Opportunities
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight font-bold text-[#0D0D12] sm:text-4xl">
              Let&apos;s connect with {PROFILE.name}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
              {PROFILE.role} · {PROFILE.location} · Languages: {LANGUAGES.map((l) => l.name).join(', ')}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="kenter-pill-btn bg-[#0D0D12] px-6 py-3 text-xs font-semibold text-white sm:text-sm"
              >
                <Mail className="h-3.5 w-3.5 text-[#CEB8FF]" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="kenter-pill-btn bg-[#CEB8FF] px-5 py-3 text-xs font-semibold text-[#0D0D12] sm:text-sm"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5A5A66]">
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, 'email', 'Ikra Ganja email')}
                className="inline-flex items-center gap-1 hover:text-[#0D0D12]"
              >
                {copied === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy Email</span>
              </button>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1 hover:text-[#0D0D12]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{PROFILE.phone}</span>
              </a>

              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, 'phone', 'Phone number')}
                className="inline-flex items-center gap-1 hover:text-[#0D0D12]"
              >
                {copied === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy Phone</span>
              </button>

              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>Surendranagar, IN</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cluster-Inspired Full-Bleed Giant Watermark Studio Footer for Velara.ai */}
      <div className="relative overflow-hidden border-t border-[#E6E2D8] bg-[#F5F2EA] pt-12 pb-8 sm:pt-16 sm:pb-10">
        {/* Giant Full-Bleed Cropped Background Watermark ("Velara.ai") */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-5 flex justify-center overflow-hidden select-none sm:-bottom-10"
        >
          <span
            className="font-display leading-[0.82] font-extrabold tracking-[-0.055em] whitespace-nowrap text-[#EAE5D9]"
            style={{ fontSize: 'clamp(5.25rem, 21.5vw, 20.5rem)' }}
          >
            {VELARA_CREDIT.name}
          </span>
        </div>

        {/* Foreground Crisp Studio Credit + Official Links */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 pt-12 sm:px-6 md:flex-row md:items-end lg:px-8">
          {/* Bottom-Left: Real Velara.ai Logo, Responsibility & Direct Web/Gmail Links */}
          <div className="space-y-3">
            <a
              href={VELARA_CREDIT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center transition-transform hover:-translate-y-0.5"
            >
              <VelaraLogoBadge />
            </a>

            <div className="space-y-0.5 text-xs font-medium text-[#3A3A44]">
              <p>© {new Date().getFullYear()} {PROFILE.name} · Engineered by {VELARA_CREDIT.name}</p>
              <p>{VELARA_CREDIT.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-semibold text-[#0D0D12]">
              <a
                href={VELARA_CREDIT.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#0D0D12]/30 underline-offset-4 hover:decoration-[#0D0D12]"
              >
                <span>{VELARA_CREDIT.websiteLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={`mailto:${VELARA_CREDIT.email}`}
                className="inline-flex items-center gap-1 underline decoration-[#0D0D12]/30 underline-offset-4 hover:decoration-[#0D0D12]"
              >
                <span>{VELARA_CREDIT.email}</span>
              </a>

              <button
                type="button"
                onClick={() => copyText(VELARA_CREDIT.email, 'velara', 'Velara.ai Gmail')}
                className="inline-flex items-center gap-1 rounded-full border border-[#0D0D12]/15 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D0D12] hover:bg-white"
              >
                {copied === 'velara' ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy Gmail</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom-Right: Clean Monochrome Icon Links Row (Website, Instagram, Gmail) */}
          <div className="flex items-center gap-3">
            <a
              href={VELARA_CREDIT.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velara.ai Official Website"
              title={`Velara.ai Official Website (${VELARA_CREDIT.website})`}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D0D12] text-white transition-transform hover:-translate-y-0.5"
            >
              <Globe className="h-4 w-4" />
            </a>

            <a
              href={VELARA_CREDIT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velara.ai Instagram"
              title="Velara.ai on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D0D12] text-white transition-transform hover:-translate-y-0.5"
            >
              <InstagramIcon />
            </a>

            <a
              href={`mailto:${VELARA_CREDIT.email}`}
              aria-label="Email Velara.ai on Gmail"
              title={`Email ${VELARA_CREDIT.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D0D12] text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
