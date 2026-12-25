import { LandingPage } from './components/landing/LandingPage';
import { LegalView } from './components/legal/LegalView';
import { ToastViewport } from './components/ui/Primitives';
import { AppShell } from './components/workspace/AppShell';
import { AppProvider, useApp } from './context/AppContext';

function FteenRouter() {
  const { isAuthenticated, publicRoute, setPublicRoute, toasts, dismissToast } = useApp();

  if (publicRoute === 'terms' || publicRoute === 'privacy') {
    return (
      <>
        <LegalView kind={publicRoute} onBack={() => setPublicRoute('landing')} />
        <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
      {isAuthenticated ? <AppShell /> : <LandingPage />}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <FteenRouter />
    </AppProvider>
  );
}
