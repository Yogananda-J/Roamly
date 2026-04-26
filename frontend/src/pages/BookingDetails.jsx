import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../lib/api'
import Card from '../components/Card'
import Button from '../components/Button'
import Loader from '../components/Loader'
import BackButton from '../components/BackButton'

export default function BookingDetails() {
  const { id } = useParams()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await api.get(`/api/bookings/${id}`)
        setBooking(res.data)
      } catch (error) {
        console.error('Failed to fetch booking:', error)
        setBooking(null)
      } finally {
        setLoading(false)
      }
    }

    fetchBooking()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader />
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Booking Not Found</h2>
          <p className="text-gray-600 mb-6">The booking you're looking for doesn't exist.</p>
          <Button
            onClick={() => nav('/dashboard')}
            variant="primary"
            size="md"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-50 py-10"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <BackButton variant="primary" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Booking Details</h1>
                <p className="text-gray-600 mt-1">View your complete booking information</p>
              </div>
            </div>
            <Button
              onClick={() => nav('/dashboard')}
              variant="outline"
              size="md"
            >
              Back to Dashboard
            </Button>
          </div>

          <div className="grid gap-6">
            {/* Booking Confirmation Card */}
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Booking Confirmed</h3>
                  <p className="text-green-700">Your booking has been successfully confirmed</p>
                  <p className="text-sm text-green-600 mt-2">Reference: {booking.bookingReference}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {booking.status}
                </span>
              </div>
            </Card>

            {/* Route Information */}
            <Card>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Route Information</h3>
                <span className="px-2 py-1 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
                  {booking.routeId?.type}
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{booking.routeId?.name}</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="font-medium text-lg">{booking.routeId?.from} → {booking.routeId?.to}</p>
                    <div className="flex items-center gap-4">
                      <span>{booking.routeId?.departureTime} → {booking.routeId?.arrivalTime}</span>
                      <span>({booking.routeId?.duration})</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <p>Date: {new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                      <p>Seats: {booking.seatsBooked}</p>
                    </div>
                    <p className="text-2xl font-bold text-indigo-600">₹{booking.totalPrice.toLocaleString('en-IN')}</p>
                  </div>
                </div>
                
                {booking.routeId?.description && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Details</h4>
                    <p className="text-gray-600">{booking.routeId.description}</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Passenger Information */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Passenger Information</h3>
              <div className="space-y-4">
                {booking.passengers?.map((passenger, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Passenger {index + 1}</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Name</p>
                        <p className="font-medium">{passenger.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Age</p>
                        <p className="font-medium">{passenger.age} years</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Phone</p>
                        <p className="font-medium">{passenger.phone}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Aadhar Number</p>
                        <p className="font-medium">****{passenger.aadhar?.slice(-4)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Booking Summary */}
            <Card className="bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking ID</span>
                  <span className="font-medium">{booking._id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking Date</span>
                  <span className="font-medium">{new Date(booking.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Travel Date</span>
                  <span className="font-medium">{new Date(booking.date).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Number of Seats</span>
                  <span className="font-medium">{booking.seatsBooked}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per Seat</span>
                  <span className="font-medium">₹{(booking.totalPrice / booking.seatsBooked).toLocaleString('en-IN')}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-semibold">Total Price</span>
                    <span className="text-xl font-bold text-indigo-600">₹{booking.totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
