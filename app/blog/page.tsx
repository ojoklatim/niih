"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_ddd-1024x683.jpg",
    category: "Inclusion",
    date: "April 18, 2024",
    author: "Winfred Nankanja",
    title: "Advancing Disability Inclusion In Ugandan Workplaces",
    excerpt: "In a collaborative effort between the National ICT Innovation Hub and Light for the World, an engaging session on disability inclusion in workplaces took place..."
  },
  {
    id: 2,
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04107-1024x683.jpg",
    category: "Innovation",
    date: "May 05, 2024",
    author: "Admin",
    title: "Scaling Digital Solutions in East Africa: Opportunities and Challenges",
    excerpt: "The digital economy is rapidly evolving, and startups in Uganda are at the forefront of this transformation. We explore the key drivers of growth..."
  },
  {
    id: 3,
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04144-1024x683.jpg",
    category: "Tech News",
    date: "May 10, 2024",
    author: "NiiH Editorial",
    title: "NIIH Welcomes the 2024 Cohort of AgTech Innovators",
    excerpt: "Focusing on food security and sustainable farming, the new cohort brings cutting-edge solutions to the agricultural sector through technology..."
  },
  {
    id: 4,
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04107-1024x683.jpg",
    category: "Mentorship",
    date: "May 12, 2024",
    author: "Grace Akello",
    title: "The Power of Mentorship: Bridging the Gap for Young Entrepreneurs",
    excerpt: "Connecting industry veterans with budding innovators has proven to be a game-changer for the startups at the Hub. Here's why mentorship matters..."
  },
  {
    id: 5,
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_ddd-1024x683.jpg",
    category: "Policy",
    date: "May 15, 2024",
    author: "ICT Ministry",
    title: "New Digital Roadmap: What It Means for Ugandan Tech Startups",
    excerpt: "The Ministry of ICT and National Guidance has unveiled a new strategic roadmap aimed at fostering innovation and digital literacy across the country..."
  },
  {
    id: 6,
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04144-1024x683.jpg",
    category: "Success Story",
    date: "May 20, 2024",
    author: "Admin",
    title: "From Idea to Market: How 'SafeApp' Transformed at NIIH",
    excerpt: "One of our most successful alumni shares their journey from a simple prototype to a market-ready application used by thousands of Ugandans..."
  }
];

export default function BlogPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary py-12 md:py-16 text-white min-h-[200px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">Blog</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Stories, insights, and perspectives from the NiiH community
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — BLOG GRID */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-none overflow-hidden border border-gray-200 flex flex-col transition-all group"
              >
                {/* Featured Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover rounded-none group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-none">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>By {post.author}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-dark mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm mb-8 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto">
                    <Link 
                      href={`/blog/${post.id}`} 
                      className="inline-flex items-center text-primary font-bold text-sm group/link"
                    >
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* SECTION 3 — PAGINATION */}
          <div className="mt-20 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button className="p-2 rounded-none border border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-primary transition-all">
                <ChevronLeft size={20} />
              </button>
              
              <button className="w-10 h-10 rounded-none bg-primary text-white font-bold">
                1
              </button>
              <button className="w-10 h-10 rounded-none bg-white text-dark font-bold hover:bg-gray-50 transition-all border border-gray-100">
                2
              </button>
              <button className="w-10 h-10 rounded-none bg-white text-dark font-bold hover:bg-gray-50 transition-all border border-gray-100">
                3
              </button>
              
              <button className="p-2 rounded-none border border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-primary transition-all">
                <ChevronRight size={20} />
              </button>
            </nav>
          </div>
        </div>
      </section>

      {/* SECTION 4 — NEWSLETTER SIGNUP */}
      <section className="bg-primary/5 py-16 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-black text-dark mb-2">Stay in the loop</h2>
              <p className="text-gray-500 font-medium">
                Subscribe to get the latest NiiH Post updates in your inbox.
              </p>
            </div>
            
            <form className="w-full max-w-xl flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-grow px-6 py-4 rounded-none border-2 border-transparent focus:border-primary bg-white shadow-sm outline-none transition-all font-medium"
                required
              />
              <button 
                type="submit"
                className="bg-primary text-white px-8 py-4 rounded-none font-bold text-lg hover:bg-primary/90 transition-all whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
