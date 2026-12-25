import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { authAdapter } from '../lib/authAdapter';
import { getDictionary, type Dictionary } from '../lib/i18n';
import { buildSimulatedReply } from '../lib/responseEngine';
import { getInitialConversations, getInitialProjects } from '../lib/seedData';
import type {
  Attachment,
  Conversation,
  Deliverable,
  FocusTask,
  Locale,
  Message,
  Project,
  PublicRoute,
  ReadingWidth,
  Theme,
  ToastMessage,
  UserProfile,
  WorkspaceRoute,
} from '../types';

const STORAGE_KEY = 'fteen.ui.state.v1';

interface PersistedState {
  locale: Locale;
  theme: Theme;
  readingWidth: ReadingWidth;
  sidebarOpen: boolean;
  user: UserProfile | null;
  conversations: Conversation[];
  projects: Project[];
  focusTasks: FocusTask[];
}

function defaultFocusTasks(locale: Locale): FocusTask[] {
  if (locale === 'ar') {
    return [
      { id: 'ft-1', label: 'مراجعة ملخص إطلاق الإصدار الجديد', time: '10:30', done: false },
      { id: 'ft-2', label: 'تحديث ملاحظات مقارنة الباقات', time: '13:00', done: true },
      { id: 'ft-3', label: 'اعتماد ترتيب مهام الأسبوع القادم', time: '16:15', done: false },
    ];
  }
  return [
    { id: 'ft-1', label: 'Review six-week launch brief', time: '10:30', done: false },
    { id: 'ft-2', label: 'Confirm subscription tier notes', time: '13:00', done: true },
    { id: 'ft-3', label: 'Finalize next week priority list', time: '16:15', done: false },
  ];
}

function readPersisted(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return {};
  }
}

interface AppContextValue {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  theme: Theme;
  readingWidth: ReadingWidth;
  dict: Dictionary;
  user: UserProfile | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  publicRoute: PublicRoute;
  workspaceRoute: WorkspaceRoute;
  sidebarOpen: boolean;
  mobileDrawerOpen: boolean;
  quickSearchOpen: boolean;
  showOnboarding: boolean;
  conversations: Conversation[];
  projects: Project[];
  focusTasks: FocusTask[];
  activeConversationId: string | null;
  activeConversation: Conversation | null;
  activeProjectFilter: string | null;
  activeDeliverable: Deliverable | null;
  isStreaming: boolean;
  toasts: ToastMessage[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setReadingWidth: (w: ReadingWidth) => void;
  setPublicRoute: (route: PublicRoute) => void;
  setWorkspaceRoute: (route: WorkspaceRoute) => void;
  setSidebarOpen: (open: boolean) => void;
  setMobileDrawerOpen: (open: boolean) => void;
  setQuickSearchOpen: (open: boolean) => void;
  setShowOnboarding: (open: boolean) => void;
  setActiveProjectFilter: (projectId: string | null) => void;
  setActiveDeliverable: (deliverable: Deliverable | null) => void;
  toggleFocusTask: (id: string) => void;
  addFocusTask: (label: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (patch: Partial<Pick<UserProfile, 'name' | 'role' | 'onboardingCompleted'>>) => void;
  selectConversation: (id: string) => void;
  startNewConversation: (projectId?: string | null) => string;
  sendMessage: (content: string, attachments?: Attachment[], projectId?: string | null) => void;
  stopStreaming: () => void;
  retryMessage: (messageId: string) => void;
  assignConversationProject: (conversationId: string, projectId: string | null) => void;
  togglePinConversation: (id: string) => void;
  renameConversation: (id: string, title: string) => void;
  deleteConversation: (id: string) => void;
  saveProject: (project: Omit<Project, 'id' | 'updatedAt'> & { id?: string }) => void;
  deleteProject: (id: string) => void;
  clearHistory: () => void;
  exportData: () => void;
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => readPersisted(), []);

  const [locale, setLocaleState] = useState<Locale>(initial.locale ?? 'ar');
  const [theme, setThemeState] = useState<Theme>(initial.theme ?? 'dark');
  const [readingWidth, setReadingWidth] = useState<ReadingWidth>(
    initial.readingWidth ?? 'standard',
  );
  const [user, setUser] = useState<UserProfile | null>(initial.user ?? null);
  const [authLoading, setAuthLoading] = useState(false);
  const [publicRoute, setPublicRoute] = useState<PublicRoute>('landing');
  const [workspaceRoute, setWorkspaceRoute] = useState<WorkspaceRoute>('home');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(initial.sidebarOpen ?? true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [projects, setProjects] = useState<Project[]>(
    initial.projects ?? getInitialProjects(initial.locale ?? 'ar'),
  );
  const [conversations, setConversations] = useState<Conversation[]>(
    initial.conversations ?? getInitialConversations(initial.locale ?? 'ar'),
  );
  const [focusTasks, setFocusTasks] = useState<FocusTask[]>(
    initial.focusTasks ?? defaultFocusTasks(initial.locale ?? 'ar'),
  );
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    (initial.conversations ?? getInitialConversations(initial.locale ?? 'ar'))[0]?.id ?? null,
  );
  const [activeProjectFilter, setActiveProjectFilter] = useState<string | null>(null);
  const [activeDeliverable, setActiveDeliverable] = useState<Deliverable | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const streamTimerRef = useRef<number | null>(null);
  const dict = useMemo(() => getDictionary(locale), [locale]);
  const dir: 'rtl' | 'ltr' = locale === 'ar' ? 'rtl' : 'ltr';

  // Sync root document attributes for RTL/LTR & dual theme
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
  }, [locale, dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Persist UI state cleanly to localStorage
  useEffect(() => {
    const payload: PersistedState = {
      locale,
      theme,
      readingWidth,
      sidebarOpen,
      user,
      conversations,
      projects,
      focusTasks,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [locale, theme, readingWidth, sidebarOpen, user, conversations, projects, focusTasks]);

  // Global Cmd/Ctrl + K quick search shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        if (!user) return;
        event.preventDefault();
        setQuickSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [user]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'neutral') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast],
  );

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const stopStreaming = useCallback(() => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
    setConversations((prev) =>
      prev.map((conv) => ({
        ...conv,
        messages: conv.messages.map((msg) =>
          msg.status === 'streaming'
            ? {
                ...msg,
                status: 'complete',
                steps: msg.steps?.map((s) =>
                  s.status === 'active' ? { ...s, status: 'done' } : s,
                ),
              }
            : msg,
        ),
      })),
    );
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthLoading(true);
    try {
      const profile = await authAdapter.signInWithGoogle(locale);
      setUser(profile);
      setPublicRoute('landing');
      setWorkspaceRoute('home');
      if (!profile.onboardingCompleted) {
        setShowOnboarding(true);
      }
      pushToast(getDictionary(locale).toasts.signedIn, 'success');
    } finally {
      setAuthLoading(false);
    }
  }, [locale, pushToast]);

  const signOut = useCallback(async () => {
    stopStreaming();
    await authAdapter.signOutSession();
    setUser(null);
    setMobileDrawerOpen(false);
    setActiveDeliverable(null);
    setPublicRoute('landing');
    pushToast(dict.toasts.signedOut);
  }, [stopStreaming, pushToast, dict.toasts.signedOut]);

  const updateUserProfile = useCallback(
    (patch: Partial<Pick<UserProfile, 'name' | 'role' | 'onboardingCompleted'>>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const name = patch.name ?? prev.name;
        const parts = name.trim().split(/\s+/).filter(Boolean);
        const initials =
          parts.length >= 2
            ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
            : (parts[0]?.slice(0, 2) ?? prev.initials).toUpperCase();
        return { ...prev, ...patch, name, initials };
      });
    },
    [],
  );

  const selectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setWorkspaceRoute('chat');
    setMobileDrawerOpen(false);
    setActiveDeliverable(null);
  }, []);

  const startNewConversation = useCallback(
    (projectId: string | null = null) => {
      stopStreaming();
      const id = `conv-${Date.now()}`;
      const next: Conversation = {
        id,
        title: dict.workspace.untitled,
        projectId,
        pinned: false,
        updatedAt: new Date().toISOString(),
        messages: [],
      };
      setConversations((prev) => [next, ...prev]);
      setActiveConversationId(id);
      setWorkspaceRoute('chat');
      setMobileDrawerOpen(false);
      setActiveDeliverable(null);
      return id;
    },
    [stopStreaming, dict.workspace.untitled],
  );

  const streamAssistantInto = useCallback(
    (conversationId: string, prompt: string, attachments: Attachment[]) => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }

      const reply = buildSimulatedReply(prompt, locale, attachments);
      const assistantId = `msg-a-${Date.now()}`;
      const tokens = reply.content.split(/(\s+)/);
      let cursor = 0;

      const initialSteps = reply.steps.map((step, index) => ({
        ...step,
        status: index === 0 ? ('active' as const) : ('pending' as const),
      }));

      const draftMsg: Message = {
        id: assistantId,
        role: 'assistant',
        content: '',
        createdAt: new Date().toISOString(),
        status: 'streaming',
        steps: initialSteps,
      };

      setIsStreaming(true);
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === conversationId
            ? {
                ...conv,
                updatedAt: new Date().toISOString(),
                messages: [...conv.messages, draftMsg],
              }
            : conv,
        ),
      );

      let tick = 0;
      streamTimerRef.current = window.setInterval(() => {
        tick += 1;
        cursor = Math.min(tokens.length, cursor + 3);
        const partial = tokens.slice(0, cursor).join('');
        const progress = cursor / Math.max(1, tokens.length);
        const doneCount = Math.floor(progress * reply.steps.length);

        const nextSteps = reply.steps.map((step, index) => {
          if (cursor >= tokens.length || index < doneCount) {
            return { ...step, status: 'done' as const };
          }
          if (index === doneCount) {
            return { ...step, status: 'active' as const };
          }
          return { ...step, status: 'pending' as const };
        });

        const isDone = cursor >= tokens.length;

        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id !== conversationId) return conv;
            return {
              ...conv,
              updatedAt: new Date().toISOString(),
              messages: conv.messages.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content: partial,
                      status: isDone ? 'complete' : 'streaming',
                      steps: nextSteps,
                      deliverables: isDone ? reply.deliverables : undefined,
                    }
                  : m,
              ),
            };
          }),
        );

        if (isDone) {
          if (streamTimerRef.current !== null) {
            window.clearInterval(streamTimerRef.current);
            streamTimerRef.current = null;
          }
          setIsStreaming(false);
        }
        void tick;
      }, 36);
    },
    [locale],
  );

  const sendMessage = useCallback(
    (content: string, attachments: Attachment[] = [], projectId?: string | null) => {
      const trimmed = content.trim();
      if (!trimmed && attachments.length === 0) return;

      let targetId = workspaceRoute === 'home' ? null : activeConversationId;
      const now = new Date().toISOString();
      const userMsg: Message = {
        id: `msg-u-${Date.now()}`,
        role: 'user',
        content: trimmed,
        createdAt: now,
        status: 'complete',
        attachments: attachments.length > 0 ? attachments : undefined,
      };

      const derivedTitle =
        trimmed.slice(0, 44).trim() || attachments[0]?.name || dict.workspace.untitled;

      if (!targetId) {
        targetId = `conv-${Date.now()}`;
        const newConv: Conversation = {
          id: targetId,
          title: derivedTitle,
          projectId: projectId ?? null,
          pinned: false,
          updatedAt: now,
          messages: [userMsg],
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(targetId);
      } else {
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id !== targetId) return conv;
            const isFirst = conv.messages.length === 0;
            return {
              ...conv,
              title: isFirst ? derivedTitle : conv.title,
              projectId: projectId !== undefined ? projectId : conv.projectId,
              updatedAt: now,
              messages: [...conv.messages, userMsg],
            };
          }),
        );
      }

      setWorkspaceRoute('chat');
      const finalTargetId = targetId;
      window.setTimeout(() => {
        streamAssistantInto(finalTargetId, trimmed, attachments);
      }, 120);
    },
    [activeConversationId, workspaceRoute, dict.workspace.untitled, streamAssistantInto],
  );

  const retryMessage = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      const conv = conversations.find((c) => c.id === activeConversationId);
      if (!conv) return;
      const idx = conv.messages.findIndex((m) => m.id === messageId);
      if (idx === -1) return;
      const prevUser = [...conv.messages.slice(0, idx)]
        .reverse()
        .find((m) => m.role === 'user');
      if (!prevUser) return;

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId
            ? { ...c, messages: c.messages.filter((m) => m.id !== messageId) }
            : c,
        ),
      );
      streamAssistantInto(activeConversationId, prevUser.content, prevUser.attachments ?? []);
    },
    [activeConversationId, conversations, streamAssistantInto],
  );

  const assignConversationProject = useCallback(
    (conversationId: string, projectId: string | null) => {
      setConversations((prev) =>
        prev.map((c) => (c.id === conversationId ? { ...c, projectId } : c)),
      );
    },
    [],
  );

  const togglePinConversation = useCallback((id: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)),
    );
  }, []);

  const renameConversation = useCallback(
    (id: string, title: string) => {
      const cleaned = title.trim();
      if (!cleaned) return;
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, title: cleaned } : c)),
      );
      pushToast(dict.toasts.conversationRenamed, 'success');
    },
    [pushToast, dict.toasts.conversationRenamed],
  );

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (activeConversationId === id) {
          setActiveConversationId(remaining[0]?.id ?? null);
        }
        return remaining;
      });
      pushToast(dict.toasts.conversationDeleted);
    },
    [activeConversationId, pushToast, dict.toasts.conversationDeleted],
  );

  const saveProject = useCallback(
    (input: Omit<Project, 'id' | 'updatedAt'> & { id?: string }) => {
      const now = new Date().toISOString();
      if (input.id) {
        setProjects((prev) =>
          prev.map((p) => (p.id === input.id ? { ...p, ...input, updatedAt: now } : p)),
        );
      } else {
        const created: Project = {
          id: `proj-${Date.now()}`,
          name: input.name.trim(),
          description: input.description.trim(),
          instructions: input.instructions.trim(),
          updatedAt: now,
        };
        setProjects((prev) => [created, ...prev]);
      }
      pushToast(dict.toasts.projectSaved, 'success');
    },
    [pushToast, dict.toasts.projectSaved],
  );

  const deleteProject = useCallback(
    (id: string) => {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setConversations((prev) =>
        prev.map((c) => (c.projectId === id ? { ...c, projectId: null } : c)),
      );
      if (activeProjectFilter === id) {
        setActiveProjectFilter(null);
      }
      pushToast(dict.toasts.projectDeleted);
    },
    [activeProjectFilter, pushToast, dict.toasts.projectDeleted],
  );

  const clearHistory = useCallback(() => {
    stopStreaming();
    setConversations([]);
    setActiveConversationId(null);
    setActiveDeliverable(null);
    pushToast(dict.toasts.historyCleared);
  }, [stopStreaming, pushToast, dict.toasts.historyCleared]);

  const exportData = useCallback(() => {
    const snapshot = {
      exportedAt: new Date().toISOString(),
      product: 'Fteen',
      locale,
      theme,
      projects,
      conversations,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fteen-export.json';
    link.click();
    URL.revokeObjectURL(url);
    pushToast(dict.toasts.exported, 'success');
  }, [locale, theme, projects, conversations, pushToast, dict.toasts.exported]);

  const toggleFocusTask = useCallback((id: string) => {
    setFocusTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }, []);

  const addFocusTask = useCallback((label: string) => {
    const cleaned = label.trim();
    if (!cleaned) return;
    setFocusTasks((prev) => [
      { id: `ft-${Date.now()}`, label: cleaned, done: false },
      ...prev,
    ]);
  }, []);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId],
  );

  const value: AppContextValue = {
    locale,
    dir,
    theme,
    readingWidth,
    dict,
    user,
    isAuthenticated: Boolean(user),
    authLoading,
    publicRoute,
    workspaceRoute,
    sidebarOpen,
    mobileDrawerOpen,
    quickSearchOpen,
    showOnboarding,
    conversations,
    projects,
    focusTasks,
    activeConversationId,
    activeConversation,
    activeProjectFilter,
    activeDeliverable,
    isStreaming,
    toasts,
    setLocale,
    toggleLocale,
    setTheme,
    toggleTheme,
    setReadingWidth,
    setPublicRoute,
    setWorkspaceRoute,
    setSidebarOpen,
    setMobileDrawerOpen,
    setQuickSearchOpen,
    setShowOnboarding,
    setActiveProjectFilter,
    setActiveDeliverable,
    toggleFocusTask,
    addFocusTask,
    signInWithGoogle,
    signOut,
    updateUserProfile,
    selectConversation,
    startNewConversation,
    sendMessage,
    stopStreaming,
    retryMessage,
    assignConversationProject,
    togglePinConversation,
    renameConversation,
    deleteConversation,
    saveProject,
    deleteProject,
    clearHistory,
    exportData,
    pushToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
