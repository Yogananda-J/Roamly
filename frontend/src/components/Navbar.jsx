import React, { useContext, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AppContext } from '../store/AppContext'

export default function Navbar() {
  const token = localStorage.getItem('token')
  const nav = useNavigate()
  const location = useLocation()
  const { user, setUser } = useContext(AppContext)

  // Restore user data from localStorage on component mount
  useEffect(() => {
    if (token && !user) {
      try {
        const storedUserData = localStorage.getItem('userData')
        if (storedUserData) {
          const userData = JSON.parse(storedUserData)
          setUser(userData)
        }
      } catch (error) {
        console.error('Failed to restore user data:', error)
        // Clear corrupted data
        localStorage.removeItem('userData')
        localStorage.removeItem('token')
      }
    }
  }, [token, user, setUser])

  // Check token expiration (optional - for enhanced security)
  useEffect(() => {
    if (token) {
      try {
        // Simple token validation - check if token exists and has valid format
        const tokenParts = token.split('.')
        if (tokenParts.length !== 3) {
          // Invalid JWT format
          logout()
          return
        }
        
        // You could also decode the JWT to check expiration
        // This is optional and requires a JWT library
        const payload = JSON.parse(atob(tokenParts[1]))
        const currentTime = Date.now() / 1000
        
        // Check if token is expired (with 1 hour buffer)
        if (payload.exp && payload.exp < currentTime - 3600) {
          logout()
        }
      } catch (error) {
        // Token is invalid, logout user
        logout()
      }
    }
  }, [token])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userData')
    localStorage.removeItem('userEmail')
    setUser(null)
    nav('/')
  }

  const isActive = (path) => {
    const exactMatch = location.pathname === path
    const homeMatch = path === '/' && (location.pathname === '/' || location.pathname === '')
    return exactMatch || homeMatch
  }

  // Get user initial - fallback to 'U' if no user data
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U'

  return (
    <nav className="w-full border-b border-gray-200 bg-white h-16">
      <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center">
          <Link 
            to="/" 
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
            title="Go to Home"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 leading-none">Roamly</h2>
              <p className="text-xs text-gray-500 leading-none">Discover your journey</p>
            </div>
          </Link>
        </div>

        {/* Center - Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={`text-sm font-medium transition-colors ${
              isActive('/') 
                ? 'text-indigo-600' 
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/search" 
            className={`text-sm font-medium transition-colors ${
              isActive('/search') 
                ? 'text-indigo-600' 
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            Search
          </Link>
          <Link 
            to="/dashboard" 
            className={`text-sm font-medium transition-colors ${
              isActive('/dashboard') 
                ? 'text-indigo-600' 
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            Dashboard
          </Link>
        </div>

        {/* Right - User Actions */}
        <div className="flex items-center gap-3">
          {token ? (
            <>
              <button
                onClick={() => nav('/profile')}
                className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm hover:bg-indigo-700 transition-colors"
              >
                {userInitial}
              </button>
              <button
                onClick={logout}
                className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-600 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-sm text-gray-600 hover:text-indigo-600 font-medium"
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
