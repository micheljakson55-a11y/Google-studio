import { useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  FileText,
  Folder,
  Code2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const BACKDROP_DARK = '/src/assets/images/fteen_backdrop_dark_1798235747848.jpg';
const BACKDROP_LIGHT = '/src/assets/images/fteen_backdrop_light_1798235749735.jpg';

export function ProductPreview() {
  const { locale, theme, signInWithGoogle } = useApp();
  const isAr = locale === 'ar';

  const [tasks, setTasks] = useState([
    { id: 't1', labelAr: 'مراجعة ملخص الإطلاق', labelEn: 'Review launch brief', time: '10:30', done: true },
    { id: 't2', labelAr: 'تأكيد مقارنة الباقات', labelEn: 'Confirm pricing tiers', time: '13:00', done: false },
    { id: 't3', labelAr: 'اعتماد خطة الأسبوع', labelEn: 'Approve weekly plan', time: '16:15', done: false },
  ]);
  const [stepsOpen, setStepsOpen] = useState(true);
  const [activePrompt, setActivePrompt] = useState<'brief' | 'code'>('brief');

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const backdrop = theme === 'dark' ? BACKDROP_DARK : BACKDROP_LIGHT;

  const brief = isAr
    ? {
        dateNum: '25',
        dateLabel: 'ديسمبر · الجمعة',
        todayTitle: 'اليوم',
        projectTitle: 'إطلاق الربع الأول',
        projectMeta: '3 محادثات',
        activeTitle: 'مهمة قيد المتابعة',
        activeState: 'مكتمل · 3 خطوات',
        activeSummary: 'أعددت ملخص إطلاق الإصدار خلال 6 أسابيع مع توزيع واضح للمراحل.',
        steps: [
          { label: 'مراجعة الأهداف والنطاق', time: '1.1s' },
          { label: 'ترتيب الجدول الزمني', time: '1.8s' },
          { label: 'تجهيز ملف الملخص', time: '0.8s' },
        ],
        deliverableTitle: 'fteen-launch-brief.md',
        deliverableSub: 'ملخص تنفيذي جاهز للمعاينة',
        placeholder: 'اطلب من Fteen أي شيء…',
        chip1: 'ملخص إطلاق',
        chip2: 'مراجعة شيفرة',
      }
    : {
        dateNum: '25',
        dateLabel: 'December · Friday',
        todayTitle: 'Today',
        projectTitle: 'Q1 Product Launch',
        projectMeta: '3 threads',
        activeTitle: 'Active task',
        activeState: 'Completed · 3 steps',
        activeSummary: 'Prepared a 6-week launch brief with clear milestone ownership.',
        steps: [
          { label: 'Reviewing goals and scope', time: '1.1s' },
          { label: 'Sequencing six-week plan', time: '1.8s' },
          { label: 'Formatting launch brief', time: '0.8s' },
        ],
        deliverableTitle: 'fteen-launch-brief.md',
        deliverableSub: 'Executive brief ready to preview',
        placeholder: 'Ask Fteen anything…',
        chip1: 'Launch brief',
        chip2: 'Code helper',
      };

  const codeState = isAr
    ? {
        activeState: 'مكتمل · 2 خطوتان',
        activeSummary: 'دالة TypeScript نقية لفرز المهام بالأولوية ثم أقرب موعد استحقاق.',
        steps: [
          { label: 'تحليل بنية المهمة', time: '0.7s' },
          { label: 'كتابة الدالة والتحقق', time: '1.2s' },
        ],
        deliverableTitle: 'sortTasks.ts',
        deliverableSub: 'وحدة TypeScript جاهزة للنسخ',
      }
    : {
        activeState: 'Completed · 2 steps',
        activeSummary: 'Pure TypeScript helper sorting tasks by priority, then due date.',
        steps: [
          { label: 'Checking task shape', time: '0.7s' },
          { label: 'Writing pure helper', time: '1.2s' },
        ],
        deliverableTitle: 'sortTasks.ts',
        deliverableSub: 'TypeScript module ready to copy',
      };

  const currentTask = activePrompt === 'brief' ? brief : codeState;

  return (
    <div className="relative rounded-[28px] md:rounded-[36px] overflow-hidden border border-[var(--border)] shadow-[0_24px_80px_-24px_rgba(15,23,42,0.28)] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)]">
      {/* Studio atmospheric image backdrop */}
      <img
        src={backdrop}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover scale-[1.02] transition-opacity duration-300"
      />
      <div
        className={`absolute inset-0 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/25 via-black/35 to-black/65'
            : 'bg-gradient-to-b from-white/25 via-white/30 to-white/55'
        }`}
        aria-hidden="true"
      />

      {/* Floating OS Panels Stage */}
      <div className="relative z-10 p-5 sm:p-8 md:p-11 flex flex-col gap-6 md:gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-stretch">
          {/* Panel 1: Today / Focus */}
          <div className="md:col-span-4 rounded-[24px] hark-panel-glass p-5 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-[var(--muted)]">
                  {brief.todayTitle}
                </div>
                <div className="text-3xl font-semibold tracking-tight tabular-nums text-[var(--fg)] leading-none mt-1">
                  {brief.dateNum}
                </div>
              </div>
              <span className="text-xs text-[var(--muted)]">{brief.dateLabel}</span>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--border)]">
              {tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="w-full flex items-center justify-between gap-2.5 text-start py-1 group cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        task.done
                          ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-fg)]'
                          : 'border-[var(--border-strong)] group-hover:border-[var(--fg)]'
                      }`}
                    >
                      {task.done && <Check className="w-2.5 h-2.5" />}
                    </span>
                    <span
                      className={`text-xs truncate transition-colors ${
                        task.done
                          ? 'line-through text-[var(--muted)]'
                          : 'text-[var(--fg)]'
                      }`}
                    >
                      {isAr ? task.labelAr : task.labelEn}
                    </span>
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-[var(--muted)] shrink-0">
                    {task.time}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Panel 2: Central Live Activity / Handoff */}
          <div className="md:col-span-5 rounded-[24px] hark-panel-glass p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[var(--muted)]">
                {brief.activeTitle}
              </span>
              <button
                type="button"
                onClick={() => setStepsOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
                aria-expanded={stepsOpen}
              >
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{currentTask.activeState}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    stepsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[var(--fg)]">
              {currentTask.activeSummary}
            </p>

            <div className="fteen-collapse" data-open={stepsOpen ? 'true' : 'false'}>
              <div>
                <div className="pt-2 border-t border-[var(--border)] space-y-2">
                  {currentTask.steps.map((step) => (
                    <div
                      key={step.label}
                      className="flex items-center justify-between gap-3 text-xs text-[var(--muted)]"
                    >
                      <span className="truncate">{step.label}</span>
                      <span className="font-mono tabular-nums shrink-0">{step.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Stacked mini-panels (Project + Deliverable) */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <div className="rounded-[24px] hark-panel-glass p-4 flex-1 flex flex-col justify-between gap-3">
              <Folder className="w-4 h-4 text-[var(--muted)]" />
              <div>
                <div className="text-sm font-medium text-[var(--fg)] truncate">
                  {brief.projectTitle}
                </div>
                <div className="text-xs text-[var(--muted)] mt-0.5 tabular-nums">
                  {brief.projectMeta}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] hark-panel-glass p-4 flex-1 flex flex-col justify-between gap-3">
              {activePrompt === 'brief' ? (
                <FileText className="w-4 h-4 text-[var(--muted)]" />
              ) : (
                <Code2 className="w-4 h-4 text-[var(--muted)]" />
              )}
              <div>
                <div className="text-xs font-mono font-medium text-[var(--fg)] truncate" dir="ltr">
                  {currentTask.deliverableTitle}
                </div>
                <div className="text-xs text-[var(--muted)] mt-0.5 truncate">
                  {currentTask.deliverableSub}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Bottom Composer Dock */}
        <div className="max-w-xl w-full mx-auto pt-2">
          <div className="hark-dock rounded-full ps-5 pe-2 h-14 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={signInWithGoogle}
              className="text-sm text-[var(--muted)] hover:text-[var(--fg)] truncate text-start flex-1 cursor-pointer transition-colors"
            >
              {brief.placeholder}
            </button>

            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActivePrompt('brief')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activePrompt === 'brief'
                    ? 'bg-[var(--bg-subtle)] text-[var(--fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {brief.chip1}
              </button>
              <button
                type="button"
                onClick={() => setActivePrompt('code')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activePrompt === 'code'
                    ? 'bg-[var(--bg-subtle)] text-[var(--fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {brief.chip2}
              </button>
            </div>

            <button
              type="button"
              onClick={signInWithGoogle}
              aria-label={isAr ? 'ابدأ' : 'Start'}
              className="w-10 h-10 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] inline-flex items-center justify-center shrink-0 transition-transform active:scale-[0.95] cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
