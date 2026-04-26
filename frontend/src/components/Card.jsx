import React from 'react'
import { motion } from 'framer-motion'

export default function Card({ children, onClick, className = '', hover = true, ...props }) {
  const baseClasses = 'bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-300'
  const hoverClasses = hover ? 'hover:shadow-xl hover:border-indigo-200 hover:scale-105' : ''
  const paddingClasses = 'p-6'
  
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(99, 102, 241, 0.15)' } : {}}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${paddingClasses} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
