"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Sprout, Rocket, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Building2 size={40} />,
    title: "Conducive Co-working Spaces",
    desc: "The main shared services are access to working space, internet, hardware and a community of like-minded innovators. The hub also provides a space for motivation and exposure to possibilities that exist in various sectors based on technology–driven innovation.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04144-1024x683.jpg"
  },
  {
    icon: <Sprout size={40} />,
    title: "Incubation Support Service",
    desc: "Innovators have access to a strong and experienced mentorship and expert network. The network helps them to validate their ideas, determine product market fit and access business support and advisory services.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04107-1024x683.jpg"
  },
  {
    icon: <Rocket size={40} />,
    title: "Acceleration Support Service",
    desc: "The accelerator support service expedites the growth of established startups that have a Minimum Viable Product (MVP) with a working business model.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04144-1024x683.jpg"
  }
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary pt-32 pb-16 text-white min-h-[240px] flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">What We Do</h1>
            <p className="text-xl text-white/90 max-w-3xl mb-4 font-bold leading-tight">
              The Catalyst for Homegrown Digital Solutions and Digital Employment Across Uganda.
            </p>
            <p className="text-lg italic text-white/70 font-medium">
              Innovating For Uganda ~ NIIH
            </p>
          </motion.div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -translate-y-1/2 translate-x-1/3"></div>
      </section>

      {/* SECTION 2 — INTRO PARAGRAPH */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-dark mb-8 tracking-tight">The Home of ICT Innovation</h2>
            <p className="text-xl text-gray-500 font-medium leading-relaxed">
              The best practices world over for building and catalyzing innovation ecosystems involve creating conducive physical spaces, supporting incubation and acceleration of innovators and entrepreneurs; as such at NiiH we offer;
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — THREE SERVICES (Cards) */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-none border border-gray-200 border-t-[6px] border-primary flex flex-col group"
              >
                <div className="p-10 flex-grow">
                  <div className="bg-primary/10 text-primary w-20 h-20 rounded-none flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-black text-dark mb-6 leading-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 font-bold leading-relaxed mb-8">
                    {service.desc}
                  </p>
                  
                  {service.image && (
                    <div className="relative h-48 w-full rounded-none overflow-hidden mt-auto">
                      <Image 
                        src={service.image} 
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — CTA STRIP */}
      <section className="py-16 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              See the startups that have grown through NiiH
            </h2>
            <Link
              href="/startups"
              className="bg-white text-primary px-10 py-4 rounded-none font-black text-lg hover:bg-white/90 transition-all uppercase tracking-widest inline-flex items-center group"
            >
              Startups at The HUB
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
        {/* Animated background pulse */}
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 animate-pulse"></div>
      </section>
    </div>
  );
}
