// src/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { onAuthStateChange, loginWithGoogle, logoutUser } from './firebase'
import { useDispatch } from 'react-redux'
import { setUser, clearUser } from './store/userSlice'
import api from './services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null)
  const [loading, setLoading] = useState(true)
  const [idToken, setIdToken] = useState(null)
  const dispatch = useDispatch()

  // Use useCallback to memoize the function
  const verifyTokenWithBackend = useCallback(async (token, firebaseUser) => {
    try {
      console.log('🔄 Verifying token with backend...')
      const response = await api.post('/auth/verify', { token })
      
      if (response.success) {
        console.log('✅ Backend verification successful')
        dispatch(setUser({
          id: response.user.id,
          uid: firebaseUser?.uid || response.user.uid,
          email: response.user.email,
          name: response.user.name,
          streakCount: response.user.streakCount || 0,
          totalPoints: response.user.totalPoints || 0,
          stats: response.user.stats || {}
        }))
        return true
      }
    } catch (error) {
      console.error('❌ Backend verification failed:', error)
      
      // Still set user from Firebase if backend fails (offline mode)
      if (firebaseUser) {
        console.log('⚠️ Using offline mode with Firebase user')
        dispatch(setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
          isOfflineMode: true
        }))
        toast.success('Logged in (offline mode)')
        return true
      }
      return false
    }
  }, [dispatch])

  useEffect(() => {
    let unsubscribe
    
    const setupAuthListener = () => {
      unsubscribe = onAuthStateChange(async ({ user: firebaseUser, idToken: token }) => {
        try {
          if (firebaseUser) {
            console.log('🔥 Firebase user detected:', firebaseUser.email)
            setUserState(firebaseUser)
            setIdToken(token)
            
            // Store token in localStorage for API calls
            localStorage.setItem('token', token)
            
            // Verify with backend
            await verifyTokenWithBackend(token, firebaseUser)
          } else {
            console.log('👤 No Firebase user')
            setUserState(null)
            setIdToken(null)
            localStorage.removeItem('token')
            dispatch(clearUser())
          }
        } catch (error) {
          console.error('❌ Auth state change error:', error)
        } finally {
          setLoading(false)
        }
      })
    }

    setupAuthListener()

    // Cleanup subscription on unmount
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [dispatch, verifyTokenWithBackend]) // Added verifyTokenWithBackend to deps

  const handleGoogleLogin = async () => {
    try {
      console.log('🔑 Attempting Google login...')
      const result = await loginWithGoogle()
      
      if (result.success) {
        toast.success(`Welcome, ${result.user.displayName || 'Player'}!`)
      } else {
        toast.error(result.error || 'Login failed')
      }
      return result
    } catch (error) {
      console.error('❌ Login error:', error)
      toast.error('Login failed')
      return { success: false, error: error.message }
    }
  }

  const handleLogout = async () => {
    try {
      console.log('👋 Logging out...')
      const result = await logoutUser()
      if (result.success) {
        toast.success('Logged out successfully')
        // Clear Redux state
        dispatch(clearUser())
      }
      return result
    } catch (error) {
      console.error('❌ Logout error:', error)
      toast.error('Logout failed')
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    idToken,
    loading,
    isAuthenticated: !!user,
    loginWithGoogle: handleGoogleLogin,
    logout: handleLogout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}