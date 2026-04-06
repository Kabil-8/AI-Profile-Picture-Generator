import dayjs from 'dayjs'

// Format date for database
export const formatDate = (date) => {
  return dayjs(date).format('YYYY-MM-DD')
}

// Calculate time bonus based on solve time
export const calculateTimeBonus = (timeTaken) => {
  const maxBonus = 300
  const idealTime = 60 // 1 minute
  const bonus = Math.max(0, maxBonus - (timeTaken - idealTime) * 2)
  return Math.min(maxBonus, Math.max(0, bonus))
}

// Calculate total score
export const calculateScore = (baseScore, hintsUsed, timeTaken) => {
  const hintPenalty = hintsUsed * 100
  const timeBonus = calculateTimeBonus(timeTaken)
  return baseScore - hintPenalty + timeBonus
}

// Generate unique ID
export const generateId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Paginate results
export const paginate = (data, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit
  const endIndex = page * limit
  
  const results = {
    data: data.slice(startIndex, endIndex),
    pagination: {
      total: data.length,
      page,
      limit,
      totalPages: Math.ceil(data.length / limit),
      hasNext: endIndex < data.length,
      hasPrev: startIndex > 0
    }
  }
  
  return results
}

// Format time for display
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}