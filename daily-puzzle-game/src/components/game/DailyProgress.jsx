// src/components/game/DailyProgress.jsx
import React from 'react'
import { motion } from 'framer-motion'

const DailyProgress = ({ solved, hintsUsed, maxHints, score }) => {
  const hintPercentage = (hintsUsed / maxHints) * 100

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-lg font-semibold text-[#222222] mb-4">
        Today's Progress
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Status</span>
          <span className={`font-semibold ${solved ? 'text-green-600' : 'text-[#414BEA]'}`}>
            {solved ? 'Completed' : 'In Progress'}
          </span>
        </div>

        {solved && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center py-3 bg-gradient-to-r from-[#414BEA] to-[#7752FE] rounded-lg"
          >
            <span className="text-2xl font-bold text-white">{score}</span>
            <span className="text-white text-sm ml-2">points</span>
          </motion.div>
        )}

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-600">Hints Used</span>
            <span className="text-sm font-medium">{hintsUsed}/{maxHints}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${hintPercentage}%` }}
              className="bg-yellow-500 h-2 rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyProgress