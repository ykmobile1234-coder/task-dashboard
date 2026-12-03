import type { FunnyTheme, Reward, Task, TaskMode, UrgencyStage } from '../types';

export interface ThemeMeta {
  id: FunnyTheme;
  name: string;
  shortName: string;
  emoji: string;
  mode: TaskMode;
  stageBg: string;
  accent: string;
  accentDark: string;
  images: {
    calm: string;
    anxious?: string;
    panic: string;
    boom: string;
  };
  captions: Record<UrgencyStage, string>;
  bubbles: Partial<Record<'calm', string>> & Record<'warning' | 'critical' | 'overdue', string>;
}

export const FUNNY_THEMES: Record<FunnyTheme, ThemeMeta> = {
  bomb: {
    id: 'bomb',
    name: 'Fuse Bomb',
    shortName: 'Bomb',
    emoji: '💣',
    mode: 'deadline',
    stageBg: '#FFEAD2',
    accent: '#FF6B4A',
    accentDark: '#D94326',
    images: {
      calm: '/illustrations/bomb_calm.jpg',
      anxious: '/illustrations/bomb_anxious.jpg',
      panic: '/illustrations/bomb_panic.jpg',
      boom: '/illustrations/bomb_boom.jpg',
    },
    captions: {
      calm: 'Plenty of time!',
      warning: 'Fuse lit — getting close!',
      critical: 'Hurry! Almost KABOOM!',
      overdue: 'KABOOM!',
      completed: 'All done!',
    },
    bubbles: {
      warning: 'FUSE LIT!',
      critical: 'HURRY!!',
      overdue: 'KABOOM! 💥',
    },
  },
  water: {
    id: 'water',
    name: 'Aqua Tank',
    shortName: 'Aqua Tank',
    emoji: '🌊',
    mode: 'deadline',
    stageBg: '#D8F1FF',
    accent: '#2A9DF4',
    accentDark: '#1675C2',
    images: {
      calm: '/illustrations/water_calm.jpg',
      panic: '/illustrations/water_panic.jpg',
      boom: '/illustrations/water_boom.jpg',
    },
    captions: {
      calm: 'Pressure normal!',
      warning: 'Water rising — glass cracking!',
      critical: 'Redline! About to burst!',
      overdue: 'SPLASH!!',
      completed: 'All done!',
    },
    bubbles: {
      warning: 'CRACK...!',
      critical: 'PRESSURE MAX!',
      overdue: 'SPLASH!! 🌊',
    },
  },
  volcano: {
    id: 'volcano',
    name: 'Magma Volcano',
    shortName: 'Volcano',
    emoji: '🌋',
    mode: 'deadline',
    stageBg: '#FFE4C2',
    accent: '#FF8A2B',
    accentDark: '#D1620C',
    images: {
      calm: '/illustrations/volcano_calm.jpg',
      panic: '/illustrations/volcano_panic.jpg',
      boom: '/illustrations/volcano_boom.jpg',
    },
    captions: {
      calm: 'Mountain is chill!',
      warning: 'Magma rising...',
      critical: 'About to erupt!',
      overdue: 'ERUPTION!!',
      completed: 'All done!',
    },
    bubbles: {
      warning: 'RUMBLE...',
      critical: 'MAGMA MAX!',
      overdue: 'ERUPTION! 🌋',
    },
  },
  dino: {
    id: 'dino',
    name: 'Mega T-Rex',
    shortName: 'T-Rex',
    emoji: '🦖',
    mode: 'deadline',
    stageBg: '#D4F7E0',
    accent: '#34B36E',
    accentDark: '#1F854D',
    images: {
      calm: '/illustrations/dino_calm.jpg',
      panic: '/illustrations/dino_panic.jpg',
      boom: '/illustrations/dino_boom.jpg',
    },
    captions: {
      calm: 'T-Rex is out cold!',
      warning: 'Uh-oh... eye just opened!',
      critical: 'T-Rex is wide awake!',
      overdue: 'MEGA ROAR!!',
      completed: 'All done!',
    },
    bubbles: {
      warning: 'AWAKE...!',
      critical: 'GRRR!!',
      overdue: 'ROOOAR!! 🦖',
    },
  },
  concert: {
    id: 'concert',
    name: 'Rockstar Stage',
    shortName: 'Rockstar',
    emoji: '🎸',
    mode: 'practice',
    stageBg: '#FFEBF5',
    accent: '#FF66C4',
    accentDark: '#C93A95',
    images: { calm: '', panic: '', boom: '' },
    captions: {
      calm: 'Warming up on stage — awesome start!',
      warning: 'The crowd is clapping for you — keep playing!',
      critical: 'Full laser show — almost a standing ovation!',
      overdue: 'Goal reached! Total Rockstar!',
      completed: 'Mission complete!',
    },
    bubbles: {
      calm: 'YOU GOT THIS! 🎵',
      warning: 'CROWD LOVES IT! 🎶',
      critical: 'ENCORE!! 🌟',
      overdue: 'SUPERSTAR!! 🏆',
    },
  },
  dragon: {
    id: 'dragon',
    name: 'Dragon Trainer',
    shortName: 'Dragon',
    emoji: '🐉',
    mode: 'practice',
    stageBg: '#E8FFF2',
    accent: '#34C759',
    accentDark: '#1F8A5B',
    images: { calm: '', panic: '', boom: '' },
    captions: {
      calm: 'Your dragon egg is waking up — keep going!',
      warning: 'Dragon hatched and cheering you on!',
      critical: 'Soaring through the clouds — so close!',
      overdue: 'Goal reached! Legendary Dragon Master!',
      completed: 'Mission complete!',
    },
    bubbles: {
      calm: "LET'S GO!! 🥚",
      warning: 'WINGS UP! 🐉',
      critical: 'SOARING HIGH!! 🔥',
      overdue: 'DRAGON MASTER!! 🏆',
    },
  },
  skate: {
    id: 'skate',
    name: 'Turbo Skater',
    shortName: 'Skater',
    emoji: '🛹',
    mode: 'practice',
    stageBg: '#FFF3DC',
    accent: '#3A86FF',
    accentDark: '#2163CC',
    images: { calm: '', panic: '', boom: '' },
    captions: {
      calm: 'Dropping into the ramp — nice focus!',
      warning: 'Catching air! Keep that combo going!',
      critical: 'Mega 360 boost trick — finish strong!',
      overdue: 'Goal reached! #1 Champion!',
      completed: 'Mission complete!',
    },
    bubbles: {
      calm: 'ROLLING OUT! 🛹',
      warning: 'NICE COMBO! ⚡',
      critical: 'UNSTOPPABLE!! 💥',
      overdue: 'LEGENDARY!! 🏅',
    },
  },
  rocket: {
    id: 'rocket',
    name: 'Space Rocket',
    shortName: 'Rocket',
    emoji: '🚀',
    mode: 'practice',
    stageBg: '#DFF3FF',
    accent: '#3A86FF',
    accentDark: '#2163CC',
    images: { calm: '', panic: '', boom: '' },
    captions: {
      calm: 'Astro-buddy is cheering — engines warming up!',
      warning: 'Liftoff! You are doing awesome!',
      critical: 'Zooming past planets — almost there!',
      overdue: 'Goal reached! Space Legend!',
      completed: 'Mission complete!',
    },
    bubbles: {
      calm: '3... 2... 1... 🚀',
      warning: 'LIFTOFF!! KEEP GOING!',
      critical: 'ALMOST IN ORBIT! ⭐',
      overdue: 'MOON LANDING!! 🏆',
    },
  },
  levelup: {
    id: 'levelup',
    name: 'Power-Up Bot',
    shortName: 'Level Up',
    emoji: '🤖',
    mode: 'practice',
    stageBg: '#E4FAF4',
    accent: '#2EC4B6',
    accentDark: '#1D9A8E',
    images: { calm: '', panic: '', boom: '' },
    captions: {
      calm: 'Bot is cheering you on — great start!',
      warning: 'Level 2 unlocked! Keep pumping!',
      critical: 'Supercharged hero mode — almost max!',
      overdue: 'Max Level! Unstoppable Champion!',
      completed: 'Mission complete!',
    },
    bubbles: {
      calm: 'POWERING UP! ⚡',
      warning: 'LEVEL UP!! 💪',
      critical: 'SUPERCHARGED!! 🌟',
      overdue: 'MAX LEVEL!! 🏆',
    },
  },
};

export const DEADLINE_THEMES: FunnyTheme[] = ['bomb', 'water', 'volcano', 'dino'];
export const PRACTICE_THEMES: FunnyTheme[] = ['concert', 'dragon', 'skate', 'rocket', 'levelup'];

export function createDemoTasks(): Task[] {
  return [
    {
      id: 'demo-breakfast-1',
      title: 'Eat Breakfast',
      emoji: '🥞',
      theme: 'bomb',
      mode: 'deadline',
      period: 'morning',
      stars: 1,
      durationSeconds: 20 * 60,
      status: 'queued',
    },
    {
      id: 'demo-brush-2',
      title: 'Brush Teeth',
      emoji: '🪥',
      theme: 'levelup',
      mode: 'practice',
      period: 'morning',
      stars: 1,
      durationSeconds: 2 * 60,
      status: 'queued',
    },
    {
      id: 'demo-lunch-4',
      title: 'Eat Lunch',
      emoji: '🥪',
      theme: 'water',
      mode: 'deadline',
      period: 'afternoon',
      stars: 1,
      durationSeconds: 20 * 60,
      status: 'queued',
    },
    {
      id: 'demo-hw-3',
      title: 'Finish Homework',
      emoji: '✏️',
      theme: 'volcano',
      mode: 'deadline',
      period: 'afternoon',
      stars: 1,
      durationSeconds: 30 * 60,
      status: 'queued',
    },
    {
      id: 'demo-piano-5',
      title: 'Play Piano',
      emoji: '🎹',
      theme: 'concert',
      mode: 'practice',
      period: 'afternoon',
      stars: 1,
      durationSeconds: 15 * 60,
      status: 'queued',
    },
    {
      id: 'demo-dinner-6',
      title: 'Eat Dinner',
      emoji: '🍽️',
      theme: 'bomb',
      mode: 'deadline',
      period: 'evening',
      stars: 1,
      durationSeconds: 30 * 60,
      status: 'queued',
    },
    {
      id: 'demo-read-7',
      title: 'Read a Book',
      emoji: '📚',
      theme: 'dragon',
      mode: 'practice',
      period: 'evening',
      stars: 1,
      durationSeconds: 20 * 60,
      status: 'queued',
    },
    {
      id: 'demo-pajama-8',
      title: 'Put on Pajamas',
      emoji: '🛏️',
      theme: 'dino',
      mode: 'deadline',
      period: 'evening',
      stars: 1,
      durationSeconds: 2 * 60,
      status: 'queued',
    },
  ];
}

export const INITIAL_REWARDS: Reward[] = [
  { id: 'rew-1', title: 'Extra 15 Min Storytime', emoji: '📖', cost: 5, redeemedCount: 0 },
  { id: 'rew-2', title: 'Pick Family Movie Night', emoji: '🍿', cost: 10, redeemedCount: 0 },
  { id: 'rew-3', title: 'Ice Cream Sundae Treat', emoji: '🍨', cost: 15, redeemedCount: 0 },
  { id: 'rew-4', title: 'Weekend Park Adventure', emoji: '🎢', cost: 25, redeemedCount: 0 },
];
