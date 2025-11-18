'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Clock, User, Calendar, Search, Filter } from 'lucide-react'
import Link from 'next/link'

const shows = [
  {
    id: 'show-1',
    title: 'Riruka',
    host: 'Wambui wa Kamande',
    time: '04:00 - 06:00',
    days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
    description: 'Early morning spiritual and motivational content to start your day right',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    status: 'active',
    createdAt: '2024-01-01'
  },
  {
    id: 'show-2',
    title: 'Ndama Neru (#TheDoublePivot)',
    host: 'Henry Kissinger & Mukuhi wa Maina',
    time: '06:00 - 10:00',
    days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
    description: 'Dynamic morning show with Henry Kissinger and Mukuhi wa Maina covering news, entertainment, and social issues',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
    status: 'active',
    createdAt: '2024-01-01'
  },
  {
    id: 'show-6',
    title: 'Muoroto Xpress',
    host: 'Njeri wa Kanyugi & Mugechi wa Mandevu',
    time: '17:00 - 21:00',
    days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
    description: 'Evening drive show with Njeri wa Kanyugi and Mugechi wa Mandevu',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop',
    status: 'active',
    createdAt: '2024-01-01'
  }
]

const dayNames = {
  MON: 'Monday',
  TUE: 'Tuesday', 
  WED: 'Wednesday',
  THU: 'Thursday',
  FRI: 'Friday',
  SAT: 'Saturday',
  SUN: 'Sunday'
}

export default function AdminShowsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredShows = shows.filter(show => {
    const matchesSearch = !searchTerm || 
      show.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = !statusFilter || show.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this show?')) {
      // Handle delete logic here
      console.log('Delete show:', id)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manage Shows</h1>
              <p className="text-gray-600 mt-1">Create, edit, and manage radio shows</p>
            </div>
            <Link
              href="/admin/shows/new"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add New Show</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="glass p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search shows..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-muoroto-green focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-muoroto-green" />
              <span className="font-medium text-gray-700">Filter:</span>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setStatusFilter(null)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  !statusFilter
                    ? 'bg-muoroto-green text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === 'active'
                    ? 'bg-muoroto-green text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setStatusFilter('inactive')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === 'inactive'
                    ? 'bg-muoroto-green text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>
        </div>

        {/* Shows Grid */}
        <div className="grid gap-6">
          {filteredShows.map((show, index) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass card-hover overflow-hidden"
            >
              <div className="p-6">
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Show Image */}
                  <div className="md:col-span-1">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>

                  {/* Show Details */}
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{show.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        show.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {show.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <User className="w-4 h-4" />
                        <span className="text-sm">{show.host}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{show.time}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          {show.days.map(day => dayNames[day as keyof typeof dayNames]).join(', ')}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {show.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="md:col-span-1 flex flex-col justify-center space-y-3">
                    <Link
                      href={`/admin/shows/${show.id}/edit`}
                      className="btn-primary inline-flex items-center justify-center space-x-2 w-full"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </Link>
                    
                    <button
                      onClick={() => handleDelete(show.id)}
                      className="btn-secondary inline-flex items-center justify-center space-x-2 w-full bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                    
                    <Link
                      href={`/shows#${show.id}`}
                      className="glass inline-flex items-center justify-center space-x-2 w-full text-gray-700 hover:text-muoroto-green transition-colors"
                    >
                      <span>View</span>
                    </Link>
                  </div>
                </div>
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