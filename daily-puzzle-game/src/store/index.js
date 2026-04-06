import { configureStore } from '@reduxjs/toolkit'
import gameReducer from './gameSlice'
import userReducer from './userSlice'
import leaderboardReducer from './leaderboardSlice'

export const store = configureStore({
  reducer: {
    game: gameReducer,
    user: userReducer,
    leaderboard: leaderboardReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
})