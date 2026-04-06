// src/components/game/Timer.jsx
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Timer = ({ startTime, isSolved }) => {
  const [time, setTime] = useState(0)

  useEffect(() => {
    let interval
    if (startTime && !isSolved) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000)
        setTime(elapsed)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [startTime, isSolved])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <motion.div className="flex items-center space-x-2">
      <i className="far fa-clock text-gray-500"></i>
      <span className="font-mono text-xl font-bold text-[#414BEA]">
        {formatTime(time)}
      </span>
    </motion.div>
  )
}

export default Timer