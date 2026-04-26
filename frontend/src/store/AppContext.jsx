import React, { createContext, useState } from 'react'

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  return <AppContext.Provider value={{ user, setUser, favorites, setFavorites }}>{children}</AppContext.Provider>;
}
