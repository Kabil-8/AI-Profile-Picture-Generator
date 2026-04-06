import { prisma } from './prisma.service.js'
import dayjs from 'dayjs'

export const calculateStreak = async (userId) => {
  try {
    // Get all solved puzzles for this user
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

    if (scores.length === 0) {
      return 0
    }

    // Extract unique dates
    const uniqueDates = [...new Set(scores.map(s => 
      dayjs(s.date).format('YYYY-MM-DD')
    ))]
    
    // Sort dates descending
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

export const updateStreak = async (userId) => {
  try {
    const streak = await calculateStreak(userId)
    
    // Update user streak
    await prisma.user.update({
      where: { id: userId },
      data: { streakCount: streak }
    })

    // Update max streak if needed
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { stats: true }
    })

    if (streak > (user.stats?.maxStreak || 0)) {
      await prisma.userStats.update({
        where: { userId },
        data: { maxStreak: streak }
      })
    }

    return streak
  } catch (error) {
    console.error('Update streak error:', error)
    return 0
  }
}

export const getStreakHistory = async (userId, days = 365) => {
  try {
    const scores = await prisma.dailyScore.findMany({
      where: {
        userId,
        solved: true
      },
      orderBy: {
        date: 'desc'
      },
      take: days
    })

    // Format for heatmap
    const heatmap = scores.map(score => ({
      date: dayjs(score.date).format('YYYY-MM-DD'),
      count: 1,
      score: score.score
    }))

    return heatmap
  } catch (error) {
    console.error('Get streak history error:', error)
    return []
  }
}