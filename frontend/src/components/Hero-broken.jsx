import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import LocationSearchInput from './LocationSearchInput'
import locations from '../data/locations'

export default function Hero() {
  const [tripType, setTripType] = useState('flight')
  const [from, setFrom] = useState({ name: '', code: '', fullName: '' })
  const [to, setTo] = useState({ name: '', code: '', fullName: '' })
  const [date, setDate] = useState('')
  const nav = useNavigate()

  // Handle search query from navbar
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const searchQuery = urlParams.get('search')
    
    if (searchQuery) {
      // Try to match the search query to a location
      const matchedLocation = locations.find(loc => 
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.code.toLowerCase().includes(searchQuery.toLowerCase())
      )
      
      if (matchedLocation) {
        setFrom(matchedLocation)
      }
    }
  }, [])

  const swapLocations = () => {
    const temp = from
    setFrom(to)
    setTo(temp)
  }

  const doSearch = () => {
    if (!from.name || !to.name) {
      alert('Please select both departure and arrival locations')
      return
    }
    if (from.code === to.code) {
      alert('Departure and arrival locations cannot be the same')
      return
    }
    
    console.log('Searching with:', { from: from.name, to: to.name, date, type: tripType })
    
    const params = new URLSearchParams()
    params.set('from', from.name)
    params.set('to', to.name)
    if (date) params.set('date', date)
    params.set('type', tripType)
    nav(`/search?${params.toString()}`)
  }

  const suggestions = {
    flights: [
      { 
        label: 'Bengaluru → Delhi', 
        from: { name: 'Bengaluru', code: 'BLR', fullName: 'Bengaluru (BLR) - India' }, 
        to: { name: 'Delhi', code: 'DEL', fullName: 'Delhi (DEL) - India' }
      },
      { 
        label: 'Mumbai → Hyderabad', 
        from: { name: 'Mumbai', code: 'BOM', fullName: 'Mumbai (BOM) - India' }, 
        to: { name: 'Hyderabad', code: 'HYD', fullName: 'Hyderabad (HYD) - India' }
      },
      { 
        label: 'Chennai → Kolkata', 
        from: { name: 'Chennai', code: 'MAA', fullName: 'Chennai (MAA) - India' }, 
        to: { name: 'Kolkata', code: 'CCU', fullName: 'Kolkata (CCU) - India' }
      },
      { 
        label: 'Delhi → Dubai', 
        from: { name: 'Delhi', code: 'DEL', fullName: 'Delhi (DEL) - India' }, 
        to: { name: 'Dubai', code: 'DXB', fullName: 'Dubai (DXB) - UAE' }
      },
    ],
    buses: [
      { 
        label: 'Bengaluru → Mysuru', 
        from: { name: 'Bengaluru', code: 'BLR', fullName: 'Bengaluru (BLR) - India' }, 
        to: { name: 'Mysuru', code: 'MYQ', fullName: 'Mysuru (MYQ) - India' }
      },
      { 
        label: 'Chennai → Coimbatore', 
        from: { name: 'Chennai', code: 'MAA', fullName: 'Chennai (MAA) - India' }, 
        to: { name: 'Coimbatore', code: 'CJB', fullName: 'Coimbatore (CJB) - India' }
      },
      { 
        label: 'Hyderabad → Visakhapatnam', 
        from: { name: 'Hyderabad', code: 'HYD', fullName: 'Hyderabad (HYD) - India' }, 
        to: { name: 'Visakhapatnam', code: 'VTZ', fullName: 'Visakhapatnam (VTZ) - India' }
      },
    ],
    trains: [
      { 
        label: 'Chennai → Bengaluru', 
        from: { name: 'Chennai', code: 'MAA', fullName: 'Chennai (MAA) - India' }, 
        to: { name: 'Bengaluru', code: 'BLR', fullName: 'Bengaluru (BLR) - India' }
      },
      { 
        label: 'Delhi → Jaipur', 
        from: { name: 'Delhi', code: 'DEL', fullName: 'Delhi (DEL) - India' }, 
        to: { name: 'Jaipur', code: 'JAI', fullName: 'Jaipur (JAI) - India' }
      },
      { 
        label: 'Mumbai → Pune', 
        from: { name: 'Mumbai', code: 'BOM', fullName: 'Mumbai (BOM) - India' }, 
        to: { name: 'Pune', code: 'PNQ', fullName: 'Pune (PNQ) - India' }
      },
    ]
  }

  return (
    <section className="relative pt-20 pb-20 bg-gradient-to-br from-indigo-600 via-blue-500 to-purple-600 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Find Your Perfect Journey
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Search flights, buses, and trains across Karnataka and beyond. Book your next adventure with confidence.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 backdrop-blur-lg bg-opacity-95">
            {/* Trip Type Tabs */}
            <div className="flex flex-wrap justify-center mb-8 gap-2">
              {['flights', 'buses', 'trains'].map(type => ({
                label: type.charAt(0).toUpperCase() + type.slice(1),
                value: type
              })).map(type => (
                <button
                  key={type.value}
                  onClick={() => setTripType(type.value)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                    tripType === type.value
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            {/* Search Inputs */}
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
                  <LocationSearchInput
                    value={from}
                    onChange={setFrom}
                    placeholder="Search departure city..."
                    excludeLocation={to}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
                  <LocationSearchInput
                    value={to}
                    onChange={setTo}
                    placeholder="Search arrival city..."
                    excludeLocation={from}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Depart Date</label>
                  <input
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={doSearch}
                    className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Search
                  </button>
                </div>
              </div>
              
              {/* Swap Button */}
              <button
                onClick={swapLocations}
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-indigo-200 rounded-full p-2 hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200 shadow-md z-10"
                title="Swap From/To"
              >
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Depart Date</label>
                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={doSearch}
                  className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Search
                </button>
              </div>
            </div>
            
            {/* Swap Button */}
            <button
              onClick={swapLocations}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-indigo-200 rounded-full p-2 hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200 shadow-md z-10"
              title="Swap From/To"
            >
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>

          {/* Quick Suggestions */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 font-semibold mb-3">Popular Routes:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions[tripType === 'flight' ? 'flights' : tripType === 'bus' ? 'buses' : 'trains'].map((route, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setFrom(route.from)
                    setTo(route.to)
                  }}
                  className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-indigo-100 hover:text-indigo-700 transition"
                >
                  {route.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
