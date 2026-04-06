import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#222222] text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-[#414BEA] to-[#7752FE] rounded-lg flex items-center justify-center">
                <i className="fas fa-puzzle-piece text-white text-sm"></i>
              </div>
              <span className="font-bold text-lg">LogicLooper</span>
            </div>
            <p className="text-gray-400 text-sm">
              Daily puzzle game to challenge your mind and track your progress.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#414BEA] transition">Play</Link></li>
              <li><Link to="/leaderboard" className="hover:text-[#414BEA] transition">Leaderboard</Link></li>
              <li><Link to="/profile" className="hover:text-[#414BEA] transition">Profile</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#414BEA] transition">FAQ</a></li>
              <li><a href="#" className="hover:text-[#414BEA] transition">Contact</a></li>
              <li><a href="#" className="hover:text-[#414BEA] transition">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <i className="fas fa-envelope mr-2"></i>
                design@bluestock.in
              </li>
              <li>
                <i className="fas fa-globe mr-2"></i>
                www.bluestock.in
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Logic Looper. All rights reserved. Bluestock Fintech.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer