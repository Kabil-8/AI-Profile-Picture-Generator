import { verifyFirebaseToken } from '../services/firebase.service.js'
import { prisma } from '../services/prisma.service.js'
import { updateStreak } from '../services/streak.service.js'

// Verify token from frontend and create/update user
export const verifyToken = async (req, res) => {
  try {
    const { token } = req.body

    if (!token) {
      return res.status(400).json({
        success: false,
        error: 'Token is required'
      })
    }

    // Verify Firebase token
    const decoded = await verifyFirebaseToken(token)

    if (!decoded.success) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      })
    }

    // Find or create user in database
    let user = await prisma.user.findUnique({
      where: { providerId: decoded.uid },
      include: { stats: true }
    })

    if (!user) {
      // Create new user
      user = await prisma.user.create({
        data: {
          email: decoded.email,
          name: decoded.name,
          authProvider: 'firebase',
          providerId: decoded.uid,
          stats: {
            create: {
              puzzlesSolved: 0,
              avgSolveTime: 0,
              totalPlayTime: 0,
              maxStreak: 0,
              hintsUsed: 0
            }
          }
        },
        include: { stats: true }
      })

      console.log(`👤 New user created: ${user.email}`)
    } else {
      // Update last login
      user = await prisma.user.update({
        where: { id: user.id },
        data: { updatedAt: new Date() },
        include: { stats: true }
      })
    }

    // Calculate current streak
    const streak = await updateStreak(user.id)

    // Return user data for frontend
    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        streakCount: streak,
        totalPoints: user.totalPoints,
        lastPlayed: user.lastPlayed,
        stats: user.stats,
        createdAt: user.createdAt
      }
    })

  } catch (error) {
    console.error('Auth verification error:', error)
    res.status(500).json({
      success: false,
      error: 'Authentication failed',
      message: error.message
    })
  }
}

// Guest login - creates temporary session
export const guestLogin = async (req, res) => {
  try {
    const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    res.status(200).json({
      success: true,
      message: 'Guest login successful',
      guest: {
        id: guestId,
        name: 'Guest Player',
        isGuest: true
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Guest login failed'
    })
  }
}

// Logout
export const logout = async (req, res) => {
  try {
    // Client-side logout handled by Firebase
    res.status(200).json({
      success: true,
      message: 'Logout successful'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Logout failed'
    })
  }
}