import express from 'express'
import { 
  getDailyLeaderboard, 
  getAllTimeLeaderboard,
  getUserRank 
} from '../controllers/leaderboardController.js'
import { optionalAuth } from '../middleware/auth.js'

const router = express.Router()

// Public routes with optional auth
router.get('/daily', optionalAuth, getDailyLeaderboard)
router.get('/alltime', optionalAuth, getAllTimeLeaderboard)
router.get('/rank/:userId', optionalAuth, getUserRank)

export default router