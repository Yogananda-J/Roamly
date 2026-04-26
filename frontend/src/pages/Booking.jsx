import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../lib/api'
import Loader from '../components/Loader'
import BackButton from '../components/BackButton'
import Button from '../components/Button'

export default function Booking() {
  const { id } = useParams()
  const [trip, setTrip] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedSeats, setSelectedSeats] = useState(1)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [date, setDate] = useState('')
  const [passengers, setPassengers] = useState([])
  const [showPassengerForm, setShowPassengerForm] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    // Get date from URL query params
    const urlParams = new URLSearchParams(window.location.search)
    const travelDate = urlParams.get('date')
    if (travelDate && travelDate !== 'null') {
      setDate(travelDate)
    }
    
    api.get(`/api/routes/${id}`)
      .then(res => {
        if (res.data) {
          setTrip(res.data)
        } else {
          setTrip(null)
        }
      })
      .catch((error) => {
        console.error('Failed to load route:', error)
        setTrip(null)
      })
  }, [id])

  // Handle passenger form changes
  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers]
    if (!updatedPassengers[index]) {
      updatedPassengers[index] = {}
    }
    updatedPassengers[index][field] = value
    setPassengers(updatedPassengers)
  }

  // Validate passenger details
  const validatePassengers = () => {
    if (passengers.length !== selectedSeats) {
      return false
    }
    
    return passengers.every(p => 
      p.name && p.age && p.phone && p.aadhar &&
      p.age >= 1 && p.age <= 120 &&
      p.phone.length >= 10 &&
      p.aadhar.length >= 12
    )
  }

  const proceedToPassengerDetails = () => {
    if (!date || date === 'null') {
      alert('Please select a travel date')
      return
    }
    
    // Initialize empty passenger forms
    const emptyPassengers = Array(selectedSeats).fill(null).map(() => ({
      name: '',
      age: '',
      phone: '',
      aadhar: ''
    }))
    setPassengers(emptyPassengers)
    setShowPassengerForm(true)
  }

  const book = async () => {
    if (!validatePassengers()) {
      alert('Please fill all passenger details correctly')
      return
    }
    
    setBookingLoading(true)
    try {
      const bookingData = {
        routeId: id,
        date: date,
        seatsBooked: selectedSeats,
        passengers: passengers
      }
      const res = await api.post('/api/bookings', bookingData)
      
      if (res.data.booking) {
        alert(`Booking confirmed! Reference: ${res.data.booking.bookingReference}`)
        nav('/dashboard')
      }
    } catch (err) {
      console.error('Booking error:', err)
      if (err.response?.data?.error) {
        alert(err.response.data.error)
      } else {
        alert('Booking failed. Please try again.')
      }
    } finally {
      setBookingLoading(false)
    }
  }

  const totalPrice = trip ? trip.price * selectedSeats : 0
  const maxSeats = trip ? trip.availableSeats : 1

  if (!trip) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mb-4">
          <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Trip Not Found</h2>
        <p className="text-gray-600 mb-6">The trip you're looking for doesn't exist or has been removed.</p>
        <Button
          onClick={() => nav('/search')}
          variant="primary"
          size="md"
        >
          Search for Trips
        </Button>
      </div>
    </div>
  )

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-gray-50 min-h-screen pt-20"
    >
      <div className="max-w-4xl mx-auto px-5 pb-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center gap-4 mb-6">
            <BackButton variant="primary" />
            <h1 className="text-3xl font-bold text-gray-900">Review Your Booking</h1>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{trip.title}</h2>
                  <p className="text-sm text-gray-500 mt-1">Trip ID: {trip._id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Trip Type</p>
                  <p className="text-lg font-semibold text-indigo-600 capitalize">
                    {trip.type === 'flight' ? '✈️ Flight' : trip.type === 'bus' ? '🚌 Bus' : '🚆 Train'}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-sm text-gray-500 mb-1">From</p>
                  <p className="text-lg font-semibold text-gray-900">{trip.from}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">To</p>
                  <p className="text-lg font-semibold text-gray-900">{trip.to}</p>
                </div>
              </div>

              {/* Date Selection */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-700 mb-3">Travel Date</p>
                <input
                  type="date"
                  value={date && date !== 'undefined' && date !== 'null' ? date : ''}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              {/* Time Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-700 mb-3">Schedule Details</p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Departure</p>
                    <p className="text-lg font-bold text-gray-900">{trip.departureTime}</p>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-2">{trip.duration}</p>
                      <div className="w-20 h-0.5 bg-indigo-300 relative">
                        <div className="absolute -top-1 left-0 w-2 h-2 bg-indigo-600 rounded-full"></div>
                        <div className="absolute -top-1 right-0 w-2 h-2 bg-indigo-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Arrival</p>
                    <p className="text-xl font-bold text-gray-900">{trip.arrivalTime}</p>
                  </div>
                </div>
              </div>

              {/* Seat Selection */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-700 mb-3">Seat Selection</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Number of Seats</label>
                    <select
                      value={selectedSeats}
                      onChange={(e) => setSelectedSeats(Number(e.target.value))}
                      max={maxSeats}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      {Array.from({ length: Math.min(maxSeats, 10) }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Available</label>
                    <p className={`text-lg font-semibold ${trip.availableSeats <= 10 ? 'text-red-600' : 'text-green-600'}`}>
                      {trip.availableSeats <= 10 ? `Only ${trip.availableSeats} seats left!` : `${trip.availableSeats} seats available`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Travel Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {date ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : 'Not selected'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Seats Available</p>
                  <p className={`text-lg font-semibold ${trip.availableSeats <= 10 ? 'text-red-600' : 'text-green-600'}`}>
                    {trip.availableSeats <= 10 ? `Only ${trip.availableSeats} seats left!` : `${trip.availableSeats} seats available`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {trip.description && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Details</h3>
                <p className="text-sm text-gray-500">{trip.description}</p>
              </div>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-700 mb-1">Total Price</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-indigo-600">₹{trip.price.toLocaleString('en-IN')}</p>
                  <span className="text-lg text-gray-600">× {selectedSeats}</span>
                  <span className="text-4xl font-bold text-indigo-600">= ₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">₹{trip.price.toLocaleString('en-IN')} per person</p>
              </div>
            </div>
          </div>

          {!showPassengerForm ? (
          <div className="space-y-4">
            <button
              onClick={proceedToPassengerDetails}
              disabled={!date || !trip.availableSeats || selectedSeats > trip.availableSeats}
              className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Passenger Details
            </button>
            <button
              onClick={() => nav('/search')}
              className="w-full border border-gray-200 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Passenger Details Form */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Passenger Details</h3>
              <div className="space-y-6">
                {Array.from({ length: selectedSeats }, (_, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Passenger {index + 1}</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={passengers[index]?.name || ''}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                          placeholder="Enter full name"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Age *
                        </label>
                        <input
                          type="number"
                          value={passengers[index]?.age || ''}
                          onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value))}
                          placeholder="Enter age"
                          min="1"
                          max="120"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={passengers[index]?.phone || ''}
                          onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                          placeholder="Enter 10-digit phone number"
                          pattern="[0-9]{10}"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Aadhar Number *
                        </label>
                        <input
                          type="text"
                          value={passengers[index]?.aadhar || ''}
                          onChange={(e) => handlePassengerChange(index, 'aadhar', e.target.value)}
                          placeholder="Enter 12-digit Aadhar number"
                          pattern="[0-9]{12}"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={book}
                disabled={bookingLoading || !validatePassengers()}
                className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {bookingLoading ? 'Confirming Booking...' : 'Confirm Booking'}
              </button>
              <button
                onClick={() => setShowPassengerForm(false)}
                className="w-full border border-gray-200 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Back to Seat Selection
              </button>
            </div>
          </div>
        )}
        </motion.div>
      </div>
    </motion.div>
  )
}
