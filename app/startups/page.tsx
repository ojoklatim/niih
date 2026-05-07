"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, ArrowRight, ExternalLink } from 'lucide-react';

const startups = [
  { name: "Kacyber", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Kacyber-1-1024x1024.png", url: "https://www.kacyber.com/" },
  { name: "Sumic", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Sumic-1-1024x1024.png", url: "https://sumicitsolutions.com/" },
  { name: "RideLink", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/RideLink-1-1024x1024.png", url: "https://ride-link.com/" },
  { name: "Microfuse", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Microfuse-1-1024x1024.png", url: "https://youtu.be/Ym6MiVUFYSk" },
  { name: "CBMTV", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/CBMTV-1024x1024.png", url: "https://cbmbrothers.org/brands/" },
  { name: "Uriel Technical", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/UrielTechnical-1-1024x1024.png", url: "https://youtu.be/yKshHHZw6O4" },
  { name: "CrossRoads", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/CrossRoads-1-1024x1024.png", url: "https://crossroadsanimations.com/" },
  { name: "Uzazi", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Uzazi-1-1024x1024.png", url: "https://uzazihub.com/" },
  { name: "Iotech", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Iotech-1024x1024.png", url: "https://iotec.io/" },
  { name: "TubayoHomes", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/TubayoHomes-1024x1024.png", url: "https://tubayo.com/" },
  { name: "AutoFore", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/AutoFore-1024x1024.png", url: "https://autofore.co/" },
  { name: "Questlife", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Questlife-1024x1024.png", url: "https://www.questlyft.com/" },
  { name: "CodeImpact", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/CodeImpact-1-1024x1024.png", url: "https://codeimpact.co/" },
  { name: "Alipata", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Alipata-1-1024x1024.png", url: "https://alipata.com/" },
  { name: "Wal-El", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Wal-El-1-1024x1024.png", url: "https://wal-evisual.com/" },
  { name: "Kwetu", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Kwetu-1-1024x1024.png", url: "https://keonline.biz/business/225754-kwetu-auctions-and-realty" },
  { name: "Mindlyfe", logo: "https://innovationhub.ug/wp-content/uploads/2024/03/Mindlyfe2-1024x1024.png", url: "https://mindlyfe.org/" },
  { name: "Innerspark", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Innerspark-1024x1024.png", url: "https://www.innersparkrecovery.com/" },
  { name: "SMSOne", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/SMSOne-1-1024x1024.png", url: "https://smsone.co.ug/" },
  { name: "InfoConsults", logo: "https://innovationhub.ug/wp-content/uploads/2024/03/InfoConsults-1024x1024.png", url: "https://infoconsults.info/" },
  { name: "RentBeta", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/RentBeta-2-1024x1024.png", url: "https://rentbeta.africa/" },
  { name: "Emot", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Emot-1024x1024.png", url: "https://www.emotmuseum.org/" },
  { name: "Streamlife", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Streamlife-1024x1024.png", url: "https://www.streamlinemv.com/coaching/" },
  { name: "Cawine", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/cawine-1024x1024.png", url: "https://www.cawineapp.com/landing.html" },
  { name: "Cognosphere", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Cognosphere-1-1024x1024.png", url: "https://www.cognospheredynamics.com/" },
  { name: "TISA", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/TISA-2-1024x1024.png", url: "https://youtu.be/lUeVtZgSnFI" },
  { name: "Mpungu", logo: "https://innovationhub.ug/wp-content/uploads/2024/02/Mpungu-1024x1024.png", url: "https://youtu.be/TDv8QkilsPc" }
];

export default function StartupsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary py-20 text-white min-h-[300px] flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-6">Start-Ups</h1>
            <h2 className="text-2xl md:text-4xl font-black mb-8 text-white leading-tight">
              How Big, Is Your Big Idea?
            </h2>
            <div className="space-y-6 text-white/90 text-lg font-medium leading-relaxed max-w-3xl">
              <p>
                The National ICT Innovation Hub is the ultimate haven for destination entrepreneurs, providing a centralized hub equipped with all the essential resources to breathe life into your groundbreaking ideas.
              </p>
              <p>
                Entrepreneurs are our heroes. The National ICT Innovation Hub functions as a catalyst for entrepreneurs solving some of our most pressing challenges.
              </p>
            </div>
            
            <div className="mt-10 inline-flex items-center bg-white/10 px-6 py-3 rounded-none border border-white/20">
              <div className="bg-white text-primary p-2 rounded-none mr-4">
                <Rocket size={20} />
              </div>
              <p className="font-black uppercase tracking-widest text-sm">
                We boast of a community of 150 startups in and beyond our walls building solutions across 6 sectors.
              </p>
            </div>
          </motion.div>
        </div>
        {/* Abstract background decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 -translate-y-1/2 translate-x-1/3"></div>
      </section>

      {/* SECTION 2 — STARTUP LOGO GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-dark mb-4 tracking-tight">Explore Our Start-Up Eco-System</h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-none"></div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {startups.map((startup, index) => (
              <motion.a
                key={index}
                href={startup.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-6 rounded-none border border-gray-200 flex items-center justify-center aspect-square group transition-all relative"
              >
                <div className="relative w-full h-full">
                  <Image 
                    src={startup.logo} 
                    alt={startup.name}
                    fill
                    className="object-contain p-2 transition-all duration-300"
                    unoptimized
                  />
                </div>
                {/* External link indicator */}
                <div className="absolute bottom-3 right-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={14} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — CTA */}
      <section className="py-20 bg-primary/5 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-primary rounded-none p-10 md:p-16 relative overflow-hidden">
            <div className="text-center md:text-left relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                Ready to join Uganda's most vibrant startup community?
              </h2>
              <p className="text-white/80 font-bold text-lg">Apply for our next incubation cohort today.</p>
            </div>
            
            <Link
              href="/apply"
              className="bg-white text-primary px-10 py-5 rounded-none font-black text-lg hover:bg-gray-100 transition-all uppercase tracking-widest inline-flex items-center group relative z-10"
            >
              Apply to Join NiiH
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>

            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
