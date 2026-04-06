import React from 'react'
import { motion } from 'framer-motion'

const AchievementBadge = ({ achievement, unlocked = false, size = 'md' }) => {
  const sizes = {
    sm: 'w-16 h-16 text-2xl',
    md: 'w-20 h-20 text-3xl',
    lg: 'w-24 h-24 text-4xl'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`relative ${sizes[size]} ${unlocked ? 'opacity-100' : 'opacity-30'} group`}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${
        unlocked 
          ? 'from-yellow-400 to-orange-500'
          : 'from-gray-300 to-gray-400'
      }`}>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition rounded-2xl"></div>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white drop-shadow-lg">
          {achievement.icon || '🏆'}
        </span>
      </div>

      {!unlocked && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-500 rounded-full border-2 border-white">
          <i className="fas fa-lock text-white text-[8px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
        </div>
      )}

      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition pointer-events-none">
        <div className="bg-[#222222] text-white text-xs rounded-lg py-1 px-2 whitespace-nowrap">
          <div className="font-semibold">{achievement.name}</div>
          <div className="text-gray-300 text-[10px]">{achievement.description}</div>
        </div>
      </div>
    </motion.div>
  )
}

export default AchievementBadge