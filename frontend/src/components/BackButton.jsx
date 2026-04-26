import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function BackButton({ 
  className = '', 
  children = 'Back',
  onClick,
  variant = 'default' // 'default', 'primary', 'secondary'
}) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      navigate(-1)
    }
  }

  const baseClasses = "inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200"
  
  const variantClasses = {
    default: "text-gray-600 hover:text-gray-900 hover:bg-gray-100",
    primary: "text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50",
    secondary: "text-gray-500 hover:text-gray-700 hover:bg-gray-50 border border-gray-200"
  }

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`

  return (
    <button
      onClick={handleClick}
      className={combinedClasses}
      title="Go back (Alt+Left Arrow)"
    >
      {children}
    </button>
  )
}
