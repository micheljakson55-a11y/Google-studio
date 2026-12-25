import { useState } from 'react';
import { Download, Moon, Sun, Trash2, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, ConfirmDialog, GoogleMark } from '../ui/Primitives';

type SettingsTab = 'general' | 'account' | 'privacy' | 'about';

export function SettingsView() {
  const {
    dict,
    locale,
    setLocale,
    theme,
    setTheme,
    readingWidth,
    setReadingWidth,
    user,
    updateUserProfile,
    exportData,
    clearHistory,
    setShowOnboarding,
    setPublicRoute,
    signOut,
    pushToast,
  } = useApp();

  const [tab, setTab] = useState<SettingsTab>('general');
  const [nameDraft, setNameDraft] = useState(user?.name ?? '');
  const [roleDraft, setRoleDraft] = useState(user?.role ?? '');
  const [clearConfirm, setClearConfirm] = useState(false);

  const tabs: { key: SettingsTab; label: string }[] = [
    { key: 'general', label: dict.settings.tabGeneral },
    { key: 'account', label: dict.settings.tabAccount },
    { key: 'privacy', label: dict.settings.tabPrivacy },
    { key: 'about', label: dict.settings.tabAbout },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameDraft.trim()) return;
    updateUserProfile({ name: nameDraft.trim(), role: roleDraft.trim() });
    pushToast(dict.settings.profileSaved, 'success');
  };

  return (
    <div className="flex-1 overflow-y-auto fteen-scroll px-4 sm:px-8 py-8">
      <div className="max-w-3xl mx-auto space-y-6 animate-fteen-fade-up">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {dict.settings.title}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dict.settings.subtitle}
          </p>
        </div>

        {/* Consolidated tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 border-b border-[var(--border)]">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 -mb-[5px] transition-colors cursor-pointer ${
                tab === item.key
                  ? 'border-[var(--fg)] text-[var(--fg)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'general' && (
          <div className="divide-y divide-[var(--border)] rounded-[24px] hark-panel">
            {/* Language */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {dict.settings.languageLabel}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)] leading-relaxed">
                  {dict.settings.languageDesc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] shrink-0">
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    locale === 'ar'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  العربية
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    locale === 'en'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Theme */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {dict.settings.themeLabel}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {dict.settings.themeDesc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] shrink-0">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    theme === 'light'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{dict.landing.themeLight}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    theme === 'dark'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{dict.landing.themeDark}</span>
                </button>
              </div>
            </div>

            {/* Reading width */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {dict.settings.readingWidthLabel}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {dict.settings.readingWidthDesc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] shrink-0">
                <button
                  type="button"
                  onClick={() => setReadingWidth('standard')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    readingWidth === 'standard'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {dict.settings.widthStandard}
                </button>
                <button
                  type="button"
                  onClick={() => setReadingWidth('wide')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    readingWidth === 'wide'
                      ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {dict.settings.widthWide}
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'account' && (
          <div className="rounded-[24px] hark-panel p-6 sm:p-7 space-y-6">
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--fg-secondary)]">
                    {dict.settings.displayNameLabel}
                  </label>
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--fg-secondary)]">
                    {dict.settings.roleLabel}
                  </label>
                  <input
                    type="text"
                    value={roleDraft}
                    onChange={(e) => setRoleDraft(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--fg-secondary)]">
                  {dict.settings.emailLabel}
                </label>
                <input
                  type="email"
                  disabled
                  dir="ltr"
                  value={user?.email ?? ''}
                  className="w-full h-11 px-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] text-sm text-[var(--muted)]"
                />
              </div>

              <Button variant="primary" size="sm" type="submit">
                <Check className="w-3.5 h-3.5" />
                <span>{dict.settings.saveProfile}</span>
              </Button>
            </form>

            <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <GoogleMark className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-[var(--fg)]">
                    {dict.settings.connectionLabel}
                  </div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">
                    {dict.settings.connectionActive}
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed max-w-md">
                    {dict.settings.connectionHint}
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={signOut}>
                {dict.workspace.signOut}
              </Button>
            </div>
          </div>
        )}

        {tab === 'privacy' && (
          <div className="divide-y divide-[var(--border)] rounded-[24px] hark-panel">
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {dict.settings.exportTitle}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {dict.settings.exportDesc}
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={exportData}>
                <Download className="w-3.5 h-3.5" />
                <span>{dict.settings.exportButton}</span>
              </Button>
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {dict.settings.clearTitle}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {dict.settings.clearDesc}
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setClearConfirm(true)}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{dict.settings.clearButton}</span>
              </Button>
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="rounded-[24px] hark-panel p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="text-base font-semibold text-[var(--fg)]">
                {dict.settings.aboutTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                {dict.settings.aboutDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowOnboarding(true)}
              >
                {dict.settings.onboardingButton}
              </Button>
              <button
                type="button"
                onClick={() => setPublicRoute('terms')}
                className="text-xs text-[var(--muted)] hover:text-[var(--fg)] underline underline-offset-4 cursor-pointer"
              >
                {dict.landing.termsLink}
              </button>
              <button
                type="button"
                onClick={() => setPublicRoute('privacy')}
                className="text-xs text-[var(--muted)] hover:text-[var(--fg)] underline underline-offset-4 cursor-pointer"
              >
                {dict.landing.privacyLink}
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={clearConfirm}
        onClose={() => setClearConfirm(false)}
        onConfirm={clearHistory}
        title={dict.settings.clearConfirmTitle}
        body={dict.settings.clearConfirmBody}
        confirmLabel={dict.settings.clearButton}
        cancelLabel={dict.chat.cancel}
      />
    </div>
  );
}
