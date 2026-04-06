import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getPendingSyncs, markSyncComplete } from '../utils/indexedDB'
import api from '../services/api'
import toast from 'react-hot-toast'

export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector(state => state.user)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      syncData()
    }
    
    const handleOffline = () => {
      setIsOnline(false)
      toast.error('You are offline. Progress will sync when online.')
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const syncData = async () => {
    if (!isOnline || !isAuthenticated || !user) return

    try {
      const pendingSyncs = await getPendingSyncs()
      
      if (pendingSyncs.length === 0) return

      toast.loading(`Syncing ${pendingSyncs.length} items...`, { id: 'sync' })

      for (const sync of pendingSyncs) {
        try {
          const response = await api.post(sync.action, sync.data)
          
          if (response.success) {
            await markSyncComplete(sync.id)
          }
        } catch (error) {
          console.error('Sync failed for item:', sync.id, error)
        }
      }
      
      toast.success('All items synced successfully!', { id: 'sync' })
    } catch (error) {
      console.error('Error during sync:', error)
      toast.error('Sync failed. Will retry later.', { id: 'sync' })
    }
  }

  // Attempt sync when user becomes authenticated
  useEffect(() => {
    if (isAuthenticated && isOnline) {
      syncData()
    }
  }, [isAuthenticated, isOnline])

  return { isOnline, syncData }
}