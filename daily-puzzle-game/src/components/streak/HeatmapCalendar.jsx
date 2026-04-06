// src/components/streak/HeatmapCalendar.jsx
import React, { useState, useEffect } from 'react'
import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'
import { motion } from 'framer-motion'
import dayjs from 'dayjs'
import { useSelector } from 'react-redux'
import { getAllProgress } from '../../utils/indexedDB'
import StreakCounter from './StreakCounter'
import api from '../../services/api'

const HeatmapCalendar = () => {
  const [activityData, setActivityData] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedYear, setSelectedYear] = useState(dayjs().year())
  const { isAuthenticated, user } = useSelector(state => state.user)

  useEffect(() => {
    const loadActivity = async () => {
      try {
        if (isAuthenticated) {
          // Fetch from backend
          const response = await api.get('/streaks/history', {
            params: { year: selectedYear }
          })
          
          const values = response.heatmap.map(item => ({
            date: item.date,
            count: 1,
            score: item.score
          }))
          
          setActivityData(values)
        } else {
          // Load from local storage
          const progress = await getAllProgress()
          
          const values = progress
            .filter(p => dayjs(p.date).year() === selectedYear && p.isSolved)
            .map(p => ({
              date: p.date,
              count: 1,
              score: p.score || 0
            }))
          
          setActivityData(values)
        }
      } catch (error) {
        console.error('Error loading activity:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadActivity()
  }, [isAuthenticated, selectedYear])

  const years = [2024, 2025,2026, 2027, 2028]

  const getTooltipDataHandler = (value) => {
    if (!value || !value.date) return 'No activity'
    return `${value.date}: Solved! Score: ${value.score || 0}`
  }

  // Helper function to calculate day of year without plugin
  const getDayOfYear = () => {
    const now = dayjs()
    const startOfYear = dayjs(`${now.year()}-01-01`)
    return now.diff(startOfYear, 'day') + 1
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-[#414BEA] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto pt-20 px-4"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <StreakCounter />
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#222222] font-poppins">
                Activity Calendar
              </h2>
              
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#414BEA]"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-[#D9E2FF] p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#414BEA]">
                  {activityData.length}
                </div>
                <div className="text-sm text-gray-600">Days Solved</div>
              </div>
              <div className="bg-[#F8EDFF] p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#7752FE]">
                  {activityData.reduce((sum, d) => sum + (d.score || 0), 0)}
                </div>
                <div className="text-sm text-gray-600">Total Points</div>
              </div>
              <div className="bg-[#C2D9FF] p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#190482]">
                  {selectedYear === dayjs().year() 
                    ? Math.round((activityData.length / getDayOfYear()) * 100)
                    : Math.round((activityData.length / 365) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Completion Rate</div>
              </div>
            </div>

            <div className="heatmap-container">
              <CalendarHeatmap
                startDate={dayjs().year(selectedYear).startOf('year').toDate()}
                endDate={dayjs().year(selectedYear).endOf('year').toDate()}
                values={activityData}
                classForValue={(value) => {
                  if (!value || !value.count) return 'color-empty'
                  return 'color-scale-1'
                }}
                titleForValue={getTooltipDataHandler}
                showWeekdayLabels={true}
              />
            </div>

            <div className="mt-4 flex items-center justify-end space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-sm color-empty"></div>
                <span className="text-sm text-gray-600">No activity</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-sm color-scale-1"></div>
                <span className="text-sm text-gray-600">Solved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default HeatmapCalendar