export const PUZZLE_TYPES = {
  NUMBER_MATRIX: 'numberMatrix',
  PATTERN_MATCH: 'patternMatch',
  SEQUENCE: 'sequence',
  DEDUCTION_GRID: 'deductionGrid',
  BINARY_LOGIC: 'binaryLogic'
}

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
}

export const ACHIEVEMENT_TYPES = {
  STREAK_7: 'streak_7',
  STREAK_30: 'streak_30',
  STREAK_100: 'streak_100',
  PUZZLES_50: 'puzzles_50',
  PUZZLES_100: 'puzzles_100',
  PERFECT_SOLVE: 'perfect_solve',
  SPEED_DEMON: 'speed_demon'
}

export const ACHIEVEMENTS = {
  [ACHIEVEMENT_TYPES.STREAK_7]: {
    name: 'Week Warrior',
    description: 'Solved puzzles for 7 days in a row',
    icon: '🔥',
    points: 500
  },
  [ACHIEVEMENT_TYPES.STREAK_30]: {
    name: 'Monthly Master',
    description: 'Solved puzzles for 30 days in a row',
    icon: '🌙',
    points: 2000
  },
  [ACHIEVEMENT_TYPES.STREAK_100]: {
    name: 'Century Club',
    description: 'Solved puzzles for 100 days in a row',
    icon: '🏆',
    points: 5000
  },
  [ACHIEVEMENT_TYPES.PUZZLES_50]: {
    name: 'Puzzle Enthusiast',
    description: 'Solved 50 puzzles',
    icon: '🧩',
    points: 1000
  }
}

export const MAX_HINTS_PER_DAY = 3
export const SCORE_CONFIG = {
  BASE: 1000,
  HINT_PENALTY: 100,
  TIME_BONUS_MAX: 300
}