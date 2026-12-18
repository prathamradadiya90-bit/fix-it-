import { AchievementDefinition } from '@/types/progression';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'ach-first-fix',
    title: 'First Fix',
    description: 'Complete your very first puzzle',
    iconName: 'check-circle',
    target: 1,
  },
  {
    id: 'ach-ten-fixes',
    title: 'Handy Helper',
    description: 'Complete 10 puzzles',
    iconName: 'tool',
    target: 10,
  },
  {
    id: 'ach-twentyfive-fixes',
    title: 'Master Tinkerer',
    description: 'Complete 25 puzzles',
    iconName: 'award',
    target: 25,
  },
  {
    id: 'ach-fifty-fixes',
    title: 'Puzzle Pro',
    description: 'Complete 50 puzzles',
    iconName: 'star',
    target: 50,
  },
  {
    id: 'ach-hundred-fixes',
    title: 'Fix It! Legend',
    description: 'Complete all 100 puzzles',
    iconName: 'crown',
    target: 100,
  },
  {
    id: 'ach-daily-first',
    title: 'Daily Spark',
    description: 'Complete your first Daily Challenge',
    iconName: 'calendar',
    target: 1,
  },
  {
    id: 'ach-daily-streak-3',
    title: 'Three-Day Flow',
    description: 'Reach a 3-day Daily Challenge streak',
    iconName: 'flame',
    target: 3,
  },
  {
    id: 'ach-no-hints-10',
    title: 'Pure Instinct',
    description: 'Solve 10 puzzles without using any hints',
    iconName: 'zap',
    target: 10,
  },
];
