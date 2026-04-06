import express from 'express'
import { 
  submitScore, 
  getUserScores, 
  getTodayScore 
} from '../controllers/scoreController.js'
import { authenticateUser } from '../middleware/auth.js'
import { body } from 'express-validator'
import { validate } from '../middleware/validation.js'

const router = express.Router()

// All score routes require authentication
router.use(authenticateUser)

router.post('/submit', [
  body('puzzleId').notEmpty(),
  body('puzzleType').isIn(['numberMatrix', 'patternMatch', 'sequence', 'deductionGrid', 'binaryLogic']),
  body('score').isInt({ min: 0, max: 2000 }),
  body('timeTaken').isInt({ min: 0, max: 3600 }),
  body('hintsUsed').isInt({ min: 0, max: 3 }),
  body('difficulty').isIn(['easy', 'medium', 'hard'])
], validate, submitScore)

router.get('/user', getUserScores)
router.get('/user/:userId', getUserScores)
router.get('/today', getTodayScore)

export default router