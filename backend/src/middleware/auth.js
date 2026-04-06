// src/middleware/auth.js
import { verifyFirebaseToken } from '../services/firebase.service.js'
import { prisma } from '../services/prisma.service.js'

export const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false,
        error: 'Unauthorized',
        message: 'No token provided' 
      })
    }

    const token = authHeader.split('Bearer ')[1]
    
    // Verify Firebase token (REAL verification)
    const decoded = await verifyFirebaseToken(token)
    
    if (!decoded.success) {
      return res.status(401).json({ 
        success: false,
        error: 'Unauthorized',
        message: 'Invalid token' 
      })
    }

    // Get or create user from database
    let user = await prisma.user.findUnique({
      where: { providerId: decoded.uid }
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
            create: {}
          }
        }
      })
      console.log('👤 New user created:', decoded.email)
    }

    req.user = user
    next()
  } catch (error) {
    console.error('❌ Auth middleware error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Authentication failed'
    })
  }
}

export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split('Bearer ')[1]
      const decoded = await verifyFirebaseToken(token)
      
      if (decoded.success) {
        const user = await prisma.user.findUnique({
          where: { providerId: decoded.uid }
        })
        
        if (user) {
          req.user = user
        }
      }
    }
    next()
  } catch (error) {
    // Continue as guest
    next()
  }
}