'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Radio, MapPin } from 'lucide-react'

const frequencies = [
  { region: 'Nairobi, Kiambu', freq: '98.1 FM', coverage: 'High' },
  { region: 'Kirinyaga, Embu', freq: '99.9 FM', coverage: 'High' },
  { region: 'Nakuru, Laikipia', freq: '107.8 FM', coverage: 'Medium' },
  { region: 'Meru', freq: '99.1 FM', coverage: 'High' },
  { region: 'Mt. Kenya Region', freq: '94.6 FM', coverage: 'Medium' }
]

export function Frequencies() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Frequencies</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find Muoroto FM in your region and never miss your favorite shows
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {frequencies.map((freq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass card-hover p-6 text-center"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-muoroto-green rounded-full flex items-center justify-center">
                  <Radio className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold text-muoroto-green mb-2">{freq.freq}</h3>
              
              <div className="flex items-center justify-center space-x-2 text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span className="font-medium">{freq.region}</span>
              </div>
              
              <div className="flex items-center justify-center space-x-2">
                <span className="text-sm text-gray-500">Signal:</span>
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < (freq.coverage === 'High' ? 3 : freq.coverage === 'Medium' ? 2 : 1)
                          ? 'bg-muoroto-green'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-muoroto-green">{freq.coverage}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="glass max-w-2xl mx-auto p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Can't Find Your Region?</h3>
            <p className="text-gray-600 mb-6">
              Don't worry! You can always listen to Muoroto FM online through our live stream. 
              We're available 24/7 wherever you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://uk4-vn.mixstream.net:8136/listen.mp3"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <Radio className="w-5 h-5" />
                <span>Listen Online</span>
              </a>
              <a
                href="/contact"
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>Request Coverage</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}