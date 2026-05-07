"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Rocket, Star, ChevronRight } from 'lucide-react';

const leadership = [
  {
    name: "Hon. Dr. Chris Baryomunsi",
    title: "Minister for ICT and National Guidance",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/Bari01.jpeg"
  },
  {
    name: "Hon. Joyce Nabbasa Ssebugawo",
    title: "Minister of State for ICT",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/sseb02.jpeg"
  },
  {
    name: "Hon. Kabbyanga Godfrey Baluku",
    title: "Minister of State for National Guidance",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/baluku03.jpeg"
  },
  {
    name: "Dr. Aminah Zawedde (PhD)",
    title: "Permanent Secretary",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/zawede04.jpeg"
  }
];

const team = [
  {
    name: "Dr. Fredrick E. Kitoogo, PhD",
    title: "Principal UICT",
    image: "https://innovationhub.ug/wp-content/uploads/2025/04/Dr.-Kitoogo-1024x1024.jpg"
  },
  {
    name: "Flavia Opio",
    title: "Team Lead Innovations",
    image: "https://innovationhub.ug/wp-content/uploads/2025/04/Flavia-Opio-_-new-2-1024x1024.jpg"
  },
  {
    name: "Lailah Nalukwago",
    title: "Project Management Specialist",
    image: "https://innovationhub.ug/wp-content/uploads/2025/05/NIIH-_-image-1024x1024.jpg"
  },
  {
    name: "Winfred Nankanja",
    title: "Communications and PR Associate",
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_hj_17-683x1024.jpg"
  },
  {
    name: "Sandra Joy Abwin",
    title: "Physical Facilities Associate",
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_hj_8-683x1024.jpg"
  },
  {
    name: "Rodgers Mutungi",
    title: "Procurement Associate",
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_rogers_web-683x1024.jpg"
  },
  {
    name: "Nadia Isanga",
    title: "Technical Services Associate",
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_1nadia_web-683x1024.jpg"
  },
  {
    name: "Derick Mutezimana",
    title: "Security",
    image: "https://innovationhub.ug/wp-content/uploads/2024/04/rsz_hj_21-1-683x1024.jpg"
  }
];

function ProfileCard({ name, title, image, delay = 0 }: { name: string, title: string, image: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.03 }}
      className="bg-white p-8 rounded-none border border-gray-200 flex flex-col items-center text-center group"
    >
      <div className="w-32 h-32 rounded-none overflow-hidden border-4 border-primary mb-6 group-hover:border-secondary transition-colors">
        <Image 
          src={image} 
          alt={name} 
          width={128} 
          height={128} 
          className="object-cover w-full h-full transition-all duration-500"
          unoptimized
        />
      </div>
      <h4 className="text-lg font-black text-dark mb-1 leading-tight">{name}</h4>
      <p className="text-sm font-bold italic text-gray-400">{title}</p>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary pt-32 pb-20 text-white min-h-[280px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">About Us</h1>
            <nav className="flex items-center text-sm font-bold uppercase tracking-widest text-white/80">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={16} className="mx-2" />
              <span>About Us</span>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT INTRO */}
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
                <span className="text-primary font-black uppercase tracking-widest text-xs block">About the National ICT Innovation Hub</span>
                <h2 className="text-3xl md:text-4xl font-black text-dark leading-tight">The Home of Ugandan ICT Innovation</h2>
              </div>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-medium">
                <p>
                  The Hub is located inside the Uganda Institute of Information and Communications Technology (UICT) Nakawa Campus and creates an environment for ICT innovators facing challenges with workspace, limited internet connectivity and searching for creative spaces that spur thinking.
                </p>
                <p>
                  The Hub seeks to become the 'Home of ICT Innovation' with the ability to house and support the local innovation ecosystem in Uganda, harnessing the true concept of Nationalism (home-grown potential).
                </p>
              </div>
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
                  height={500}
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 -z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — VISION, MISSION, CORE VALUES */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Vision */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-none border border-gray-200 border-t-8 border-primary relative overflow-hidden group"
            >
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-none flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-black text-dark mb-4">Vision</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                A competitive, solutions-based innovation ecosystem.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-none border border-gray-200 border-t-8 border-primary relative overflow-hidden group"
            >
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-none flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Rocket size={32} />
              </div>
              <h3 className="text-2xl font-black text-dark mb-4">Mission</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                Home of innovation that catalyzes social economic development.
              </p>
            </motion.div>

            {/* Core Values */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-none border border-gray-200 border-t-8 border-primary relative overflow-hidden group"
            >
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-none flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Star size={32} />
              </div>
              <h3 className="text-2xl font-black text-dark mb-4">Core Values</h3>
              <div className="flex flex-wrap gap-2">
                {['Collaboration', 'Mentorship', 'Excellence', 'Sustainability', 'Home Grown Solutions'].map((v, i) => (
                  <span key={i} className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-none">
                    {v}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — LEADERSHIP */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-4 tracking-tight">Leadership</h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-none"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((member, index) => (
              <ProfileCard key={index} {...member} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — HUB TEAM */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-4 tracking-tight">Hub Team</h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-none"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <ProfileCard key={index} {...member} delay={index * 0.05} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
