import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { loginWithGoogle } from '../../firebase'
import api from '../../services/api'
import toast from 'react-hot-toast'

const Login = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleGoogleLogin = async () => {
    setLoading(true)
    
    try {
      const result = await loginWithGoogle()
      
      if (result.success) {
        const token = await result.user.getIdToken()
        localStorage.setItem('token', token)
        
        // Verify with backend
        const response = await api.post('/auth/verify', { token })
        
        if (response.success) {
          toast.success(`Welcome back, ${response.user.name}!`)
          navigate('/')
        }
      } else {
        toast.error('Login failed. Please try again.')
      }
    } catch (error) {
      console.error('Login error:', error)
      toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGuestLogin = async () => {
    setLoading(true)
    
    try {
      const response = await api.post('/auth/guest')
      
      if (response.success) {
        localStorage.setItem('guestId', response.guest.id)
        toast.success('Playing as guest! Progress will be saved locally.')
        navigate('/')
      }
    } catch (error) {
      console.error('Guest login error:', error)
      toast.error('Failed to start guest mode.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[80vh] flex items-center justify-center px-4"
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-[#414BEA] to-[#7752FE] rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <i className="fas fa-puzzle-piece text-white text-4xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-[#222222] font-poppins mb-2">
            Welcome to Logic Looper
          </h2>
          <p className="text-gray-600">
            Sign in to track your streaks and compete with friends
          </p>
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white border-2 border-[#414BEA] text-[#414BEA] py-3 px-4 rounded-xl font-semibold hover:bg-[#D9E2FF] transition-all flex items-center justify-center space-x-3"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-[#414BEA] border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <i className="fab fa-google text-xl"></i>
                <span>Continue with Google</span>
              </>
            )}
          </motion.button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGuestLogin}
            disabled={loading}
            className="w-full bg-[#F6F5F5] text-[#3D3B40] py-3 px-4 rounded-xl font-semibold hover:bg-gray-200 transition-all"
          >
            Continue as Guest
          </motion.button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-8">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </motion.div>
  )
}

export default Login