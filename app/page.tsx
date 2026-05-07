"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Send, Rocket } from 'lucide-react';
import ImpactCounter from '@/components/ImpactCounter';
import PartnersMarquee from '@/components/PartnersMarquee';
import LatestNews from '@/components/LatestNews';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://innovationhub.ug/wp-content/uploads/2024/02/NIIH-Building.jpeg"
            alt="NIIH Building"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          {/* Dark Overlay - Blue tinted */}
          <div className="absolute inset-0 bg-dark/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1 }}
          >
            <h1 className="text-6xl md:text-9xl font-black text-white mb-6 tracking-tighter leading-tight">
              {"Uganda ".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.05, delay: index * 0.05 }}
                >
                  {char}
                </motion.span>
              ))}
              <span className="text-primary">
                {"Innovates".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.05, delay: (index + 7) * 0.05 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl md:text-3xl text-white/90 font-medium mb-12 max-w-3xl mx-auto">
              Welcome to the National ICT Innovation Hub (NiiH)
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/apply"
              className="bg-white text-primary px-8 py-4 rounded-none font-black text-base hover:bg-primary hover:text-white transition-all uppercase tracking-widest inline-flex items-center group"
            >
              Join NiiH
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={18} />
            </Link>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-1 h-12 bg-white/30 mx-auto"></div>
        </motion.div>
      </section>

      {/* SECTION 2 — WHO WE ARE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="text-primary font-black uppercase tracking-[0.2em] text-sm block">Who We Are</span>
                <h2 className="text-4xl md:text-5xl font-black text-dark leading-tight">Empowering Uganda's Digital Future</h2>
              </div>
              
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p className="font-bold text-dark">
                  Welcome to the National ICT Innovation Hub, your first destination for fostering homegrown digital solutions and promoting digital employment throughout Uganda.
                </p>
                <p>
                  Situated within the Uganda Institute of Information and Communications Technology (UICT) Nakawa Campus, our hub serves as a dynamic environment for ICT innovators facing challenges with workspace, limited internet connectivity and searching for creative spaces that spur thinking.
                </p>
                <p>
                  Join us at the National ICT Innovation Hub and be part of a vibrant community dedicated to driving digital innovation and economic growth in Uganda.
                </p>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-none font-bold text-sm hover:bg-primary/90 transition-all uppercase tracking-widest"
              >
                Learn More
                <ArrowRight className="ml-2" size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-none overflow-hidden border-8 border-white">
                <Image
                  src="https://innovationhub.ug/wp-content/uploads/2024/02/NIIH-Building.jpeg"
                  alt="NIIH Building"
                  width={800}
                  height={600}
                  className="object-cover"
                  unoptimized
                />
              </div>
              {/* Decorative Background Blob */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 -z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — IMPACT STATS */}
      <ImpactCounter />

      {/* SECTION 4 — LATEST NEWS */}
      <LatestNews />

      {/* SECTION 5 — PARTNERS MARQUEE */}
      <PartnersMarquee />

      {/* SECTION 6 — SUBSCRIBE / SOCIAL CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="bg-primary/5 rounded-none p-8 md:p-12 border border-primary/10">
            <h2 className="text-2xl md:text-3xl font-black text-dark mb-6 tracking-tight">
              Subscribe now for the <span className="text-primary">Latest Updates</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="https://twitter.com/InnovationHubUg"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dark text-white px-6 py-3 rounded-none font-black text-xs flex items-center hover:bg-dark/90 transition-all uppercase tracking-[0.2em]"
              >
                <Send className="mr-2" size={14} fill="currentColor" />
                Follow us on X
              </a>
              <Link
                href="/apply"
                className="bg-primary text-white px-6 py-3 rounded-none font-black text-xs flex items-center hover:bg-primary/90 transition-all uppercase tracking-[0.2em]"
              >
                Join the Hub
                <Rocket className="ml-2" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
