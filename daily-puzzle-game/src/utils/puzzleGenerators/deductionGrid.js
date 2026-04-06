export const generateDeductionGrid = (seed, difficulty) => {
  const categories = getCategories(difficulty)
  const solution = generateSolution(categories)
  const clues = generateClues(solution, categories, difficulty)
  const grid = initializeGrid(categories)
  
  return {
    categories,
    clues,
    solution,
    grid,
    size: categories.length,
    difficulty
  }
}

const getCategories = (difficulty) => {
  const baseCategories = [
    ['Person 1', 'Person 2', 'Person 3', 'Person 4'],
    ['Red', 'Blue', 'Green', 'Yellow'],
    ['Dog', 'Cat', 'Bird', 'Fish'],
    ['Pizza', 'Pasta', 'Sushi', 'Burger']
  ]
  
  if (difficulty === 'easy') {
    return baseCategories.slice(0, 3)
  } else if (difficulty === 'medium') {
    return baseCategories
  } else {
    return [
      ...baseCategories,
      ['Morning', 'Afternoon', 'Evening', 'Night'],
      ['Winter', 'Spring', 'Summer', 'Fall']
    ]
  }
}

const generateSolution = (categories) => {
  const solution = {}
  const persons = categories[0]
  
  persons.forEach((person, index) => {
    solution[person] = {}
    for (let i = 1; i < categories.length; i++) {
      const category = categories[i]
      solution[person][`category${i}`] = category[index]
    }
  })
  
  return solution
}

const generateClues = (solution, categories, difficulty) => {
  const clues = []
  const persons = categories[0]
  const clueCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8
  
  for (let i = 0; i < persons.length; i++) {
    const person = persons[i]
    const personSolution = solution[person]
    
    clues.push({
      id: `clue_direct_${i}`,
      text: `${person} likes ${Object.values(personSolution)[0]} and has a ${Object.values(personSolution)[1]}`,
      type: 'direct',
      difficulty: 'easy'
    })
  }
  
  clues.push({
    id: 'clue_negative_1',
    text: `${persons[0]} does not like ${categories[1][2]}`,
    type: 'negative',
    difficulty: 'medium'
  })
  
  if (difficulty !== 'easy') {
    clues.push({
      id: 'clue_positional_1',
      text: `${persons[0]} sits next to the person who likes ${categories[1][1]}`,
      type: 'positional',
      difficulty: 'hard'
    })
  }
  
  if (difficulty === 'hard') {
    clues.push({
      id: 'clue_comparative_1',
      text: `${persons[0]} has more pets than ${persons[1]}`,
      type: 'comparative',
      difficulty: 'hard'
    })
  }
  
  return shuffleArray(clues).slice(0, clueCount)
}

const initializeGrid = (categories) => {
  const grid = {}
  const persons = categories[0]
  
  persons.forEach(person => {
    grid[person] = {}
    for (let i = 1; i < categories.length; i++) {
      grid[person][`category${i}`] = null
    }
  })
  
  return grid
}

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

export const validateDeductionSolution = (userSolution, correctSolution) => {
  const errors = []
  
  for (const [person, attributes] of Object.entries(userSolution)) {
    const correct = correctSolution[person]
    
    for (const [key, value] of Object.entries(attributes)) {
      if (value !== correct[key]) {
        errors.push(`${person}'s ${key} should be ${correct[key]}, not ${value}`)
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}