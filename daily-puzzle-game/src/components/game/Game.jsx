import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  initializeDailyPuzzle, 
  updateSolution, 
  useHint, 
  hideHint, 
  validateAndSolve,
  submitScoreToBackend
} from '../../store/gameSlice'
import { addPoints, updateLastPlayed, addAchievement } from '../../store/userSlice'
import { saveGameState, loadGameState, queueOfflineAction } from '../../utils/indexedDB'
import { validatePuzzleSolution } from '../../utils/validators'
import { ACHIEVEMENT_TYPES } from '../../utils/constants'
import { useAuth } from '../../AuthContext'
import Confetti from 'react-confetti'
import toast from 'react-hot-toast'

// Regular imports
import PuzzleDisplay from './PuzzleDisplay'
import Timer from './Timer'
import HintSystem from './HintSystem'
import DailyProgress from './DailyProgress'

console.log('✅ Game components imported:', {
  PuzzleDisplay: !!PuzzleDisplay,
  Timer: !!Timer,
  HintSystem: !!HintSystem,
  DailyProgress: !!DailyProgress
})

const Game = () => {
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useAuth()
  const gameState = useSelector(state => state.game)
  
  // Get state from Redux
  const { 
    currentPuzzle, 
    userSolution, 
    isSolved, 
    hintsUsed, 
    maxHints, 
    score, 
    startTime,
    showHint,
    hintContent,
    difficulty
  } = gameState
  
  // 🔥 FIX: Derive puzzle type from currentPuzzle, NOT from Redux
  const derivedPuzzleType = currentPuzzle?.type
  
  const [showConfetti, setShowConfetti] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const initGame = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]
        console.log('📅 Initializing game for:', today)
        
        const savedState = await loadGameState(today)
        console.log('💾 Saved state:', savedState)
        
        if (savedState && !savedState.isSolved) {
          dispatch(loadSavedState(savedState))
        } else if (!savedState?.isSolved) {
          dispatch(initializeDailyPuzzle(today))
        }
      } catch (error) {
        console.error('❌ Error initializing game:', error)
        toast.error('Failed to load puzzle. Please refresh.')
      }
    }
    
    initGame()
  }, [dispatch])

  // 🔥 FIX: Log using derived type, not Redux puzzleType
  useEffect(() => {
    if (currentPuzzle) {
      console.log('🧩 Current puzzle:', { 
        type: derivedPuzzleType, 
        difficulty,
        hasPuzzle: !!currentPuzzle 
      })
    }
  }, [currentPuzzle, derivedPuzzleType, difficulty])

  useEffect(() => {
    if (isSolved) {
      setShowConfetti(true)
      setShowCelebration(true)
      
      const today = new Date().toISOString().split('T')[0]
      const timeTaken = Math.floor((Date.now() - startTime) / 1000)
      
      // 🔥 FIX: Save WITHOUT puzzleType (it's in currentPuzzle)
      saveGameState(today, {
        currentPuzzle,
        userSolution,
        isSolved: true,
        score,
        hintsUsed,
        solveTime: timeTaken
      })
      
      // Update Redux state
      dispatch(addPoints(score))
      dispatch(updateLastPlayed())
      
      // Check achievements
      if (hintsUsed === 0) {
        dispatch(addAchievement({
          type: ACHIEVEMENT_TYPES.PERFECT_SOLVE,
          name: 'Perfect Solver',
          description: 'Solved a puzzle without hints'
        }))
        toast.success('🏆 Achievement Unlocked: Perfect Solver!')
      }
      
      if (timeTaken < 60) {
        dispatch(addAchievement({
          type: ACHIEVEMENT_TYPES.SPEED_DEMON,
          name: 'Speed Demon',
          description: 'Solved a puzzle in under 60 seconds'
        }))
        toast.success('⚡ Achievement Unlocked: Speed Demon!')
      }
      
      // Submit to backend if authenticated
      if (isAuthenticated) {
        const scoreData = {
          puzzleId: today,
          // 🔥 FIX: Use derived type for backend
          puzzleType: derivedPuzzleType,
          score,
          timeTaken,
          hintsUsed,
          difficulty
        }
        
        if (navigator.onLine) {
          dispatch(submitScoreToBackend(scoreData))
            .unwrap()
            .then((response) => {
              if (response?.streak) {
                toast.success(`🔥 ${response.streak} day streak!`)
              }
              if (response?.achievements?.length > 0) {
                response.achievements.forEach(ach => {
                  toast.success(`🏆 New Achievement: ${ach.name}`)
                })
              }
            })
            .catch(() => {
              queueOfflineAction({
                action: '/scores/submit',
                data: scoreData
              })
              toast.success('Score saved offline. Will sync when online.')
            })
        } else {
          queueOfflineAction({
            action: '/scores/submit',
            data: scoreData
          })
          toast.success('Score saved offline. Will sync when online.')
        }
      }
      
      toast.success(`🎉 Puzzle Solved! You earned ${score} points!`)
      
      setTimeout(() => {
        setShowConfetti(false)
        setShowCelebration(false)
      }, 5000)
    }
  }, [isSolved, dispatch, score, hintsUsed, startTime, isAuthenticated, currentPuzzle, derivedPuzzleType, difficulty, userSolution])

  // 🔥 FIX: Use derived type for validation
  const handleSolve = (solution) => {
    const isValid = validatePuzzleSolution(currentPuzzle, solution, derivedPuzzleType)
    
    if (isValid) {
      dispatch(updateSolution(solution))
      dispatch(validateAndSolve(true))
    } else {
      toast.error('Incorrect solution. Try again!')
    }
  }

  const handleUseHint = () => {
    dispatch(useHint())
  }

  const handleHideHint = () => {
    dispatch(hideHint())
  }

  if (!currentPuzzle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#414BEA] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#222222]">Loading today's puzzle...</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen pt-20 pb-12 px-4"
    >
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} />}
      
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="w-12 h-12 bg-gradient-to-r from-[#414BEA] to-[#7752FE] rounded-xl flex items-center justify-center">
                <i className="fas fa-calendar-day text-white text-xl"></i>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#222222] font-poppins">
                  Daily Challenge
                </h2>
                <p className="text-gray-600">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                {/* 🔥 FIX: Use derived type for display */}
                <span className="px-3 py-1 bg-[#D9E2FF] text-[#414BEA] rounded-full text-sm font-semibold">
                  {derivedPuzzleType?.replace(/([A-Z])/g, ' $1').trim() || 'Loading...'}
                </span>
                <span className="px-3 py-1 bg-[#F6F5F5] text-[#3D3B40] rounded-full text-sm font-semibold">
                  {difficulty || 'Unknown'}
                </span>
              </div>
              <Timer startTime={startTime} isSolved={isSolved} />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              {/* 🔥 FIX: Use derived type for PuzzleDisplay */}
              <PuzzleDisplay 
                puzzle={currentPuzzle}
                type={derivedPuzzleType}
                onSolve={handleSolve}
                isSolved={isSolved}
                userSolution={userSolution}
              />
            </motion.div>
          </div>

          <div className="space-y-6">
            {!isSolved && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <HintSystem 
                  hintsUsed={hintsUsed}
                  maxHints={maxHints}
                  onUseHint={handleUseHint}
                  showHint={showHint}
                  hintContent={hintContent}
                  onHideHint={handleHideHint}
                />
              </motion.div>
            )}

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <DailyProgress 
                solved={isSolved}
                hintsUsed={hintsUsed}
                maxHints={maxHints}
                score={score}
              />
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
            >
              <div className="bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white rounded-2xl p-8 text-center shadow-2xl">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-3xl font-bold mb-2">Puzzle Solved!</h3>
                <p className="text-xl mb-2">You earned {score} points</p>
                <p className="text-sm opacity-90">Come back tomorrow for a new challenge</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default Game