import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import api from '../../services/api'

const StreakMilestones = () => {
  const [milestones, setMilestones] = useState([])
  const [currentStreak, setCurrentStreak] = useState(0)
  const { isAuthenticated } = useSelector(state => state.user)

  useEffect(() => {
    if (isAuthenticated) {
      fetchMilestones()
    }
  }, [isAuthenticated])

  const fetchMilestones = async () => {
    try {
      const response = await api.get('/streaks/milestones')
      setCurrentStreak(response.currentStreak)
      setMilestones(response.milestones)
    } catch (error) {
      console.error('Error fetching milestones:', error)
    }
  }

  const milestoneList = [
    { days: 7, icon: '🔥', name: 'Week Warrior', color: 'from-orange-400 to-red-500' },
    { days: 30, icon: '🌙', name: 'Monthly Master', color: 'from-blue-400 to-indigo-500' },
    { days: 100, icon: '🏆', name: 'Century Club', color: 'from-yellow-400 to-amber-500' },
    { days: 200, icon: '⭐', name: 'Legend Status', color: 'from-purple-400 to-pink-500' },
    { days: 365, icon: '👑', name: 'Year King', color: 'from-emerald-400 to-teal-500' }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-lg font-semibold text-[#222222] mb-4">
        Streak Milestones
      </h3>

      <div className="space-y-4">
        {milestoneList.map((milestone, index) => {
          const achieved = milestones.find(m => m.days === milestone.days)?.achieved || false
          const progress = achieved ? 100 : Math.min((currentStreak / milestone.days) * 100, 100)

          return (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-4 rounded-xl border-2 transition ${
                achieved 
                  ? `bg-gradient-to-r ${milestone.color} border-transparent` 
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{milestone.icon}</span>
                  <div>
                    <h4 className={`font-semibold ${achieved ? 'text-white' : 'text-[#222222]'}`}>
                      {milestone.name}
                    </h4>
                    <p className={`text-sm ${achieved ? 'text-white/90' : 'text-gray-500'}`}>
                      {milestone.days} days
                    </p>
                  </div>
                </div>
                {achieved && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-white text-sm">
                    Achieved!
                  </span>
                )}
              </div>

              {!achieved && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-medium">{Math.floor(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="bg-gradient-to-r from-[#414BEA] to-[#7752FE] h-2 rounded-full"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default StreakMilestones