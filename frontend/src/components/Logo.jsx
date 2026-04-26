import React from 'react'

export default function Logo({ size = "medium", className = "" }) {
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12", 
    large: "w-16 h-16",
    xlarge: "w-20 h-20"
  }

  const textSizes = {
    small: "text-lg",
    medium: "text-xl",
    large: "text-2xl", 
    xlarge: "text-3xl"
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Clean Roamly Logo - Simple R with location pin */}
      <div className={`${sizeClasses[size]} relative`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Gradient definition */}
          <defs>
            <linearGradient id="roamlyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          
          {/* Clean R letter with location pin integration */}
          <g>
            {/* Main R shape */}
            <path
              d="M 25 25 L 25 75 L 35 75 L 35 50 L 50 50 C 60 50, 65 45, 65 35 C 65 25, 60 20, 50 20 L 25 20 Z M 35 30 L 48 30 C 52 30, 55 33, 55 37 C 55 41, 52 44, 48 44 L 35 44 Z"
              fill="url(#roamlyGradient)"
            />
            
            {/* Location pin integrated into R */}
            <circle cx="45" cy="35" r="4" fill="white" opacity="0.9"/>
            <path
              d="M 45 31 C 43 31, 41 33, 41 35 C 41 37, 43 39, 45 39 C 47 39, 49 37, 49 35 C 49 33, 47 31, 45 31 Z"
              fill="url(#roamlyGradient)"
            />
            
            {/* Small dot for location pin point */}
            <path
              d="M 45 42 L 43 50 L 45 48 L 47 50 Z"
              fill="url(#roamlyGradient)"
            />
          </g>
        </svg>
      </div>
      
      {/* Brand Name */}
      <div className="flex flex-col">
        <span className={`${textSizes[size]} font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent leading-tight`}>
          Roamly
        </span>
        <span className="text-xs text-gray-500 tracking-wider">
          DISCOVER YOUR JOURNEY
        </span>
      </div>
    </div>
  )
}
