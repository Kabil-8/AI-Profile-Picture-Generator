import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import { useStreak } from '../../hooks/useStreak'
import api from '../../services/api'

const StreakCounter = () => {
  const { streak, maxStreak, milestones, loading } = useStreak()
  const { isAuthenticated } = useSelector(state => state.user)
  const [milestoneData, setMilestoneData] = useState(null)

  useEffect(() => {
    if (isAuthenticated) {
      fetchMilestones()
    }
  }, [isAuthenticated, streak])

  const fetchMilestones = async () => {
    try {
      const response = await api.get('/streaks/milestones')
      setMilestoneData(response)
    } catch (error) {
      console.error('Error fetching milestones:', error)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
          <div className="h-2 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-2xl shadow-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#222222]">Current Streak</h3>
        <div className="flex items-center space-x-1 bg-[#D9E2FF] px-3 py-1 rounded-full">
          <i className="fas fa-fire text-[#F05537]"></i>
          <span className="font-bold text-[#222222]">{streak}</span>
        </div>
      </div>

      {milestoneData?.nextMilestone && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Next milestone: {milestoneData.nextMilestone} days</span>
            <span className="font-medium">{milestoneData.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${milestoneData.progress}%` }}
              className="bg-gradient-to-r from-[#414BEA] to-[#7752FE] h-2 rounded-full"
            />
          </div>
        </div>
      )}

      <div>
        <p className="text-sm text-gray-600 mb-2">Milestones achieved:</p>
        <div className="flex flex-wrap gap-2">
          {[7, 30, 100, 200, 365].map(days => (
            <div
              key={days}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                streak >= days
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {days}d {streak >= days && '✓'}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Best streak</span>
          <span className="font-bold text-[#414BEA]">{maxStreak} days</span>
        </div>
      </div>
    </motion.div>
  )
}

export default StreakCounter