import express from 'express'
import { 
  getStreak, 
  getStreakHistory, 
  getStreakMilestones 
} from '../controllers/streakController.js'
import { authenticateUser } from '../middleware/auth.js'

const router = express.Router()

// All streak routes require authentication
router.use(authenticateUser)

router.get('/', getStreak)
router.get('/history', getStreakHistory)
router.get('/milestones', getStreakMilestones)

export default router