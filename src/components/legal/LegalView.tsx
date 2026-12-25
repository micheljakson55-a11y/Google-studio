import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, FteenWordmark } from '../ui/Primitives';

export function LegalView({
  kind,
  onBack,
}: {
  kind: 'terms' | 'privacy';
  onBack: () => void;
}) {
  const { dict, dir } = useApp();
  const isTerms = kind === 'terms';
  const title = isTerms ? dict.legal.termsTitle : dict.legal.privacyTitle;
  const sections = isTerms ? dict.legal.termsSections : dict.legal.privacySections;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-20 h-16 px-6 md:px-10 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer"
          aria-label="Fteen"
        >
          <FteenWordmark className="text-lg" />
        </button>
        <Button variant="ghost" size="sm" onClick={onBack}>
          <BackIcon className="w-4 h-4" />
          <span>{dict.legal.back}</span>
        </Button>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-14 md:py-20 animate-fteen-fade-up">
        <p className="text-xs text-[var(--muted)]">{dict.legal.updated}</p>
        <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
          {title}
        </h1>

        <div className="mt-10 divide-y divide-[var(--border)]">
          {sections.map((section) => (
            <section key={section.heading} className="py-7">
              <h2 className="text-base font-semibold text-[var(--fg)]">
                {section.heading}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--fg-secondary)]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
