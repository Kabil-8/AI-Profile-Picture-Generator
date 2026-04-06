export const generatePatternMatch = (seed, difficulty = "medium") => {
  const patterns = [
    { type: "rotation", description: "Find the shape that completes the rotation pattern" },
    { type: "symmetry", description: "Identify the symmetric counterpart" },
    { type: "sequence", description: "Complete the visual sequence" },
    { type: "matrix", description: "Find the missing piece in the 3x3 matrix" }
  ]

  const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)]
  const complexity = difficulty === "easy" ? 3 : difficulty === "medium" ? 4 : 5

  const grid = generatePatternGrid(selectedPattern.type, complexity)
  const correctIndex = Math.floor(Math.random() * 4)

  const options = Array.from({ length: 4 }).map((_, i) => {
    const meta = i === correctIndex ? grid.solution : generateWrongOption(selectedPattern.type)
    return {
      id: i,
      shape: meta.shape,
      rotation: meta.rotation,
      symmetry: meta.symmetry,
      color: meta.color,
      size: meta.size,
      isCorrect: i === correctIndex
    }
  })

  // Create patterns array for display (first 3 shapes)
  const patterns_display = grid.display.map(item => ({
    shape: item.shape,
    rotation: item.rotation,
    symmetry: item.symmetry
  }))

  return {
    type: selectedPattern.type,
    description: selectedPattern.description,
    complexity,
    patterns: patterns_display,
    options,
    solution: correctIndex
  }
}

//////////////////////////////////////////////////////
// GRID GENERATOR
//////////////////////////////////////////////////////

const generatePatternGrid = (type, complexity) => {
  const grid = {
    display: [],
    solution: null
  }

  switch (type) {
    case "rotation": {
      const rotations = [0, 90, 180, 270]
      for (let i = 0; i < complexity - 1; i++) {
        grid.display.push({
          shape: "arrow-right",
          rotation: rotations[i % 4]
        })
      }
      grid.solution = {
        shape: "arrow-right",
        rotation: rotations[complexity % 4]
      }
      break
    }

    case "symmetry": {
      const sym = ["horizontal", "vertical", "diagonal"]
      for (let i = 0; i < complexity - 1; i++) {
        grid.display.push({
          shape: "heart",
          symmetry: sym[i % 3]
        })
      }
      grid.solution = {
        shape: "heart",
        symmetry: sym[complexity % 3]
      }
      break
    }

    case "sequence": {
      const seq = ["circle", "square", "triangle"]
      for (let i = 0; i < complexity - 1; i++) {
        grid.display.push({
          shape: seq[i % 3],
          size: "medium"
        })
      }
      grid.solution = {
        shape: seq[complexity % 3],
        size: "medium"
      }
      break
    }

    case "matrix": {
      const size = 3
      for (let i = 0; i < size; i++) {
        const row = []
        for (let j = 0; j < size; j++) {
          if (i === 2 && j === 2) {
            row.push(null)
          } else {
            row.push({
              shape: ["circle", "square", "triangle", "star"][(i * 3 + j) % 4],
              color: ["red", "blue", "green"][j % 3]
            })
          }
        }
        grid.display.push(row)
      }
      grid.solution = { shape: "star", color: "yellow" }
      break
    }
  }
  return grid
}

//////////////////////////////////////////////////////
// WRONG OPTIONS
//////////////////////////////////////////////////////

const generateWrongOption = (type) => {
  const wrong = {
    rotation: { shape: "arrow-right", rotation: 45 },
    symmetry: { shape: "heart", symmetry: "none" },
    sequence: { shape: "pentagon", size: "large" },
    matrix: { shape: "hexagon", color: "purple" }
  }
  return wrong[type] || { shape: "question" }
}