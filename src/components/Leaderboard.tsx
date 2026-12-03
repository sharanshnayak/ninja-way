import React, { useMemo, useState } from 'react';
import { UserProfile } from '../types';
import { calculateNinjaRank } from '../utils/ranks';
import { AvatarBadge } from './AvatarBadge';
import { Trophy, Medal, RefreshCw, Users, ArrowUpRight, Search } from 'lucide-react';

export interface SimulatedScholar {
  id: string;
  name: string;
  avatarId: string;
  totalXP: number;
  streak: number;
  focusSubject: string;
}

const STORAGE_KEY_PEERS = 'ninja_way_leaderboard_peers_v1';

const DEFAULT_SIMULATED_PEERS: SimulatedScholar[] = [
  {
    id: 'peer-itachi',
    name: 'Itachi Uchiha',
    avatarId: 'itachi',
    totalXP: 112400,
    streak: 42,
    focusSubject: 'Mathematics',
  },
  {
    id: 'peer-minato',
    name: 'Minato Namikaze',
    avatarId: 'minato',
    totalXP: 68500,
    streak: 31,
    focusSubject: 'Physics',
  },
  {
    id: 'peer-kakashi',
    name: 'Kakashi Hatake',
    avatarId: 'kakashi',
    totalXP: 41200,
    streak: 19,
    focusSubject: 'Mathematics',
  },
  {
    id: 'peer-sasuke',
    name: 'Sasuke Uchiha',
    avatarId: 'sasuke',
    totalXP: 24800,
    streak: 16,
    focusSubject: 'Chemistry',
  },
  {
    id: 'peer-madara',
    name: 'Madara Scholar',
    avatarId: 'madara',
    totalXP: 14600,
    streak: 11,
    focusSubject: 'Physics',
  },
  {
    id: 'peer-hinata',
    name: 'Hinata Hyuga',
    avatarId: 'hinata',
    totalXP: 5400,
    streak: 9,
    focusSubject: 'Chemistry',
  },
  {
    id: 'peer-shikamaru',
    name: 'Shikamaru Nara',
    avatarId: 'kakashi',
    totalXP: 2150,
    streak: 6,
    focusSubject: 'Mathematics',
  },
  {
    id: 'peer-lee',
    name: 'Rock Lee',
    avatarId: 'naruto',
    totalXP: 950,
    streak: 5,
    focusSubject: 'Physics',
  },
  {
    id: 'peer-konohamaru',
    name: 'Konohamaru Sarutobi',
    avatarId: 'pain',
    totalXP: 420,
    streak: 2,
    focusSubject: 'Mathematics',
  },
];

function loadSimulatedPeers(): SimulatedScholar[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PEERS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load simulated leaderboard peers:', e);
  }
  return DEFAULT_SIMULATED_PEERS;
}

function saveSimulatedPeers(peers: SimulatedScholar[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_PEERS, JSON.stringify(peers));
  } catch (e) {
    console.error('Failed to save simulated leaderboard peers:', e);
  }
}

interface LeaderboardProps {
  profile: UserProfile;
}

type LeaderboardView = 'all' | 'nearby' | 'top5';

export const Leaderboard: React.FC<LeaderboardProps> = ({ profile }) => {
  const [peers, setPeers] = useState<SimulatedScholar[]>(loadSimulatedPeers);
  const [viewMode, setViewMode] = useState<LeaderboardView>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Merge local user profile with simulated cohort and rank strictly by totalXP descending
  const rankedRoster = useMemo(() => {
    const currentUserEntry = {
      id: 'current-user',
      name: profile.name || 'Uzumaki Scholar',
      avatarId: profile.avatarId,
      customAvatarUrl: profile.customAvatarUrl,
      totalXP: Math.max(0, profile.totalXP || 0),
      streak: Math.max(0, profile.streak || 0),
      focusSubject: 'All Subjects',
      isCurrentUser: true,
    };

    const cohort = [
      currentUserEntry,
      ...peers.map((p) => ({
        ...p,
        customAvatarUrl: undefined,
        isCurrentUser: false,
      })),
    ];

    cohort.sort((a, b) => {
      if (b.totalXP !== a.totalXP) return b.totalXP - a.totalXP;
      if (a.isCurrentUser) return -1;
      if (b.isCurrentUser) return 1;
      return b.streak - a.streak;
    });

    return cohort.map((entry, idx) => ({
      ...entry,
      position: idx + 1,
      rankInfo: calculateNinjaRank(entry.totalXP),
    }));
  }, [profile, peers]);

  const currentUserRank = useMemo(
    () => rankedRoster.find((r) => r.isCurrentUser) || rankedRoster[0],
    [rankedRoster]
  );

  const leaderXP = rankedRoster[0]?.totalXP || 1;
  const totalAggregatedXP = useMemo(
    () => rankedRoster.reduce((sum, entry) => sum + entry.totalXP, 0),
    [rankedRoster]
  );

  const nextRival = useMemo(() => {
    if (!currentUserRank || currentUserRank.position <= 1) return null;
    return rankedRoster[currentUserRank.position - 2] || null;
  }, [rankedRoster, currentUserRank]);

  const filteredEntries = useMemo(() => {
    let list = rankedRoster;

    if (viewMode === 'top5') {
      list = rankedRoster.slice(0, 5);
    } else if (viewMode === 'nearby' && currentUserRank) {
      const idx = currentUserRank.position - 1;
      const start = Math.max(0, idx - 2);
      const end = Math.min(rankedRoster.length, idx + 3);
      list = rankedRoster.slice(start, end);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = rankedRoster.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.rankInfo.currentRank.name.toLowerCase().includes(q) ||
          item.focusSubject.toLowerCase().includes(q)
      );
    }

    return list;
  }, [rankedRoster, viewMode, currentUserRank, searchQuery]);

  // Simulate local peer XP progression so users can test a living cohort
  const handleSimulateCohortStep = () => {
    const updated = peers.map((peer, index) => {
      const delta = ((index * 137 + Date.now()) % 450) + 50;
      return {
        ...peer,
        totalXP: peer.totalXP + delta,
      };
    });
    setPeers(updated);
    saveSimulatedPeers(updated);
  };

  const handleResetPeers = () => {
    setPeers(DEFAULT_SIMULATED_PEERS);
    saveSimulatedPeers(DEFAULT_SIMULATED_PEERS);
  };

  return (
    <section
      aria-label="Global Ninja XP Leaderboard"
      className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5"
    >
      {/* Header & Aggregated XP Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-white">
              Shinobi XP Leaderboard
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-num">
            <span>{rankedRoster.length} Active Scholars</span>
            <span aria-hidden="true">·</span>
            <span>
              Combined Pool:{' '}
              <strong className="text-slate-200">{totalAggregatedXP.toLocaleString()} XP</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>Simulated Local Cohort</span>
          </div>
        </div>

        {/* User Standing Highlight */}
        {currentUserRank && (
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-num">
            <div>
              <div className="text-slate-400">Your Standing</div>
              <div className="text-base font-bold text-white">
                #{currentUserRank.position}{' '}
                <span className="text-slate-400 font-normal">of {rankedRoster.length}</span>
              </div>
            </div>
            <div className="h-7 w-px bg-slate-800 hidden sm:block" />
            <div>
              <div className="text-slate-400">
                {nextRival ? `Gap to #${nextRival.position}` : 'Status'}
              </div>
              <div className="text-base font-bold text-orange-400 flex items-center gap-1">
                {nextRival ? (
                  <>
                    <span>
                      {(nextRival.totalXP - currentUserRank.totalXP + 1).toLocaleString()} XP
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <span className="text-amber-400">Leading Village</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls Row: Filter Tabs, Search, Cohort Simulation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#0B0C12] border border-slate-800 rounded-xl w-fit">
          {(
            [
              { id: 'all', label: 'All Ranks' },
              { id: 'nearby', label: 'Nearby Rivals' },
              { id: 'top5', label: 'Top 5' },
            ] as const
          ).map((tab) => {
            const active = viewMode === tab.id && !searchQuery.trim();
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setViewMode(tab.id);
                  setSearchQuery('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scholar or rank..."
              className="w-full sm:w-48 pl-8 pr-3 py-1.5 rounded-xl bg-[#0B0C12] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            type="button"
            onClick={handleSimulateCohortStep}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#141624] hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="Advance simulated rivals' XP locally"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulate Day</span>
          </button>

          <button
            type="button"
            onClick={handleResetPeers}
            className="px-2.5 py-1.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 transition-colors whitespace-nowrap shrink-0"
            title="Reset simulated cohort XP"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Ranking List */}
      {filteredEntries.length === 0 ? (
        <div className="py-10 text-center space-y-2 border-t border-slate-800/70">
          <Users className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-xs text-slate-400">
            No scholars match &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-800/70">
          {filteredEntries.map((entry) => {
            const rankInfo = entry.rankInfo.currentRank;
            const shareOfLeader = Math.max(
              2,
              Math.min(100, Math.round((entry.totalXP / Math.max(1, leaderXP)) * 100))
            );
            const isTopThree = entry.position <= 3;

            return (
              <div
                key={entry.id}
                className={`py-3.5 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 transition-colors ${
                  entry.isCurrentUser
                    ? 'bg-orange-500/10 ring-1 ring-orange-500/30'
                    : 'hover:bg-white/[0.02]'
                }`}
              >
                {/* Left: Rank Position + Avatar + Identity */}
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="w-9 text-center font-mono-num shrink-0">
                    {entry.position === 1 ? (
                      <Medal className="w-5 h-5 text-amber-400 mx-auto" aria-label="Rank 1" />
                    ) : entry.position === 2 ? (
                      <Medal className="w-5 h-5 text-slate-300 mx-auto" aria-label="Rank 2" />
                    ) : entry.position === 3 ? (
                      <Medal className="w-5 h-5 text-orange-400 mx-auto" aria-label="Rank 3" />
                    ) : (
                      <span className="text-sm font-bold text-slate-400">
                        #{entry.position}
                      </span>
                    )}
                  </div>

                  <AvatarBadge
                    avatarId={entry.avatarId}
                    customUrl={entry.customAvatarUrl}
                    size="sm"
                    glow={isTopThree || entry.isCurrentUser}
                  />

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-sm font-bold truncate ${
                          entry.isCurrentUser ? 'text-orange-300' : 'text-slate-100'
                        }`}
                      >
                        {entry.name}
                      </span>
                      {entry.isCurrentUser && (
                        <span className="text-xs font-semibold text-orange-400 shrink-0">
                          (You)
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                      <span
                        className="font-medium"
                        style={{ color: rankInfo.color }}
                      >
                        {rankInfo.kanji} {rankInfo.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{entry.streak}d streak</span>
                      <span aria-hidden="true" className="hidden sm:inline">·</span>
                      <span className="hidden sm:inline">{entry.focusSubject}</span>
                    </div>
                  </div>
                </div>

                {/* Right: XP Progress & Tabular Total XP */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="hidden md:block w-28">
                    <div className="w-full h-1.5 bg-[#08090D] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${shareOfLeader}%`,
                          backgroundColor: entry.isCurrentUser ? '#F97316' : rankInfo.color,
                        }}
                      />
                    </div>
                  </div>

                  <div className="text-right font-mono-num min-w-[92px]">
                    <div
                      className={`text-sm font-bold ${
                        entry.isCurrentUser ? 'text-orange-300' : 'text-white'
                      }`}
                    >
                      {entry.totalXP.toLocaleString()} XP
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Rank #{entry.position}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
