import { useEffect, useMemo, useState } from 'react';
import { Folder, Globe, MessageSquare, Moon, Search, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function QuickSearchModal() {
  const {
    quickSearchOpen,
    setQuickSearchOpen,
    dict,
    theme,
    toggleTheme,
    toggleLocale,
    conversations,
    projects,
    selectConversation,
    setActiveProjectFilter,
    setWorkspaceRoute,
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!quickSearchOpen) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickSearchOpen, setQuickSearchOpen]);

  const q = query.trim().toLowerCase();

  const matchedConversations = useMemo(
    () =>
      conversations
        .filter((c) => !q || c.title.toLowerCase().includes(q))
        .slice(0, 6),
    [conversations, q],
  );

  const matchedProjects = useMemo(
    () =>
      projects
        .filter((p) => !q || p.name.toLowerCase().includes(q))
        .slice(0, 4),
    [projects, q],
  );

  if (!quickSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label={dict.workspace.search}
    >
      <div
        className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-[2px] animate-fteen-fade-in"
        onClick={() => setQuickSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-lg rounded-[26px] hark-dock overflow-hidden animate-fteen-scale-in">
        <div className="h-13 px-5 border-b border-[var(--border)] flex items-center gap-3">
          <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchModal.placeholder}
            className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <kbd className="text-[11px] font-mono text-[var(--muted)]" dir="ltr">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto fteen-scroll p-2.5 space-y-3">
          {matchedConversations.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                {dict.searchModal.conversations}
              </div>
              {matchedConversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => {
                    selectConversation(conv.id);
                    setQuickSearchOpen(false);
                  }}
                  className="w-full h-9 px-3 rounded-xl text-sm text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2.5 text-start cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                  <span className="truncate">{conv.title}</span>
                </button>
              ))}
            </div>
          )}

          {matchedProjects.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]">
                {dict.searchModal.projects}
              </div>
              {matchedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setActiveProjectFilter(project.id);
                    setWorkspaceRoute('history');
                    setQuickSearchOpen(false);
                  }}
                  className="w-full h-9 px-2.5 rounded-lg text-sm text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2.5 text-start cursor-pointer"
                >
                  <Folder className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                  <span className="truncate">{project.name}</span>
                </button>
              ))}
            </div>
          )}

          <div>
            <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]">
              {dict.searchModal.actions}
            </div>
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setQuickSearchOpen(false);
              }}
              className="w-full h-9 px-2.5 rounded-lg text-sm text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2.5 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[var(--muted)]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[var(--muted)]" />
              )}
              <span>{dict.searchModal.toggleTheme}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleLocale();
                setQuickSearchOpen(false);
              }}
              className="w-full h-9 px-2.5 rounded-lg text-sm text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2.5 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--muted)]" />
              <span>{dict.searchModal.toggleLang}</span>
            </button>
          </div>

          {matchedConversations.length === 0 && matchedProjects.length === 0 && (
            <p className="px-3 py-4 text-xs text-center text-[var(--muted)]">
              {dict.searchModal.noResults}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
