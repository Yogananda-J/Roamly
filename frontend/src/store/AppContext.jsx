import React, { createContext, useState, useEffect } from 'react'

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Initialize user state from localStorage on app load
  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedUserData = localStorage.getItem('userData')
    
    if (token && storedUserData && !user) {
      try {
        const userData = JSON.parse(storedUserData)
        setUser(userData)
      } catch (error) {
        console.error('Failed to parse stored user data:', error)
        localStorage.removeItem('userData')
        localStorage.removeItem('token')
      }
    }
  }, [user])

  return <AppContext.Provider value={{ user, setUser, favorites, setFavorites }}>{children}</AppContext.Provider>;
}
