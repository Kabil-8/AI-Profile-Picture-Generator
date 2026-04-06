// src/controllers/streakController.js
import { prisma } from '../services/prisma.service.js'
import dayjs from 'dayjs'

// Helper function to calculate streak
const calculateStreak = async (userId) => {
  try {
    const scores = await prisma.dailyScore.findMany({
      where: {
        userId,
        solved: true
      },
      orderBy: {
        date: 'desc'
      },
      select: {
        date: true
      }
    })

    if (scores.length === 0) return 0

    // Get unique dates
    const uniqueDates = [...new Set(scores.map(s => 
      dayjs(s.date).format('YYYY-MM-DD')
    ))]
    
    uniqueDates.sort((a, b) => dayjs(b).diff(dayjs(a)))

    let streak = 1
    let expectedDate = dayjs(uniqueDates[0]).subtract(1, 'day')

    for (let i = 1; i < uniqueDates.length; i++) {
      const currentDate = dayjs(uniqueDates[i])
      
      if (currentDate.isSame(expectedDate, 'day')) {
        streak++
        expectedDate = expectedDate.subtract(1, 'day')
      } else {
        break
      }
    }

    // Check if last solved is today
    const today = dayjs().format('YYYY-MM-DD')
    if (uniqueDates[0] !== today) {
      return 0
    }

    return streak
  } catch (error) {
    console.error('Streak calculation error:', error)
    return 0
  }
}

// Get current streak
export const getStreak = async (req, res) => {
  try {
    const userId = req.user.id
    
    const streak = await calculateStreak(userId)
    
    // Get max streak from stats
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { stats: true }
    })

    res.status(200).json({
      success: true,
      currentStreak: streak,
      maxStreak: user?.stats?.maxStreak || 0
    })

  } catch (error) {
    console.error('Get streak error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch streak'
    })
  }
}

// Get streak history for heatmap
export const getStreakHistory = async (req, res) => {
  try {
    const userId = req.user.id
    const { year = new Date().getFullYear() } = req.query

    const startDate = new Date(year, 0, 1)
    const endDate = new Date(year, 11, 31, 23, 59, 59)

    const scores = await prisma.dailyScore.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate
        },
        solved: true
      },
      orderBy: {
        date: 'asc'
      },
      select: {
        date: true,
        score: true
      }
    })

    const heatmap = scores.map(score => ({
      date: dayjs(score.date).format('YYYY-MM-DD'),
      count: 1,
      score: score.score
    }))

    res.status(200).json({
      success: true,
      year,
      heatmap,
      totalDays: heatmap.length
    })

  } catch (error) {
    console.error('Get streak history error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch streak history'
    })
  }
}

// Get streak milestones
export const getStreakMilestones = async (req, res) => {
  try {
    const userId = req.user.id

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { stats: true }
    })

    const currentStreak = await calculateStreak(userId)

    const milestones = [
      { days: 7, achieved: currentStreak >= 7, name: 'Week Warrior' },
      { days: 30, achieved: currentStreak >= 30, name: 'Monthly Master' },
      { days: 100, achieved: currentStreak >= 100, name: 'Century Club' },
      { days: 200, achieved: currentStreak >= 200, name: 'Legend Status' },
      { days: 365, achieved: currentStreak >= 365, name: 'Year King' }
    ]

    const nextMilestone = milestones.find(m => !m.achieved)

    res.status(200).json({
      success: true,
      currentStreak,
      maxStreak: user?.stats?.maxStreak || 0,
      milestones,
      nextMilestone: nextMilestone?.days || null,
      progress: nextMilestone 
        ? Math.floor((currentStreak / nextMilestone.days) * 100)
        : 100
    })

  } catch (error) {
    console.error('Get streak milestones error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch streak milestones'
    })
  }
}