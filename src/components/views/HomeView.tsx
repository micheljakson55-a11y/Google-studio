import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  Folder,
  Plus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Deliverable } from '../../types';
import { Composer } from '../workspace/Composer';

export function HomeView() {
  const {
    locale,
    dict,
    user,
    focusTasks,
    toggleFocusTask,
    addFocusTask,
    conversations,
    projects,
    selectConversation,
    setWorkspaceRoute,
    setActiveDeliverable,
    sendMessage,
  } = useApp();

  const isAr = locale === 'ar';
  const [newTask, setNewTask] = useState('');

  const deliverables: Deliverable[] = conversations
    .flatMap((c) => c.messages.flatMap((m) => m.deliverables ?? []))
    .slice(0, 4);

  const latestWithSteps = conversations.find((c) =>
    c.messages.some((m) => (m.steps?.length ?? 0) > 0),
  );
  const latestSteps = latestWithSteps?.messages
    .find((m) => (m.steps?.length ?? 0) > 0)
    ?.steps ?? [];

  const todayFormatted = (() => {
    try {
      return new Intl.DateTimeFormat(isAr ? 'ar' : 'en', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(new Date());
    } catch {
      return '';
    }
  })();

  const dayNumber = new Date().getDate();

  const quickActions = [
    {
      label: dict.chat.starter1Title,
      prompt: dict.chat.starter1Prompt,
    },
    {
      label: dict.chat.starter2Title,
      prompt: dict.chat.starter2Prompt,
    },
    {
      label: dict.chat.starter3Title,
      prompt: dict.chat.starter3Prompt,
    },
  ];

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    addFocusTask(newTask);
    setNewTask('');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto fteen-scroll px-4 sm:px-8 pt-8 pb-6">
        <div className="max-w-5xl mx-auto space-y-6 animate-fteen-fade-up">
          {/* Calm greeting */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs text-[var(--muted)]">{todayFormatted}</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                {isAr
                  ? `مرحبًا، ${user?.name?.split(' ')[0] ?? ''}`
                  : `Welcome back, ${user?.name?.split(' ')[0] ?? ''}`}
              </h2>
            </div>

            {/* Hark-style quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => sendMessage(action.prompt)}
                  className="h-9 px-4 rounded-full hark-panel text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hark Pro style soft rounded Panels Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
            {/* Panel: Today's focus checklist */}
            <section className="md:col-span-5 rounded-[26px] hark-panel p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[var(--muted)]">
                    {isAr ? 'اليوم' : 'Today'}
                  </div>
                  <div className="mt-1 text-4xl font-semibold tracking-tight tabular-nums text-[var(--fg)] leading-none">
                    {dayNumber}
                  </div>
                </div>
                <span className="text-xs text-[var(--muted)] tabular-nums">
                  {focusTasks.filter((t) => t.done).length}/{focusTasks.length}
                </span>
              </div>

              <div className="space-y-2.5 flex-1">
                {focusTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleFocusTask(task.id)}
                    className="w-full flex items-center justify-between gap-3 py-1 text-start group cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          task.done
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-fg)]'
                            : 'border-[var(--border-strong)] group-hover:border-[var(--fg)]'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" />}
                      </span>
                      <span
                        className={`text-sm truncate transition-colors ${
                          task.done
                            ? 'line-through text-[var(--muted)]'
                            : 'text-[var(--fg)]'
                        }`}
                      >
                        {task.label}
                      </span>
                    </span>
                    {task.time && (
                      <span className="text-xs font-mono tabular-nums text-[var(--muted)] shrink-0">
                        {task.time}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleAddTask}
                className="pt-3 border-t border-[var(--border)] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder={isAr ? 'أضف مهمة سريعة…' : 'Add a focus item…'}
                  className="flex-1 bg-transparent text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={isAr ? 'إضافة' : 'Add'}
                  className="h-7 w-7 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--surface-hover)] text-[var(--fg)] inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </form>
            </section>

            {/* Panel: Latest Activity / Handoff window */}
            <section className="md:col-span-7 rounded-[26px] hark-panel p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--muted)]">
                    {isAr ? 'آخر نشاط منجز' : 'Recent activity'}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--fg)] truncate">
                    {latestWithSteps?.title || dict.workspace.noConversations}
                  </h3>
                </div>
                {latestWithSteps && (
                  <button
                    type="button"
                    onClick={() => selectConversation(latestWithSteps.id)}
                    className="h-8 px-3 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span>{isAr ? 'فتح' : 'Open'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {latestSteps.length > 0 ? (
                <div className="space-y-2.5 pt-3 border-t border-[var(--border)]">
                  {latestSteps.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="text-[var(--fg-secondary)] truncate">
                          {step.label}
                        </span>
                      </span>
                      {step.durationLabel && (
                        <span className="text-xs font-mono tabular-nums text-[var(--muted)] shrink-0">
                          {step.durationLabel}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)]">
                  {dict.chat.emptySubtitle}
                </p>
              )}
            </section>

            {/* Panel: Projects */}
            <section className="md:col-span-6 rounded-[26px] hark-panel p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-medium text-[var(--muted)]">
                  {dict.workspace.projects}
                </h3>
                <button
                  type="button"
                  onClick={() => setWorkspaceRoute('projects')}
                  className="text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {dict.workspace.viewAll}
                </button>
              </div>
              <div className="space-y-2">
                {projects.slice(0, 3).map((proj) => {
                  const count = conversations.filter((c) => c.projectId === proj.id).length;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setWorkspaceRoute('projects')}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--bg-subtle)]/60 hover:bg-[var(--surface-hover)] flex items-center justify-between gap-3 text-start transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Folder className="w-4 h-4 text-[var(--muted)] shrink-0" />
                        <span className="text-sm font-medium text-[var(--fg)] truncate">
                          {proj.name}
                        </span>
                      </span>
                      <span className="text-xs text-[var(--muted)] tabular-nums shrink-0">
                        {dict.workspace.conversationsCount(count)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Panel: Recent Deliverables */}
            <section className="md:col-span-6 rounded-[26px] hark-panel p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-medium text-[var(--muted)]">
                  {dict.chat.deliverablesHeading}
                </h3>
                <button
                  type="button"
                  onClick={() => setWorkspaceRoute('history')}
                  className="text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {dict.workspace.viewAll}
                </button>
              </div>
              <div className="space-y-2">
                {deliverables.length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">
                    {isAr ? 'ستظهر مخرجاتك الجاهزة هنا.' : 'Generated files will appear here.'}
                  </p>
                ) : (
                  deliverables.map((item) => {
                    const Icon = item.kind === 'code' ? Code2 : FileText;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveDeliverable(item)}
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--bg-subtle)]/60 hover:bg-[var(--surface-hover)] flex items-center justify-between gap-3 text-start transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 text-[var(--muted)] shrink-0" />
                          <span className="text-sm font-medium text-[var(--fg)] truncate">
                            {item.title}
                          </span>
                        </span>
                        <span className="text-xs text-[var(--muted)] shrink-0">
                          {dict.chat.openPreview}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Signature floating Composer dock */}
      <Composer />
    </div>
  );
}
