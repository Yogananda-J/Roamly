import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import LocationSearchInput from './LocationSearchInput'
import Button from './Button'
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
    <section className="bg-gray-50 min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-5 pb-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Journey Starts Here</h1>
          <p className="text-sm text-gray-500">Explore. Book. Roam. Your seamless travel experience begins with Roamly.</p>
        </div>

        {/* Search Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8 max-w-4xl mx-auto">
          {/* Trip Type Tabs */}
          <div className="flex justify-center gap-3 mb-6">
            {['flights', 'buses', 'trains'].map(type => ({
              label: type.charAt(0).toUpperCase() + type.slice(1),
              value: type
            })).map(type => (
              <button
                key={type.value}
                onClick={() => setTripType(type.value)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                  tripType === type.value 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* From Field */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-lg">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <LocationSearchInput
                  value={from}
                  onChange={setFrom}
                  placeholder="Enter departure city"
                  excludeLocation={to}
                  className="border-0 p-0 focus:ring-0 text-sm flex-1"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex items-center justify-center lg:mt-7">
              <button
                onClick={swapLocations}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                title="Swap From/To"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
            </div>

            {/* To Field */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-lg">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <LocationSearchInput
                  value={to}
                  onChange={setTo}
                  placeholder="Enter arrival city"
                  excludeLocation={from}
                  className="border-0 p-0 focus:ring-0 text-sm flex-1"
                />
              </div>
            </div>

            {/* Date Field */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-lg">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  type="date"
                  className="border-0 p-0 focus:ring-0 text-sm flex-1"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={doSearch}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Search
              </button>
            </div>
          </div>

          {/* Quick Suggestions */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-3">Popular Routes:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions[tripType === 'flight' ? 'flights' : tripType === 'bus' ? 'buses' : 'trains'].map((route, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setFrom(route.from)
                    setTo(route.to)
                  }}
                  className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  {route.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Popular Routes */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Popular Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-gray-900">₹2,499</span>
                <span className="text-sm text-gray-500">Flight</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Bengaluru → Delhi</h3>
              <p className="text-sm text-gray-500">2h 30m • Daily Available</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-gray-900">₹899</span>
                <span className="text-sm text-gray-500">Bus</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Mumbai → Pune</h3>
              <p className="text-sm text-gray-500">3h 15m • Every Hour</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-gray-900">₹450</span>
                <span className="text-sm text-gray-500">Train</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Chennai → Bengaluru</h3>
              <p className="text-sm text-gray-500">6h 30m • Multiple Daily</p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Why Choose Roamly</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Lightning Fast</h3>
              <p className="text-sm text-gray-500">Book in seconds with our streamlined process</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">100% Secure</h3>
              <p className="text-sm text-gray-500">Bank-level security for all transactions</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-500">Always here when you need us</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Best Prices</h3>
              <p className="text-sm text-gray-500">Guaranteed lowest fares</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
