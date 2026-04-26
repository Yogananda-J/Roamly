import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-6 mt-12">
      <div className="max-w-6xl mx-auto text-center">© {new Date().getFullYear()} TravelBook</div>
    </footer>
  )
}
