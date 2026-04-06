export const generateNumberMatrix = (seed, difficulty) => {
  const size = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8
  const solution = Array(size).fill().map(() => Array(size).fill(0))
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      solution[i][j] = ((i + j) % size) + 1
    }
  }
  
  shuffleSolution(solution, seed)
  
  const puzzle = solution.map(row => [...row])
  const cellsToRemove = Math.floor(size * size * (
    difficulty === 'easy' ? 0.3 : difficulty === 'medium' ? 0.5 : 0.7
  ))
  
  let removed = 0
  while (removed < cellsToRemove) {
    const row = Math.floor(Math.random() * size)
    const col = Math.floor(Math.random() * size)
    if (puzzle[row][col] !== null) {
      puzzle[row][col] = null
      removed++
    }
  }
  
  return {
    grid: puzzle,
    solution,
    size,
    rules: {
      rowUniqueness: true,
      columnUniqueness: true,
      subgridUniqueness: difficulty === 'hard'
    }
  }
}

const shuffleSolution = (matrix, seed) => {
  const size = matrix.length
  for (let i = 0; i < size; i++) {
    const row1 = Math.floor(Math.random() * size)
    const row2 = Math.floor(Math.random() * size)
    if (row1 !== row2) {
      [matrix[row1], matrix[row2]] = [matrix[row2], matrix[row1]]
    }
  }
}