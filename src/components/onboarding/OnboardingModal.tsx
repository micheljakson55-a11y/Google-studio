import { useState } from 'react';
import { Check, Moon, Sun, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, Modal } from '../ui/Primitives';

export function OnboardingModal() {
  const {
    showOnboarding,
    setShowOnboarding,
    locale,
    setLocale,
    theme,
    setTheme,
    dict,
    user,
    updateUserProfile,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const roles = [
    dict.onboarding.roleProduct,
    dict.onboarding.roleEngineering,
    dict.onboarding.roleResearch,
    dict.onboarding.roleOperations,
  ];
  const [selectedRole, setSelectedRole] = useState(user?.role || roles[0]);

  if (!showOnboarding) return null;

  const complete = () => {
    updateUserProfile({ role: selectedRole, onboardingCompleted: true });
    setShowOnboarding(false);
    setStep(1);
  };

  return (
    <Modal
      open={showOnboarding}
      onClose={complete}
      title={dict.onboarding.stepLabel(step, 3)}
      maxWidth="max-w-lg"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
                idx <= step ? 'bg-[var(--primary)]' : 'bg-[var(--bg-subtle)]'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-5 animate-fteen-fade-in">
            <div>
              <h3 className="text-lg font-semibold text-[var(--fg)]">
                {dict.onboarding.step1Title}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {dict.onboarding.step1Body}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                <Globe className="w-3.5 h-3.5" />
                <span>{dict.settings.languageLabel}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`h-11 rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer ${
                    locale === 'ar'
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  العربية (RTL)
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`h-11 rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer ${
                    locale === 'en'
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  English (LTR)
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs text-[var(--muted)]">{dict.settings.themeLabel}</div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`h-11 rounded-full border px-4 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    theme === 'light'
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  <span>{dict.landing.themeLight}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`h-11 rounded-full border px-4 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  <span>{dict.landing.themeDark}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fteen-fade-in">
            <div>
              <h3 className="text-lg font-semibold text-[var(--fg)]">
                {dict.onboarding.step2Title}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {dict.onboarding.step2Body}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {roles.map((role) => {
                const active = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`h-12 px-4 rounded-[18px] border text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--primary)] bg-[var(--bg-subtle)] text-[var(--fg)]'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <span className="truncate">{role}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="py-4 text-center space-y-3 animate-fteen-fade-in">
            <div className="w-11 h-11 mx-auto rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center text-[var(--fg)]">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--fg)]">
              {dict.onboarding.step3Title}
            </h3>
            <p className="text-sm text-[var(--muted)] max-w-sm mx-auto leading-relaxed">
              {dict.onboarding.step3Body}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border)]">
          <Button variant="ghost" size="sm" onClick={complete}>
            {dict.onboarding.skip}
          </Button>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
              >
                {dict.onboarding.back}
              </Button>
            )}
            {step < 3 ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3)}
              >
                {dict.onboarding.next}
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={complete}>
                {dict.onboarding.finish}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
