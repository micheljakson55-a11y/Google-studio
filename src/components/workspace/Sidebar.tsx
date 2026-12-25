import { useMemo, useState } from 'react';
import {
  Clock,
  Folder,
  LayoutGrid,
  MoreHorizontal,
  PenSquare,
  Pin,
  Search,
  Settings,
  Trash2,
  X,
  Pencil,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Conversation } from '../../types';
import { Button, ConfirmDialog, FteenWordmark, Modal } from '../ui/Primitives';

function SidebarInner({ onCloseMobile }: { onCloseMobile?: () => void }) {
  const {
    dict,
    dir,
    conversations,
    projects,
    activeConversationId,
    workspaceRoute,
    user,
    setWorkspaceRoute,
    setQuickSearchOpen,
    selectConversation,
    startNewConversation,
    togglePinConversation,
    renameConversation,
    deleteConversation,
    setActiveProjectFilter,
  } = useApp();

  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<Conversation | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [deleting, setDeleting] = useState<Conversation | null>(null);

  const grouped = useMemo(() => {
    const pinned: Conversation[] = [];
    const today: Conversation[] = [];
    const earlier: Conversation[] = [];
    const now = Date.now();
    const oneDay = 1000 * 60 * 60 * 24;

    const sorted = [...conversations].sort(
      (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    );

    for (const c of sorted) {
      if (c.pinned) {
        pinned.push(c);
      } else if (now - Date.parse(c.updatedAt) < oneDay) {
        today.push(c);
      } else {
        earlier.push(c);
      }
    }
    return { pinned, today, earlier };
  }, [conversations]);

  const navigate = (route: 'home' | 'projects' | 'history' | 'settings') => {
    setActiveProjectFilter(null);
    setWorkspaceRoute(route);
    onCloseMobile?.();
  };

  const renderGroup = (label: string, items: Conversation[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-0.5">
        <div className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)]">
          {label}
        </div>
        {items.map((conv) => {
          const active = workspaceRoute === 'chat' && activeConversationId === conv.id;
          const menuOpen = menuOpenId === conv.id;
          return (
            <div key={conv.id} className="relative group">
              <button
                type="button"
                onClick={() => {
                  selectConversation(conv.id);
                  setMenuOpenId(null);
                }}
                className={`w-full h-9 px-2.5 pe-8 rounded-lg text-start text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--surface)] text-[var(--fg)] font-medium border border-[var(--border)]'
                    : 'text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] border border-transparent'
                }`}
              >
                {conv.pinned && (
                  <Pin className="w-3 h-3 text-[var(--muted)] shrink-0" />
                )}
                <span className="truncate flex-1">{conv.title}</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpenId(menuOpen ? null : conv.id);
                }}
                aria-label="Conversation options"
                className={`absolute top-1 end-1 h-7 w-7 rounded-md inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-opacity cursor-pointer ${
                  menuOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                }`}
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setMenuOpenId(null)}
                  />
                  <div
                    className={`absolute z-30 top-9 ${
                      dir === 'rtl' ? 'left-1' : 'right-1'
                    } w-40 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] p-1 animate-fteen-scale-in`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        togglePinConversation(conv.id);
                        setMenuOpenId(null);
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2 cursor-pointer"
                    >
                      <Pin className="w-3.5 h-3.5 text-[var(--muted)]" />
                      <span>{conv.pinned ? dict.chat.unpin : dict.chat.pin}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRenaming(conv);
                        setRenameDraft(conv.title);
                        setMenuOpenId(null);
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-[var(--muted)]" />
                      <span>{dict.chat.rename}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleting(conv);
                        setMenuOpenId(null);
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 flex items-center gap-2 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{dict.chat.delete}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[var(--bg-subtle)] text-[var(--fg)]">
      {/* Header */}
      <div className="h-14 px-4 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="cursor-pointer"
          aria-label="Fteen"
        >
          <FteenWordmark className="text-[18px]" />
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={dict.workspace.closeMenu}
            className="h-9 w-9 rounded-full inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Primary actions */}
      <div className="px-3 space-y-2 shrink-0">
        <button
          type="button"
          onClick={() => startNewConversation(null)}
          className="w-full h-10 px-4 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <PenSquare className="w-4 h-4 shrink-0" />
          <span className="truncate">{dict.workspace.newConversation}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setQuickSearchOpen(true);
            onCloseMobile?.();
          }}
          className="w-full h-9 px-3.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 hover:bg-[var(--surface-hover)] text-xs text-[var(--muted)] flex items-center justify-between gap-2 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>{dict.workspace.search}</span>
          </span>
          <kbd className="font-mono text-[10px] text-[var(--muted)]" dir="ltr">
            {dict.workspace.searchShortcut}
          </kbd>
        </button>
      </div>

      {/* Primary navigation links */}
      <nav className="px-3 pt-4 pb-2 space-y-0.5 shrink-0">
        <button
          type="button"
          onClick={() => navigate('home')}
          className={`w-full h-9 px-3 rounded-xl text-sm flex items-center gap-2.5 transition-colors cursor-pointer ${
            workspaceRoute === 'home'
              ? 'bg-[var(--surface)] text-[var(--fg)] font-medium border border-[var(--border)]'
              : 'text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] border border-transparent'
          }`}
        >
          <LayoutGrid className="w-4 h-4 text-[var(--muted)]" />
          <span>{dict.workspace.home}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('projects')}
          className={`w-full h-9 px-3 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
            workspaceRoute === 'projects'
              ? 'bg-[var(--surface)] text-[var(--fg)] font-medium border border-[var(--border)]'
              : 'text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] border border-transparent'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Folder className="w-4 h-4 text-[var(--muted)]" />
            <span>{dict.workspace.projects}</span>
          </span>
          <span className="text-xs font-mono tabular-nums text-[var(--muted)]">
            {projects.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('history')}
          className={`w-full h-9 px-3 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
            workspaceRoute === 'history'
              ? 'bg-[var(--surface)] text-[var(--fg)] font-medium border border-[var(--border)]'
              : 'text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] border border-transparent'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[var(--muted)]" />
            <span>{dict.workspace.history}</span>
          </span>
          <span className="text-xs font-mono tabular-nums text-[var(--muted)]">
            {conversations.length}
          </span>
        </button>
      </nav>

      {/* Scrollable conversation history */}
      <div className="flex-1 overflow-y-auto fteen-scroll px-3 py-2 space-y-4">
        {conversations.length === 0 ? (
          <p className="px-2.5 py-6 text-xs text-[var(--muted)] text-center">
            {dict.workspace.noConversations}
          </p>
        ) : (
          <>
            {renderGroup(dict.workspace.pinned, grouped.pinned)}
            {renderGroup(dict.workspace.today, grouped.today)}
            {renderGroup(dict.workspace.earlier, grouped.earlier)}
          </>
        )}
      </div>

      {/* Footer account & settings trigger */}
      <div className="p-3 border-t border-[var(--border)] shrink-0">
        <button
          type="button"
          onClick={() => navigate('settings')}
          className={`w-full h-11 px-2.5 rounded-xl flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
            workspaceRoute === 'settings'
              ? 'bg-[var(--surface)] border border-[var(--border)]'
              : 'hover:bg-[var(--surface-hover)] border border-transparent'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] text-xs font-semibold flex items-center justify-center shrink-0">
              {user?.initials ?? 'F'}
            </div>
            <div className="min-w-0 text-start">
              <div className="text-xs font-medium text-[var(--fg)] truncate">
                {user?.name}
              </div>
              <div className="text-[11px] text-[var(--muted)] truncate">
                {dict.workspace.settings}
              </div>
            </div>
          </div>
          <Settings className="w-4 h-4 text-[var(--muted)] shrink-0" />
        </button>
      </div>

      {/* Rename Modal */}
      <Modal
        open={Boolean(renaming)}
        onClose={() => setRenaming(null)}
        title={dict.chat.renameTitle}
        maxWidth="max-w-sm"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (renaming) {
              renameConversation(renaming.id, renameDraft);
            }
            setRenaming(null);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            value={renameDraft}
            onChange={(e) => setRenameDraft(e.target.value)}
            autoFocus
            className="w-full h-10 px-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] focus:border-[var(--border-strong)] focus:outline-none"
          />
          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setRenaming(null)}>
              {dict.chat.cancel}
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {dict.chat.save}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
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

export function Sidebar() {
  const { sidebarOpen, mobileDrawerOpen, setMobileDrawerOpen } = useApp();

  return (
    <>
      {/* Desktop collapsible rail */}
      <aside
        className={`hidden md:block h-dvh shrink-0 border-e border-[var(--border)] transition-[width,opacity] duration-200 overflow-hidden ${
          sidebarOpen ? 'w-[264px] opacity-100' : 'w-0 opacity-0 border-e-0'
        }`}
        aria-hidden={!sidebarOpen}
      >
        <div className="w-[264px] h-full">
          <SidebarInner />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden flex"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-[2px] animate-fteen-fade-in"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 w-[280px] max-w-[85vw] h-full border-e border-[var(--border)] bg-[var(--bg-subtle)] me-auto animate-fteen-fade-in">
            <SidebarInner onCloseMobile={() => setMobileDrawerOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
