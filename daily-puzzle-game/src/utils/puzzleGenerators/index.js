import CryptoJS from 'crypto-js'
import { generateNumberMatrix } from './numberMatrix'
import { generatePatternMatch } from './patternMatching'
import { generateSequence } from './sequenceSolver'
import { generateDeductionGrid } from './deductionGrid'
import { generateBinaryLogic } from './binaryLogic'
import { generateWordLadder } from './wordLadder' // Add this import
import dayjs from 'dayjs'

// Add 'wordLadder' to your puzzle types
const PUZZLE_TYPES = [
  'numberMatrix',
  'patternMatch',
  'sequence',
  'deductionGrid',
  'binaryLogic',
  'wordLadder' // Add this line
]

export const generateDailyPuzzle = (dateString) => {
  const seed = CryptoJS.SHA256(dateString).toString()
  const hash = parseInt(seed.substring(0, 8), 16)
  
  const typeIndex = hash % PUZZLE_TYPES.length
  const puzzleType = PUZZLE_TYPES[typeIndex]
  const difficulty = determineDifficulty(dateString)
  
  let puzzle
  switch(puzzleType) {
    case 'numberMatrix':
      puzzle = generateNumberMatrix(seed, difficulty)
      break
    case 'patternMatch':
      puzzle = generatePatternMatch(seed, difficulty)
      break
    case 'sequence':
      puzzle = generateSequence(seed, difficulty)
      break
    case 'deductionGrid':
      puzzle = generateDeductionGrid(seed, difficulty)
      break
    case 'binaryLogic':
      puzzle = generateBinaryLogic(seed, difficulty)
      break
    case 'wordLadder': // Add this case
      puzzle = generateWordLadder(seed, difficulty)
      break
    default:
      puzzle = generateNumberMatrix(seed, difficulty)
  }
  
  console.log('🎲 Generated puzzle type:', puzzleType) // Check what's being generated
  
  return { puzzle, type: puzzleType, difficulty }
}

const determineDifficulty = (dateString) => {
  const startOfYear = dayjs(new Date().getFullYear(), 0, 1)
  const currentDate = dayjs(dateString)
  const dayOfYear = currentDate.diff(startOfYear, 'day') + 1
  
  if (dayOfYear < 100) return 'easy'
  if (dayOfYear < 250) return 'medium'
  return 'hard'
}