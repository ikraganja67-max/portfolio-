import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  EDUCATION,
  HOBBIES,
  LANGUAGES,
  PASTEL_SKILL_CARDS,
  PROFILE,
  PROJECT_DETAILS,
  VELARA_CREDIT,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ikra Ganja Resume"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060409]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 text-[#0D0D12] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between border-b border-[#F1F2F6] pb-4">
          <span className="text-xs font-bold tracking-wider text-[#666670] uppercase">
            Ikra Ganja — Resume
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#CEB8FF] px-4 py-1.5 text-xs font-bold text-[#0D0D12] hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F7FA] text-[#0D0D12] hover:bg-[#E7ECFF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border-b-2 border-[#0D0D12] pb-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0D0D12]">
              {PROFILE.name.toUpperCase()}
            </h2>
            <p className="mt-1 text-xs font-bold tracking-wider text-[#9376DC] uppercase">
              {PROFILE.role}
            </p>
            <p className="mt-2 text-xs text-[#5A5A66]">
              {PROFILE.location} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.email}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">Summary</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#0D0D12]">{PROFILE.summary}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">
              Technical Skills
            </h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {PASTEL_SKILL_CARDS.map((group) => (
                <div
                  key={group.id}
                  style={{ backgroundColor: group.bgHex }}
                  className="rounded-2xl p-3.5"
                >
                  <p className="text-xs font-bold text-[#0D0D12]">
                    {group.title.replace('\n', ' ')}
                  </p>
                  <p className="mt-1 text-xs text-[#5A5A66]">{group.skills.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">Projects</h3>
            <div className="mt-2 rounded-2xl bg-[#F7F7FA] p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold text-[#0D0D12]">
                  {PROJECT_DETAILS.title}
                </p>
                <span className="text-[11px] font-bold text-[#9376DC]">PHP · MySQL</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A5A66]">
                {PROJECT_DETAILS.summary}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">
              Education
            </h3>
            <div className="mt-2 overflow-hidden rounded-2xl border border-[#F1F2F6]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F7FA] text-[#666670]">
                  <tr>
                    <th className="px-3 py-2 font-bold">Institution</th>
                    <th className="px-3 py-2 font-bold">Qualification</th>
                    <th className="px-3 py-2 text-right font-bold">Score / Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F2F6]">
                  {EDUCATION.map((edu) => (
                    <tr key={edu.id}>
                      <td className="px-3 py-2 font-semibold text-[#0D0D12]">{edu.institution}</td>
                      <td className="px-3 py-2 text-[#5A5A66]">{edu.qualification}</td>
                      <td className="px-3 py-2 text-right font-bold text-[#0D0D12]">
                        {edu.scoreValue} ({edu.period})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">
                Known Languages
              </h3>
              <p className="mt-1.5 text-xs font-medium text-[#0D0D12]">
                {LANGUAGES.map((l) => l.name).join(' • ')}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#666670] uppercase">
                Hobbies &amp; Interests
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#5A5A66]">
                {HOBBIES.map((h) => (
                  <li key={h.id}>{h.title}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-[#F1F2F6] pt-3 text-center text-[11px] text-[#666670]">
            Portfolio crafted by{' '}
            <a
              href={VELARA_CREDIT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#9376DC] hover:underline"
            >
              {VELARA_CREDIT.name}
            </a>{' '}
            · {VELARA_CREDIT.email}
          </div>
        </div>
      </div>
    </div>
  );
}
