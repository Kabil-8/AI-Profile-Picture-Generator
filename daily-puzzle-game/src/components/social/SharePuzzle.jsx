import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const SharePuzzle = () => {
  const [showShareModal, setShowShareModal] = useState(false)
  const { isSolved, score, puzzleType } = useSelector(state => state.game)
  const { user, isAuthenticated } = useSelector(state => state.user)

  const shareResults = async (platform) => {
    const userName = user?.name || 'Someone'
    const text = `${userName} just solved today's ${puzzleType} puzzle on Logic Looper with a score of ${score}! Can you beat that? 🎮`
    const url = window.location.href

    switch(platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank')
        break
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'copy':
        await navigator.clipboard.writeText(`${text}\n${url}`)
        toast.success('Copied to clipboard!')
        break
    }
    
    setShowShareModal(false)
  }

  if (!isSolved) return null

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowShareModal(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:shadow-xl transition z-50"
      >
        <i className="fas fa-share-alt"></i>
      </motion.button>

      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-sm mx-4"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-[#222222] mb-4">
                Share Your Victory! 🎉
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => shareResults('facebook')}
                  className="w-full bg-[#1877F2] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#166fe5] transition flex items-center justify-center space-x-2"
                >
                  <i className="fab fa-facebook-f"></i>
                  <span>Share on Facebook</span>
                </button>
                
                <button
                  onClick={() => shareResults('twitter')}
                  className="w-full bg-[#1DA1F2] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#0d8bd9] transition flex items-center justify-center space-x-2"
                >
                  <i className="fab fa-twitter"></i>
                  <span>Share on Twitter</span>
                </button>
                
                <button
                  onClick={() => shareResults('linkedin')}
                  className="w-full bg-[#0A66C2] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#094a8a] transition flex items-center justify-center space-x-2"
                >
                  <i className="fab fa-linkedin-in"></i>
                  <span>Share on LinkedIn</span>
                </button>
                
                <button
                  onClick={() => shareResults('copy')}
                  className="w-full bg-[#F6F5F5] text-[#222222] py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition flex items-center justify-center space-x-2"
                >
                  <i className="fas fa-copy"></i>
                  <span>Copy Link</span>
                </button>
              </div>

              <button
                onClick={() => setShowShareModal(false)}
                className="w-full mt-4 text-gray-500 hover:text-gray-700 transition text-sm"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default SharePuzzle