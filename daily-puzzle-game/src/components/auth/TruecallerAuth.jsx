import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

const TruecallerAuth = ({ onSuccess, onError }) => {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load Truecaller SDK script
    const script = document.createElement('script')
    script.src = 'https://sdk.truecaller.com/v1/sdk.js'
    script.async = true
    script.onload = () => {
      setIsScriptLoaded(true)
      initTruecaller()
    }
    script.onerror = () => {
      console.error('Failed to load Truecaller SDK')
      toast.error('Truecaller authentication temporarily unavailable')
    }
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const initTruecaller = () => {
    if (window.TruecallerSDK) {
      window.TruecallerSDK.init({
        clientId: import.meta.env.VITE_TRUECALLER_SDK_KEY,
        responseType: 'token',
        onSuccess: (response) => {
          setIsLoading(false)
          onSuccess?.(response)
        },
        onError: (error) => {
          setIsLoading(false)
          console.error('Truecaller auth error:', error)
          onError?.(error)
          toast.error('Truecaller authentication failed')
        }
      })
    }
  }

  const handleTruecallerLogin = () => {
    if (!isScriptLoaded) {
      toast.error('Truecaller SDK not loaded yet')
      return
    }

    setIsLoading(true)

    if (window.TruecallerSDK) {
      window.TruecallerSDK.open()
    } else {
      setIsLoading(false)
      toast.error('Truecaller not available')
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleTruecallerLogin}
      disabled={isLoading || !isScriptLoaded}
      className="w-full bg-[#222222] text-white py-3 px-4 rounded-xl font-semibold hover:bg-[#3D3B40] transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Connecting...</span>
        </>
      ) : (
        <>
          <i className="fas fa-phone-alt text-xl"></i>
          <span>Continue with Truecaller</span>
        </>
      )}
    </motion.button>
  )
}

export default TruecallerAuth