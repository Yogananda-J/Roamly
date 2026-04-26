import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../lib/api'
import Card from '../components/Card'
import Button from '../components/Button'
import Loader from '../components/Loader'
import BackButton from '../components/BackButton'
import LocationSearchInput from '../components/LocationSearchInput'

export default function Search() {
  const location = useLocation()
  const q = new URLSearchParams(location.search)
  const navigate = useNavigate()
  const [trips, setTrips] = useState(null)
  const [filteredTrips, setFilteredTrips] = useState([])

  // Handle navbar search query
  useEffect(() => {
    const query = q.get('q')
    if (query && !q.get('from') && !q.get('to')) {
      // If only a query parameter exists, treat it as a general search
      // You could redirect to home with the query populated
      navigate(`/?search=${encodeURIComponent(query)}`)
    }
  }, [q.get('q')])

  // Add fallback data for when no results are found
  const fallbackRoutes = [
    {
      _id: 'fallback-1',
      name: 'Bengaluru to Delhi Express',
      from: 'Bengaluru',
      to: 'Delhi',
      type: 'flight',
      departureTime: '08:00',
      arrivalTime: '11:15',
      duration: '3h 15m',
      price: 5500,
      availableSeats: 120,
      description: 'Popular flight route with excellent service'
    },
    {
      _id: 'fallback-2',
      name: 'Bengaluru to Mysuru Bus',
      from: 'Bengaluru',
      to: 'Mysuru',
      type: 'bus',
      departureTime: '09:00',
      arrivalTime: '12:00',
      duration: '3h',
      price: 450,
      availableSeats: 40,
      description: 'Comfortable bus service with amenities'
    },
    {
      _id: 'fallback-3',
      name: 'Mysuru to Bengaluru Train',
      from: 'Mysuru',
      to: 'Bengaluru',
      type: 'train',
      departureTime: '07:30',
      arrivalTime: '10:00',
      duration: '2h 30m',
      price: 300,
      availableSeats: 200,
      description: 'Scenic train journey through Karnataka'
    }
  ]
  
  // Filter states
  const [selectedTypes, setSelectedTypes] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('price-low')
  const [filterFrom, setFilterFrom] = useState('')
  const [filterTo, setFilterTo] = useState('')

  useEffect(() => {
    const params = {}
    if (q.get('from')) params.from = q.get('from')
    if (q.get('to')) params.to = q.get('to')
    if (q.get('date')) params.date = q.get('date')
    if (q.get('type')) params.type = q.get('type')
    
    api.get('/api/routes', { params }).then(res => {
      const data = Array.isArray(res.data) ? res.data : []
      setTrips(data)
      setFilteredTrips(data)
    }).catch((error) => {
      console.error('Search API error:', error)
      setTrips([])
      setFilteredTrips([])
    })
  }, [location.search])

  useEffect(() => {
    if (!trips || !Array.isArray(trips)) {
      setFilteredTrips([])
      return
    }
    
    let filtered = [...trips]
    
    // Filter by From location
    if (filterFrom) {
      filtered = filtered.filter(trip => 
        trip.from.toLowerCase().includes(filterFrom.toLowerCase())
      )
    }
    
    // Filter by To location
    if (filterTo) {
      filtered = filtered.filter(trip => 
        trip.to.toLowerCase().includes(filterTo.toLowerCase())
      )
    }
    
    // Filter by transport type
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(trip => selectedTypes.includes(trip.type))
    }
    
    // Filter by price range
    if (minPrice) {
      filtered = filtered.filter(trip => trip.price >= Number(minPrice))
    }
    if (maxPrice) {
      filtered = filtered.filter(trip => trip.price <= Number(maxPrice))
    }
    
    // Sort results
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'departure-early':
        filtered.sort((a, b) => a.departureTime.localeCompare(b.departureTime))
        break
      case 'departure-late':
        filtered.sort((a, b) => b.departureTime.localeCompare(a.departureTime))
        break
      default:
        break
    }
    
    setFilteredTrips(filtered)
  }, [trips, selectedTypes, minPrice, maxPrice, sortBy, filterFrom, filterTo])

  const toggleType = (type) => {
    setSelectedTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const clearFilters = () => {
    setSelectedTypes([])
    setMinPrice('')
    setMaxPrice('')
    setSortBy('price-low')
    setFilterFrom('')
    setFilterTo('')
  }

  const getTypeEmoji = (type) => {
    switch(type) {
      case 'flight': return '✈️'
      case 'bus': return '🚌'
      case 'train': return '🚆'
      default: return '🚗'
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-gray-50 min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-5 pb-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <BackButton variant="primary" />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Search Results</h1>
            <p className="text-sm text-gray-500 mt-1">
              {q.get('from') && q.get('to') 
                ? `${q.get('from')} → ${q.get('to')}` 
                : 'All available routes'}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="md:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-4 sticky top-20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Clear All
                </button>
              </div>
              
              {/* From Location Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📍 From Location
                </label>
                <LocationSearchInput
                  value={filterFrom}
                  onChange={setFilterFrom}
                  placeholder="Enter departure city"
                  className="border border-gray-200 rounded-lg"
                />
              </div>

              {/* To Location Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🎯 To Location
                </label>
                <LocationSearchInput
                  value={filterTo}
                  onChange={setFilterTo}
                  placeholder="Enter destination city"
                  className="border border-gray-200 rounded-lg"
                />
              </div>

              {/* Transport Type Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Transport Type</label>
                <div className="space-y-2">
                  {[
                    { id: 'flight', label: '✈️ Flights' },
                    { id: 'bus', label: '🚌 Buses' },
                    { id: 'train', label: '🚆 Trains' }
                  ].map(type => (
                    <label key={type.id} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type.id)}
                        onChange={() => toggleType(type.id)}
                        className="mr-2 text-indigo-600 rounded focus:ring-indigo-500 border-gray-200"
                      />
                      <span className="text-sm text-gray-700">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Min Price</label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Max Price</label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="10000"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Sort Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="departure-early">Departure: Early to Late</option>
                  <option value="departure-late">Departure: Late to Early</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Results Grid */}
          <main className="md:col-span-3">
            {/* Route Display */}
            {(filterFrom || filterTo || q.get('from') || q.get('to')) && (
              <div className="mb-4 p-3 bg-white border border-gray-200 rounded-xl">
                <p className="text-sm font-medium text-gray-700">
                  Showing results for: {filterFrom || q.get('from') || 'Any'} → {filterTo || q.get('to') || 'Any'}
                </p>
              </div>
            )}

            {!trips && <Loader />}

            {trips && filteredTrips.length === 0 && (
              <div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 mb-8">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No exact matches found</h3>
                  <p className="text-sm text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                  <button
                    onClick={clearFilters}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                  >
                    Clear Filters
                  </button>
                </motion.div>

                {/* Popular Routes */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Popular Routes</h3>
                  <div className="grid gap-4">
                    {fallbackRoutes.map((route, idx) => (
                      <motion.div
                        key={route._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between">
                            {/* Left - Departure */}
                            <div className="flex-1">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-gray-900">{route.departureTime}</p>
                                <p className="text-sm font-semibold text-gray-900">{route.from}</p>
                                <p className="text-xs text-gray-500">{new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                              </div>
                            </div>

                            {/* Middle - Duration */}
                            <div className="flex-1">
                              <div className="text-center">
                                <p className="text-sm text-gray-500 mb-1 font-medium">{route.duration}</p>
                                <div className="relative">
                                  <div className="h-0.5 bg-gray-300"></div>
                                  <div className="absolute -top-1.5 left-0 w-3 h-3 bg-indigo-600 rounded-full"></div>
                                  <div className="absolute -top-1.5 right-0 w-3 h-3 bg-indigo-600 rounded-full"></div>
                                </div>
                              </div>
                            </div>

                            {/* Right - Arrival */}
                            <div className="flex-1">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-gray-900">{route.arrivalTime}</p>
                                <p className="text-sm font-semibold text-gray-900">{route.to}</p>
                                <p className="text-xs text-gray-500">{new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                              </div>
                            </div>

                            {/* Far Right - Price and Book */}
                            <div className="flex-1 text-right">
                              <div className="mb-2">
                                <p className="text-xl font-bold text-indigo-600">₹{route.price.toLocaleString('en-IN')}</p>
                                <p className="text-xs text-gray-500">per person</p>
                              </div>
                              <div className="flex items-center justify-end gap-2 mb-2">
                                <span className="text-lg">{getTypeEmoji(route.type)}</span>
                                <span className="text-sm font-medium text-gray-700 capitalize">{route.type}</span>
                              </div>
                              <p className="text-xs text-green-600 mb-2 font-medium">{route.totalSeats} seats available</p>
                              <button
                                onClick={() => navigate(`/booking/${route._id}?date=${new Date().toISOString().split('T')[0]}`)}
                                className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {trips && filteredTrips.length > 0 && (
              <div className="grid gap-4">
                {filteredTrips.map((t, idx) => (
                  <motion.div
                    key={t._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        {/* Left - Departure */}
                        <div className="flex-1">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900">{t.departureTime}</p>
                            <p className="text-sm font-semibold text-gray-900">{t.from}</p>
                            <p className="text-xs text-gray-500">{new Date(t.departureDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                          </div>
                        </div>

                        {/* Middle - Duration */}
                        <div className="flex-1">
                          <div className="text-center">
                            <p className="text-sm text-gray-500 mb-1 font-medium">{t.duration}</p>
                            <div className="relative">
                              <div className="h-0.5 bg-gray-300"></div>
                              <div className="absolute -top-1.5 left-0 w-3 h-3 bg-indigo-600 rounded-full"></div>
                              <div className="absolute -top-1.5 right-0 w-3 h-3 bg-indigo-600 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        {/* Right - Arrival */}
                        <div className="flex-1">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900">{t.arrivalTime}</p>
                            <p className="text-sm font-semibold text-gray-900">{t.to}</p>
                            <p className="text-xs text-gray-500">{new Date(t.arrivalDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                          </div>
                        </div>

                        {/* Far Right - Price and Book */}
                        <div className="flex-1 text-right">
                          <div className="mb-2">
                            <p className="text-xl font-bold text-indigo-600">₹{t.price.toLocaleString('en-IN')}</p>
                            <p className="text-xs text-gray-500">per person</p>
                          </div>
                          <div className="flex items-center justify-end gap-2 mb-2">
                            <span className="text-lg">{getTypeEmoji(t.type)}</span>
                            <span className="text-sm font-medium text-gray-700 capitalize">{t.type}</span>
                          </div>
                          <p className="text-xs text-green-600 mb-2 font-medium">{t.availableSeats} seats available</p>
                          <button
                            onClick={() => navigate(`/booking/${t._id}?date=${t.departureDate}`)}
                            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </motion.div>
  )
}
