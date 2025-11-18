'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Clock, Calendar, User, Headphones } from 'lucide-react'

const podcasts = [
  {
    id: 'podcast-1',
    title: 'Muoroto FM Morning Highlights',
    description: 'Weekly highlights from our popular morning shows featuring the best moments, interviews, and discussions that you might have missed during the week.',
    host: 'Henry Kissinger & Mukuhi wa Maina',
    duration: '45 min',
    publishedAt: '2024-01-12',
    thumbnail: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '1.2K',
    likes: '89'
  },
  {
    id: 'podcast-2',
    title: 'Community Voices: Local Stories',
    description: 'Hear from members of our community as they share their inspiring stories, experiences, and perspectives on various topics affecting our society today.',
    host: 'Julie Wa Christopher',
    duration: '32 min',
    publishedAt: '2024-01-08',
    thumbnail: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '856',
    likes: '67'
  },
  {
    id: 'podcast-3',
    title: 'Technology Talk: Digital Age Radio',
    description: 'Exploring the intersection of technology and traditional radio broadcasting. How digital innovation is changing the way we create and consume content.',
    host: 'Tech Team',
    duration: '28 min',
    publishedAt: '2024-01-05',
    thumbnail: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '643',
    likes: '45'
  },
  {
    id: 'podcast-4',
    title: 'Spiritual Reflections: Faith in Modern Times',
    description: 'Deep conversations about faith, spirituality, and how religious values apply to our daily lives in the modern world.',
    host: 'Wambui wa Kamande',
    duration: '38 min',
    publishedAt: '2024-01-01',
    thumbnail: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '1.1K',
    likes: '92'
  },
  {
    id: 'podcast-5',
    title: 'Youth Perspective: The Next Generation',
    description: 'Young voices sharing their perspectives on current events, social issues, and the future they want to build.',
    host: 'Ambitious Alice',
    duration: '25 min',
    publishedAt: '2023-12-28',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '789',
    likes: '56'
  },
  {
    id: 'podcast-6',
    title: 'Cultural Heritage: Preserving Our Roots',
    description: 'Celebrating Kenyan culture, traditions, and heritage while discussing how to preserve our cultural identity in a globalized world.',
    host: 'Captain Kennedy Mwangi',
    duration: '42 min',
    publishedAt: '2023-12-25',
    thumbnail: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '967',
    likes: '78'
  }
]

export default function PodcastsPage() {
  const [selectedPodcast, setSelectedPodcast] = useState<typeof podcasts[0] | null>(null)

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
          <div className="flex items-center justify-center mb-4">
            <Headphones className="w-12 h-12 text-muoroto-green" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Podcasts</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Catch up on your favorite shows and discover new content from Muoroto FM
          </p>
        </motion.div>

        {/* Podcasts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {podcasts.map((podcast, index) => (
            <motion.div
              key={podcast.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
              onClick={() => setSelectedPodcast(podcast)}
            >
              <div className="glass card-hover overflow-hidden h-full">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={podcast.thumbnail}
                    alt={podcast.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-muoroto-green ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                      {podcast.duration}
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-muoroto-green transition-colors">
                    {podcast.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{podcast.host}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(podcast.publishedAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                    {podcast.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{podcast.views} views</span>
                      <span>{podcast.likes} likes</span>
                    </div>
                    
                    <div className="flex items-center text-muoroto-green font-medium">
                      <span>Watch</span>
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Podcast Player */}
        {selectedPodcast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 mb-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedPodcast.title}</h2>
                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{selectedPodcast.host}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedPodcast.duration}</span>
                  </div>
                </div>
                <p className="text-gray-700 mb-6">{selectedPodcast.description}</p>
                <a
                  href={selectedPodcast.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
              <div className="flex justify-center">
                <img
                  src={selectedPodcast.thumbnail}
                  alt={selectedPodcast.title}
                  className="w-80 h-60 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Subscribe Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="glass max-w-2xl mx-auto p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Never Miss an Episode</h3>
            <p className="text-gray-600 mb-6">
              Subscribe to our YouTube channel and turn on notifications to stay updated with all our latest podcast episodes.
            </p>
            <a
              href="https://youtube.com/@muoroto_fm"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>Subscribe on YouTube</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}