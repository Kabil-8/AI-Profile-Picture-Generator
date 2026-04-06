import { prisma } from '../services/prisma.service.js'
import { updateStreak } from '../services/streak.service.js'
import dayjs from 'dayjs'

// Submit daily score from frontend
export const submitScore = async (req, res) => {
  try {
    const { 
      puzzleId, 
      puzzleType, 
      score, 
      timeTaken, 
      hintsUsed, 
      difficulty 
    } = req.body
    
    const userId = req.user.id
    const today = dayjs().startOf('day').toDate()

    // Validation
    if (!puzzleId || !puzzleType || !score) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      })
    }

    // Check if user already submitted today
    const existingScore = await prisma.dailyScore.findUnique({
      where: {
        userId_date: {
          userId,
          date: today
        }
      }
    })

    let dailyScore

    if (existingScore) {
      // Update if new score is better
      if (score > existingScore.score) {
        dailyScore = await prisma.dailyScore.update({
          where: { id: existingScore.id },
          data: {
            score,
            timeTaken,
            hintsUsed,
            puzzleType,
            difficulty
          }
        })
        
        // Update total points (difference)
        await prisma.user.update({
          where: { id: userId },
          data: {
            totalPoints: {
              increment: score - existingScore.score
            }
          }
        })
      } else {
        return res.status(200).json({
          success: true,
          message: 'Score not updated (existing score is better)',
          score: existingScore
        })
      }
    } else {
      // Create new score
      dailyScore = await prisma.dailyScore.create({
        data: {
          userId,
          puzzleId,
          puzzleType,
          date: today,
          score,
          timeTaken,
          hintsUsed,
          difficulty,
          solved: true
        }
      })

      // Update user's total points and last played
      await prisma.user.update({
        where: { id: userId },
        data: {
          totalPoints: { increment: score },
          lastPlayed: today
        }
      })

      // Update user stats
      await updateUserStats(userId, timeTaken, hintsUsed, puzzleType)
    }

    // Calculate and update streak
    const streak = await updateStreak(userId)

    // Check for achievements
    const achievements = await checkAchievements(userId)

    res.status(201).json({
      success: true,
      message: existingScore ? 'Score updated' : 'Score submitted',
      score: dailyScore,
      streak,
      achievements: achievements || []
    })

  } catch (error) {
    console.error('Submit score error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to submit score',
      message: error.message 
    })
  }
}

// Get user scores for frontend profile
export const getUserScores = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id
    const { limit = 30, offset = 0, from, to } = req.query

    const where = { userId }
    
    // Date range filter
    if (from || to) {
      where.date = {}
      if (from) where.date.gte = new Date(from)
      if (to) where.date.lte = new Date(to)
    }

    const scores = await prisma.dailyScore.findMany({
      where,
      orderBy: { date: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    })

    const total = await prisma.dailyScore.count({ where })

    // Calculate statistics
    const stats = {
      totalScore: scores.reduce((sum, s) => sum + s.score, 0),
      averageScore: scores.length ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length) : 0,
      bestScore: scores.length ? Math.max(...scores.map(s => s.score)) : 0,
      totalTime: scores.reduce((sum, s) => sum + s.timeTaken, 0),
      averageTime: scores.length ? Math.round(scores.reduce((sum, s) => sum + s.timeTaken, 0) / scores.length) : 0
    }

    res.status(200).json({
      success: true,
      scores,
      stats,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: offset + scores.length < total
      }
    })

  } catch (error) {
    console.error('Get user scores error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch scores',
      message: error.message 
    })
  }
}

// Get today's score for frontend
export const getTodayScore = async (req, res) => {
  try {
    const userId = req.user.id
    const today = dayjs().startOf('day').toDate()

    const score = await prisma.dailyScore.findUnique({
      where: {
        userId_date: {
          userId,
          date: today
        }
      }
    })

    res.status(200).json({
      success: true,
      score: score || null
    })

  } catch (error) {
    console.error('Get today score error:', error)
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch today\'s score',
      message: error.message 
    })
  }
}

// Helper functions
const updateUserStats = async (userId, timeTaken, hintsUsed, puzzleType) => {
  const stats = await prisma.userStats.findUnique({
    where: { userId }
  })

  const puzzlesSolved = stats.puzzlesSolved + 1
  const totalPlayTime = stats.totalPlayTime + timeTaken
  const avgSolveTime = (stats.avgSolveTime * stats.puzzlesSolved + timeTaken) / puzzlesSolved

  // Update puzzles by type
  const puzzlesByType = stats.puzzlesByType || {}
  puzzlesByType[puzzleType] = (puzzlesByType[puzzleType] || 0) + 1

  await prisma.userStats.update({
    where: { userId },
    data: {
      puzzlesSolved,
      totalPlayTime,
      avgSolveTime: Math.round(avgSolveTime * 10) / 10,
      hintsUsed: { increment: hintsUsed },
      puzzlesByType
    }
  })
}

const checkAchievements = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { 
      stats: true,
      achievements: true 
    }
  })

  const newAchievements = []
  const existingTypes = new Set(user.achievements.map(a => a.type))

  // Check streak achievements
  if (user.streakCount >= 7 && !existingTypes.has('streak_7')) {
    newAchievements.push({
      userId,
      type: 'streak_7',
      name: 'Week Warrior',
      description: 'Solved puzzles for 7 days in a row'
    })
  }
  
  if (user.streakCount >= 30 && !existingTypes.has('streak_30')) {
    newAchievements.push({
      userId,
      type: 'streak_30',
      name: 'Monthly Master',
      description: 'Solved puzzles for 30 days in a row'
    })
  }

  // Check puzzle count achievements
  if (user.stats.puzzlesSolved >= 50 && !existingTypes.has('puzzles_50')) {
    newAchievements.push({
      userId,
      type: 'puzzles_50',
      name: 'Puzzle Enthusiast',
      description: 'Solved 50 puzzles'
    })
  }

  // Save new achievements
  if (newAchievements.length > 0) {
    await prisma.achievement.createMany({
      data: newAchievements
    })
  }

  return newAchievements
}