import { validateDeductionSolution } from './puzzleGenerators/deductionGrid'

export const validatePuzzleSolution = (puzzle, solution, type) => {
  switch(type) {
    case 'numberMatrix':
      return validateNumberMatrix(puzzle, solution)
    case 'patternMatch':
      return validatePatternMatch(puzzle, solution)
    case 'sequence':
      return validateSequence(puzzle, solution)
    case 'deductionGrid':
      return validateDeductionGrid(puzzle, solution)
    case 'binaryLogic':
      return validateBinaryLogic(puzzle, solution)
    default:
      return { isValid: false, errors: ['Unknown puzzle type'] }
  }
}

const validateNumberMatrix = (puzzle, solution) => {
  const errors = []
  
  if (!puzzle || !solution) {
    return { isValid: false, errors: ['Missing puzzle or solution'] }
  }
  
  const size = puzzle.grid?.length || puzzle.size
  
  if (!solution.grid && !Array.isArray(solution)) {
    return { isValid: false, errors: ['Invalid solution format'] }
  }
  
  const solutionGrid = solution.grid || solution
  
  // Check if all cells are filled
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (solutionGrid[i]?.[j] === null || solutionGrid[i]?.[j] === undefined) {
        errors.push(`Cell (${i + 1}, ${j + 1}) is empty`)
      }
    }
  }
  
  // Check row uniqueness
  for (let i = 0; i < size; i++) {
    const row = solutionGrid[i]?.filter(cell => cell !== null && cell !== undefined)
    if (row && new Set(row).size !== row.length) {
      errors.push(`Row ${i + 1} contains duplicates`)
    }
    
    // Check valid numbers
    row?.forEach(cell => {
      if (cell < 1 || cell > size) {
        errors.push(`Invalid number ${cell} in row ${i + 1}`)
      }
    })
  }
  
  // Check column uniqueness
  for (let j = 0; j < size; j++) {
    const col = solutionGrid.map(row => row?.[j]).filter(cell => cell !== null && cell !== undefined)
    if (col && new Set(col).size !== col.length) {
      errors.push(`Column ${j + 1} contains duplicates`)
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

const validatePatternMatch = (puzzle, solution) => {
  const errors = []
  
  if (solution === undefined || solution === null) {
    errors.push('No solution selected')
  } else if (solution !== puzzle.solution) {
    errors.push('Selected pattern does not match')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

const validateSequence = (puzzle, solution) => {
  const errors = []
  
  if (solution === undefined || solution === null) {
    errors.push('No answer provided')
  } else if (solution !== puzzle.next) {
    errors.push(`Expected ${puzzle.next}, got ${solution}`)
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

const validateDeductionGrid = (puzzle, solution) => {
  return validateDeductionSolution(solution, puzzle.solution)
}

const validateBinaryLogic = (puzzle, solution) => {
  const errors = []
  
  if (!solution || !Array.isArray(solution)) {
    errors.push('Invalid solution format')
    return { isValid: false, errors }
  }
  
  // Compare with expected outputs
  puzzle.outputs.forEach((expected, index) => {
    const actual = solution[index]
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      errors.push(`Output ${index + 1} is incorrect`)
    }
  })
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Additional validation helpers
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validateUsername = (username) => {
  return username && username.length >= 3 && username.length <= 20
}

export const validateScore = (score) => {
  return score >= 0 && score <= 2000
}