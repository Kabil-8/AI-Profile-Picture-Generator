import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { getAllProgress } from '../utils/indexedDB'
import { calculateCurrentStreak, calculateMaxStreak, getStreakMilestones } from '../utils/streakCalculator'
import api from '../services/api'

export const useStreak = () => {
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [milestones, setMilestones] = useState({})
  const [loading, setLoading] = useState(true)
  const { user, isAuthenticated } = useSelector(state => state.user)

  useEffect(() => {
    const loadStreakData = async () => {
      try {
        if (isAuthenticated && user) {
          // Fetch from backend
          const response = await api.get('/streaks')
          setStreak(response.currentStreak)
          
          const milestoneData = getStreakMilestones(response.currentStreak)
          setMilestones(milestoneData)
        } else {
          // Calculate from local storage
          const progress = await getAllProgress()
          const solvedDates = progress
            .filter(p => p.isSolved)
            .map(p => p.date)
          
          const current = calculateCurrentStreak(solvedDates)
          const max = calculateMaxStreak(solvedDates)
          const milestoneData = getStreakMilestones(current)
          
          setStreak(current)
          setMaxStreak(max)
          setMilestones(milestoneData)
        }
      } catch (error) {
        console.error('Error loading streak:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStreakData()
  }, [isAuthenticated, user])

  return { streak, maxStreak, milestones, loading }
}