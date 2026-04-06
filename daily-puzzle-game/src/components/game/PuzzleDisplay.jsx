import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PuzzleDisplay = ({ puzzle, type, onSolve, isSolved, userSolution }) => {
  // ================= SAFE VALUE RENDERER =================
  const renderValue = (val) => {
    if (val == null) return ''

    if (typeof val === 'object') {
      return (
        <div className="flex flex-col items-center justify-center space-y-0.5">
          {val.shape && (
            <span className="text-xs font-medium text-gray-600">{val.shape}</span>
          )}
          {val.color && (
            <span 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: val.color }}
            />
          )}
          {val.rotation !== undefined && (
            <span className="text-xs text-gray-500">{val.rotation}°</span>
          )}
          {val.symmetry && (
            <span className="text-xs text-gray-500">{val.symmetry}</span>
          )}
        </div>
      )
    }

    return val
  }

  // ================= STATE =================
  const [currentSolution, setCurrentSolution] = useState(userSolution || {})
  const [showSuccess, setShowSuccess] = useState(false)
  const [currentGuess, setCurrentGuess] = useState('')
  const [attempts, setAttempts] = useState([])
  const [message, setMessage] = useState('')
  const [patternSelected, setPatternSelected] = useState(null)
  const [seqSelected, setSeqSelected] = useState(null)
  const [deductionGridState, setDeductionGridState] = useState({})
  const [selectedSymmetry, setSelectedSymmetry] = useState(null)
  const [hoveredCell, setHoveredCell] = useState(null)

  // ================= EFFECTS =================
  useEffect(() => {
    if (userSolution) setCurrentSolution(userSolution)
  }, [userSolution])

  useEffect(() => {
    if (isSolved) {
      setShowSuccess(true)
      const t = setTimeout(() => setShowSuccess(false), 2500)
      return () => clearTimeout(t)
    }
  }, [isSolved])

  // ================= TYPE NORMALIZER =================
  const normalizePuzzleType = (inputType) => {
    const map = {
      word: 'wordLadder',
      matrix: 'numberMatrix',
      pattern: 'patternMatch',
      sequence: 'sequence',
      deduction: 'deductionGrid',
      binary: 'binaryLogic',
      symmetry: 'symmetryCRT'
    }
    return map[inputType?.toLowerCase()] || inputType
  }

  const normalizedType = normalizePuzzleType(type)

  // ================= GAME CONFIGURATIONS =================
  const gameConfig = {
    wordLadder: {
      icon: 'fa-link',
      gradient: 'from-emerald-400 to-teal-500',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      description: 'Change one letter at a time'
    },
    numberMatrix: {
      icon: 'fa-table',
      gradient: 'from-blue-400 to-indigo-500',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      description: 'Fill in the missing numbers'
    },
    patternMatch: {
      icon: 'fa-shapes',
      gradient: 'from-purple-400 to-pink-500',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      description: 'Find the matching pattern'
    },
    sequence: {
      icon: 'fa-chart-line',
      gradient: 'from-green-400 to-emerald-500',
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-700',
      description: 'Complete the sequence'
    },
    deductionGrid: {
      icon: 'fa-brain',
      gradient: 'from-orange-400 to-red-500',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-700',
      description: 'Use logic to solve'
    },
    binaryLogic: {
      icon: 'fa-microchip',
      gradient: 'from-cyan-400 to-blue-500',
      bg: 'bg-cyan-50',
      border: 'border-cyan-200',
      text: 'text-cyan-700',
      description: 'Evaluate the logic gates'
    },
    symmetryCRT: {
      icon: 'fa-rotate',
      gradient: 'from-pink-400 to-rose-500',
      bg: 'bg-pink-50',
      border: 'border-pink-200',
      text: 'text-pink-700',
      description: 'Apply the correct transformation'
    }
  }

  const config = gameConfig[normalizedType] || gameConfig.numberMatrix

  // ================= WORD LADDER =================
  const renderWordLadder = () => {
    if (!puzzle) return null
    const { startWord, endWord, wordLength, dictionary } = puzzle

    const diffCount = (a, b) =>
      a.split('').filter((c, i) => c !== b[i]).length

    const handleGuess = () => {
      const word = currentGuess.toLowerCase()

      if (word.length !== wordLength) {
        setMessage(`Must be ${wordLength} letters`)
        return
      }

      if (!dictionary?.includes(word)) {
        setMessage('Not in dictionary')
        return
      }

      const last = attempts.length ? attempts[attempts.length - 1] : startWord
      if (diffCount(last, word) !== 1) {
        setMessage('Change exactly one letter')
        return
      }

      const next = [...attempts, word]
      setAttempts(next)
      setCurrentGuess('')
      setMessage('')

      if (word === endWord) onSolve(next)
    }

    return (
      <div className="space-y-5">
        {/* Start & End Display */}
        <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Start</div>
            <div className="text-2xl font-bold text-emerald-600">{startWord}</div>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <i className="fas fa-arrow-right text-emerald-500"></i>
            </div>
            <div className="text-xs text-gray-400 mt-1">{wordLength} letters</div>
          </div>
          
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Target</div>
            <div className="text-2xl font-bold text-emerald-600">{endWord}</div>
          </div>
        </div>

        {/* Attempts Timeline */}
        {attempts.length > 0 && (
          <div className="bg-emerald-50 p-3 rounded-xl">
            <p className="text-xs text-emerald-700 mb-2">Your path:</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-white text-emerald-700 rounded-full text-sm font-medium shadow-sm">
                {startWord}
              </span>
              {attempts.map((word, i) => (
                <React.Fragment key={i}>
                  <i className="fas fa-chevron-right text-emerald-300 text-xs"></i>
                  <span className="px-3 py-1 bg-white text-emerald-700 rounded-full text-sm font-medium shadow-sm">
                    {word}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="space-y-3">
          <div className="relative">
            <input
              value={currentGuess}
              maxLength={wordLength}
              onChange={(e) => setCurrentGuess(e.target.value)}
              placeholder={`Enter a ${wordLength}-letter word...`}
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-lg font-medium transition-colors"
              onKeyPress={(e) => e.key === 'Enter' && handleGuess()}
            />
            <button
              onClick={handleGuess}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1.5 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
            >
              Guess
            </button>
          </div>

          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2"
              >
                <i className="fas fa-exclamation-circle"></i>
                {message}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  // ================= NUMBER MATRIX =================
  const renderNumberMatrix = () => {
    if (!puzzle?.grid) return null

    const { grid, size } = puzzle

    const handleCellChange = (r, c, v) => {
      const g = { ...currentSolution }
      g[r] = g[r] || []
      g[r][c] = v ? parseInt(v) : null
      setCurrentSolution(g)
    }

    return (
      <div className="space-y-5">
        <div 
          className="grid gap-2 p-4 bg-blue-50 rounded-xl"
          style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <motion.div
                key={`${r}-${c}`}
                className="relative"
                whileHover={{ scale: 1.02 }}
                onHoverStart={() => setHoveredCell(`${r}-${c}`)}
                onHoverEnd={() => setHoveredCell(null)}
              >
                {cell !== null ? (
                  <div className="aspect-square bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md">
                    {renderValue(cell)}
                  </div>
                ) : (
                  <div className="aspect-square">
                    <input
                      type="number"
                      min="1"
                      max={size}
                      className="w-full h-full text-center border-2 border-blue-200 rounded-xl focus:border-blue-500 focus:outline-none font-bold text-xl transition-colors"
                      onChange={(e) => handleCellChange(r, c, e.target.value)}
                      placeholder="?"
                    />
                  </div>
                )}
                
                {hoveredCell === `${r}-${c}` && cell === null && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap"
                  >
                    1-{size}
                  </motion.div>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    )
  }

  // ================= PATTERN MATCH =================
  const renderPatternMatch = () => {
    if (!puzzle?.options) return null

    return (
      <div className="space-y-5">
        {/* Pattern Grid */}
        <div className="grid grid-cols-2 gap-3 p-4 bg-purple-50 rounded-xl">
          {puzzle.patterns?.slice(0, 3).map((pattern, i) => (
            <motion.div
              key={i}
              className="aspect-square bg-white rounded-xl shadow-sm flex items-center justify-center border-2 border-transparent hover:border-purple-300 transition-colors"
              whileHover={{ scale: 1.02, rotate: 2 }}
            >
              <div className="text-3xl text-purple-600">
                {renderValue(pattern)}
              </div>
            </motion.div>
          ))}
          <div className="aspect-square bg-purple-100 rounded-xl flex items-center justify-center border-2 border-dashed border-purple-400">
            <span className="text-3xl text-purple-500">?</span>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Choose the matching pattern:</p>
          <div className="grid grid-cols-2 gap-3">
            {puzzle.options.map((option, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPatternSelected(i)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  patternSelected === i
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-2xl text-purple-600">
                  {renderValue(option.shape || option)}
                </div>
                <p className="text-xs mt-1 text-gray-600">Option {i + 1}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={patternSelected == null}
          onClick={() => onSolve(patternSelected)}
          className={`w-full py-3 rounded-xl font-medium text-white transition-all ${
            patternSelected != null
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-md hover:shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Submit Answer
        </motion.button>
      </div>
    )
  }

  // ================= SEQUENCE =================
  const renderSequence = () => {
    if (!puzzle) return null
    const { sequence, options, rule } = puzzle

    return (
      <div className="space-y-5">
        {/* Rule Card */}
        <div className="bg-green-50 p-3 rounded-xl border border-green-200">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-green-200 flex items-center justify-center">
              <i className="fas fa-lightbulb text-green-600 text-xs"></i>
            </div>
            <p className="text-sm text-green-700">{rule || 'Find the pattern'}</p>
          </div>
        </div>

        {/* Sequence Display */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-4 bg-white rounded-xl shadow-sm">
          {sequence?.map((num, i) => (
            <motion.div
              key={i}
              className="relative"
              whileHover={{ y: -2 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md">
                {renderValue(num)}
              </div>
              {i < sequence.length - 1 && (
                <div className="absolute -right-3 top-1/2 transform -translate-y-1/2">
                  <i className="fas fa-arrow-right text-gray-300 text-sm"></i>
                </div>
              )}
            </motion.div>
          ))}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-green-400"
          >
            <span className="text-green-600 font-bold text-lg">?</span>
          </motion.div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          <p className="text-sm text-gray-600">What comes next?</p>
          <div className="grid grid-cols-2 gap-3">
            {options?.map((opt, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSeqSelected(opt)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  seqSelected === opt
                    ? 'border-green-500 bg-green-50 shadow-md'
                    : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                }`}
              >
                <span className="font-bold text-lg">{renderValue(opt)}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={seqSelected == null}
          onClick={() => onSolve(seqSelected)}
          className={`w-full py-3 rounded-xl font-medium text-white transition-all ${
            seqSelected != null
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-md hover:shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Submit Answer
        </motion.button>
      </div>
    )
  }

  // ================= DEDUCTION GRID =================
  const renderDeductionGrid = () => {
    if (!puzzle?.categories) return null
    const { categories, clues } = puzzle

    const update = (p, c, v) => {
      const g = { ...deductionGridState }
      g[p] = g[p] || {}
      g[p][c] = v
      setDeductionGridState(g)
    }

    return (
      <div className="space-y-5">
        {/* Clues Card */}
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-orange-200 flex items-center justify-center">
              <i className="fas fa-lightbulb text-orange-600 text-xs"></i>
            </div>
            <p className="text-sm font-medium text-orange-700">Clues</p>
          </div>
          <ul className="space-y-2">
            {clues?.map((clue, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xs flex-shrink-0">
                  {i + 1}
                </span>
                <span>{clue}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Grid */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-orange-50">
              <tr>
                <th className="p-3 text-left text-sm font-medium text-gray-700">Item</th>
                {categories.slice(1).map((_, i) => (
                  <th key={i} className="p-3 text-left text-sm font-medium text-gray-700">
                    Category {i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories[0].map((person, rowIdx) => (
                <tr key={person} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-3 font-medium text-gray-800">{person}</td>
                  {categories.slice(1).map((cat, colIdx) => (
                    <td key={colIdx} className="p-3">
                      <select
                        onChange={(e) => update(person, colIdx, e.target.value)}
                        className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:border-orange-500 focus:outline-none"
                      >
                        <option value="">Select</option>
                        {cat.map((x) => (
                          <option key={x} value={x}>{x}</option>
                        ))}
                      </select>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSolve(deductionGridState)}
          className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
        >
          Check Solution
        </motion.button>
      </div>
    )
  }

  // ================= BINARY LOGIC =================
  const renderBinaryLogic = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-3 bg-cyan-100 rounded-full flex items-center justify-center">
          <i className="fas fa-microchip text-cyan-600 text-2xl"></i>
        </div>
        <p className="text-gray-600">Binary Logic Puzzle</p>
        <p className="text-sm text-gray-400 mt-1">Coming soon</p>
      </div>
    )
  }

  // ================= SYMMETRY CRT =================
  const renderSymmetryCRT = () => {
    const symmetries = [
      { id: 'h', icon: 'fa-arrows-left-right', label: 'Horizontal', color: 'from-blue-400 to-cyan-400' },
      { id: 'v', icon: 'fa-arrows-up-down', label: 'Vertical', color: 'from-green-400 to-emerald-400' },
      { id: 'd', icon: 'fa-rotate', label: 'Diagonal', color: 'from-purple-400 to-pink-400' },
      { id: 'r90', icon: 'fa-undo-alt', label: '90°', color: 'from-orange-400 to-red-400' },
      { id: 'r180', icon: 'fa-undo', label: '180°', color: 'from-yellow-400 to-amber-400' },
      { id: 'r270', icon: 'fa-redo-alt', label: '270°', color: 'from-indigo-400 to-purple-400' }
    ]

    return (
      <div className="space-y-5">
        {/* Preview Grid (if puzzle has grid) */}
        {puzzle?.grid && (
          <div className="grid grid-cols-2 gap-3 p-4 bg-pink-50 rounded-xl">
            <div>
              <p className="text-xs text-pink-600 mb-2">Original</p>
              <div className="grid grid-cols-2 gap-1">
                {puzzle.grid.map((row, i) =>
                  row.map((cell, j) => (
                    <div key={`${i}-${j}`} className="aspect-square bg-white rounded-lg flex items-center justify-center text-sm font-medium text-pink-700">
                      {cell}
                    </div>
                  ))
                )}
              </div>
            </div>
            <div>
              <p className="text-xs text-pink-600 mb-2">Preview</p>
              <div className="aspect-square bg-pink-100 rounded-lg flex items-center justify-center text-pink-400 text-sm">
                Select a transform
              </div>
            </div>
          </div>
        )}

        {/* Symmetry Options */}
        <div className="grid grid-cols-3 gap-2">
          {symmetries.map((sym) => (
            <motion.button
              key={sym.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSymmetry(sym.id)}
              className={`p-3 rounded-xl border-2 transition-all ${
                selectedSymmetry === sym.id
                  ? 'border-pink-500 bg-pink-50 shadow-md'
                  : 'border-gray-200 hover:border-pink-300 hover:bg-gray-50'
              }`}
            >
              <div className={`w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-r ${sym.color} flex items-center justify-center text-white`}>
                <i className={`fas ${sym.icon} text-xs`}></i>
              </div>
              <p className="text-xs font-medium text-gray-700">{sym.label}</p>
            </motion.button>
          ))}
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSolve(selectedSymmetry)}
          disabled={!selectedSymmetry}
          className={`w-full py-3 rounded-xl font-medium text-white transition-all ${
            selectedSymmetry
              ? 'bg-gradient-to-r from-pink-500 to-rose-500 shadow-md hover:shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Submit Answer
        </motion.button>
      </div>
    )
  }

  // ================= ROUTER =================
  const renderPuzzle = () => {
    switch (normalizedType) {
      case 'wordLadder': return renderWordLadder()
      case 'numberMatrix': return renderNumberMatrix()
      case 'patternMatch': return renderPatternMatch()
      case 'sequence': return renderSequence()
      case 'deductionGrid': return renderDeductionGrid()
      case 'binaryLogic': return renderBinaryLogic()
      case 'symmetryCRT': return renderSymmetryCRT()
      default: return (
        <div className="p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
            <i className="fas fa-puzzle-piece text-gray-400 text-2xl"></i>
          </div>
          <p className="text-gray-600">Unknown puzzle type</p>
        </div>
      )
    }
  }

  // ================= MAIN RENDER =================
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <i className="fas fa-check text-white"></i>
              </div>
              <div>
                <p className="font-bold">Puzzle Solved!</p>
                <p className="text-sm text-white/80">Great job!</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Puzzle Container */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className={`p-4 ${config.bg} border-b ${config.border}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${config.gradient} flex items-center justify-center text-white shadow-md`}>
              <i className={`fas ${config.icon}`}></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                {normalizedType.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <p className={`text-xs ${config.text}`}>{config.description}</p>
            </div>
            {isSolved && (
              <div className="ml-auto">
                <span className="px-2 py-1 bg-green-100 text-green-600 rounded-full text-xs font-medium">
                  ✓ Solved
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {renderPuzzle()}
        </div>
      </div>
    </motion.div>
  )
}

export default PuzzleDisplay