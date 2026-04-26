import React from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Hero />
    </motion.div>
  )
}
