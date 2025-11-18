'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Play, Radio, Waves } from 'lucide-react'
import { useRadioPlayer } from './RadioPlayerContext'

export function HeroSection() {
  const { togglePlay, isPlaying } = useRadioPlayer()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-muoroto-green via-muoroto-teal to-muoroto-green opacity-90" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Station logo and name */}
          <div className="flex items-center justify-center space-x-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Radio className="w-16 h-16 text-muoroto-yellow" />
            </motion.div>
            <div>
              <h1 className="text-6xl md:text-8xl font-bold text-white">Muoroto FM</h1>
              <p className="text-2xl md:text-3xl text-muoroto-yellow font-medium">Mugambo Wa Ma</p>
            </div>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
          >
            The Truthful Voice of Kenya - Your trusted source for news, entertainment, and spiritual nourishment
          </motion.p>

          {/* Listen now button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
            className="pt-8"
          >
            <button
              onClick={togglePlay}
              className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-muoroto-yellow text-black rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isPlaying ? (
                  <Waves className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </motion.div>
              <span>{isPlaying ? 'Now Playing' : 'Listen Live'}</span>
              
              {/* Pulse effect when playing */}
              {isPlaying && (
                <motion.div
                  className="absolute -inset-2 bg-muoroto-yellow rounded-full opacity-30"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </button>
          </motion.div>

          {/* Frequency info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="pt-12"
          >
            <p className="text-white/80 text-lg">Tune in to</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {[
                { region: 'Nairobi, Kiambu', freq: '98.1 FM' },
                { region: 'Kirinyaga, Embu', freq: '99.9 FM' },
                { region: 'Nakuru, Laikipia', freq: '107.8 FM' },
                { region: 'Meru', freq: '99.1 FM' },
                { region: 'Mt. Kenya Region', freq: '94.6 FM' },
              ].map((freq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                  className="glass px-4 py-2"
                >
                  <p className="text-white font-semibold">{freq.freq}</p>
                  <p className="text-white/70 text-sm">{freq.region}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}