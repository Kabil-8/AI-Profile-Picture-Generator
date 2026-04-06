import { openDB } from 'idb'

const DB_NAME = 'LogicLooperDB'
const DB_VERSION = 3

export const initDB = async () => {
  const db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion) {
      // Game progress store
      if (!db.objectStoreNames.contains('gameProgress')) {
        const progressStore = db.createObjectStore('gameProgress', { keyPath: 'date' })
        progressStore.createIndex('date', 'date')
        progressStore.createIndex('solved', 'isSolved')
        progressStore.createIndex('score', 'score')
      }
      
      // User stats store
      if (!db.objectStoreNames.contains('userStats')) {
        const statsStore = db.createObjectStore('userStats', { keyPath: 'id' })
        statsStore.createIndex('userId', 'userId')
        statsStore.createIndex('lastUpdated', 'lastUpdated')
      }
      
      // Achievements store
      if (!db.objectStoreNames.contains('achievements')) {
        const achievementStore = db.createObjectStore('achievements', { keyPath: 'id', autoIncrement: true })
        achievementStore.createIndex('userId', 'userId')
        achievementStore.createIndex('type', 'type')
        achievementStore.createIndex('unlockedAt', 'unlockedAt')
      }
      
      // Offline sync queue
      if (!db.objectStoreNames.contains('syncQueue')) {
        const queueStore = db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true })
        queueStore.createIndex('status', 'status')
        queueStore.createIndex('userId', 'userId')
        queueStore.createIndex('createdAt', 'createdAt')
      }
      
      // Puzzle cache
      if (!db.objectStoreNames.contains('puzzleCache')) {
        const cacheStore = db.createObjectStore('puzzleCache', { keyPath: 'date' })
        cacheStore.createIndex('date', 'date')
        cacheStore.createIndex('cachedAt', 'cachedAt')
      }
      
      // User settings
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' })
      }
    }
  })
  return db
}

// Game Progress Functions
export const saveGameState = async (date, gameState) => {
  try {
    const db = await initDB()
    await db.put('gameProgress', {
      date,
      ...gameState,
      lastUpdated: new Date().toISOString()
    })
    return true
  } catch (error) {
    console.error('Error saving game state:', error)
    return false
  }
}

export const loadGameState = async (date) => {
  try {
    const db = await initDB()
    return await db.get('gameProgress', date)
  } catch (error) {
    console.error('Error loading game state:', error)
    return null
  }
}

export const getAllProgress = async () => {
  try {
    const db = await initDB()
    return await db.getAll('gameProgress')
  } catch (error) {
    console.error('Error loading all progress:', error)
    return []
  }
}

export const getSolvedDates = async () => {
  try {
    const db = await initDB()
    const all = await db.getAll('gameProgress')
    return all
      .filter(p => p.isSolved)
      .map(p => p.date)
      .sort()
  } catch (error) {
    console.error('Error getting solved dates:', error)
    return []
  }
}

export const deleteGameState = async (date) => {
  try {
    const db = await initDB()
    await db.delete('gameProgress', date)
    return true
  } catch (error) {
    console.error('Error deleting game state:', error)
    return false
  }
}

// Offline Sync Functions
export const queueOfflineAction = async (action) => {
  try {
    const db = await initDB()
    await db.add('syncQueue', {
      ...action,
      status: 'pending',
      timestamp: new Date().toISOString(),
      retryCount: 0
    })
    return true
  } catch (error) {
    console.error('Error queuing action:', error)
    return false
  }
}

export const getPendingSyncs = async () => {
  try {
    const db = await initDB()
    const tx = db.transaction('syncQueue', 'readonly')
    const index = tx.store.index('status')
    return await index.getAll('pending')
  } catch (error) {
    console.error('Error getting pending syncs:', error)
    return []
  }
}

export const getPendingSyncsByUser = async (userId) => {
  try {
    const db = await initDB()
    const all = await db.getAll('syncQueue')
    return all.filter(sync => sync.userId === userId && sync.status === 'pending')
  } catch (error) {
    console.error('Error getting user pending syncs:', error)
    return []
  }
}

export const markSyncComplete = async (id) => {
  try {
    const db = await initDB()
    const tx = db.transaction('syncQueue', 'readwrite')
    await tx.store.delete(id)
    await tx.done
    return true
  } catch (error) {
    console.error('Error marking sync complete:', error)
    return false
  }
}

export const incrementSyncRetry = async (id) => {
  try {
    const db = await initDB()
    const tx = db.transaction('syncQueue', 'readwrite')
    const item = await tx.store.get(id)
    if (item) {
      item.retryCount++
      item.status = item.retryCount >= 3 ? 'failed' : 'pending'
      await tx.store.put(item)
    }
    await tx.done
    return true
  } catch (error) {
    console.error('Error incrementing retry:', error)
    return false
  }
}

export const clearSyncQueue = async () => {
  try {
    const db = await initDB()
    const tx = db.transaction('syncQueue', 'readwrite')
    await tx.store.clear()
    await tx.done
    return true
  } catch (error) {
    console.error('Error clearing sync queue:', error)
    return false
  }
}

// Puzzle Cache Functions
export const cachePuzzle = async (date, puzzle) => {
  try {
    const db = await initDB()
    await db.put('puzzleCache', {
      date,
      puzzle,
      cachedAt: new Date().toISOString()
    })
    return true
  } catch (error) {
    console.error('Error caching puzzle:', error)
    return false
  }
}

export const getCachedPuzzle = async (date) => {
  try {
    const db = await initDB()
    return await db.get('puzzleCache', date)
  } catch (error) {
    console.error('Error loading cached puzzle:', error)
    return null
  }
}

export const clearOldCache = async (daysToKeep = 7) => {
  try {
    const db = await initDB()
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - daysToKeep)
    
    const tx = db.transaction('puzzleCache', 'readwrite')
    const all = await tx.store.getAll()
    
    for (const item of all) {
      if (new Date(item.cachedAt) < cutoff) {
        await tx.store.delete(item.date)
      }
    }
    
    await tx.done
    return true
  } catch (error) {
    console.error('Error clearing cache:', error)
    return false
  }
}

// Settings Functions
export const saveSetting = async (key, value) => {
  try {
    const db = await initDB()
    await db.put('settings', { key, value, updatedAt: new Date().toISOString() })
    return true
  } catch (error) {
    console.error('Error saving setting:', error)
    return false
  }
}

export const getSetting = async (key) => {
  try {
    const db = await initDB()
    const setting = await db.get('settings', key)
    return setting?.value
  } catch (error) {
    console.error('Error loading setting:', error)
    return null
  }
}

// Statistics Functions
export const getUserStats = async () => {
  try {
    const progress = await getAllProgress()
    const solved = progress.filter(p => p.isSolved)
    
    return {
      totalPlayed: progress.length,
      totalSolved: solved.length,
      totalScore: solved.reduce((sum, p) => sum + (p.score || 0), 0),
      averageScore: solved.length ? 
        Math.round(solved.reduce((sum, p) => sum + (p.score || 0), 0) / solved.length) : 0,
      bestScore: Math.max(...solved.map(p => p.score || 0), 0),
      totalHintsUsed: solved.reduce((sum, p) => sum + (p.hintsUsed || 0), 0),
      averageTime: solved.length ?
        Math.round(solved.reduce((sum, p) => sum + (p.solveTime || 0), 0) / solved.length) : 0
    }
  } catch (error) {
    console.error('Error getting user stats:', error)
    return null
  }
}

// Database Maintenance
export const exportDatabase = async () => {
  try {
    const db = await initDB()
    const stores = ['gameProgress', 'userStats', 'achievements', 'syncQueue', 'puzzleCache', 'settings']
    const exportData = {}
    
    for (const store of stores) {
      if (db.objectStoreNames.contains(store)) {
        exportData[store] = await db.getAll(store)
      }
    }
    
    return exportData
  } catch (error) {
    console.error('Error exporting database:', error)
    return null
  }
}

export const importDatabase = async (data) => {
  try {
    const db = await initDB()
    const tx = db.transaction(Object.keys(data), 'readwrite')
    
    for (const [store, items] of Object.entries(data)) {
      if (db.objectStoreNames.contains(store)) {
        await tx.objectStore(store).clear()
        for (const item of items) {
          await tx.objectStore(store).put(item)
        }
      }
    }
    
    await tx.done
    return true
  } catch (error) {
    console.error('Error importing database:', error)
    return false
  }
}

export const clearAllData = async () => {
  try {
    const db = await initDB()
    const stores = ['gameProgress', 'userStats', 'achievements', 'syncQueue', 'puzzleCache', 'settings']
    
    const tx = db.transaction(stores, 'readwrite')
    for (const store of stores) {
      if (db.objectStoreNames.contains(store)) {
        await tx.objectStore(store).clear()
      }
    }
    await tx.done
    return true
  } catch (error) {
    console.error('Error clearing data:', error)
    return false
  }
}