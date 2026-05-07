"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Download, BookOpen } from 'lucide-react';

const newsletters = [
  {
    title: "NIIH POST — September 2025 Edition",
    month: "SEP",
    year: "2025",
    desc: "The September 2025 edition celebrates Uganda's growing digital innovation. Highlights include the 3D Computer Animation Bootcamp, the Uganda Robotics Team's second-place finish in the World Junior Robotics category, and expert insights on Extended Reality (XR) and digital marketing.",
    link: "https://drive.google.com/file/d/1ZhbYRjRkkOHEd_8W4DcBd7YJmF-o_h63/view"
  },
  {
    title: "NIIH POST — August 2025 Edition",
    month: "AUG",
    year: "2025",
    desc: "Highlights from August: empowering young women and schoolgirls with digital skills, launching Batch 3 of the UJ-Connect Acceleration Program, strategic partnerships with PwC Uganda and ICDL Africa, and Uganda innovators gaining global visibility at TICON Africa and the TICAD Exhibition in Japan.",
    link: "https://drive.google.com/file/d/1UqmPCscId7p-k5jjdeNbYZjqlSuPerTP/view"
  },
  {
    title: "NIIH POST — July 2025 Edition",
    month: "JUL",
    year: "2025",
    desc: "A powerful reflection on a milestone-packed month — from hosting the 2nd National ICT Summit to launching youth and women empowerment programs, supporting startups, and expanding digital skilling across Uganda.",
    link: "https://drive.google.com/file/d/158QxyyunfvgKB6fPtRXFGILrXDXus-Zc/view"
  }
];

const articles = [
  {
    title: "Tax Payers Literacy Training",
    desc: "From understanding deductions to maximizing credits, empower yourself with the tools to optimize your tax strategy.",
    link: "https://innovationhub.ug/wp-content/uploads/2024/04/Tax-payer-literacy-NiiH-Post.pdf"
  },
  {
    title: "Thinking Outside The Box To 10X Your Startup",
    desc: "Break free from conventional wisdom and explore innovative strategies to propel your business to new heights.",
    link: "https://innovationhub.ug/wp-content/uploads/2024/04/Thinking-Outside-the-Box-to-10x-Your-Startup-NiiH-Post.pdf"
  },
  {
    title: "10 Strategies to Help Manage Software Developers",
    desc: "Master the Art of Managing Software Developers to maximize productivity and drive innovation.",
    link: "https://innovationhub.ug/wp-content/uploads/2024/04/10-Strategies-to-Help-you-Manage-Software-Development-Teams-NiiH-Post.pdf"
  },
  {
    title: "How To Demonstrate a Value Winning Proposition",
    desc: "Discover the keys to crafting and demonstrating a compelling value proposition that resonates with your target audience.",
    link: "https://innovationhub.ug/wp-content/uploads/2024/04/VAULE-PRESENTATION-NiiH-Post.pdf"
  },
  {
    title: "How to Communicate Effectively",
    desc: "Learn essential strategies to communicate with clarity, confidence, and impact.",
    link: "https://innovationhub.ug/wp-content/uploads/2024/04/How-To-Communicate-Effectively-NiiH-Post.pdf"
  }
];

export default function NiihPostPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary py-16 text-white h-[200px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">NiiH Post</h1>
            <p className="text-xl text-white/90">
              Insights, updates, and stories from the National ICT Innovation Hub
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — FEATURED NEWSLETTERS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-dark mb-12 tracking-tight">Latest Editions</h2>
          
          <div className="space-y-8">
            {newsletters.map((newsletter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-none border border-gray-200 overflow-hidden flex flex-col md:flex-row transition-all group"
              >
                {/* Left: Branding Block */}
                <div className="bg-primary text-white w-full md:w-64 p-10 flex flex-col items-center justify-center text-center shrink-0">
                  <BookOpen size={48} className="mb-4 text-white/50 group-hover:scale-110 transition-transform" />
                  <span className="text-3xl font-black">{newsletter.month}</span>
                  <span className="text-sm font-bold opacity-80 uppercase tracking-widest">{newsletter.year}</span>
                </div>

                {/* Right: Content Area */}
                <div className="p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-black text-dark mb-4 leading-tight group-hover:text-primary transition-colors">
                    {newsletter.title}
                  </h3>
                  <p className="text-gray-500 font-bold leading-relaxed mb-8">
                    {newsletter.desc}
                  </p>
                  <div>
                    <a
                      href={newsletter.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-white px-8 py-3 rounded-none font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all inline-flex items-center"
                    >
                      Read Full Edition
                      <ArrowRight size={16} className="ml-2" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ARTICLE GRID */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-dark mb-12 tracking-tight text-center">Articles & Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-none border border-gray-200 flex flex-col group"
              >
                <div className="bg-primary/10 text-primary w-14 h-14 rounded-none flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileText size={24} />
                </div>
                <h3 className="text-xl font-black text-dark mb-4 leading-tight group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-500 font-bold text-sm leading-relaxed mb-8 flex-grow">
                  {article.desc}
                </p>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-black text-sm uppercase tracking-widest hover:underline flex items-center"
                >
                  Read More
                  <Download size={14} className="ml-2" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FEATURED BLOG ARTICLE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-none border border-gray-200 overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Image Side */}
            <div className="relative h-80 lg:h-auto lg:w-1/2">
              <Image
                src="https://innovationhub.ug/wp-content/uploads/2024/04/rsz_ddd-1024x683.jpg"
                alt="Disability Inclusion"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute top-8 left-8 bg-primary text-white px-6 py-2 rounded-none text-xs font-black uppercase tracking-widest">
                Featured Story
              </div>
            </div>

            {/* Content Side */}
            <div className="p-10 md:p-16 lg:w-1/2 flex flex-col justify-center">
              <div className="flex items-center space-x-3 text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">
                <span>Winfred Nankanja</span>
                <span>•</span>
                <span>18th April 2024</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-dark mb-8 leading-tight">
                Advancing Disability Inclusion In Ugandan Workplaces — Insights From The National ICT Innovation Hub Training
              </h2>
              <div className="space-y-4 text-gray-500 font-bold leading-relaxed mb-10">
                <p>
                  In a collaborative effort between the National ICT Innovation Hub and Light for the World, an engaging session on disability inclusion in workplaces took place at the Hub, drawing participants from diverse backgrounds eager to champion accessibility and diversity.
                </p>
                <p>
                  The training session, meticulously designed and expertly facilitated, aimed to foster a culture of empathy, understanding, and proactive support for individuals with disabilities in the professional sphere.
                </p>
              </div>
              <div>
                <Link
                  href="/blog"
                  className="bg-primary text-white px-10 py-4 rounded-none font-black text-lg hover:bg-primary/90 transition-all uppercase tracking-widest inline-flex items-center group"
                >
                  Read Full Article
                  <ArrowRight size={20} className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
