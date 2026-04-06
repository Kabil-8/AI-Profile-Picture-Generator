import express from 'express'
import { verifyToken, guestLogin, logout } from '../controllers/authController.js'
import { authenticateUser } from '../middleware/auth.js'
import { body } from 'express-validator'
import { validate } from '../middleware/validation.js'

const router = express.Router()

// Public routes
router.post('/verify', [
  body('token').notEmpty().withMessage('Token is required')
], validate, verifyToken)

router.post('/guest', guestLogin)

// Protected routes
router.post('/logout', authenticateUser, logout)

export default router