import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  fetchDailyLeaderboard, 
  fetchAllTimeLeaderboard 
} from '../../store/leaderboardSlice'
import dayjs from 'dayjs'

const Leaderboard = () => {
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector(state => state.user)
  const { daily, allTime, loading, userRank, totalParticipants } = useSelector(state => state.leaderboard)
  const [activeTab, setActiveTab] = useState('daily')
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'))
  const [hoveredRow, setHoveredRow] = useState(null)

  useEffect(() => {
    if (activeTab === 'daily') {
      dispatch(fetchDailyLeaderboard({ date: selectedDate, limit: 100 }))
    } else {
      dispatch(fetchAllTimeLeaderboard(100))
    }
  }, [dispatch, activeTab, selectedDate])

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankColor = (rank) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-800'
    if (rank === 2) return 'bg-gray-100 text-gray-800'
    if (rank === 3) return 'bg-orange-100 text-orange-800'
    return 'bg-[#D9E2FF] text-[#414BEA]'
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getDisplayData = () => {
    return activeTab === 'daily' ? daily : allTime
  }

  const displayData = getDisplayData()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pt-20 px-4 pb-10"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header with Gradient */}
        <div className="bg-gradient-to-r from-[#414BEA] to-[#7752FE] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold font-poppins mb-2">
                Leaderboard
              </h2>
              <p className="text-white/80">
                Top players competing for the highest scores
              </p>
            </div>
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <i className="fas fa-trophy text-3xl"></i>
            </div>
          </div>
        </div>

        {/* Tabs and Filters */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Tabs */}
            <div className="bg-[#F6F5F5] p-1 rounded-xl inline-flex">
              <button
                onClick={() => setActiveTab('daily')}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'daily'
                    ? 'bg-white text-[#414BEA] shadow-md'
                    : 'text-gray-600 hover:text-[#414BEA] hover:bg-white/50'
                }`}
              >
                <i className="fas fa-calendar-day mr-2"></i>
                Daily
              </button>
              <button
                onClick={() => setActiveTab('alltime')}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'alltime'
                    ? 'bg-white text-[#414BEA] shadow-md'
                    : 'text-gray-600 hover:text-[#414BEA] hover:bg-white/50'
                }`}
              >
                <i className="fas fa-infinity mr-2"></i>
                All Time
              </button>
            </div>

            {/* Date Picker */}
            {activeTab === 'daily' && (
              <div className="flex items-center gap-2">
                <i className="fas fa-calendar text-gray-400"></i>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  max={dayjs().format('YYYY-MM-DD')}
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#414BEA] focus:ring-2 focus:ring-[#414BEA]/20"
                />
              </div>
            )}
          </div>

          {/* User Rank Display */}
          {userRank && isAuthenticated && activeTab === 'daily' && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-gradient-to-r from-[#D9E2FF] to-[#F8EDFF] rounded-xl border border-[#414BEA]/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#414BEA] rounded-full flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Your Rank</p>
                    <p className="text-xl font-bold text-[#414BEA]">#{userRank}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Players</p>
                  <p className="text-xl font-bold text-gray-700">{totalParticipants || 0}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Leaderboard Table */}
        <div className="p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 border-4 border-[#414BEA] border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500">Loading leaderboard...</p>
            </div>
          ) : displayData.length > 0 ? (
            <div className="space-y-2">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-50 rounded-xl text-sm font-semibold text-gray-600">
                <div className="col-span-1">Rank</div>
                <div className="col-span-5">Player</div>
                <div className="col-span-2 text-right">Score</div>
                <div className="col-span-2 text-right">Time</div>
                <div className="col-span-2 text-right">Streak</div>
              </div>

              {/* Table Rows */}
              <AnimatePresence>
                {displayData.map((entry, index) => {
                  const isCurrentUser = isAuthenticated && entry.userId === user?.id
                  const isHovered = hoveredRow === index
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.03 }}
                      onHoverStart={() => setHoveredRow(index)}
                      onHoverEnd={() => setHoveredRow(null)}
                      className={`relative grid grid-cols-12 gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                        isCurrentUser
                          ? 'bg-gradient-to-r from-[#D9E2FF] to-[#F8EDFF] border-2 border-[#414BEA] shadow-md'
                          : index % 2 === 0
                          ? 'bg-gray-50/50 hover:bg-gray-100/80'
                          : 'bg-white hover:bg-gray-50/80'
                      }`}
                    >
                      {/* Rank Badge */}
                      <div className="col-span-1">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${getRankColor(index + 1)} font-bold text-sm transition-transform ${isHovered ? 'scale-110' : ''}`}>
                          {getRankBadge(index + 1)}
                        </span>
                      </div>
                      
                      {/* Player Info */}
                      <div className="col-span-5 flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-[#414BEA] to-[#7752FE] flex items-center justify-center text-white font-bold text-sm transition-transform ${isHovered ? 'scale-110' : ''}`}>
                          {entry.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#222222] truncate">
                            {entry.name || 'Anonymous'}
                          </p>
                          {isCurrentUser && (
                            <span className="text-xs text-[#414BEA] font-medium">(You)</span>
                          )}
                        </div>
                      </div>
                      
                      {/* Score */}
                      <div className="col-span-2 text-right font-bold text-[#414BEA] flex items-center justify-end">
                        <span className={isHovered ? 'scale-110 transition-transform' : ''}>
                          {entry.score}
                        </span>
                      </div>
                      
                      {/* Time */}
                      <div className="col-span-2 text-right text-gray-600 flex items-center justify-end">
                        <i className="far fa-clock mr-1 text-gray-400"></i>
                        <span>{formatTime(entry.timeTaken || 0)}</span>
                      </div>
                      
                      {/* Streak */}
                      <div className="col-span-2 text-right flex items-center justify-end">
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-fire text-[#F05537]"></i>
                          <span className="font-medium text-gray-700">{entry.streak || 0}</span>
                        </span>
                      </div>

                      {/* Hover Glow Effect */}
                      {isHovered && !isCurrentUser && (
                        <motion.div
                          layoutId="hoverGlow"
                          className="absolute inset-0 bg-gradient-to-r from-[#414BEA]/5 to-[#7752FE]/5 rounded-xl pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                    </motion.div>
                  )
                })}
              </AnimatePresence>

              {/* Stats Footer */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                <span>Total Players: {displayData.length}</span>
                <span className="flex items-center gap-2">
                  <i className="fas fa-sync-alt text-[#414BEA]"></i>
                  Updated real-time
                </span>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="fas fa-trophy text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Scores Yet</h3>
              <p className="text-gray-500 mb-4">
                {activeTab === 'daily' 
                  ? 'Be the first to submit a score today!' 
                  : 'Be the first to make it to the all-time leaderboard!'}
              </p>
              <a 
                href="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white rounded-xl font-medium hover:shadow-lg transition-shadow"
              >
                <i className="fas fa-play mr-2"></i>
                Play Now
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Leaderboard