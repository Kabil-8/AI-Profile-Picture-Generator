import { prisma } from '../services/prisma.service.js'

// Get user profile for frontend
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        stats: true,
        achievements: {
          orderBy: { unlockedAt: 'desc' }
        }
      }
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      })
    }

    // Get recent scores
    const recentScores = await prisma.dailyScore.findMany({
      where: { userId: user.id },
      orderBy: { date: 'desc' },
      take: 7
    })

    // Calculate statistics
    const statistics = {
      totalPuzzles: user.stats?.puzzlesSolved || 0,
      averageScore: recentScores.length 
        ? Math.round(recentScores.reduce((sum, s) => sum + s.score, 0) / recentScores.length)
        : 0,
      bestScore: Math.max(...recentScores.map(s => s.score), 0),
      totalPlayTime: user.stats?.totalPlayTime || 0,
      averageTime: user.stats?.avgSolveTime || 0,
      currentStreak: user.streakCount,
      maxStreak: user.stats?.maxStreak || 0,
      achievements: user.achievements.length
    }

    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        streakCount: user.streakCount,
        totalPoints: user.totalPoints,
        lastPlayed: user.lastPlayed,
        createdAt: user.createdAt,
        statistics,
        achievements: user.achievements,
        recentScores
      }
    })

  } catch (error) {
    console.error('Get user profile error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user profile'
    })
  }
}

// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id
    const { name } = req.body

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name },
      select: {
        id: true,
        name: true,
        email: true
      }
    })

    res.status(200).json({
      success: true,
      user: updatedUser,
      message: 'Profile updated successfully'
    })

  } catch (error) {
    console.error('Update user error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to update profile'
    })
  }
}

// Get user statistics
export const getUserStats = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id

    const stats = await prisma.userStats.findUnique({
      where: { userId }
    })

    // Get scores by puzzle type
    const scoresByType = await prisma.dailyScore.groupBy({
      by: ['puzzleType'],
      where: { userId },
      _count: true,
      _avg: {
        score: true,
        timeTaken: true
      }
    })

    res.status(200).json({
      success: true,
      stats: {
        ...stats,
        byType: scoresByType
      }
    })

  } catch (error) {
    console.error('Get user stats error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics'
    })
  }
}