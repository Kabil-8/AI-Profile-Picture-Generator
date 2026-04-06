import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { validatePuzzleSolution } from '../../utils/validators'

const SolutionValidator = ({ puzzle, type, solution, onValidated }) => {
  const [isValid, setIsValid] = useState(null)
  const [errors, setErrors] = useState([])
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (solution) {
      const validation = validatePuzzleSolution(puzzle, solution, type)
      setIsValid(validation.isValid)
      setErrors(validation.errors || [])
      onValidated?.(validation)
    }
  }, [solution, puzzle, type, onValidated])

  const getValidationMessage = () => {
    if (isValid === null) return null
    if (isValid) {
      return {
        icon: '✅',
        message: 'Solution is valid!',
        color: 'text-green-600',
        bg: 'bg-green-50'
      }
    }
    return {
      icon: '❌',
      message: 'Solution contains errors',
      color: 'text-red-600',
      bg: 'bg-red-50'
    }
  }

  const validationInfo = getValidationMessage()

  if (!validationInfo) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-4 p-4 rounded-lg ${validationInfo.bg}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span>{validationInfo.icon}</span>
          <span className={`font-medium ${validationInfo.color}`}>
            {validationInfo.message}
          </span>
        </div>
        
        {errors.length > 0 && (
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDetails && errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-2"
          >
            {errors.map((error, index) => (
              <div key={index} className="text-sm text-red-600 flex items-start space-x-2">
                <i className="fas fa-exclamation-circle mt-0.5"></i>
                <span>{error}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {type === 'numberMatrix' && isValid && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-3 text-center"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">
            <i className="fas fa-check-circle mr-1"></i>
            All rows and columns are valid
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}

export default SolutionValidator