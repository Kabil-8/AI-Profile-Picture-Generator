// src/firebase.js
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'
import { getAnalytics } from 'firebase/analytics'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCDjCy5oAh8PryHE9hCJTqJHqfQaCohodw",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "puzzle-c4717.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "puzzle-c4717",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "puzzle-c4717.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "282553722889",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:282553722889:web:a7390ad3bedbdf7adff0d8",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-LRC2FEDPZ1"
}

console.log('🔥 Firebase Config:', {
  ...firebaseConfig,
  apiKey: firebaseConfig.apiKey ? '✅ Present' : '❌ Missing'
})

// Initialize Firebase
let app
let auth
let analytics
let googleProvider

try {
  // Initialize Firebase (prevent duplicate initialization)
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp()
  console.log('✅ Firebase app initialized')
  
  // Initialize Auth
  auth = getAuth(app)
  console.log('✅ Firebase auth initialized')
  
  // Initialize Analytics (only in browser and not in development)
  if (typeof window !== 'undefined' && import.meta.env.PROD) {
    analytics = getAnalytics(app)
    console.log('✅ Firebase analytics initialized')
  }
  
  // Initialize Google Provider
  googleProvider = new GoogleAuthProvider()
  googleProvider.addScope('profile')
  googleProvider.addScope('email')
  googleProvider.setCustomParameters({
    prompt: 'select_account'
  })
  
} catch (error) {
  console.error('❌ Firebase initialization error:', error)
  console.error('Error code:', error.code)
  console.error('Error message:', error.message)
}

// Helper functions
export const loginWithGoogle = async () => {
  try {
    if (!auth || !googleProvider) {
      throw new Error('Firebase auth not properly initialized')
    }
    
    console.log('🔑 Attempting Google login...')
    const result = await signInWithPopup(auth, googleProvider)
    
    // Get the ID token for backend authentication
    const idToken = await result.user.getIdToken()
    
    console.log('✅ Google login successful:', result.user.email)
    
    return { 
      success: true, 
      user: result.user,
      idToken 
    }
  } catch (error) {
    console.error('❌ Google login error:', error)
    
    // Handle specific Firebase errors
    let errorMessage = 'Login failed. '
    switch (error.code) {
      case 'auth/popup-closed-by-user':
        errorMessage += 'Popup was closed before completing login.'
        break
      case 'auth/cancelled-popup-request':
        errorMessage += 'Only one popup request allowed at a time.'
        break
      case 'auth/popup-blocked':
        errorMessage += 'Popup was blocked by the browser. Please allow popups for this site.'
        break
      case 'auth/unauthorized-domain':
        errorMessage += 'This domain is not authorized for Firebase authentication.'
        break
      case 'auth/network-request-failed':
        errorMessage += 'Network error. Please check your internet connection.'
        break
      default:
        errorMessage += error.message
    }
    
    return { success: false, error: errorMessage }
  }
}

export const logoutUser = async () => {
  try {
    if (!auth) {
      throw new Error('Firebase auth not properly initialized')
    }
    
    await signOut(auth)
    console.log('✅ Logout successful')
    return { success: true }
  } catch (error) {
    console.error('❌ Logout error:', error)
    return { success: false, error: error.message }
  }
}

export const onAuthStateChange = (callback) => {
  if (!auth) {
    console.warn('Firebase not initialized, auth state changes unavailable')
    return () => {}
  }
  
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      const idToken = await user.getIdToken()
      callback({ user, idToken })
    } else {
      callback({ user: null, idToken: null })
    }
  })
}

export const getCurrentUser = () => {
  return auth?.currentUser || null
}

export const getIdToken = async () => {
  const user = getCurrentUser()
  if (user) {
    return await user.getIdToken()
  }
  return null
}

export { app, auth, analytics, googleProvider }
export default app