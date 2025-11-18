'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, Music, Radio } from 'lucide-react'

interface CurrentShow {
  title: string
  host: string
  time: string
  description: string
}

export function NowPlaying() {
  const [currentShow, setCurrentShow] = useState<CurrentShow | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      updateCurrentShow()
    }, 60000) // Update every minute

    updateCurrentShow() // Initial call

    return () => clearInterval(timer)
  }, [])

  const updateCurrentShow = () => {
    const now = new Date()
    const day = now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
    const time = now.getHours() * 100 + now.getMinutes()

    // Mock current show based on time
    const shows = {
      MON: [
        { start: 400, end: 600, title: 'Riruka', host: 'Wambui wa Kamande', description: 'Early morning spiritual content' },
        { start: 600, end: 1000, title: 'Ndama Neru', host: 'Henry Kissinger & Mukuhi wa Maina', description: 'Dynamic morning show' },
        { start: 1000, end: 1400, title: 'Kenga Kenga', host: 'Julie Wa Christopher', description: 'Mid-morning entertainment' },
        { start: 1400, end: 1600, title: 'Kuoya Kuoya', host: 'Ambitious Alice', description: 'Afternoon entertainment' },
        { start: 1700, end: 2100, title: 'Muoroto Xpress', host: 'Njeri wa Kanyugi & Mugechi wa Mandevu', description: 'Evening drive show' }
      ],
      SAT: [
        { start: 600, end: 1000, title: 'Hingura Ngoro', host: 'Henry Kissinger', description: 'Saturday morning show' },
        { start: 1000, end: 1300, title: 'Ndumo Non-Stop', host: 'Mugechi wa Mandevu', description: 'Non-stop music' },
        { start: 1200, end: 1600, title: 'Imbere Imbere', host: 'Njeri wa Kanyugi', description: 'Saturday afternoon programming' },
        { start: 1600, end: 2000, title: 'Muoroto Iharoini', host: 'Kaka Davies', description: 'Saturday evening entertainment' }
      ],
      SUN: [
        { start: 600, end: 1000, title: 'Kirimaini', host: 'Wambui wa Kamande', description: 'Sunday morning spiritual programming' },
        { start: 1000, end: 1200, title: 'Kinandu gia Kigooco', host: 'Ambitious Alice', description: 'Sunday morning worship' },
        { start: 1200, end: 1600, title: 'Miruri ya tene', host: 'Captain Kennedy Mwangi', description: 'Sunday afternoon cultural programming' },
        { start: 1600, end: 2000, title: 'Kwigarika Gigatorekia', host: 'Julie Kamau Wa Christopher', description: 'Sunday evening community programming' }
      ]
    }

    const dayShows = shows[day as keyof typeof shows] || shows.MON
    const current = dayShows.find(show => time >= show.start && time < show.end)
    
    if (current) {
      setCurrentShow({
        title: current.title,
        host: current.host,
        time: `${Math.floor(current.start / 100)}:${(current.start % 100).toString().padStart(2, '0')} - ${Math.floor(current.end / 100)}:${(current.end % 100).toString().padStart(2, '0')}`,
        description: current.description
      })
    }
  }

  if (!currentShow) return null

  return (
    <section className="py-16 bg-gradient-to-r from-muoroto-green to-muoroto-teal">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Now Playing</h2>
          <p className="text-xl text-white/90">What's on air right now</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass max-w-4xl mx-auto p-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Show info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Radio className="w-8 h-8 text-muoroto-yellow" />
                <div>
                  <p className="text-sm text-white/70 uppercase tracking-wide">Current Show</p>
                  <h3 className="text-2xl font-bold text-white">{currentShow.title}</h3>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Music className="w-5 h-5 text-muoroto-yellow" />
                  <p className="text-white/90">{currentShow.host}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-muoroto-yellow" />
                  <p className="text-white/90">{currentShow.time}</p>
                </div>
              </div>
              
              <p className="text-white/80 text-lg leading-relaxed">
                {currentShow.description}
              </p>
            </div>

            {/* Right side - Visual element */}
            <div className="flex items-center justify-center">
              <motion.div
                className="relative w-48 h-48 rounded-full bg-gradient-to-br from-muoroto-yellow to-muoroto-green p-1"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Radio className="w-20 h-20 text-muoroto-yellow" />
                  </motion.div>
                </div>
                
                {/* Pulse effect */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-muoroto-yellow/20"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}