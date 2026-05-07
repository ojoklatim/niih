"use client";

import React from 'react';
import Image from 'next/image';

const row1 = [
  { name: 'MinistryOfICT', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/MinistryOfICT-768x768.png' },
  { name: 'Jica', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Jica-768x768.png' },
  { name: 'Mastercard', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Mastercard-768x768.png' },
  { name: 'Enabel', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Enabel-768x768.png' },
  { name: 'Huawei', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Huawei-768x768.png' },
  { name: 'UNDP', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/UNDP-768x768.png' },
  { name: 'Centenary', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Centenary-768x768.png' },
  { name: 'MTN', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/MTN-768x768.png' },
  { name: 'Coursera', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Coursera-768x768.png' },
];

const row2 = [
  { name: 'Refactory', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Refactory-768x768.png' },
  { name: 'H3C', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/H3C-768x768.png' },
  { name: 'ICDL', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/ICDL-768x768.png' },
  { name: 'Innovation Village', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/InnovationVillage-768x768.png' },
  { name: 'JCSE', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/JCSE-768x768.png' },
  { name: 'Fundi', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/Fundi-768x768.png' },
  { name: 'SunBird', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/SunBird-768x768.png' },
  { name: 'UICT', logo: 'https://innovationhub.ug/wp-content/uploads/2024/03/UICT-768x768.png' },
  { name: 'Brahamam', logo: 'https://innovationhub.ug/wp-content/uploads/2025/03/Brahamam.png' },
];

export default function PartnersMarquee() {
  const MarqueeRow = ({ items, direction }: { items: typeof row1, direction: 'left' | 'right' }) => (
    <div className="flex overflow-hidden py-8">
      <div className={`flex whitespace-nowrap gap-[30px] ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'} hover:[animation-play-state:paused]`}>
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="w-[160px] h-[80px] relative transition-all duration-300 hover:scale-110 cursor-pointer flex-shrink-0"
          >
            <Image
              src={item.logo}
              alt={item.name}
              fill
              className="object-contain opacity-100"
              unoptimized
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-black text-dark">Partners who have made it possible</h2>
      </div>

      <div className="relative">
        {/* Edge masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="space-y-4">
          <MarqueeRow items={row1} direction="left" />
          <MarqueeRow items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
