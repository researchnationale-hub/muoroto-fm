'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, Clock } from 'lucide-react'
import Link from 'next/link'

const articles = [
  {
    id: 'article-1',
    title: 'Muoroto FM Launches New Morning Show',
    excerpt: 'Muoroto FM introduces an exciting new morning show format to better serve our listeners with quality content.',
    author: 'Editorial Team',
    publishedAt: '2024-01-15',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
    slug: 'muoroto-fm-launches-new-morning-show'
  },
  {
    id: 'article-2',
    title: 'Community Spotlight: Local Artists Featured',
    excerpt: 'Muoroto FM continues its commitment to supporting local talent by featuring emerging artists from our community.',
    author: 'Arts Reporter',
    publishedAt: '2024-01-10',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
    slug: 'community-spotlight-local-artists-featured'
  },
  {
    id: 'article-3',
    title: 'Technology and Radio: The Future of Broadcasting',
    excerpt: 'Exploring how new technologies are shaping the future of radio broadcasting and listener experience.',
    author: 'Tech Editor',
    publishedAt: '2024-01-05',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop',
    slug: 'technology-and-radio-future-of-broadcasting'
  }
]

export function LatestArticles() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Latest News</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, announcements, and stories from Muoroto FM
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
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
                  
                  <p className="text-gray-700 text-sm leading-relaxed">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/articles"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>View All Articles</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}