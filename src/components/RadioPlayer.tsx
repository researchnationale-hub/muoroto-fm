'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Radio, Waves } from 'lucide-react'
import { useRadioPlayer } from './RadioPlayerContext'

export function RadioPlayer() {
  const { isPlaying, volume, isMuted, currentShow, togglePlay, setVolume, toggleMute } = useRadioPlayer()
  const [showPlayer, setShowPlayer] = useState(false)
  const [waveform, setWaveform] = useState([0.3, 0.6, 0.4, 0.8, 0.5, 0.7, 0.3, 0.6])

  useEffect(() => {
    // Simulate waveform animation when playing
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setWaveform(prev => prev.map(() => Math.random() * 0.8 + 0.2))
      }, 200)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  useEffect(() => {
    // Show player after a short delay
    const timer = setTimeout(() => setShowPlayer(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {showPlayer && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 glass-dark"
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Left side - Station info */}
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Radio className="w-6 h-6 text-muoroto-yellow" />
                  {isPlaying && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Muoroto FM</p>
                  <p className="text-xs text-gray-300">
                    {currentShow || '98.1 FM Nairobi'}
                  </p>
                </div>
              </div>

              {/* Center - Waveform and controls */}
              <div className="flex items-center space-x-4">
                {/* Waveform */}
                <div className="flex items-center space-x-1">
                  {waveform.map((height, index) => (
                    <motion.div
                      key={index}
                      className="w-1 bg-muoroto-yellow rounded-full"
                      animate={{ height: isPlaying ? `${height * 20}px` : '4px' }}
                      transition={{ duration: 0.2 }}
                    />
                  ))}
                </div>

                {/* Play/Pause button */}
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-full bg-muoroto-green hover:bg-muoroto-green/80 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white" />
                  )}
                </button>

                {/* Live indicator */}
                {isPlaying && (
                  <motion.div
                    className="flex items-center space-x-1 px-2 py-1 bg-red-500 rounded text-xs text-white font-medium"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>LIVE</span>
                  </motion.div>
                )}
              </div>

              {/* Right side - Volume control */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleMute}
                  className="p-1 text-gray-300 hover:text-white transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}