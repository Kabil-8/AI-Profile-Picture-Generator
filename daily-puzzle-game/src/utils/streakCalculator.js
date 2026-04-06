import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'

dayjs.extend(isBetween)

export const calculateCurrentStreak = (solvedDates) => {
  if (!solvedDates || solvedDates.length === 0) return 0
  
  // Sort dates in descending order
  const sorted = [...solvedDates]
    .map(date => dayjs(date).format('YYYY-MM-DD'))
    .sort((a, b) => dayjs(b).diff(dayjs(a)))
  
  let streak = 1
  let expectedDate = dayjs(sorted[0]).subtract(1, 'day')
  
  for (let i = 1; i < sorted.length; i++) {
    const currentDate = dayjs(sorted[i])
    
    if (currentDate.isSame(expectedDate, 'day')) {
      streak++
      expectedDate = expectedDate.subtract(1, 'day')
    } else {
      break
    }
  }
  
  // Check if last solved is today or yesterday
  const today = dayjs().format('YYYY-MM-DD')
  const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD')
  
  if (sorted[0] !== today && sorted[0] !== yesterday) {
    return 0 // Streak broken if last solve was more than 1 day ago
  }
  
  return streak
}

export const calculateMaxStreak = (solvedDates) => {
  if (!solvedDates || solvedDates.length === 0) return 0
  
  const sorted = [...solvedDates]
    .map(d => dayjs(d).format('YYYY-MM-DD'))
    .sort()
  
  let maxStreak = 1
  let currentStreak = 1
  
  for (let i = 1; i < sorted.length; i++) {
    const prev = dayjs(sorted[i - 1])
    const curr = dayjs(sorted[i])
    
    if (curr.diff(prev, 'day') === 1) {
      currentStreak++
      maxStreak = Math.max(maxStreak, currentStreak)
    } else if (curr.diff(prev, 'day') > 1) {
      currentStreak = 1
    }
    // If same day, continue current streak
  }
  
  return maxStreak
}

export const getStreakMilestones = (streak) => {
  const milestones = [7, 30, 100, 200, 365]
  const achieved = milestones.filter(m => streak >= m)
  const next = milestones.find(m => m > streak)
  
  const milestoneNames = {
    7: 'Week Warrior',
    30: 'Monthly Master',
    100: 'Century Club',
    200: 'Legend Status',
    365: 'Year King'
  }
  
  return {
    achieved: achieved.map(days => ({
      days,
      name: milestoneNames[days]
    })),
    next: next ? {
      days: next,
      name: milestoneNames[next],
      remaining: next - streak
    } : null,
    progress: next ? Math.floor((streak / next) * 100) : 100
  }
}

export const getStreakLevel = (streak) => {
  if (streak >= 365) return { level: 'Legend', color: 'from-purple-600 to-pink-600' }
  if (streak >= 200) return { level: 'Elite', color: 'from-indigo-600 to-purple-600' }
  if (streak >= 100) return { level: 'Master', color: 'from-blue-600 to-indigo-600' }
  if (streak >= 50) return { level: 'Expert', color: 'from-green-600 to-blue-600' }
  if (streak >= 30) return { level: 'Advanced', color: 'from-yellow-600 to-green-600' }
  if (streak >= 7) return { level: 'Intermediate', color: 'from-orange-600 to-yellow-600' }
  return { level: 'Beginner', color: 'from-gray-600 to-gray-400' }
}

export const getStreakReward = (streak) => {
  const rewards = {
    7: { points: 500, badge: '🔥 Week Warrior' },
    30: { points: 2000, badge: '🌙 Monthly Master' },
    100: { points: 5000, badge: '🏆 Century Club' },
    200: { points: 10000, badge: '⭐ Legend Status' },
    365: { points: 25000, badge: '👑 Year King' }
  }
  
  const achieved = Object.entries(rewards)
    .filter(([days]) => streak >= parseInt(days))
    .map(([days, reward]) => ({ days: parseInt(days), ...reward }))
  
  const next = Object.entries(rewards)
    .find(([days]) => streak < parseInt(days))
  
  return {
    achieved,
    next: next ? { days: parseInt(next[0]), ...next[1] } : null
  }
}

export const formatStreakMessage = (streak) => {
  if (streak === 0) return "Start your streak today!"
  if (streak === 1) return "1 day streak! Keep going!"
  if (streak < 7) return `${streak} day streak! Almost a week!`
  if (streak === 7) return "🎉 One week streak! Amazing!"
  if (streak < 30) return `${streak} day streak! On fire!`
  if (streak === 30) return "🌟 30 days! You're a master!"
  if (streak < 100) return `${streak} day streak! Unstoppable!`
  if (streak === 100) return "🏆 100 days! Legendary!"
  return `${streak} day streak! You're a legend!`
}