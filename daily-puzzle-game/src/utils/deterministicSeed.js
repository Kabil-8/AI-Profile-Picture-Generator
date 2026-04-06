import CryptoJS from 'crypto-js'

/**
 * Generate deterministic seed from date
 * Ensures same puzzle for same date across all users
 */
export const generateSeedFromDate = (date) => {
  const dateStr = date instanceof Date 
    ? date.toISOString().split('T')[0]
    : date
  
  const hash = CryptoJS.SHA256(dateStr).toString()
  
  return {
    seed: hash,
    day: parseInt(hash.substring(0, 8), 16),
    week: parseInt(hash.substring(8, 16), 16),
    month: parseInt(hash.substring(16, 24), 16),
    year: parseInt(hash.substring(24, 32), 16)
  }
}

/**
 * Get random number with seed
 */
export const getRandomWithSeed = (seed, min = 0, max = 1) => {
  const x = Math.sin(seed) * 10000
  const random = x - Math.floor(x)
  return min + random * (max - min)
}

/**
 * Shuffle array deterministically with seed
 */
export const shuffleArrayWithSeed = (array, seed) => {
  const shuffled = [...array]
  let currentSeed = seed
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Use seed to generate deterministic random
    currentSeed = (currentSeed * 9301 + 49297) % 233280
    const j = Math.floor(currentSeed / 233280 * (i + 1))
    
    // Swap elements
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  
  return shuffled
}

/**
 * Generate deterministic number between min and max
 */
export const getRandomIntWithSeed = (seed, min, max) => {
  return Math.floor(getRandomWithSeed(seed, min, max + 1))
}

/**
 * Create a seeded random function
 */
export const createSeededRandom = (seed) => {
  let state = seed
  
  return () => {
    state = (state * 9301 + 49297) % 233280
    return state / 233280
  }
}

/**
 * Generate puzzle ID from date
 */
export const generatePuzzleId = (date) => {
  const seed = generateSeedFromDate(date)
  return `puzzle_${seed.day}_${seed.week}`
}

/**
 * Verify if puzzle matches date
 */
export const verifyPuzzleDate = (puzzleId, date) => {
  const expectedId = generatePuzzleId(date)
  return puzzleId === expectedId
}