import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/api'
import dayjs from 'dayjs'

export const fetchDailyLeaderboard = createAsyncThunk(
  'leaderboard/fetchDaily',
  async ({ date = dayjs().format('YYYY-MM-DD'), limit = 100 } = {}) => {
    const response = await api.get('/leaderboard/daily', {
      params: { date, limit }
    })
    return response
  }
)

export const fetchAllTimeLeaderboard = createAsyncThunk(
  'leaderboard/fetchAllTime',
  async (limit = 100) => {
    const response = await api.get('/leaderboard/alltime', {
      params: { limit }
    })
    return response
  }
)

export const fetchUserRank = createAsyncThunk(
  'leaderboard/fetchUserRank',
  async (userId) => {
    const response = await api.get(`/leaderboard/rank/${userId}`)
    return response
  }
)

const initialState = {
  daily: [],
  allTime: [],
  loading: false,
  error: null,
  userRank: null,
  totalParticipants: 0,
  lastUpdated: null
}

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState,
  reducers: {
    clearLeaderboard: (state) => {
      state.daily = []
      state.allTime = []
      state.userRank = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Daily Leaderboard
      .addCase(fetchDailyLeaderboard.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDailyLeaderboard.fulfilled, (state, action) => {
        state.loading = false
        state.daily = action.payload.leaderboard
        state.userRank = action.payload.userRank
        state.totalParticipants = action.payload.totalParticipants
        state.lastUpdated = new Date().toISOString()
      })
      .addCase(fetchDailyLeaderboard.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      
      // All Time Leaderboard
      .addCase(fetchAllTimeLeaderboard.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllTimeLeaderboard.fulfilled, (state, action) => {
        state.loading = false
        state.allTime = action.payload.leaderboard
      })
      .addCase(fetchAllTimeLeaderboard.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      
      // User Rank
      .addCase(fetchUserRank.fulfilled, (state, action) => {
        state.userRank = action.payload
      })
  }
})

export const { clearLeaderboard } = leaderboardSlice.actions
export default leaderboardSlice.reducer