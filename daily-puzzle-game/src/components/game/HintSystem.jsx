import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector } from 'react-redux'
import { PUZZLE_TYPES } from '../../utils/constants'

const HintSystem = ({ 
  hintsUsed = 0, 
  maxHints = 3, 
  onUseHint, 
  showHint = false, 
  hintContent = '', 
  onHideHint,
  puzzle = null,
  puzzleType = null,
  disabled = false
}) => {
  const [hintHistory, setHintHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [hintAnimation, setHintAnimation] = useState(false)
  const { isAuthenticated } = useSelector(state => state.user)
  
  const remainingHints = maxHints - hintsUsed
  const hintProgress = (hintsUsed / maxHints) * 100

  // Track hint usage history
  useEffect(() => {
    if (hintContent && !hintHistory.includes(hintContent)) {
      setHintHistory(prev => [...prev, hintContent])
    }
  }, [hintContent, hintHistory])

  // Trigger animation when hint is used
  useEffect(() => {
    if (showHint) {
      setHintAnimation(true)
      const timer = setTimeout(() => setHintAnimation(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [showHint])

  const getHintIcon = (index) => {
    if (index < hintsUsed) {
      return <i className="fas fa-lightbulb text-yellow-500"></i>
    }
    return <i className="far fa-lightbulb text-gray-300"></i>
  }

  const getHintMessage = (type) => {
    switch(type) {
      case PUZZLE_TYPES.NUMBER_MATRIX:
        return {
          default: "Look for patterns in rows and columns. Each number must appear exactly once in each row and column.",
          tip1: "Try to find cells where only one possible number fits.",
          tip2: "Check each row and column for missing numbers.",
          tip3: "Look for rows or columns with the most filled cells."
        }
      case PUZZLE_TYPES.PATTERN_MATCH:
        return {
          default: "Look for visual patterns like rotation, symmetry, or sequences.",
          tip1: "Check how the shapes change from left to right.",
          tip2: "Look at the relationship between the top and bottom rows.",
          tip3: "Consider both shape and orientation changes."
        }
      case PUZZLE_TYPES.SEQUENCE:
        return {
          default: "Find the mathematical rule that generates the sequence.",
          tip1: "Look at the differences between consecutive terms.",
          tip2: "Check if terms are related by multiplication.",
          tip3: "Consider if it's a special sequence like Fibonacci or prime numbers."
        }
      case PUZZLE_TYPES.DEDUCTION_GRID:
        return {
          default: "Use the clues to eliminate possibilities and find the unique solution.",
          tip1: "Start with the most specific clue first.",
          tip2: "Create a grid to track what you know about each person.",
          tip3: "Look for clues that give you direct matches."
        }
      case PUZZLE_TYPES.BINARY_LOGIC:
        return {
          default: "Work through the circuit gate by gate, tracking the output of each.",
          tip1: "Remember the truth tables for each gate type.",
          tip2: "Start with the first gate and work your way forward.",
          tip3: "Draw a small table for each input combination."
        }
      default:
        return {
          default: "Think carefully about the puzzle constraints.",
          tip1: "Try a different approach if you're stuck.",
          tip2: "Sometimes taking a break helps clear your mind.",
          tip3: "Consider what you haven't tried yet."
        }
    }
  }

  const messages = getHintMessage(puzzleType)
  const currentHint = hintContent || messages.default

  const handleUseHint = () => {
    if (remainingHints > 0 && !disabled && !showHint) {
      onUseHint()
    }
  }

  const handleShowHistory = () => {
    setShowHistory(!showHistory)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#414BEA] to-[#7752FE] p-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <i className="fas fa-lightbulb mr-2"></i>
          Hint System
          {!isAuthenticated && (
            <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full">
              Guest Mode
            </span>
          )}
        </h3>
      </div>

      {/* Main Content */}
      <div className="p-4">
        {/* Hint Indicators */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Hints Available</span>
            <span className="text-sm font-medium text-[#414BEA]">
              {remainingHints}/{maxHints}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 mb-3">
            {[...Array(maxHints)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8 }}
                animate={{ 
                  scale: i < hintsUsed ? [1, 1.2, 1] : 1,
                  opacity: i < hintsUsed ? 1 : 0.5
                }}
                transition={{ duration: 0.3 }}
                className={`flex-1 h-10 rounded-lg flex items-center justify-center ${
                  i < hintsUsed 
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {getHintIcon(i)}
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${hintProgress}%` }}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 h-1.5 rounded-full"
            />
          </div>
        </div>

        {/* Use Hint Button */}
        <motion.button
          whileHover={remainingHints > 0 && !disabled ? { scale: 1.02 } : {}}
          whileTap={remainingHints > 0 && !disabled ? { scale: 0.98 } : {}}
          onClick={handleUseHint}
          disabled={remainingHints === 0 || disabled || showHint}
          className={`w-full py-3 px-4 rounded-xl font-medium transition-all mb-4 flex items-center justify-center space-x-2 ${
            remainingHints > 0 && !disabled && !showHint
              ? 'bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          } ${hintAnimation ? 'hint-pulse' : ''}`}
        >
          <i className="fas fa-lightbulb"></i>
          <span>
            {showHint 
              ? 'Hint Displayed' 
              : remainingHints === 0 
                ? 'No Hints Left' 
                : `Use Hint (${remainingHints} left)`}
          </span>
        </motion.button>

        {/* Hint Display Area */}
        <AnimatePresence mode="wait">
          {showHint && (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="relative bg-gradient-to-br from-[#F8EDFF] to-[#D9E2FF] p-4 rounded-xl mb-4"
            >
              {/* Close Button */}
              <button
                onClick={onHideHint}
                className="absolute top-2 right-2 w-6 h-6 bg-white/50 rounded-full flex items-center justify-center text-gray-600 hover:bg-white/70 transition"
              >
                <i className="fas fa-times text-sm"></i>
              </button>

              {/* Hint Content */}
              <div className="pr-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white">
                      <i className="fas fa-lightbulb"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#222222] mb-1">
                      Hint {hintsUsed} of {maxHints}
                    </h4>
                    <p className="text-sm text-gray-700">
                      {currentHint}
                    </p>
                    
                    {/* Tip for next hint */}
                    {hintsUsed < maxHints && (
                      <p className="text-xs text-[#414BEA] mt-2 flex items-center">
                        <i className="fas fa-arrow-right mr-1"></i>
                        {messages[`tip${hintsUsed + 1}`] || "More hints available"}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
                <i className="fas fa-lightbulb text-6xl text-[#414BEA]"></i>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint History */}
        {hintHistory.length > 0 && (
          <div className="mt-4">
            <button
              onClick={handleShowHistory}
              className="flex items-center justify-between w-full text-sm text-gray-600 hover:text-[#414BEA] transition"
            >
              <span className="flex items-center">
                <i className="fas fa-history mr-2"></i>
                Hint History ({hintHistory.length})
              </span>
              <i className={`fas fa-chevron-${showHistory ? 'up' : 'down'} text-xs`}></i>
            </button>

            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 space-y-2 overflow-hidden"
                >
                  {hintHistory.map((hint, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-xs bg-gray-50 p-2 rounded-lg text-gray-600 border-l-2 border-[#414BEA]"
                    >
                      <span className="font-medium text-[#414BEA]">Hint {index + 1}:</span>{' '}
                      {hint}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Hint Tips */}
        {!showHint && remainingHints > 0 && (
          <div className="mt-4 p-3 bg-[#F6F5F5] rounded-lg">
            <h5 className="text-xs font-semibold text-gray-600 mb-2 flex items-center">
              <i className="fas fa-info-circle text-[#414BEA] mr-1"></i>
              Quick Tips:
            </h5>
            <ul className="space-y-1">
              <li className="text-xs text-gray-500 flex items-start">
                <span className="text-[#414BEA] mr-2">•</span>
                Using hints reduces your final score
              </li>
              <li className="text-xs text-gray-500 flex items-start">
                <span className="text-[#414BEA] mr-2">•</span>
                Each hint costs 100 points
              </li>
              <li className="text-xs text-gray-500 flex items-start">
                <span className="text-[#414BEA] mr-2">•</span>
                Save hints for when you're really stuck
              </li>
            </ul>
          </div>
        )}

        {/* Score Impact Warning */}
        {hintsUsed > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 text-center"
          >
            <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
              <i className="fas fa-exclamation-triangle mr-1"></i>
              Score penalty: -{hintsUsed * 100} points
            </span>
          </motion.div>
        )}
      </div>

      {/* CSS Animation */}
      <style>{`
        .hint-pulse {
          animation: hintPulse 1s ease-in-out;
        }
        
        @keyframes hintPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(65, 75, 234, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(65, 75, 234, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(65, 75, 234, 0);
          }
        }
      `}</style>
    </motion.div>
  )
}

export default HintSystem