import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home'
import Search from './pages/Search'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { AppProvider } from './store/AppContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Booking from './pages/Booking'
import BookingDetails from './pages/BookingDetails'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import LogoShowcase from './components/LogoShowcase'

export default function App() {
  const location = useLocation()
  return (
    <AppProvider>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/booking/:id" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path="/booking-details/:id" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/logo" element={<LogoShowcase />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </AppProvider>
  )
}
