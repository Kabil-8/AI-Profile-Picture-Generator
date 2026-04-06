import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { generateDailyPuzzle } from '../utils/puzzleGenerators'
import { saveGameState, loadGameState } from '../utils/indexedDB'
import api from '../services/api'

export const submitScoreToBackend = createAsyncThunk(
  'game/submitScore',
  async (scoreData, { getState, rejectWithValue }) => {
    try {
      const { user } = getState().user
      if (!user) return null
      
      const response = await api.post('/scores/submit', scoreData)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  currentPuzzle: null,
  puzzleType: null,
  userSolution: null,
  isSolved: false,
  hintsUsed: 0,
  maxHints: 3,
  startTime: null,
  endTime: null,
  score: 0,
  difficulty: 'medium',
  dailySeed: null,
  isLoading: true,
  timeBonus: 0,
  showHint: false,
  hintContent: '',
  submitStatus: 'idle',
  submitError: null
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    initializeDailyPuzzle: (state, action) => {
      const date = action.payload || new Date().toISOString().split('T')[0]
      state.dailySeed = date
      const { puzzle, type, difficulty } = generateDailyPuzzle(date)
      state.currentPuzzle = puzzle
      state.puzzleType = type
      state.difficulty = difficulty
      state.startTime = Date.now()
      state.isLoading = false
      state.isSolved = false
      state.hintsUsed = 0
      state.score = 0
      state.submitStatus = 'idle'
    },
    updateSolution: (state, action) => {
      state.userSolution = action.payload
    },
    useHint: (state) => {
      if (state.hintsUsed < state.maxHints) {
        state.hintsUsed += 1
        state.hintContent = generateHint(state.currentPuzzle, state.puzzleType, state.hintsUsed)
        state.showHint = true
      }
    },
    hideHint: (state) => {
      state.showHint = false
    },
    validateAndSolve: (state, action) => {
      state.isSolved = action.payload
      if (action.payload) {
        state.endTime = Date.now()
        const timeTaken = (state.endTime - state.startTime) / 1000
        state.timeBonus = Math.max(0, 300 - timeTaken)
        state.score = 1000 - (state.hintsUsed * 100) + Math.floor(state.timeBonus)
      }
    },
    loadSavedState: (state, action) => {
      return { ...state, ...action.payload }
    },
    resetGame: (state) => {
      return { ...initialState, isLoading: false }
    },
    setSubmitStatus: (state, action) => {
      state.submitStatus = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitScoreToBackend.pending, (state) => {
        state.submitStatus = 'loading'
      })
      .addCase(submitScoreToBackend.fulfilled, (state) => {
        state.submitStatus = 'succeeded'
      })
      .addCase(submitScoreToBackend.rejected, (state, action) => {
        state.submitStatus = 'failed'
        state.submitError = action.payload
      })
  }
})

const generateHint = (puzzle, type, hintNumber) => {
  switch(type) {
    case 'numberMatrix':
      return `Hint ${hintNumber}: Check row ${Math.floor(Math.random() * puzzle.size) + 1}`
    case 'patternMatch':
      return `Hint ${hintNumber}: Look at the pattern in the top-left corner`
    case 'sequence':
      return `Hint ${hintNumber}: The difference between terms is increasing`
    default:
      return `Hint ${hintNumber}: Think logically about the constraints`
  }
}

export const { 
  initializeDailyPuzzle, 
  updateSolution, 
  useHint,
  hideHint,
  validateAndSolve,
  loadSavedState,
  resetGame,
  setSubmitStatus
} = gameSlice.actions
export default gameSlice.reducer