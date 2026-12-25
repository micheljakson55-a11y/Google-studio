import { useState } from 'react';
import {
  Globe,
  LogOut,
  Menu,
  Moon,
  PanelLeft,
  PanelRight,
  Settings,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FteenWordmark } from '../ui/Primitives';

export function TopBar() {
  const {
    dict,
    dir,
    theme,
    locale,
    sidebarOpen,
    setSidebarOpen,
    setMobileDrawerOpen,
    toggleTheme,
    toggleLocale,
    workspaceRoute,
    activeConversation,
    projects,
    user,
    setWorkspaceRoute,
    signOut,
  } = useApp();

  const [profileOpen, setProfileOpen] = useState(false);

  const SidebarIcon = dir === 'rtl' ? PanelRight : PanelLeft;

  const projectName = activeConversation?.projectId
    ? projects.find((p) => p.id === activeConversation.projectId)?.name
    : null;

  const heading = (() => {
    if (workspaceRoute === 'home') return dict.workspace.home;
    if (workspaceRoute === 'projects') return dict.projects.title;
    if (workspaceRoute === 'history') return dict.history.title;
    if (workspaceRoute === 'settings') return dict.settings.title;
    return activeConversation?.title || dict.workspace.newConversation;
  })();

  return (
    <header className="sticky top-0 z-20 h-14 px-3 md:px-5 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Mobile drawer button */}
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          aria-label={dict.workspace.openMenu}
          className="md:hidden h-10 w-10 rounded-lg inline-flex items-center justify-center text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop collapse button */}
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={
            sidebarOpen
              ? dict.workspace.collapseSidebar
              : dict.workspace.expandSidebar
          }
          className="hidden md:inline-flex h-8 w-8 rounded-lg items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer shrink-0"
        >
          <SidebarIcon className="w-4 h-4" />
        </button>

        {!sidebarOpen && (
          <div className="hidden md:flex items-center gap-2.5 pe-2 border-e border-[var(--border)]">
            <FteenWordmark className="text-[15px]" />
          </div>
        )}

        <div className="flex items-center gap-2 min-w-0 text-sm">
          {workspaceRoute === 'chat' && projectName && (
            <>
              <button
                type="button"
                onClick={() => setWorkspaceRoute('projects')}
                className="hidden sm:inline text-[var(--muted)] hover:text-[var(--fg)] truncate max-w-[160px] transition-colors cursor-pointer"
              >
                {projectName}
              </button>
              <span className="hidden sm:inline text-[var(--muted)]" aria-hidden="true">
                /
              </span>
            </>
          )}
          <h1 className="font-medium text-[var(--fg)] truncate">{heading}</h1>
        </div>
      </div>

      {/* Global utility controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={toggleLocale}
          title={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className="h-9 px-2.5 rounded-lg text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">
            {locale === 'ar' ? 'EN' : 'AR'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? dict.landing.themeLight : dict.landing.themeDark}
          className="h-9 w-9 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-label={dict.workspace.profileMenu}
            className="h-9 w-9 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] text-xs font-semibold inline-flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90"
          >
            {user?.initials ?? 'F'}
          </button>

          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setProfileOpen(false)}
              />
              <div
                className={`absolute z-30 top-11 ${
                  dir === 'rtl' ? 'left-0' : 'right-0'
                } w-56 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] p-1.5 animate-fteen-scale-in`}
              >
                <div className="px-2.5 py-2 border-b border-[var(--border)] mb-1">
                  <div className="text-sm font-medium text-[var(--fg)] truncate">
                    {user?.name}
                  </div>
                  <div className="text-xs text-[var(--muted)] truncate" dir="ltr">
                    {user?.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceRoute('settings');
                    setProfileOpen(false);
                  }}
                  className="w-full h-9 px-2.5 rounded-lg text-sm text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] flex items-center gap-2.5 cursor-pointer"
                >
                  <Settings className="w-4 h-4" />
                  <span>{dict.workspace.settings}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    signOut();
                  }}
                  className="w-full h-9 px-2.5 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-500/10 flex items-center gap-2.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{dict.workspace.signOut}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
