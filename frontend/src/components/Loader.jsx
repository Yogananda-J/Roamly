import React from 'react'
import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <div className="flex items-center justify-center gap-2 p-8">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          animate={{ y: [0, -10, 0] }}
          transition={{ delay: i * 0.1, duration: 0.6, repeat: Infinity }}
          className="w-3 h-3 bg-indigo-600 rounded-full"
        />
      ))}
    </div>
  )
}
