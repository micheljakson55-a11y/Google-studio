import { Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FteenWordmark, GoogleMark } from '../ui/Primitives';
import { ProductPreview } from './ProductPreview';

export function LandingPage() {
  const {
    dict,
    locale,
    theme,
    toggleTheme,
    toggleLocale,
    signInWithGoogle,
    authLoading,
    setPublicRoute,
    pushToast,
  } = useApp();

  const isAr = locale === 'ar';

  const handleUpcomingAuth = () => {
    pushToast(dict.toasts.comingSoonAuth);
  };

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      {/* Minimal Hark-style Top Bar */}
      <header className="sticky top-0 z-30 h-16 px-6 md:px-10 bg-[var(--bg)]/80 backdrop-blur-xl border-b border-transparent">
        <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-8">
          <a href="#top" aria-label="Fteen" className="whitespace-nowrap shrink-0">
            <FteenWordmark className="text-[19px]" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] text-[var(--muted)]">
            <a href="#preview" className="hover:text-[var(--fg)] transition-colors whitespace-nowrap shrink-0">
              {dict.nav.preview}
            </a>
            <a href="#panels" className="hover:text-[var(--fg)] transition-colors whitespace-nowrap shrink-0">
              {isAr ? 'اللوحات' : 'Panels'}
            </a>
            <button
              type="button"
              onClick={() => setPublicRoute('terms')}
              className="hover:text-[var(--fg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.nav.terms}
            </button>
            <button
              type="button"
              onClick={() => setPublicRoute('privacy')}
              className="hover:text-[var(--fg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dict.nav.privacy}
            </button>
          </nav>

          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={authLoading}
            className="h-9 px-4 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] text-[13px] font-medium whitespace-nowrap shrink-0 transition-[background-color,transform] active:scale-[0.97] cursor-pointer disabled:opacity-50"
          >
            {dict.nav.signIn}
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Centered Sculptural Hero (Apple / Hark simplicity) */}
        <section className="max-w-4xl mx-auto px-6 pt-16 pb-14 md:pt-24 md:pb-20 text-center animate-fteen-fade-up">
          <p className="text-[13px] text-[var(--muted)] tracking-wide">
            {dict.brandTag}
          </p>

          <h1
            className="mt-4 font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-[var(--fg)] max-w-3xl mx-auto"
            style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.35rem)' }}
          >
            {dict.landing.headline}
          </h1>

          <p className="mt-5 text-base md:text-lg text-[var(--muted)] leading-relaxed max-w-xl mx-auto">
            {dict.landing.subheadline}
          </p>

          {/* Single prominent Google Sign-Up pill */}
          <div className="mt-9 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={authLoading}
              className="h-12 px-7 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] text-sm font-medium inline-flex items-center justify-center gap-2.5 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.35)] dark:shadow-[0_10px_28px_-8px_rgba(255,255,255,0.2)] transition-[background-color,transform,opacity] duration-150 active:scale-[0.97] cursor-pointer disabled:opacity-60"
            >
              <GoogleMark className="w-4 h-4 shrink-0" />
              <span>{dict.landing.continueGoogle}</span>
            </button>

            {/* Whisper-quiet future auth methods & legal */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[var(--muted)]">
              <button
                type="button"
                onClick={handleUpcomingAuth}
                className="hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {dict.landing.emailComing}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleUpcomingAuth}
                className="hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {dict.landing.appleComing}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleUpcomingAuth}
                className="hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {dict.landing.passkeyComing}
              </button>
              <span className="opacity-70">({dict.landing.comingSoon})</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[var(--muted)] pt-1">
              <button
                type="button"
                onClick={() => setPublicRoute('terms')}
                className="hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {dict.landing.termsLink}
              </button>
              <button
                type="button"
                onClick={() => setPublicRoute('privacy')}
                className="hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {dict.landing.privacyLink}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{dict.landing.langSwitch}</span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
                <span>
                  {theme === 'dark' ? dict.landing.themeLight : dict.landing.themeDark}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Signature Hark Floating Panels Showcase */}
        <section id="preview" className="max-w-6xl mx-auto px-5 sm:px-8 pb-24 md:pb-32">
          <ProductPreview />
        </section>

        {/* Ultra-calm 2-part Statement Section */}
        <section id="panels" className="max-w-5xl mx-auto px-6 pb-24 md:pb-32 space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">
                {isAr ? 'لوحات حيّة تتبع يومك' : 'Quiet panels that fit your day'}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[var(--muted)]">
                {isAr
                  ? 'بدلًا من قوائم محادثات طويلة ومشتّتة، يجمع Fteen مهامك اليومية ومشاريعك ومخرجاتك في بطاقات هادئة يمكنك الوصول إليها فورًا.'
                  : 'Instead of burying everything in endless threads, Fteen surfaces today’s focus, active projects, and finished deliverables in calm rounded panels.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-[24px] hark-panel p-5 space-y-6">
                <div className="text-xs text-[var(--muted)]">{isAr ? 'المشاريع' : 'Projects'}</div>
                <div className="text-2xl font-semibold tabular-nums text-[var(--fg)]">02</div>
              </div>
              <div className="rounded-[24px] hark-panel p-5 space-y-6">
                <div className="text-xs text-[var(--muted)]">{isAr ? 'المخرجات' : 'Deliverables'}</div>
                <div className="text-2xl font-semibold tabular-nums text-[var(--fg)]">04</div>
              </div>
              <div className="col-span-2 rounded-[24px] hark-panel p-5 flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-[var(--fg)]">
                  {isAr ? 'دعم العربية والإنجليزية فورًا' : 'Instant Arabic RTL & English LTR'}
                </span>
                <span className="text-xs text-[var(--muted)]">{isAr ? 'فاتح · داكن' : 'Light · Dark'}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1 rounded-[24px] hark-panel p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                <span>{isAr ? 'ملخص التنفيذ' : 'Activity summary'}</span>
                <span className="font-mono tabular-nums">3 / 3</span>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-[var(--border)] text-sm text-[var(--fg-secondary)]">
                <div className="flex items-center justify-between">
                  <span>{isAr ? 'تحليل الطلب والسياق' : 'Understanding context'}</span>
                  <span className="text-xs font-mono tabular-nums text-[var(--muted)]">0.9s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{isAr ? 'إعداد الخطة والجدول' : 'Drafting plan & table'}</span>
                  <span className="text-xs font-mono tabular-nums text-[var(--muted)]">1.6s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{isAr ? 'تجهيز الملف النهائي' : 'Packaging deliverable'}</span>
                  <span className="text-xs font-mono tabular-nums text-[var(--muted)]">0.7s</span>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-3">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">
                {isAr ? 'خطوات واضحة، بلا ضجيج' : 'Transparent progress, zero noise'}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[var(--muted)]">
                {isAr
                  ? 'عندما يعمل الوكيل على مهمة متعددة الخطوات، يعرض لك ملخصًا بسيطًا وقابلًا للتوسيع يوضّح ما اكتمل دون إغراقك بالسجلات التقنية.'
                  : 'Whenever Fteen handles multi-step work, progress stays neatly folded into a calm expandable summary instead of flooding your screen with logs.'}
              </p>
            </div>
          </div>
        </section>

        {/* Quiet Closing Action */}
        <section className="max-w-3xl mx-auto px-6 pb-24 text-center space-y-5">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-balance">
            {dict.landing.bottomCtaTitle}
          </h2>
          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={authLoading}
            className="h-12 px-7 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-[background-color,transform] active:scale-[0.97] cursor-pointer"
          >
            <GoogleMark className="w-4 h-4 shrink-0" />
            <span>{dict.landing.continueGoogle}</span>
          </button>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <FteenWordmark className="text-sm" />
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPublicRoute('terms')}
              className="hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {dict.landing.termsLink}
            </button>
            <button
              type="button"
              onClick={() => setPublicRoute('privacy')}
              className="hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {dict.landing.privacyLink}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className="hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {dict.landing.langSwitch}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
