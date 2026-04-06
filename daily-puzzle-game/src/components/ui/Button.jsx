import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-[#414BEA] to-[#7752FE] text-white hover:shadow-lg',
    secondary: 'bg-[#F6F5F5] text-[#222222] hover:bg-gray-200',
    outline: 'border-2 border-[#414BEA] text-[#414BEA] hover:bg-[#D9E2FF]',
    danger: 'bg-[#F05537] text-white hover:bg-[#d14c33]',
    success: 'bg-green-500 text-white hover:bg-green-600'
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  }

  return (
    <motion.button
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-lg font-medium transition-all
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
        flex items-center justify-center space-x-2
      `}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {icon && <i className={`fas fa-${icon}`}></i>}
      <span>{children}</span>
    </motion.button>
  )
}

export default Button