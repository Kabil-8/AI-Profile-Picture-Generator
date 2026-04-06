import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { initializeDailyPuzzle, loadSavedState } from '../store/gameSlice'
import { loadGameState, saveGameState } from '../utils/indexedDB'

export const useGameState = () => {
  const dispatch = useDispatch()
  const gameState = useSelector(state => state.game)
  const user = useSelector(state => state.user.user)

  useEffect(() => {
    const loadState = async () => {
      const today = new Date().toISOString().split('T')[0]
      const savedState = await loadGameState(today)
      
      if (savedState && !savedState.isSolved) {
        dispatch(loadSavedState(savedState))
      } else if (!savedState?.isSolved) {
        dispatch(initializeDailyPuzzle(today))
      }
    }

    loadState()
  }, [dispatch])

  useEffect(() => {
    if (gameState.currentPuzzle && !gameState.isLoading) {
      const today = new Date().toISOString().split('T')[0]
      saveGameState(today, {
        puzzle: gameState.currentPuzzle,
        puzzleType: gameState.puzzleType,
        userSolution: gameState.userSolution,
        isSolved: gameState.isSolved,
        hintsUsed: gameState.hintsUsed,
        score: gameState.score,
        startTime: gameState.startTime
      })
    }
  }, [gameState])

  return gameState
}