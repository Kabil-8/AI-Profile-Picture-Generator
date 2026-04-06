import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { logoutUser } from '../../firebase'
import { clearUser } from '../../store/userSlice'
import toast from 'react-hot-toast'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, user, streakCount } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    const result = await logoutUser()
    if (result.success) {
      dispatch(clearUser())
      localStorage.removeItem('token')
      toast.success('Logged out successfully')
      navigate('/')
    }
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-[#414BEA] to-[#7752FE] rounded-lg flex items-center justify-center">
              <i className="fas fa-puzzle-piece text-white text-xl"></i>
            </div>
            <span className="font-bold text-xl text-[#222222] font-poppins">
              Logic<span className="text-[#414BEA]">Looper</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-[#222222] hover:text-[#414BEA] transition font-medium">
              Play
            </Link>
            <Link to="/leaderboard" className="text-[#222222] hover:text-[#414BEA] transition font-medium">
              Leaderboard
            </Link>
            
            {isAuthenticated ? (
              <>
                <div className="flex items-center space-x-2 bg-[#D9E2FF] px-3 py-1 rounded-full">
                  <i className="fas fa-fire text-[#F05537]"></i>
                  <span className="font-bold text-[#222222]">{streakCount}</span>
                </div>
                
                <div className="relative">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center space-x-2 focus:outline-none"
                  >
                    <div className="w-10 h-10 bg-[#414BEA] rounded-full flex items-center justify-center text-white font-bold">
                      {user?.name?.charAt(0) || user?.email?.charAt(0)}
                    </div>
                  </button>
                  
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2"
                    >
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-gray-800 hover:bg-[#D9E2FF] transition"
                        onClick={() => setIsOpen(false)}
                      >
                        <i className="fas fa-user mr-2"></i>
                        Profile
                      </Link>
                      <button
                        onClick={() => {
                          setIsOpen(false)
                          handleLogout()
                        }}
                        className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-[#D9E2FF] transition"
                      >
                        <i className="fas fa-sign-out-alt mr-2"></i>
                        Logout
                      </button>
                    </motion.div>
                  )}
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-[#414BEA] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#525CEB] transition"
              >
                Sign In
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl"
          >
            <i className={`fas fa-${isOpen ? 'times' : 'bars'}`}></i>
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden mt-4 pb-4"
          >
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className="text-[#222222] hover:text-[#414BEA] transition font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                Play
              </Link>
              <Link
                to="/leaderboard"
                className="text-[#222222] hover:text-[#414BEA] transition font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                Leaderboard
              </Link>
              
              {isAuthenticated ? (
                <>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#414BEA] rounded-full flex items-center justify-center text-white">
                        {user?.name?.charAt(0)}
                      </div>
                      <span className="font-medium">{user?.name || user?.email}</span>
                    </div>
                  </div>
<button
  onClick={() => {
    if (window.confirm("Reset today's puzzle?")) {
      indexedDB.deleteDatabase('LogicLooperDB');
      localStorage.clear();
      window.location.reload();
    }
  }}
  className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg text-sm w-fit"
>
  Reset Puzzle
</button>

                  <Link
                    to="/profile"
                    className="text-left text-[#222222] hover:text-[#414BEA] transition font-medium py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <i className="fas fa-user mr-2"></i>
                    Profile
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      handleLogout()
                    }}
                    className="text-left text-[#F05537] hover:text-[#F05537]/80 transition font-medium py-2"
                  >
                    <i className="fas fa-sign-out-alt mr-2"></i>
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="bg-[#414BEA] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#525CEB] transition text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar