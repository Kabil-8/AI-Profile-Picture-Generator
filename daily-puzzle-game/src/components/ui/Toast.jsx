import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Toast = ({ message, type = 'info', isVisible, onClose }) => {
  const types = {
    success: {
      bg: 'bg-green-500',
      icon: 'fa-check-circle'
    },
    error: {
      bg: 'bg-[#F05537]',
      icon: 'fa-exclamation-circle'
    },
    warning: {
      bg: 'bg-yellow-500',
      icon: 'fa-exclamation-triangle'
    },
    info: {
      bg: 'bg-[#414BEA]',
      icon: 'fa-info-circle'
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={`fixed top-20 right-4 ${types[type].bg} text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-3 z-50`}
        >
          <i className={`fas ${types[type].icon} text-xl`}></i>
          <p className="text-sm font-medium">{message}</p>
          <button onClick={onClose} className="ml-4 hover:text-gray-200">
            <i className="fas fa-times"></i>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast