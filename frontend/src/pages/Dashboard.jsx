import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import api from '../lib/api'
import Card from '../components/Card'
import Button from '../components/Button'
import Loader from '../components/Loader'
import BackButton from '../components/BackButton'

export default function Dashboard() {
  const [bookings, setBookings] = useState(null)
  const nav = useNavigate()

  useEffect(() => {
    // Fetch user's bookings from the new API
    api.get('/api/bookings/user')
      .then(res => {
        setBookings(res.data)
      })
      .catch((error) => {
        console.error('Failed to fetch bookings:', error)
        setBookings([])
      })
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-gray-50 min-h-screen pt-20"
    >
      <div className="max-w-6xl mx-auto px-5 pb-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <BackButton variant="primary" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
                <p className="text-sm text-gray-500 mt-1">View and manage all your trip bookings</p>
              </div>
            </div>
            <button
              onClick={() => nav('/search')}
              className="bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Book New Trip
            </button>
          </div>

          {!bookings && (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          )}

          {bookings && bookings.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="mb-4">
                <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2v2a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No bookings yet</h2>
              <p className="text-sm text-gray-500 mb-4">You haven't made any bookings yet.</p>
              <button
                onClick={() => nav('/search')}
                className="bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Search for Trips
              </button>
            </motion.div>
          )}

          {bookings && bookings.length > 0 && (
            <div className="grid gap-4">
              {bookings.map((booking, idx) => (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <h3 className="text-xl font-semibold text-gray-900">{booking.routeId?.name || 'Trip'}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                        <div className="space-y-2 text-sm text-gray-500">
                          <p className="font-medium text-gray-700">{booking.routeId?.from} → {booking.routeId?.to}</p>
                          <div className="flex items-center gap-4">
                            <span>{booking.routeId?.departureTime} → {booking.routeId?.arrivalTime}</span>
                            <span>({booking.routeId?.duration})</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <p>Date: {new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                            <p>Seats: {booking.seatsBooked}</p>
                          </div>
                          <p className="text-lg font-semibold text-indigo-600">₹{booking.totalPrice.toLocaleString('en-IN')}</p>
                          <p className="text-xs text-gray-500">Booking Reference: {booking.bookingReference}</p>
                          <button
                            onClick={() => nav(`/booking-details/${booking._id}`)}
                            className="border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
