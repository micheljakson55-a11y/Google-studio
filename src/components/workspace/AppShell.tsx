import { useApp } from '../../context/AppContext';
import { OnboardingModal } from '../onboarding/OnboardingModal';
import { HistoryView } from '../views/HistoryView';
import { HomeView } from '../views/HomeView';
import { ProjectsView } from '../views/ProjectsView';
import { SettingsView } from '../views/SettingsView';
import { ChatView } from './ChatView';
import { DeliverableDrawer } from './DeliverableDrawer';
import { QuickSearchModal } from './QuickSearchModal';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell() {
  const { workspaceRoute } = useApp();

  return (
    <div className="h-dvh w-full flex bg-[var(--bg)] text-[var(--fg)] overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <TopBar />

        <main className="flex-1 flex flex-col min-h-0 min-w-0">
          {workspaceRoute === 'home' && <HomeView />}
          {workspaceRoute === 'chat' && <ChatView />}
          {workspaceRoute === 'projects' && <ProjectsView />}
          {workspaceRoute === 'history' && <HistoryView />}
          {workspaceRoute === 'settings' && <SettingsView />}
        </main>
      </div>

      <DeliverableDrawer />
      <QuickSearchModal />
      <OnboardingModal />
    </div>
  );
}
