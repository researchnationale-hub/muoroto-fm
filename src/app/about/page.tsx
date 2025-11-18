'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Radio, Users, Award, Heart, Target, MessageCircle } from 'lucide-react'

const teamMembers = [
  {
    name: 'Wambui wa Kamande',
    role: 'Senior Host & Spiritual Programming Director',
    image: 'https://images.unsplash.com/photo-1494790108755-2616c9c1e3c0?w=400&h=400&fit=crop&crop=face',
    shows: ['Riruka', 'Kirimaini', 'Githima Kia Mwihoko'],
    experience: '15+ years'
  },
  {
    name: 'Henry Kissinger',
    role: 'Lead Morning Show Host',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    shows: ['Ndama Neru (#TheDoublePivot)', 'Hingura Ngoro'],
    experience: '12+ years'
  },
  {
    name: 'Mukuhi wa Maina',
    role: 'Co-Host & Cultural Affairs Specialist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    shows: ['Ndama Neru (#TheDoublePivot)', 'Muoroto Country'],
    experience: '10+ years'
  },
  {
    name: 'Julie Wa Christopher',
    role: 'Mid-Morning Host & Women\'s Program Director',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
    shows: ['Kenga Kenga', 'Njaini Cia Jehova', 'Kwigarika Gigatorekia'],
    experience: '8+ years'
  }
]

const values = [
  {
    icon: Heart,
    title: 'Community First',
    description: 'We prioritize the needs and interests of our community in all our programming decisions.'
  },
  {
    icon: Target,
    title: 'Truth & Integrity',
    description: 'Our slogan "Mugambo Wa Ma" reflects our commitment to truthful and reliable content.'
  },
  {
    icon: Users,
    title: 'Inclusive Programming',
    description: 'We serve all segments of society with content that reflects our diverse Kenyan culture.'
  },
  {
    icon: Award,
    title: 'Excellence in Broadcasting',
    description: 'We strive for the highest standards in content quality and technical delivery.'
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-muoroto-green via-muoroto-teal to-muoroto-green">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Radio className="w-16 h-16 text-muoroto-yellow mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Muoroto FM</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Muoroto FM is a National Radio Station based in Nairobi County, Kenya. 
              Our programs are based on the main interests of our audience, ranging from News, 
              Human Interest discussions, Spiritual nourishment, and Entertainment among others.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
            <div className="glass p-8 mb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                Our slogan "Mugambo Wa Ma" (The Truthful Voice) is an assurance that our affirmative role 
                in the Kenyan Society is to always produce veracious content through our Super Talented Staff. 
                We are committed to serving our community with integrity, excellence, and dedication.
              </p>
            </div>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass card-hover p-6 text-center"
                >
                  <div className="w-16 h-16 bg-muoroto-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Coverage Area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Our Coverage</h2>
            <div className="glass p-8">
              <p className="text-lg text-gray-700 text-center mb-8">
                Muoroto FM broadcasts across multiple regions in Kenya, reaching millions of listeners daily.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                  { region: 'Nairobi, Kiambu', freq: '98.1 FM' },
                  { region: 'Kirinyaga, Embu', freq: '99.9 FM' },
                  { region: 'Nakuru, Laikipia', freq: '107.8 FM' },
                  { region: 'Meru', freq: '99.1 FM' },
                  { region: 'Mt. Kenya Region', freq: '94.6 FM' }
                ].map((coverage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-center p-4 bg-white/50 rounded-lg"
                  >
                    <h3 className="text-2xl font-bold text-muoroto-green mb-2">{coverage.freq}</h3>
                    <p className="text-gray-600 text-sm">{coverage.region}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass card-hover overflow-hidden"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-muoroto-green font-medium mb-3">{member.role}</p>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Shows:</span> {member.shows.join(', ')}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Experience:</span> {member.experience}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-muoroto-green to-muoroto-teal">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <MessageCircle className="w-16 h-16 text-muoroto-yellow mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Have a story to share? Want to advertise with us? Or just want to say hello? 
              We'd love to hear from you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:muorototv@gmail.com"
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>Email Us</span>
              </a>
              <a
                href="/contact"
                className="glass inline-flex items-center justify-center space-x-2 text-white hover:bg-white/20 transition-colors"
              >
                <span>Contact Form</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}