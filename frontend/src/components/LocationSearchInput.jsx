import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import locations from '../data/locations'
import './LocationSearchInput.css'

export default function LocationSearchInput({ 
  value, 
  onChange, 
  placeholder, 
  disabled = false,
  excludeLocation = null 
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [filteredLocations, setFilteredLocations] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [selectedLocation, setSelectedLocation] = useState(null)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)

  // Debounce function
  const debounce = (func, delay) => {
    let timeoutId
    return (...args) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func.apply(this, args), delay)
    }
  }

  // Filter locations based on input
  const filterLocations = debounce((searchTerm) => {
    if (!searchTerm || searchTerm.length < 2) {
      setFilteredLocations([])
      return
    }

    const filtered = locations.filter(loc => {
      // Exclude the specified location (for to/from validation)
      if (excludeLocation && loc.code === excludeLocation.code) {
        return false
      }
      
      // Search in name, code, state, and country
      const searchLower = searchTerm.toLowerCase()
      return (
        loc.name.toLowerCase().includes(searchLower) ||
        loc.code.toLowerCase().includes(searchLower) ||
        loc.state.toLowerCase().includes(searchLower) ||
        loc.country.toLowerCase().includes(searchLower)
      )
    }).slice(0, 10) // Limit to 10 results

    setFilteredLocations(filtered)
  }, 300)

  // Handle input change
  const handleInputChange = (e) => {
    const newValue = e.target.value
    setInputValue(newValue)
    setIsOpen(true)
    
    // Clear selected location if user is typing
    if (selectedLocation && !newValue.includes(selectedLocation.name)) {
      setSelectedLocation(null)
      onChange({ name: '', code: '', fullName: '' })
    }
    
    filterLocations(newValue)
  }

  // Handle location selection
  const handleLocationSelect = (location) => {
    setSelectedLocation(location)
    setInputValue(location.fullName)
    onChange(location)
    setIsOpen(false)
    setFilteredLocations([])
  }

  // Handle input focus
  const handleInputFocus = () => {
    if (inputValue.length >= 2) {
      setIsOpen(true)
      filterLocations(inputValue)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        !inputRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || filteredLocations.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        // Focus first item if none selected
        if (!dropdownRef.current.querySelector('[data-selected="true"]')) {
          const firstItem = dropdownRef.current.querySelector('[data-index="0"]')
          if (firstItem) firstItem.setAttribute('data-selected', 'true')
        }
        break
      case 'ArrowUp':
        e.preventDefault()
        // Navigate up
        const selectedItem = dropdownRef.current.querySelector('[data-selected="true"]')
        if (selectedItem) {
          const currentIndex = parseInt(selectedItem.getAttribute('data-index'))
          const prevItem = dropdownRef.current.querySelector(`[data-index="${currentIndex - 1}"]`)
          if (prevItem) {
            selectedItem.setAttribute('data-selected', 'false')
            prevItem.setAttribute('data-selected', 'true')
          }
        }
        break
      case 'Enter':
        e.preventDefault()
        // Select highlighted item
        const highlightedItem = dropdownRef.current.querySelector('[data-selected="true"]')
        if (highlightedItem) {
          const index = parseInt(highlightedItem.getAttribute('data-index'))
          handleLocationSelect(filteredLocations[index])
        }
        break
      case 'Escape':
        setIsOpen(false)
        break
    }
  }

  // Initialize with provided value
  useEffect(() => {
    if (value && value.fullName) {
      setInputValue(value.fullName)
      setSelectedLocation(value)
    }
  }, [value])

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full px-2 py-1 pr-8 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed ${disabled ? 'text-gray-400' : 'text-gray-900'}`}
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Autocomplete Dropdown */}
      <AnimatePresence>
        {isOpen && filteredLocations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
          >
            {filteredLocations.map((location, index) => (
              <button
                key={location.code}
                data-index={index}
                data-selected="false"
                onClick={() => handleLocationSelect(location)}
                className="w-full px-4 py-3 text-left hover:bg-indigo-50 focus:bg-indigo-50 focus:outline-none border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">
                      {location.country === "India" ? "🇮🇳" : 
                       location.country === "United States" ? "🇺🇸" :
                       location.country === "United Arab Emirates" ? "🇦🇪" :
                       location.country === "United Kingdom" ? "🇬🇧" :
                       location.country === "Singapore" ? "🇸🇬" :
                       location.country === "Australia" ? "🇦🇺" :
                       location.country === "Japan" ? "🇯🇵" :
                       location.country === "Thailand" ? "🇹🇭" :
                       location.country === "Malaysia" ? "🇲🇾" :
                       location.country === "Hong Kong" ? "🇭🇰" :
                       location.country === "South Korea" ? "🇰🇷" :
                       location.country === "France" ? "🇫🇷" :
                       location.country === "Netherlands" ? "🇳🇱" :
                       location.country === "Germany" ? "🇩🇪" :
                       location.country === "Switzerland" ? "🇨🇭" :
                       location.country === "Canada" ? "🇨🇦" : "✈️"}
                    </span>
                    <div>
                      <div className="font-medium text-gray-900">
                        {location.name}
                        <span className="text-indigo-600 font-semibold ml-2">({location.code})</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {location.state}, {location.country}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* No Results */}
      <AnimatePresence>
        {isOpen && inputValue.length >= 2 && filteredLocations.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg"
          >
            <div className="px-4 py-3 text-gray-500 text-center">
              No locations found. Try a different search term.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
