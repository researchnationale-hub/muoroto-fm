'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Users, Radio, FileText, Settings, Plus } from 'lucide-react'
import Link from 'next/link'

const stats = [
  {
    title: 'Total Shows',
    value: '18',
    icon: Radio,
    color: 'bg-muoroto-green',
    href: '/admin/shows'
  },
  {
    title: 'Articles',
    value: '6',
    icon: FileText,
    color: 'bg-muoroto-teal',
    href: '/admin/articles'
  },
  {
    title: 'Podcasts',
    value: '6',
    icon: BarChart3,
    color: 'bg-muoroto-yellow',
    href: '/admin/podcasts'
  },
  {
    title: 'Team Members',
    value: '12',
    icon: Users,
    color: 'bg-gray-600',
    href: '/admin/hosts'
  }
]

const quickActions = [
  {
    title: 'Add New Show',
    description: 'Create a new radio show',
    icon: Radio,
    href: '/admin/shows/new',
    color: 'bg-muoroto-green'
  },
  {
    title: 'Write Article',
    description: 'Publish a new article',
    icon: FileText,
    href: '/admin/articles/new',
    color: 'bg-muoroto-teal'
  },
  {
    title: 'Upload Podcast',
    description: 'Add a new podcast episode',
    icon: BarChart3,
    href: '/admin/podcasts/new',
    color: 'bg-muoroto-yellow'
  },
  {
    title: 'Site Settings',
    description: 'Manage website settings',
    icon: Settings,
    href: '/admin/settings',
    color: 'bg-gray-600'
  }
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your radio station content</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/admin/shows/new"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Content</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group"
            >
              <Link href={stat.href}>
                <div className="glass card-hover p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  </div>
                  <h3 className="text-gray-600 font-medium">{stat.title}</h3>
                  <div className="mt-2 text-sm text-muoroto-green opacity-0 group-hover:opacity-100 transition-opacity">
                    View all →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={action.href}>
                  <div className="glass card-hover p-6 h-full">
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{action.description}</p>
                    <div className="text-muoroto-green text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Get started →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New article published', item: 'Technology and Radio: The Future', time: '2 hours ago', type: 'article' },
              { action: 'Show updated', item: 'Ndama Neru schedule changed', time: '4 hours ago', type: 'show' },
              { action: 'New podcast uploaded', item: 'Community Voices: Local Stories', time: '1 day ago', type: 'podcast' },
              { action: 'Team member added', item: 'New host joined the team', time: '2 days ago', type: 'team' }
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-white/50 rounded-lg"
              >
                <div className="w-2 h-2 bg-muoroto-green rounded-full" />
                <div className="flex-1">
                  <p className="text-gray-900">
                    <span className="font-medium">{activity.action}</span>
                    <span className="text-gray-600"> - {activity.item}</span>
                  </p>
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}