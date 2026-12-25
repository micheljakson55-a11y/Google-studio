import { useMemo, useState } from 'react';
import { Clock, Pin, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Conversation } from '../../types';
import { ConfirmDialog, EmptyState } from '../ui/Primitives';

type HistoryFilter = 'all' | 'pinned' | 'deliverables';

export function HistoryView() {
  const {
    dict,
    locale,
    conversations,
    projects,
    activeProjectFilter,
    setActiveProjectFilter,
    selectConversation,
    togglePinConversation,
    deleteConversation,
  } = useApp();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<HistoryFilter>('all');
  const [deleting, setDeleting] = useState<Conversation | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...conversations]
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      .filter((conv) => {
        if (activeProjectFilter && conv.projectId !== activeProjectFilter) return false;
        if (filter === 'pinned' && !conv.pinned) return false;
        if (
          filter === 'deliverables' &&
          !conv.messages.some((m) => (m.deliverables?.length ?? 0) > 0)
        ) {
          return false;
        }
        if (!q) return true;
        return (
          conv.title.toLowerCase().includes(q) ||
          conv.messages.some((m) => m.content.toLowerCase().includes(q))
        );
      });
  }, [conversations, query, filter, activeProjectFilter]);

  const activeProject = projects.find((p) => p.id === activeProjectFilter) ?? null;

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', {
        month: 'short',
        day: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto fteen-scroll px-4 sm:px-8 py-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-fteen-fade-up">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)]">
            {dict.history.title}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dict.history.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.history.searchPlaceholder}
              className="w-full h-10 ps-10 pe-4 rounded-full hark-panel text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
            />
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] self-start">
            {(
              [
                ['all', dict.history.filterAll],
                ['pinned', dict.history.filterPinned],
                ['deliverables', dict.history.filterDeliverables],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filter === key
                    ? 'bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeProject && (
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>{dict.history.columnProject}:</span>
            <span className="font-medium text-[var(--fg)]">{activeProject.name}</span>
            <button
              type="button"
              onClick={() => setActiveProjectFilter(null)}
              className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="rounded-[24px] hark-panel">
            <EmptyState
              icon={<Clock className="w-5 h-5" />}
              title={dict.history.emptyTitle}
              body={dict.history.emptyBody}
            />
          </div>
        ) : (
          <div className="rounded-[24px] hark-panel overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead className="bg-[var(--bg-subtle)]/55 text-[var(--muted)] border-b border-[var(--border)]">
                <tr>
                  <th className="px-4 py-2.5 text-xs font-medium text-start whitespace-nowrap">
                    {dict.history.columnTitle}
                  </th>
                  <th className="hidden sm:table-cell px-4 py-2.5 text-xs font-medium text-start whitespace-nowrap">
                    {dict.history.columnProject}
                  </th>
                  <th className="px-4 py-2.5 text-xs font-medium text-start whitespace-nowrap">
                    {dict.history.columnUpdated}
                  </th>
                  <th className="px-4 py-2.5 text-xs font-medium text-end whitespace-nowrap">
                    {dict.history.columnActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filtered.map((conv) => {
                  const proj = projects.find((p) => p.id === conv.projectId);
                  const hasDeliverable = conv.messages.some(
                    (m) => (m.deliverables?.length ?? 0) > 0,
                  );
                  return (
                    <tr
                      key={conv.id}
                      className="hover:bg-[var(--surface-hover)]/50 transition-colors"
                    >
                      <td className="px-4 py-3 max-w-[300px]">
                        <button
                          type="button"
                          onClick={() => selectConversation(conv.id)}
                          className="text-start font-medium text-[var(--fg)] hover:underline underline-offset-4 truncate block max-w-full cursor-pointer"
                        >
                          {conv.title}
                        </button>
                        <div className="mt-0.5 text-xs text-[var(--muted)] flex items-center gap-1.5">
                          <span className="tabular-nums">
                            {conv.messages.length}
                          </span>
                          {hasDeliverable && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{dict.history.hasDeliverable}</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3 text-xs text-[var(--muted)] whitespace-nowrap">
                        {proj?.name ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--muted)] tabular-nums whitespace-nowrap">
                        {formatDate(conv.updatedAt)}
                      </td>
                      <td className="px-4 py-3 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => togglePinConversation(conv.id)}
                            aria-label={conv.pinned ? dict.chat.unpin : dict.chat.pin}
                            className={`h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                              conv.pinned
                                ? 'text-[var(--fg)] bg-[var(--bg-subtle)]'
                                : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                            }`}
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(conv)}
                            aria-label={dict.chat.delete}
                            className="h-8 w-8 rounded-full inline-flex items-center justify-center text-[var(--muted)] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) deleteConversation(deleting.id);
        }}
        title={dict.chat.deleteConfirmTitle}
        body={dict.chat.deleteConfirmBody}
        confirmLabel={dict.chat.delete}
        cancelLabel={dict.chat.cancel}
      />
    </div>
  );
}
