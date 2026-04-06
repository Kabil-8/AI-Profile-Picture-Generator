import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const GuestMode = ({ onClose }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 max-w-md mx-4"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-16 h-16 bg-[#D9E2FF] rounded-full mx-auto mb-4 flex items-center justify-center">
          <i className="fas fa-user text-[#414BEA] text-2xl"></i>
        </div>
        
        <h3 className="text-xl font-bold text-[#222222] text-center mb-2">
          Playing as Guest
        </h3>
        
        <p className="text-gray-600 text-center mb-6">
          Your progress will be saved locally. Sign up to:
        </p>
        
        <ul className="space-y-3 mb-6">
          {[
            'Sync progress across devices',
            'Compete on leaderboards',
            'Track your streaks online',
            'Challenge friends'
          ].map((benefit, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <i className="fas fa-check-circle text-[#414BEA] mr-2"></i>
              {benefit}
            </li>
          ))}
        </ul>
        
        <div className="space-y-3">
          <button
            onClick={() => {
              onClose()
              navigate('/login')
            }}
            className="w-full bg-[#414BEA] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#525CEB] transition"
          >
            Sign Up / Login
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Continue as Guest
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default GuestMode