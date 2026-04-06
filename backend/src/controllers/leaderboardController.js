import { prisma } from '../services/prisma.service.js'
import dayjs from 'dayjs'

// Get daily leaderboard for frontend
export const getDailyLeaderboard = async (req, res) => {
  try {
    const { date = dayjs().format('YYYY-MM-DD'), limit = 100 } = req.query
    
    const leaderboard = await prisma.dailyScore.findMany({
      where: {
        date: new Date(date)
      },
      orderBy: [
        { score: 'desc' },
        { timeTaken: 'asc' }
      ],
      take: parseInt(limit),
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            streakCount: true,
            totalPoints: true
          }
        }
      }
    })

    // Format for frontend
    const formatted = leaderboard.map((entry, index) => ({
      rank: index + 1,
      userId: entry.user.id,
      name: entry.user.name || entry.user.email.split('@')[0],
      score: entry.score,
      timeTaken: entry.timeTaken,
      hintsUsed: entry.hintsUsed,
      streak: entry.user.streakCount,
      totalPoints: entry.user.totalPoints,
      puzzleType: entry.puzzleType,
      difficulty: entry.difficulty
    }))

    // Get current user's rank if authenticated
    let userRank = null
    if (req.user) {
      const userScore = await prisma.dailyScore.findUnique({
        where: {
          userId_date: {
            userId: req.user.id,
            date: new Date(date)
          }
        }
      })

      if (userScore) {
        const higherScores = await prisma.dailyScore.count({
          where: {
            date: new Date(date),
            OR: [
              { score: { gt: userScore.score } },
              {
                score: userScore.score,
                timeTaken: { lt: userScore.timeTaken }
              }
            ]
          }
        })
        userRank = higherScores + 1
      }
    }

    res.status(200).json({
      success: true,
      date,
      leaderboard: formatted,
      totalParticipants: leaderboard.length,
      userRank
    })

  } catch (error) {
    console.error('Leaderboard error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch leaderboard',
      message: error.message 
    })
  }
}

// Get all-time leaderboard
export const getAllTimeLeaderboard = async (req, res) => {
  try {
    const { limit = 100 } = req.query

    const leaderboard = await prisma.user.findMany({
      where: {
        totalPoints: { gt: 0 }
      },
      orderBy: {
        totalPoints: 'desc'
      },
      take: parseInt(limit),
      select: {
        id: true,
        name: true,
        email: true,
        streakCount: true,
        totalPoints: true,
        stats: {
          select: {
            puzzlesSolved: true,
            avgSolveTime: true,
            maxStreak: true
          }
        }
      }
    })

    const formatted = leaderboard.map((user, index) => ({
      rank: index + 1,
      userId: user.id,
      name: user.name || user.email.split('@')[0],
      totalPoints: user.totalPoints,
      puzzlesSolved: user.stats?.puzzlesSolved || 0,
      currentStreak: user.streakCount,
      maxStreak: user.stats?.maxStreak || 0,
      avgSolveTime: user.stats?.avgSolveTime || 0
    }))

    const totalPlayers = await prisma.user.count({
      where: { totalPoints: { gt: 0 } }
    })

    res.status(200).json({
      success: true,
      leaderboard: formatted,
      totalPlayers
    })

  } catch (error) {
    console.error('All-time leaderboard error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch all-time leaderboard',
      message: error.message 
    })
  }
}

// Get user's rank
export const getUserRank = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id

    // Get user's total points
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { totalPoints: true }
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      })
    }

    // Count users with more points
    const rank = await prisma.user.count({
      where: {
        totalPoints: { gt: user.totalPoints }
      }
    }) + 1

    const totalUsers = await prisma.user.count({
      where: { totalPoints: { gt: 0 } }
    })

    res.status(200).json({
      success: true,
      rank,
      totalUsers,
      percentile: Math.round((totalUsers - rank + 1) / totalUsers * 100)
    })

  } catch (error) {
    console.error('Get user rank error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to get user rank'
    })
  }
}