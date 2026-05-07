import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export default function PageHero({ 
  title, 
  subtitle, 
  image = "https://innovationhub.ug/wp-content/uploads/2024/02/DSC04107-1024x683.jpg" 
}: PageHeroProps) {
  return (
    <section className="relative h-[45vh] min-h-[400px] flex items-center bg-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover opacity-10"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-primary/5"></div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-dark mb-6 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="flex items-center mt-10 space-x-4">
            <div className="w-16 h-1 bg-primary rounded-none"></div>
            <div className="w-4 h-1 bg-secondary rounded-none"></div>
            <div className="w-2 h-1 bg-primary/30 rounded-none"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
