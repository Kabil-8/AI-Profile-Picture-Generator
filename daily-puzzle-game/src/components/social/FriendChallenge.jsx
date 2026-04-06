import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const FriendChallenge = () => {
  const { currentPuzzle, puzzleType, difficulty } = useSelector(state => state.game)
  const { user, isAuthenticated } = useSelector(state => state.user)
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)

  const generateChallengeLink = () => {
    const state = {
      puzzle: currentPuzzle,
      type: puzzleType,
      difficulty,
      seed: new Date().toISOString().split('T')[0],
      challenger: user?.name || 'Anonymous'
    }
    
    const encoded = btoa(JSON.stringify(state))
    const url = `${window.location.origin}/challenge/${encoded}`
    setShareUrl(url)
    
    navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success('Challenge link copied! Share with friends 🎮')
    
    setTimeout(() => setCopied(false), 3000)
  }

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`Can you beat my score in Logic Looper? ${shareUrl}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const shareViaTwitter = () => {
    const text = encodeURIComponent(`Can you beat my score in Logic Looper? 🧩`)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(shareUrl)}`, '_blank')
  }

  if (!isAuthenticated) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-[#222222] mb-2">
          Challenge Friends
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Sign in to challenge your friends and compare scores!
        </p>
        <a
          href="/login"
          className="block text-center bg-[#414BEA] text-white py-2 px-4 rounded-lg font-medium hover:bg-[#525CEB] transition"
        >
          Sign In
        </a>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-xl p-6"
    >
      <h3 className="text-lg font-semibold text-[#222222] mb-4">
        Challenge a Friend
      </h3>
      
      <div className="space-y-4">
        <button
          onClick={generateChallengeLink}
          className="w-full bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white py-3 px-4 rounded-xl font-medium hover:shadow-lg transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <i className="fas fa-link"></i>
          <span>Generate Challenge Link</span>
        </button>
        
        {shareUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="p-3 bg-[#F6F5F5] rounded-lg">
              <p className="text-sm text-gray-600 break-all mb-2">
                {shareUrl}
              </p>
              {copied && (
                <p className="text-xs text-green-600">
                  <i className="fas fa-check-circle mr-1"></i>
                  Copied to clipboard!
                </p>
              )}
            </div>

            <div className="flex space-x-2">
              <button
                onClick={shareViaWhatsApp}
                className="flex-1 bg-[#25D366] text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-[#128C7E] transition flex items-center justify-center space-x-2"
              >
                <i className="fab fa-whatsapp"></i>
                <span>WhatsApp</span>
              </button>
              <button
                onClick={shareViaTwitter}
                className="flex-1 bg-[#1DA1F2] text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-[#0d8bd9] transition flex items-center justify-center space-x-2"
              >
                <i className="fab fa-twitter"></i>
                <span>Twitter</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default FriendChallenge