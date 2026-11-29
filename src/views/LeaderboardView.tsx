import {Flame, Medal, Trophy} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {apiFetch} from '../lib/api';

interface LeaderboardEntry {
  id: string;
  username: string;
  xp: number;
  level: number;
  current_streak: number;
  completed_count: number;
  rank: number;
}

interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  currentUser: LeaderboardEntry | null;
}

interface LeaderboardViewProps {
  currentUserId: string;
}

function getPodiumStyle(rank: number): string {
  switch (rank) {
    case 1:
      return 'border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-300';
    case 2:
      return 'border-slate-400/50 bg-slate-500/10 text-slate-700 dark:text-slate-300';
    case 3:
      return 'border-orange-500/40 bg-orange-500/10 text-orange-800 dark:text-orange-300';
    default:
      return 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]';
  }
}

export function LeaderboardView({currentUserId}: LeaderboardViewProps) {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadLeaderboard = useCallback(async () => {
    try {
      const res = await apiFetch<LeaderboardResponse>('/api/leaderboard');
      setData(res);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nem sikerült betölteni a ranglistát');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLeaderboard();
    const onRefresh = () => void loadLeaderboard();
    window.addEventListener('ecoquest:refresh', onRefresh);
    return () => window.removeEventListener('ecoquest:refresh', onRefresh);
  }, [loadLeaderboard]);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-20 rounded-2xl bg-[var(--bg-surface)]" />
        <div className="h-72 rounded-2xl bg-[var(--bg-surface)]" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-700 dark:text-rose-400">
        {error || 'A ranglista nem tölthető be.'}
      </div>
    );
  }

  const {entries, currentUser} = data;
  const inTop25 = entries.some((e) => e.id === currentUserId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 max-w-full space-y-1">
          <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            XP Ranglista
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            A legaktívabb öko-felfedezők összesített XP és teljesített küldetések alapján.
          </p>
        </div>
        {currentUser && (
          <div className="glass-pill rounded-xl px-4 py-2 text-xs">
            <span className="text-[var(--text-secondary)]">Helyezésed: </span>
            <span className="font-mono-tabular font-bold text-[var(--accent-primary)]">
              #{currentUser.rank}
            </span>
          </div>
        )}
      </div>

      <section className="glass-card rounded-2xl overflow-hidden">
        {entries.length === 0 ? (
          <p className="p-6 text-sm text-[var(--text-secondary)]">Még nincs rangsorolt felhasználó.</p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {entries.map((entry, idx) => {
              const isMe = entry.id === currentUserId;
              const isPodium = entry.rank <= 3;
              return (
                <div
                  key={entry.id}
                  style={{'--eq-delay': `${Math.min(idx, 10) * 45}ms`} as React.CSSProperties}
                  className={`eq-animate-card flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-4 sm:px-5 ${
                    isMe ? 'bg-lime-500/10' : ''
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono-tabular text-xs font-bold ${getPodiumStyle(entry.rank)}`}
                    >
                      {isPodium ? (
                        entry.rank === 1 ? (
                          <Trophy className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Medal className="h-4 w-4" aria-hidden="true" />
                        )
                      ) : (
                        `#${entry.rank}`
                      )}
                    </span>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-display text-sm font-semibold">
                          {entry.username}
                        </span>
                        {isMe && (
                          <span className="rounded-md bg-[var(--accent-primary)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-primary-fg)] shrink-0">
                            Te
                          </span>
                        )}
                      </div>
                      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[var(--text-secondary)] font-mono-tabular">
                        <span>{entry.level}. szint</span>
                        <span>· {entry.completed_count} küldetés</span>
                        <span className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400">
                          <Flame className="h-3 w-3" aria-hidden="true" />
                          {entry.current_streak}n
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="font-mono-tabular text-sm font-bold text-[var(--accent-primary)] whitespace-nowrap shrink-0">
                    {entry.xp} XP
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {currentUser && !inTop25 && (
        <section className="glass-card rounded-2xl border-lime-500/40 bg-lime-500/10 p-4 sm:px-5 space-y-2">
          <p className="text-xs font-medium text-[var(--text-secondary)]">Saját helyezésed (Top 25-ön kívül)</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-tabular text-xs font-bold">
                #{currentUser.rank}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold">{currentUser.username}</p>
                <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                  {currentUser.level}. szint · {currentUser.completed_count} küldetés · {currentUser.current_streak}n sorozat
                </p>
              </div>
            </div>
            <span className="font-mono-tabular text-sm font-bold text-[var(--accent-primary)] shrink-0">
              {currentUser.xp} XP
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
