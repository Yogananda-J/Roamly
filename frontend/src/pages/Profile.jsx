import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import BackButton from '../components/BackButton'
import { AppContext } from '../store/AppContext'

export default function Profile() {
  const { user } = useContext(AppContext)
  const [userStats, setUserStats] = useState({
    memberSince: 'January 2024',
    totalBookings: 0,
    upcomingTrips: 0
  })

  // Fetch user statistics from backend
  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('/api/user/stats', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          
          if (response.ok) {
            const stats = await response.json()
            setUserStats(stats)
          }
        }
      } catch (error) {
        console.error('Failed to fetch user stats:', error)
      }
    }

    fetchUserStats()
  }, [])

  // Fallback user data if context is empty
  const displayUser = user || { 
    name: 'Guest User', 
    email: 'guest@example.com'
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="bg-gray-50 min-h-screen pt-20"
    >
      <div className="max-w-4xl mx-auto px-5 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <BackButton variant="primary" />
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">{displayUser.name.charAt(0).toUpperCase()}</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">{displayUser.name}</h2>
                <p className="text-sm text-gray-500 mb-4">{displayUser.email}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Member Since</span>
                    <span className="font-medium text-gray-900">{userStats.memberSince}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Bookings</span>
                    <span className="font-medium text-gray-900">{userStats.totalBookings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Upcoming Trips</span>
                    <span className="font-medium text-gray-900">{userStats.upcomingTrips}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="md:col-span-2">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Details</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={displayUser.name}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={displayUser.email}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    readOnly
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
                    Save Changes
                  </button>
                  <button className="border border-gray-200 px-6 py-2.5 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-600">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
