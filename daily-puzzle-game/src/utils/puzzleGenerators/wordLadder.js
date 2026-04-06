// wordLadder.js
export const generateWordLadder = (seed, difficulty) => {
  // Word lists by difficulty
  const wordLists = {
    easy: {
      startWord: 'CAT',
      endWord: 'DOG',
      wordLength: 3,
      dictionary: ['CAT', 'COT', 'COG', 'DOG', 'CAG', 'DOT']
    },
    medium: {
      startWord: 'COLD',
      endWord: 'WARM',
      wordLength: 4,
      dictionary: ['COLD', 'CORD', 'CARD', 'WARD', 'WARM', 'CORM', 'WOLD', 'WORD']
    },
    hard: {
      startWord: 'BRAIN',
      endWord: 'LOGIC',
      wordLength: 5,
      dictionary: [
        'BRAIN', 'BRAIN', 'GRAIN', 'GAIN', 'LAIN', 
        'LAIC', 'LOGIC', 'BRAWN', 'BROWN', 'BROWN',
        'BROOK', 'CROOK', 'CLOOK', 'CLOCK', 'CLICK',
        'FLICK', 'FLACK', 'BLACK', 'BLACK'
      ]
    },
    expert: {
      startWord: 'LADDER',
      endWord: 'PUZZLE',
      wordLength: 6,
      dictionary: [
        'LADDER', 'LADDED', 'LADLED', 'LADLIE', 'LADLE',
        'PADLE', 'PADRE', 'PADRE', 'PARDIE', 'PARDEE',
        'PARDED', 'PARKED', 'PARKLE', 'PARKLE', 'PARKLE',
        'PARKLE', 'PARKLE', 'PARKLE', 'PUZZLE'
      ]
    }
  }

  // Select based on difficulty
  let config
  switch(difficulty) {
    case 'easy':
      config = wordLists.easy
      break
    case 'medium':
      config = wordLists.medium
      break
    case 'hard':
      config = wordLists.hard
      break
    default:
      config = wordLists.medium
  }
  
  // Use seed to maybe vary the words (optional)
  // For now, return fixed word lists
  
  return {
    startWord: config.startWord,
    endWord: config.endWord,
    wordLength: config.wordLength,
    dictionary: config.dictionary,
    hint: `Change one letter at a time to get from ${config.startWord} to ${config.endWord}`,
    rules: {
      exactOneLetterChange: true,
      mustBeInDictionary: true,
      caseSensitive: false
    }
  }
}

// Helper function to get random word from dictionary (if you want variety)
export const getRandomWordPair = (difficulty) => {
  const wordPairs = {
    easy: [
      { start: 'HOT', end: 'COLD' },
      { start: 'UP', end: 'DOWN' },
      { start: 'BIG', end: 'SMALL' },
      { start: 'FAST', end: 'SLOW' }
    ],
    medium: [
      { start: 'LIGHT', end: 'DARK' },
      { start: 'HAPPY', end: 'SAD' },
      { start: 'RICH', end: 'POOR' },
      { start: 'STRONG', end: 'WEAK' }
    ],
    hard: [
      { start: 'KNOWLEDGE', end: 'IGNORANCE' },
      { start: 'BEGINNING', end: 'ENDING' },
      { start: 'FRIENDSHIP', end: 'ENMITY' },
      { start: 'VICTORY', end: 'DEFEAT' }
    ]
  }
  
  const pairs = wordPairs[difficulty] || wordPairs.medium
  return pairs[Math.floor(Math.random() * pairs.length)]
}