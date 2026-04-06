import express from 'express'
import { 
  getUserProfile, 
  updateUserProfile, 
  getUserStats 
} from '../controllers/userController.js'
import { authenticateUser } from '../middleware/auth.js'
import { body } from 'express-validator'
import { validate } from '../middleware/validation.js'

const router = express.Router()

// All user routes require authentication
router.use(authenticateUser)

router.get('/profile', getUserProfile)
router.get('/profile/:userId', getUserProfile)
router.put('/profile', [
  body('name').optional().isLength({ min: 2, max: 50 })
], validate, updateUserProfile)
router.get('/stats', getUserStats)
router.get('/stats/:userId', getUserStats)

export default router