'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface RadioPlayerContextType {
  isPlaying: boolean
  volume: number
  isMuted: boolean
  currentShow: string | null
  togglePlay: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  setCurrentShow: (show: string | null) => void
}

const RadioPlayerContext = createContext<RadioPlayerContextType | undefined>(undefined)

export function RadioPlayerProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [currentShow, setCurrentShow] = useState<string | null>(null)
  const [audio] = useState(typeof Audio !== 'undefined' ? new Audio() : null)

  useEffect(() => {
    if (audio) {
      audio.src = 'https://uk4-vn.mixstream.net:8136/listen.mp3'
      audio.crossOrigin = 'anonymous'
      
      const handlePlay = () => setIsPlaying(true)
      const handlePause = () => setIsPlaying(false)
      
      audio.addEventListener('play', handlePlay)
      audio.addEventListener('pause', handlePause)
      
      return () => {
        audio.removeEventListener('play', handlePlay)
        audio.removeEventListener('pause', handlePause)
        audio.pause()
      }
    }
  }, [audio])

  useEffect(() => {
    if (audio) {
      audio.volume = isMuted ? 0 : volume
    }
  }, [audio, volume, isMuted])

  const togglePlay = () => {
    if (!audio) return
    
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(console.error)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const handleSetVolume = (newVolume: number) => {
    setVolume(Math.max(0, Math.min(1, newVolume)))
    if (isMuted && newVolume > 0) {
      setIsMuted(false)
    }
  }

  return (
    <RadioPlayerContext.Provider value={{
      isPlaying,
      volume,
      isMuted,
      currentShow,
      togglePlay,
      setVolume: handleSetVolume,
      toggleMute,
      setCurrentShow
    }}>
      {children}
    </RadioPlayerContext.Provider>
  )
}

export function useRadioPlayer() {
  const context = useContext(RadioPlayerContext)
  if (context === undefined) {
    throw new Error('useRadioPlayer must be used within a RadioPlayerProvider')
  }
  return context
}