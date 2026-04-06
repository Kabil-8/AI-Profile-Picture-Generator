import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/api'

export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const response = await api.get('/users/profile')
      return response.user
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/profile', profileData)
      return response.user
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  user: null,
  isAuthenticated: false,
  streakCount: 0,
  totalPoints: 0,
  lastPlayed: null,
  achievements: [],
  stats: {
    puzzlesSolved: 0,
    avgSolveTime: 0,
    maxStreak: 0,
    hintsUsed: 0
  },
  loading: false,
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.streakCount = action.payload.streakCount || 0
      state.totalPoints = action.payload.totalPoints || 0
      state.stats = action.payload.stats || state.stats
    },
    clearUser: (state) => {
      return initialState
    },
    updateStreak: (state, action) => {
      state.streakCount = action.payload
    },
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload }
    },
    addPoints: (state, action) => {
      state.totalPoints += action.payload
    },
    addAchievement: (state, action) => {
      if (!state.achievements.some(a => a.type === action.payload.type)) {
        state.achievements.push(action.payload)
      }
    },
    updateLastPlayed: (state) => {
      state.lastPlayed = new Date().toISOString()
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.streakCount = action.payload.streakCount
        state.totalPoints = action.payload.totalPoints
        state.stats = action.payload.statistics
        state.achievements = action.payload.achievements
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.user = { ...state.user, ...action.payload }
      })
  }
})

export const { 
  setUser, 
  clearUser, 
  updateStreak, 
  updateStats, 
  addPoints, 
  addAchievement,
  updateLastPlayed 
} = userSlice.actions
export default userSlice.reducer