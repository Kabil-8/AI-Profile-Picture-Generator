import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './AuthContext'
import Navbar from './components/layout/Navbar'
import Game from './components/game/Game'
import Login from './components/auth/Login'
import Leaderboard from './components/social/Leaderboard'
import HeatmapCalendar from './components/streak/HeatmapCalendar'
import Footer from './components/layout/Footer'
import { useOfflineSync } from './hooks/useOfflineSync'
import { initDB } from './utils/indexedDB'
import TestFirebase from './TestFirebase'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#414BEA] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#222222]">Loading...</p>
        </div>
      </div>
    )
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />
}

// Public Route Component (redirects to home if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#414BEA] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#222222]">Loading...</p>
        </div>
      </div>
    )
  }
  
  return !isAuthenticated ? children : <Navigate to="/" />
}

function App() {
  const { isOnline } = useOfflineSync()

  useEffect(() => {
    // Initialize IndexedDB
    initDB().catch(console.error)
  }, [])

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-[#D9E2FF] via-[#F8EDFF] to-[#C2D9FF] font-poppins flex flex-col">
        <Navbar />
        
        {/* Online/Offline Indicator */}
        {!isOnline && (
          <div className="bg-[#F05537] text-white text-center py-1 text-sm fixed top-16 left-0 right-0 z-40">
            <i className="fas fa-wifi-slash mr-2"></i>
            You're offline. Progress will sync when connection returns.
          </div>
        )}
        
        <main className="flex-grow pt-16">
          <Routes>
            {/* Test route - remove in production */}
            <Route path="/test-firebase" element={<TestFirebase />} />
            
            {/* Public routes - accessible without login */}
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            {/* Protected routes - require login */}
            <Route path="/" element={
              <ProtectedRoute>
                <Game />
              </ProtectedRoute>
            } />
            
            <Route path="/leaderboard" element={
              <ProtectedRoute>
                <Leaderboard />
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <HeatmapCalendar />
              </ProtectedRoute>
            } />
            
            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        
        <Footer />
        
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: 'Poppins',
              borderRadius: '10px',
              background: '#222222',
              color: '#FFFFFF',
            },
            success: {
              icon: '🎉',
              style: {
                background: '#10B981',
              }
            },
            error: {
              icon: '❌',
              style: {
                background: '#F05537',
              }
            }
          }}
        />
      </div>
    </AuthProvider>
  )
}

export default App