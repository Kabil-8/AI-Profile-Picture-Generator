// Puzzle Types
export const PUZZLE_TYPES = {
  NUMBER_MATRIX: 'numberMatrix',
  PATTERN_MATCH: 'patternMatch',
  SEQUENCE: 'sequence',
  DEDUCTION_GRID: 'deductionGrid',
  BINARY_LOGIC: 'binaryLogic'
}

export const PUZZLE_TYPE_NAMES = {
  [PUZZLE_TYPES.NUMBER_MATRIX]: 'Number Matrix',
  [PUZZLE_TYPES.PATTERN_MATCH]: 'Pattern Matching',
  [PUZZLE_TYPES.SEQUENCE]: 'Sequence Solver',
  [PUZZLE_TYPES.DEDUCTION_GRID]: 'Deduction Grid',
  [PUZZLE_TYPES.BINARY_LOGIC]: 'Binary Logic'
}

export const PUZZLE_TYPE_ICONS = {
  [PUZZLE_TYPES.NUMBER_MATRIX]: 'fa-table',
  [PUZZLE_TYPES.PATTERN_MATCH]: 'fa-shapes',
  [PUZZLE_TYPES.SEQUENCE]: 'fa-chart-line',
  [PUZZLE_TYPES.DEDUCTION_GRID]: 'fa-th',
  [PUZZLE_TYPES.BINARY_LOGIC]: 'fa-microchip'
}

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
}

export const DIFFICULTY_COLORS = {
  [DIFFICULTY_LEVELS.EASY]: 'text-green-600 bg-green-100',
  [DIFFICULTY_LEVELS.MEDIUM]: 'text-yellow-600 bg-yellow-100',
  [DIFFICULTY_LEVELS.HARD]: 'text-red-600 bg-red-100'
}

// Achievement Types
export const ACHIEVEMENT_TYPES = {
  STREAK_7: 'streak_7',
  STREAK_30: 'streak_30',
  STREAK_100: 'streak_100',
  STREAK_200: 'streak_200',
  STREAK_365: 'streak_365',
  PUZZLES_10: 'puzzles_10',
  PUZZLES_50: 'puzzles_50',
  PUZZLES_100: 'puzzles_100',
  PUZZLES_365: 'puzzles_365',
  PERFECT_SOLVE: 'perfect_solve',
  SPEED_DEMON: 'speed_demon',
  NO_HINTS: 'no_hints',
  ALL_TYPES: 'all_types',
  SOCIAL_BUTTERFLY: 'social_butterfly'
}

export const ACHIEVEMENTS = {
  [ACHIEVEMENT_TYPES.STREAK_7]: {
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    points: 500,
    color: 'from-orange-400 to-red-500'
  },
  [ACHIEVEMENT_TYPES.STREAK_30]: {
    name: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    icon: '🌙',
    points: 2000,
    color: 'from-blue-400 to-indigo-500'
  },
  [ACHIEVEMENT_TYPES.STREAK_100]: {
    name: 'Century Club',
    description: 'Maintain a 100-day streak',
    icon: '🏆',
    points: 5000,
    color: 'from-yellow-400 to-amber-500'
  },
  [ACHIEVEMENT_TYPES.STREAK_200]: {
    name: 'Legend Status',
    description: 'Maintain a 200-day streak',
    icon: '⭐',
    points: 10000,
    color: 'from-purple-400 to-pink-500'
  },
  [ACHIEVEMENT_TYPES.STREAK_365]: {
    name: 'Year King',
    description: 'Maintain a 365-day streak',
    icon: '👑',
    points: 25000,
    color: 'from-emerald-400 to-teal-500'
  },
  [ACHIEVEMENT_TYPES.PUZZLES_10]: {
    name: 'Getting Started',
    description: 'Solve 10 puzzles',
    icon: '🎯',
    points: 100,
    color: 'from-gray-400 to-gray-500'
  },
  [ACHIEVEMENT_TYPES.PUZZLES_50]: {
    name: 'Puzzle Enthusiast',
    description: 'Solve 50 puzzles',
    icon: '🧩',
    points: 500,
    color: 'from-indigo-400 to-purple-500'
  },
  [ACHIEVEMENT_TYPES.PUZZLES_100]: {
    name: 'Puzzle Master',
    description: 'Solve 100 puzzles',
    icon: '🎓',
    points: 1000,
    color: 'from-green-400 to-blue-500'
  },
  [ACHIEVEMENT_TYPES.PUZZLES_365]: {
    name: 'Puzzle Legend',
    description: 'Solve 365 puzzles',
    icon: '🏅',
    points: 5000,
    color: 'from-red-400 to-pink-500'
  },
  [ACHIEVEMENT_TYPES.PERFECT_SOLVE]: {
    name: 'Perfect Solver',
    description: 'Solve a puzzle perfectly',
    icon: '💎',
    points: 300,
    color: 'from-cyan-400 to-blue-500'
  },
  [ACHIEVEMENT_TYPES.SPEED_DEMON]: {
    name: 'Speed Demon',
    description: 'Solve a puzzle in under 60 seconds',
    icon: '⚡',
    points: 300,
    color: 'from-yellow-400 to-orange-500'
  },
  [ACHIEVEMENT_TYPES.NO_HINTS]: {
    name: 'Pure Genius',
    description: 'Solve 10 puzzles without hints',
    icon: '🧠',
    points: 1000,
    color: 'from-violet-400 to-purple-500'
  },
  [ACHIEVEMENT_TYPES.ALL_TYPES]: {
    name: 'Versatile Mind',
    description: 'Solve all puzzle types',
    icon: '🎭',
    points: 2000,
    color: 'from-rose-400 to-pink-500'
  },
  [ACHIEVEMENT_TYPES.SOCIAL_BUTTERFLY]: {
    name: 'Social Butterfly',
    description: 'Share 5 puzzles with friends',
    icon: '🦋',
    points: 500,
    color: 'from-pink-400 to-rose-500'
  }
}

// Game Settings
export const MAX_HINTS_PER_DAY = 3
export const MAX_STREAK_MILESTONES = [7, 30, 100, 200, 365]

// Scoring
export const SCORE_CONFIG = {
  BASE: 1000,
  HINT_PENALTY: 100,
  TIME_BONUS_MAX: 300,
  PERFECT_BONUS: 500,
  STREAK_MULTIPLIER: {
    7: 1.1,
    30: 1.25,
    100: 1.5,
    200: 1.75,
    365: 2.0
  }
}

// Time Limits (in seconds)
export const TIME_LIMITS = {
  EASY: 300,
  MEDIUM: 600,
  HARD: 900
}

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'logic_looper_user',
  SETTINGS: 'logic_looper_settings',
  GUEST_ID: 'logic_looper_guest',
  LAST_SYNC: 'logic_looper_last_sync'
}

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    VERIFY: '/auth/verify',
    GUEST: '/auth/guest',
    LOGOUT: '/auth/logout'
  },
  USERS: {
    PROFILE: '/users/profile',
    STATS: '/users/stats',
    UPDATE: '/users/profile'
  },
  SCORES: {
    SUBMIT: '/scores/submit',
    TODAY: '/scores/today',
    HISTORY: '/scores/user'
  },
  LEADERBOARD: {
    DAILY: '/leaderboard/daily',
    ALL_TIME: '/leaderboard/alltime',
    RANK: '/leaderboard/rank'
  },
  STREAKS: {
    CURRENT: '/streaks',
    HISTORY: '/streaks/history',
    MILESTONES: '/streaks/milestones'
  }
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  NOT_FOUND: 'Resource not found.',
  SERVER: 'Server error. Please try again later.',
  VALIDATION: 'Invalid data provided.',
  RATE_LIMIT: 'Too many requests. Please try again later.'
}

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in!',
  LOGOUT: 'Successfully logged out!',
  SCORE_SAVED: 'Score saved successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  SYNC_COMPLETE: 'All data synced successfully!'
}

// Bluestock Brand Colors
export const BRAND_COLORS = {
  primary: {
    50: '#D9E2FF',
    100: '#C2D9FF',
    200: '#BFCFE7',
    300: '#7752FE',
    400: '#525CEB',
    500: '#414BEA',
    600: '#190482',
    700: '#222222',
  },
  secondary: {
    50: '#F8EDFF',
    100: '#DDF2FD',
    200: '#F6F5F5',
    300: '#3D3B40',
    400: '#F05537',
    500: '#FFFFFF',
  }
}

// Animation Variants
export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 }
  },
  slideIn: {
    initial: { x: -20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 20, opacity: 0 }
  },
  scale: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 }
  }
}