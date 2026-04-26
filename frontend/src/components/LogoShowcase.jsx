import React from 'react'
import Logo from './Logo'

export default function LogoShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        {/* Main Logo Display */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <Logo size="xlarge" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">Roamly</h1>
          <p className="text-xl text-gray-300">Clean • Modern • Travel-Focused</p>
        </div>

        {/* Logo Variations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <h3 className="text-white text-sm font-medium mb-4">Small</h3>
            <div className="flex justify-center mb-4">
              <Logo size="small" />
            </div>
            <p className="text-gray-400 text-xs">32×32px • Icons</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <h3 className="text-white text-sm font-medium mb-4">Medium</h3>
            <div className="flex justify-center mb-4">
              <Logo size="medium" />
            </div>
            <p className="text-gray-400 text-xs">48×48px • Navigation</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <h3 className="text-white text-sm font-medium mb-4">Large</h3>
            <div className="flex justify-center mb-4">
              <Logo size="large" />
            </div>
            <p className="text-gray-400 text-xs">64×64px • Marketing</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <h3 className="text-white text-sm font-medium mb-4">XLarge</h3>
            <div className="flex justify-center mb-4">
              <Logo size="xlarge" />
            </div>
            <p className="text-gray-400 text-xs">80×80px • Hero</p>
          </div>
        </div>

        {/* Design Concept */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Design Concept</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-blue-400 font-semibold mb-3">� Clean Typography</h3>
              <p className="text-gray-300 mb-4">Bold, geometric "R" letter as the foundation - strong, readable, and professional</p>
              
              <h3 className="text-blue-400 font-semibold mb-3">📍 Location Integration</h3>
              <p className="text-gray-300">Subtle location pin integrated into the letter form, representing travel and destinations</p>
            </div>
            <div>
              <h3 className="text-blue-400 font-semibold mb-3">� Modern Gradient</h3>
              <p className="text-gray-300 mb-4">Blue to cyan gradient representing sky, technology, and trust</p>
              
              <h3 className="text-blue-400 font-semibold mb-3">✨ Minimal Approach</h3>
              <p className="text-gray-300">Clean, simple design that scales perfectly and works at any size</p>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Color Palette</h2>
          <div className="flex gap-6 justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-xl mb-2 shadow-lg"></div>
              <p className="text-gray-300 text-sm font-medium">#3B82F6</p>
              <p className="text-gray-500 text-xs">Primary Blue</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-cyan-500 rounded-xl mb-2 shadow-lg"></div>
              <p className="text-gray-300 text-sm font-medium">#06B6D4</p>
              <p className="text-gray-500 text-xs">Cyan Accent</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-xl mb-2 shadow-lg"></div>
              <p className="text-gray-300 text-sm font-medium">#FFFFFF</p>
              <p className="text-gray-500 text-xs">White</p>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">In Context</h2>
          <div className="space-y-6">
            {/* Navigation Bar Example */}
            <div className="bg-white rounded-xl p-4 flex items-center justify-between">
              <Logo size="small" />
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Flights</button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">Hotels</button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">Trains</button>
              </div>
            </div>
            
            {/* Hero Section Example */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl p-8 text-white text-center">
              <Logo size="large" className="justify-center mb-4" />
              <h3 className="text-2xl font-bold mb-2">Welcome to Roamly</h3>
              <p className="text-white/90">Your journey starts here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
