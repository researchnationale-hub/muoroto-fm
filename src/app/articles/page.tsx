'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, Clock, Search, Tag } from 'lucide-react'
import Link from 'next/link'

const articles = [
  {
    id: 'article-1',
    title: 'Muoroto FM Launches New Morning Show',
    excerpt: 'Muoroto FM introduces an exciting new morning show format to better serve our listeners with quality content. The new programming includes extended segments on current affairs, community highlights, and interactive sessions where listeners can share their thoughts and experiences.',
    author: 'Editorial Team',
    publishedAt: '2024-01-15',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
    slug: 'muoroto-fm-launches-new-morning-show',
    tags: ['announcement', 'morning show', 'programming']
  },
  {
    id: 'article-2',
    title: 'Community Spotlight: Local Artists Featured',
    excerpt: 'Muoroto FM continues its commitment to supporting local talent by featuring emerging artists from our community. Our programming includes special segments featuring these artists and their work, providing a platform for emerging talent to reach wider audiences.',
    author: 'Arts Reporter',
    publishedAt: '2024-01-10',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
    slug: 'community-spotlight-local-artists-featured',
    tags: ['community', 'artists', 'local talent']
  },
  {
    id: 'article-3',
    title: 'Technology and Radio: The Future of Broadcasting',
    excerpt: 'Exploring how new technologies are shaping the future of radio broadcasting and listener experience. From digital streaming to interactive content, technology is opening up new possibilities for how we connect with our audience.',
    author: 'Tech Editor',
    publishedAt: '2024-01-05',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop',
    slug: 'technology-and-radio-future-of-broadcasting',
    tags: ['technology', 'broadcasting', 'innovation']
  },
  {
    id: 'article-4',
    title: 'Spiritual Programming: Nourishing the Soul',
    excerpt: 'Discover how Muoroto FM\'s spiritual programming provides daily nourishment and guidance for our listeners. Our religious content spans across different faiths and denominations, promoting unity and spiritual growth.',
    author: 'Faith Correspondent',
    publishedAt: '2024-01-01',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop',
    slug: 'spiritual-programming-nourishing-soul',
    tags: ['spiritual', 'religious', 'community']
  },
  {
    id: 'article-5',
    title: 'Youth Engagement: The Next Generation of Radio',
    excerpt: 'Muoroto FM is pioneering new ways to engage with younger audiences through innovative programming and digital platforms. Learn about our initiatives to connect with the next generation of radio listeners.',
    author: 'Youth Editor',
    publishedAt: '2023-12-28',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop',
    slug: 'youth-engagement-next-generation-radio',
    tags: ['youth', 'digital', 'innovation']
  },
  {
    id: 'article-6',
    title: 'Women in Broadcasting: Breaking Barriers',
    excerpt: 'Celebrating the remarkable women who are shaping the future of broadcasting at Muoroto FM and beyond. Their stories of perseverance and success inspire the next generation of female broadcasters.',
    author: 'Features Writer',
    publishedAt: '2023-12-25',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop',
    slug: 'women-in-broadcasting-breaking-barriers',
    tags: ['women', 'broadcasting', 'inspiration']
  }
]

const allTags = Array.from(new Set(articles.flatMap(article => article.tags)))

export default function ArticlesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredArticles = articles.filter(article => {
    const matchesSearch = !searchTerm || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesTag = !selectedTag || article.tags.includes(selectedTag)
    
    return matchesSearch && matchesTag
  })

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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Latest News & Articles</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest news, stories, and updates from Muoroto FM
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-muoroto-green focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Tag className="w-5 h-5 text-muoroto-green" />
                <span className="font-medium text-gray-700">Filter by tag:</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    !selectedTag
                      ? 'bg-muoroto-green text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All
                </button>
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors capitalize ${
                      selectedTag === tag
                        ? 'bg-muoroto-green text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="glass card-hover overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className="flex flex-wrap gap-2">
                        {article.tags.slice(0, 2).map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-muoroto-yellow text-black text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(article.publishedAt).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-muoroto-green transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        <span>{article.author}</span>
                      </div>
                      
                      <Link
                        href={`/articles/${article.slug}`}
                        className="inline-flex items-center text-muoroto-green hover:text-muoroto-green/80 font-medium transition-colors"
                      >
                        Read more
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 text-lg">No articles found matching your criteria.</p>
          </motion.div>
        )}

        {/* Pagination */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="flex items-center justify-center space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-muoroto-green text-white rounded-lg">
              1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}