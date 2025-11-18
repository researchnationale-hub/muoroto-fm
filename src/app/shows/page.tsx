'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, User, Calendar, Filter } from 'lucide-react'

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const dayNames = {
  MON: 'Monday',
  TUE: 'Tuesday', 
  WED: 'Wednesday',
  THU: 'Thursday',
  FRI: 'Friday',
  SAT: 'Saturday',
  SUN: 'Sunday'
}

const allShows = [
  // Weekday shows
  { id: 'show-1', title: 'Riruka', host: 'Wambui wa Kamande', time: '04:00 - 06:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Early morning spiritual and motivational content', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop' },
  { id: 'show-2', title: 'Ndama Neru (#TheDoublePivot)', host: 'Henry Kissinger & Mukuhi wa Maina', time: '06:00 - 10:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Dynamic morning show with news and entertainment', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop' },
  { id: 'show-3', title: 'Kenga Kenga', host: 'Julie Wa Christopher', time: '10:00 - 14:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Mid-morning entertainment and lifestyle', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop' },
  { id: 'show-4', title: 'Njaini Cia Jehova', host: 'Julie Wa Christopher', time: '13:00 - 14:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Daily spiritual nourishment', image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop' },
  { id: 'show-5', title: 'Kuoya Kuoya', host: 'Ambitious Alice', time: '14:00 - 16:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Afternoon entertainment show', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop' },
  { id: 'show-6', title: 'Muoroto Xpress', host: 'Njeri wa Kanyugi & Mugechi wa Mandevu', time: '17:00 - 21:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Evening drive show', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop' },
  { id: 'show-7', title: 'Githima Kia Mwihoko', host: 'Wambui Wa Kamande', time: '19:00 - 21:00', days: ['MON', 'TUE', 'WED', 'THU', 'FRI'], description: 'Evening spiritual programming', image: 'https://images.unsplash.com/photo-1502768047081-9c8f5cd86374?w=800&h=600&fit=crop' },
  // Saturday shows
  { id: 'show-8', title: 'Hingura Ngoro', host: 'Henry Kissinger', time: '06:00 - 10:00', days: ['SAT'], description: 'Saturday morning show', image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop' },
  { id: 'show-9', title: 'Ndumo Non-Stop', host: 'Mugechi wa Mandevu', time: '10:00 - 13:00', days: ['SAT'], description: 'Non-stop music and entertainment', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop' },
  { id: 'show-10', title: 'Imbere Imbere', host: 'Njeri wa Kanyugi', time: '12:00 - 16:00', days: ['SAT'], description: 'Saturday afternoon programming', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop' },
  { id: 'show-11', title: 'Muoroto Iharoini', host: 'Kaka Davies', time: '16:00 - 20:00', days: ['SAT'], description: 'Saturday evening entertainment', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop' },
  { id: 'show-12', title: 'Muoroto Mugithi Night', host: 'Munyeki Sonko', time: '20:00 - 00:00', days: ['SAT'], description: 'Saturday night entertainment', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop' },
  // Sunday shows
  { id: 'show-13', title: 'Kirimaini', host: 'Wambui wa Kamande', time: '06:00 - 10:00', days: ['SUN'], description: 'Sunday morning spiritual programming', image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop' },
  { id: 'show-14', title: 'Kinandu gia Kigooco', host: 'Ambitious Alice', time: '10:00 - 12:00', days: ['SUN'], description: 'Sunday morning worship and praise', image: 'https://images.unsplash.com/photo-1502768047081-9c8f5cd86374?w=800&h=600&fit=crop' },
  { id: 'show-15', title: 'Miruri ya tene', host: 'Captain Kennedy Mwangi', time: '12:00 - 16:00', days: ['SUN'], description: 'Sunday afternoon cultural programming', image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop' },
  { id: 'show-16', title: 'Kwigarika Gigatorekia', host: 'Julie Kamau Wa Christopher', time: '16:00 - 20:00', days: ['SUN'], description: 'Sunday evening community programming', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop' },
  { id: 'show-17', title: 'Muoroto Country', host: 'CowBoy Mukuhi wa Maina', time: '21:00 - 00:00', days: ['SUN'], description: 'Sunday night country music', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop' },
  // Friday night show
  { id: 'show-18', title: 'Muoroto Kigooco Night', host: 'Wambui Kamande', time: '21:00 - 00:00', days: ['FRI'], description: 'Friday night entertainment', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop' }
]

export default function ShowsPage() {
  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredShows = allShows.filter(show => {
    const matchesDay = !selectedDay || show.days.includes(selectedDay)
    const matchesSearch = !searchTerm || 
      show.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesDay && matchesSearch
  })

  const groupedShows = selectedDay 
    ? { [selectedDay]: filteredShows }
    : days.reduce((acc, day) => {
        const dayShows = filteredShows.filter(show => show.days.includes(day))
        if (dayShows.length > 0) {
          acc[day] = dayShows
        }
        return acc
      }, {} as Record<string, typeof allShows>)

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Program Schedule</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our complete programming schedule and never miss your favorite shows
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-muoroto-green" />
                <span className="font-medium text-gray-700">Filter by day:</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDay(null)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !selectedDay
                      ? 'bg-muoroto-green text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All Days
                </button>
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedDay === day
                        ? 'bg-muoroto-green text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {dayNames[day as keyof typeof dayNames]}
                  </button>
                ))}
              </div>
              
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search shows..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-muoroto-green focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Schedule */}
        <div className="space-y-8">
          {Object.entries(groupedShows).map(([day, shows]) => (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-muoroto-green" />
                {dayNames[day as keyof typeof dayNames]}
              </h2>
              
              <div className="grid gap-4">
                {shows.map((show, index) => (
                  <motion.div
                    key={show.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="glass card-hover p-6"
                  >
                    <div className="grid md:grid-cols-4 gap-4 items-center">
                      <div className="md:col-span-1">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-5 h-5 text-muoroto-green" />
                          <span className="font-bold text-lg text-gray-900">{show.time}</span>
                        </div>
                      </div>
                      
                      <div className="md:col-span-2">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{show.title}</h3>
                        <div className="flex items-center space-x-2 text-gray-600 mb-2">
                          <User className="w-4 h-4" />
                          <span>{show.host}</span>
                        </div>
                        <p className="text-gray-700">{show.description}</p>
                      </div>
                      
                      <div className="md:col-span-1 flex justify-end">
                        <img
                          src={show.image}
                          alt={show.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredShows.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 text-lg">No shows found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}