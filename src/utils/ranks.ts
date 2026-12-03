import { NinjaRank } from '../types';

export const NINJA_RANKS: NinjaRank[] = [
  {
    name: 'Academic Student',
    minXP: 0,
    badge: 'Leaf Crest',
    kanji: '学生',
    title: 'Academy Trainee',
    color: '#94A3B8',
    glowColor: 'rgba(148, 163, 184, 0.4)',
    description: 'Beginning the rigorous path of the ninja scholar. Foundational concepts must be forged with unwavering resolve.',
  },
  {
    name: 'Genin',
    minXP: 600,
    badge: 'Forehead Protector',
    kanji: '下忍',
    title: 'Junior Shinobi',
    color: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    description: 'Wearing the headband of dedication. You have learned the basic jutsu of kinematics and algebra.',
  },
  {
    name: 'Chunin',
    minXP: 1200,
    badge: 'Tactical Flak Vest',
    kanji: '中忍',
    title: 'Battle Tactician',
    color: '#4ADE80',
    glowColor: 'rgba(74, 222, 128, 0.4)',
    description: 'Capable of leading exam battlefield strategy, solving multi-concept JEE problems under pressure.',
  },
  {
    name: 'A-Rank Chunin',
    minXP: 20000,
    badge: 'Scroll Master',
    kanji: '上選',
    title: 'Senior Tactician',
    color: '#FACC15',
    glowColor: 'rgba(250, 204, 21, 0.4)',
    description: 'Mastered high-difficulty question scrolls across Mechanics, Calculus, and Organic Chemistry.',
  },
  {
    name: 'S-Rank Chunin',
    minXP: 35000,
    badge: 'Shadow Cloak',
    kanji: '特忍',
    title: 'Elite Special Operative',
    color: '#FB923C',
    glowColor: 'rgba(251, 146, 60, 0.4)',
    description: 'Speed, accuracy, and mental endurance distinguish your legendary exam preparation.',
  },
  {
    name: 'ANBU',
    minXP: 50000,
    badge: 'Porcelain Fox Mask',
    kanji: '暗部',
    title: 'Black Ops Shinobi',
    color: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    description: 'Operating in ruthless silence under exam conditions. No complex integration or thermodynamics barrier holds you back.',
  },
  {
    name: 'Sannin',
    minXP: 100000,
    badge: 'Summoning Master Seal',
    kanji: '三忍',
    title: 'Legendary Scholar',
    color: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    description: 'One of the legendary triad of scholars. Your conceptual depth commands awe across all test arenas.',
  },
  {
    name: 'Kage',
    minXP: 200000,
    badge: 'Hokage Flame Hat',
    kanji: '火影',
    title: 'Supreme Leader',
    color: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    description: 'The pinnacle of academic discipline and power. Protector of the academic village.',
  },
  {
    name: 'Legendary Kage',
    minXP: 5000000,
    badge: 'Six Paths Celestial Seal',
    kanji: '神忍',
    title: 'Sage of Six Paths',
    color: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.5)',
    description: 'Transcendental mastery of every scientific and mathematical art. The highest honor in the ninja realm.',
  },
];

export interface RankCalculationResult {
  currentRank: NinjaRank;
  currentRankIndex: number;
  nextRank: NinjaRank | null;
  totalXP: number;
  xpInCurrentRank: number;
  xpRequiredForNextRank: number;
  remainingXP: number;
  progressPercent: number;
  isMaxRank: boolean;
}

export function calculateNinjaRank(totalXP: number): RankCalculationResult {
  const safeXP = Math.max(0, Math.floor(totalXP || 0));

  let currentRankIndex = 0;
  for (let i = NINJA_RANKS.length - 1; i >= 0; i--) {
    if (safeXP >= NINJA_RANKS[i].minXP) {
      currentRankIndex = i;
      break;
    }
  }

  const currentRank = NINJA_RANKS[currentRankIndex];
  const isMaxRank = currentRankIndex === NINJA_RANKS.length - 1;
  const nextRank = isMaxRank ? null : NINJA_RANKS[currentRankIndex + 1];

  let xpRequiredForNextRank = 0;
  let remainingXP = 0;
  let progressPercent = 100;
  let xpInCurrentRank = safeXP - currentRank.minXP;

  if (nextRank) {
    const rankTierSpan = nextRank.minXP - currentRank.minXP;
    remainingXP = nextRank.minXP - safeXP;
    xpRequiredForNextRank = nextRank.minXP;
    progressPercent = Math.min(100, Math.max(0, (xpInCurrentRank / rankTierSpan) * 100));
  }

  return {
    currentRank,
    currentRankIndex,
    nextRank,
    totalXP: safeXP,
    xpInCurrentRank,
    xpRequiredForNextRank,
    remainingXP,
    progressPercent: Math.round(progressPercent * 10) / 10,
    isMaxRank,
  };
}

export const MADARA_QUOTES = [
  "Wake up to reality. Nothing ever goes as planned in this world. But those who endure and practice will conquer their fate.",
  "In this world, wherever there is light, there are always shadows. Forge your resolve in the dark to shine in the arena.",
  "When a man learns to love his preparation, he must bear the risk of hatred for complacency.",
  "Only those with the strength to keep standing when defeated can grasp true mastery.",
  "Power is not will, it is the phenomenon of physically making things happen. Solve the problem.",
];

export const AVATAR_OPTIONS = [
  { id: 'naruto', name: 'Naruto (Sage Mode)', symbol: '渦', color: '#F97316' },
  { id: 'sasuke', name: 'Sasuke (Rinnegan)', symbol: '千', color: '#8B5CF6' },
  { id: 'itachi', name: 'Itachi (Mangekyo)', symbol: '天', color: '#EF4444' },
  { id: 'kakashi', name: 'Kakashi (Lightning Blade)', symbol: '雷', color: '#38BDF8' },
  { id: 'madara', name: 'Madara (Susanoo)', symbol: '覇', color: '#DC2626' },
  { id: 'minato', name: 'Minato (Flying Raijin)', symbol: '閃', color: '#FACC15' },
  { id: 'pain', name: 'Pain (Shinra Tensei)', symbol: '神', color: '#EA580C' },
  { id: 'hinata', name: 'Hinata (Gentle Step)', symbol: '柔', color: '#C084FC' },
];
