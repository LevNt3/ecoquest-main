import {Capacitor} from '@capacitor/core';
import {LocalNotifications} from '@capacitor/local-notifications';
import {CheckCircle2, X, XCircle} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {AppShell, type AppRoute} from './components/AppShell';
import {apiFetch, apiUrl} from './lib/api';
import type {LevelProgress, UserProfile} from './shared/types';
import {AdminView} from './views/AdminView';
import {AuthView} from './views/AuthView';
import {DashboardView} from './views/DashboardView';
import {LandingView} from './views/LandingView';
import {LeaderboardView} from './views/LeaderboardView';
import {ProfileView} from './views/ProfileView';
import {QuestDetailView} from './views/QuestDetailView';
import {QuestExplorerView} from './views/QuestExplorerView';
import {SettingsView} from './views/SettingsView';
import {ShopView} from './views/ShopView';

const PUBLIC_ROUTES: AppRoute[] = ['landing', 'login', 'signup'];
const VALID_ROUTES: AppRoute[] = [
  'landing',
  'login',
  'signup',
  'dashboard',
  'quests',
  'quest-detail',
  'leaderboard',
  'profile',
  'shop',
  'settings',
  'admin',
];

function parseHashRoute(): {route: AppRoute; slug: string} {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return {route: 'landing', slug: ''};

  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'quests' && parts[1]) {
    return {route: 'quest-detail', slug: decodeURIComponent(parts[1])};
  }
  const candidate = parts[0] as AppRoute;
  if (VALID_ROUTES.includes(candidate) && candidate !== 'quest-detail') {
    return {route: candidate, slug: ''};
  }
  return {route: 'landing', slug: ''};
}

function formatHashRoute(route: AppRoute, slug?: string): string {
  if (route === 'landing') return '#/';
  if (route === 'quest-detail' && slug) {
    return `#/quests/${encodeURIComponent(slug)}`;
  }
  return `#/${route}`;
}

export default function App() {
  const initialHash = parseHashRoute();
  const [user, setUser] = useState<UserProfile | null>(null);
  const userRef = useRef<UserProfile | null>(null);
  userRef.current = user;
  const [, setLevelProgress] = useState<LevelProgress | null>(null);
  const [booting, setBooting] = useState(true);
  const [route, setRoute] = useState<AppRoute>(initialHash.route);
  const [questSlug, setQuestSlug] = useState<string>(initialHash.slug);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [toast, setToast] = useState<{
    id: number;
    status: 'approved' | 'rejected';
    title: string;
    message: string;
  } | null>(null);

  const syncUrlHash = useCallback((nextRoute: AppRoute, nextSlug?: string) => {
    const targetHash = formatHashRoute(nextRoute, nextSlug);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    apiFetch<{user: UserProfile | null; levelProgress: LevelProgress | null}>('/api/auth/me')
      .then((res) => {
        const current = parseHashRoute();
        if (res.user) {
          setUser(res.user);
          setLevelProgress(res.levelProgress);
          setTheme(res.user.theme_preference || 'dark');
          if (PUBLIC_ROUTES.includes(current.route)) {
            setRoute('dashboard');
            syncUrlHash('dashboard');
          } else if (current.route === 'admin' && res.user.role !== 'admin') {
            setRoute('dashboard');
            syncUrlHash('dashboard');
          } else {
            setRoute(current.route);
            setQuestSlug(current.slug);
          }
        } else if (!PUBLIC_ROUTES.includes(current.route)) {
          setRoute('login');
          syncUrlHash('login');
        }
      })
      .catch(() => null)
      .finally(() => setBooting(false));
  }, [syncUrlHash]);

  useEffect(() => {
    function handleHashChange() {
      if (booting) return;
      const parsed = parseHashRoute();
      const currentUser = userRef.current;
      if (!currentUser && !PUBLIC_ROUTES.includes(parsed.route)) {
        setRoute('login');
        syncUrlHash('login');
        return;
      }
      if (parsed.route === 'admin' && currentUser?.role !== 'admin') {
        setRoute('dashboard');
        syncUrlHash('dashboard');
        return;
      }
      setQuestSlug(parsed.slug);
      setRoute(parsed.route);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [booting, syncUrlHash]);

  useEffect(() => {
    if (!user?.id) return;

    if (Capacitor.isNativePlatform()) {
      void LocalNotifications.requestPermissions().catch(() => null);
    }

    const source = new EventSource(apiUrl('/api/events'), {withCredentials: true});
    let clearToastTimer: ReturnType<typeof setTimeout> | null = null;

    const handleReviewed = (event: MessageEvent<string>) => {
      try {
        const payload = JSON.parse(event.data) as {
          questTitle?: string;
          status?: 'approved' | 'rejected';
          xpAwarded?: number;
          pointsAwarded?: number;
          reviewNote?: string;
        };
        const status = payload.status === 'approved' ? 'approved' : 'rejected';
        const questTitle = payload.questTitle || 'Küldetés';
        const xpAwarded = Number(payload.xpAwarded || 0);
        const pointsAwarded = Number(payload.pointsAwarded || 0);

        const title =
          status === 'approved'
            ? `Küldetés jóváhagyva! +${xpAwarded} XP`
            : 'Küldetés elutasítva';
        const message =
          status === 'approved'
            ? `${questTitle}${pointsAwarded > 0 ? ` (+${pointsAwarded} EcoPoints)` : ''}`
            : `${questTitle}${payload.reviewNote ? ` — ${payload.reviewNote}` : ''}`;

        setToast({id: Date.now(), status, title, message});
        if (clearToastTimer) clearTimeout(clearToastTimer);
        clearToastTimer = setTimeout(() => setToast(null), 6000);

        void apiFetch<{user: UserProfile | null; levelProgress: LevelProgress | null}>('/api/auth/me')
          .then((res) => {
            if (res.user) {
              userRef.current = res.user;
              setUser(res.user);
              setLevelProgress(res.levelProgress);
            }
          })
          .catch(() => null);

        window.dispatchEvent(new Event('ecoquest:refresh'));

        if (document.hidden && Capacitor.isNativePlatform()) {
          void LocalNotifications.schedule({
            notifications: [
              {
                id: Math.max(1, Math.floor(Date.now() % 2147483647)),
                title,
                body: message,
                schedule: {at: new Date(Date.now() + 100)},
              },
            ],
          }).catch(() => null);
        }
      } catch {
        // Ignore malformed SSE payload
      }
    };

    const handleLeaderboardUpdated = () => {
      window.dispatchEvent(new Event('ecoquest:refresh'));
    };

    source.addEventListener('submission_reviewed', handleReviewed as EventListener);
    source.addEventListener('leaderboard_updated', handleLeaderboardUpdated);
    return () => {
      if (clearToastTimer) clearTimeout(clearToastTimer);
      source.removeEventListener('submission_reviewed', handleReviewed as EventListener);
      source.removeEventListener('leaderboard_updated', handleLeaderboardUpdated);
      source.close();
    };
  }, [user?.id]);

  const handleNavigate = useCallback(
    (nextRoute: AppRoute, slug?: string) => {
      if (!user && !PUBLIC_ROUTES.includes(nextRoute)) {
        setRoute('login');
        syncUrlHash('login');
        return;
      }
      if (nextRoute === 'admin' && user?.role !== 'admin') {
        setRoute('dashboard');
        syncUrlHash('dashboard');
        return;
      }
      const nextSlug = slug ?? questSlug;
      if (slug) {
        setQuestSlug(slug);
      }
      setRoute(nextRoute);
      syncUrlHash(nextRoute, nextSlug);
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [user, questSlug, syncUrlHash],
  );

  const handleUserSync = useCallback((nextUser: UserProfile, nextProgress: LevelProgress) => {
    setUser(nextUser);
    setLevelProgress(nextProgress);
  }, []);

  const handleAuthSuccess = useCallback(
    (nextUser: UserProfile, nextProgress: LevelProgress) => {
      userRef.current = nextUser;
      setUser(nextUser);
      setLevelProgress(nextProgress);
      setTheme(nextUser.theme_preference || 'dark');
      setRoute('dashboard');
      syncUrlHash('dashboard');
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [syncUrlHash],
  );

  const handleLogout = useCallback(async () => {
    await apiFetch('/api/auth/logout', {method: 'POST'}).catch(() => null);
    userRef.current = null;
    setUser(null);
    setLevelProgress(null);
    setRoute('landing');
    syncUrlHash('landing');
  }, [syncUrlHash]);

  if (booting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-secondary)] text-sm">
        EcoQuest betöltése...
      </div>
    );
  }

  return (
    <>
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="glass-pill eq-animate-banner fixed right-4 top-[calc(1rem+env(safe-area-inset-top))] left-4 sm:left-auto sm:max-w-sm z-50 flex items-start gap-3 rounded-2xl p-4"
        >
          {toast.status === 'approved' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <XCircle className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-sm font-semibold">{toast.title}</p>
            <p className="text-xs text-[var(--text-secondary)] break-words">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Értesítés bezárása"
            className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <AppShell route={route} user={user} onNavigate={handleNavigate} onLogout={handleLogout}>
      {route === 'landing' && (
        <LandingView isAuthenticated={Boolean(user)} onNavigate={handleNavigate} />
      )}
      {(route === 'login' || route === 'signup') && (
        <AuthView mode={route} onSuccess={handleAuthSuccess} onNavigate={handleNavigate} />
      )}
      {user && route === 'dashboard' && (
        <DashboardView onNavigate={handleNavigate} onUserSync={handleUserSync} />
      )}
      {user && route === 'quests' && <QuestExplorerView onNavigate={handleNavigate} />}
      {user && route === 'quest-detail' && questSlug && (
        <QuestDetailView slug={questSlug} onNavigate={handleNavigate} onUserSync={handleUserSync} />
      )}
      {user && route === 'leaderboard' && <LeaderboardView currentUserId={user.id} />}
      {user && route === 'profile' && (
        <ProfileView onNavigate={handleNavigate} onUserSync={handleUserSync} />
      )}
      {user && route === 'shop' && <ShopView user={user} />}
      {user && route === 'settings' && (
        <SettingsView
          user={user}
          theme={theme}
          onThemeChange={setTheme}
          onUserUpdate={setUser}
          onLogout={handleLogout}
        />
      )}
      {user && route === 'admin' && user.role === 'admin' && <AdminView currentUserId={user.id} />}
      </AppShell>
    </>
  );
}
