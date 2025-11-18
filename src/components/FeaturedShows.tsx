'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, User, Calendar } from 'lucide-react'
import Link from 'next/link'

const featuredShows = [
  {
    id: 'show-2',
    title: 'Ndama Neru (#TheDoublePivot)',
    host: 'Henry Kissinger & Mukuhi wa Maina',
    time: '06:00 - 10:00',
    days: 'Monday - Friday',
    description: 'Dynamic morning show covering news, entertainment, and social issues with our talented duo.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop'
  },
  {
    id: 'show-6',
    title: 'Muoroto Xpress',
    host: 'Njeri wa Kanyugi & Mugechi wa Mandevu',
    time: '17:00 - 21:00',
    days: 'Monday - Friday',
    description: 'Your evening drive companion with the best in entertainment and current affairs.',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop'
  },
  {
    id: 'show-12',
    title: 'Muoroto Mugithi Night',
    host: 'Munyeki Sonko',
    time: '20:00 - 00:00',
    days: 'Saturday',
    description: 'Saturday night entertainment with the best in local music and cultural programming.',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop'
  }
]

export function FeaturedShows() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Featured Shows</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular programs that keep our listeners tuned in day after day
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredShows.map((show, index) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass card-hover overflow-hidden h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={show.image}
                    alt={show.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white mb-2">{show.title}</h3>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{show.host}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{show.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{show.days}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {show.description}
                  </p>
                  
                  <Link
                    href={`/shows#${show.id}`}
                    className="inline-flex items-center text-muoroto-green hover:text-muoroto-green/80 font-medium transition-colors"
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/shows"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>View All Shows</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}