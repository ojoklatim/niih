"use client";

import React, { useEffect } from 'react';
import { Share2 } from 'lucide-react';

interface TweetCardProps {
  account: string;
  date: string;
  text: string;
  link: string;
}

function TweetCard({ account, date, text, link }: TweetCardProps) {
  return (
    <div className="bg-white p-8 rounded-none border border-gray-200 transition-all flex flex-col h-full relative overflow-hidden group">
      <div className="absolute top-6 right-8 text-sky-400 opacity-20 group-hover:opacity-100 transition-opacity">
        <Share2 size={32} />
      </div>
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-gray-100 rounded-none flex items-center justify-center font-bold text-gray-400 mr-4 text-xs">
          N
        </div>
        <div>
          <div className="font-black text-dark leading-tight text-sm">{account}</div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{date}</div>
        </div>
      </div>
      <p className="text-gray-600 mb-6 flex-grow leading-relaxed italic text-sm">
        "{text}"
      </p>
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-primary font-black text-[10px] uppercase tracking-widest hover:underline flex items-center"
      >
        View on X
      </a>
    </div>
  );
}

export default function LatestNews() {
  return (
    <section className="py-16 bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <h2 className="text-3xl md:text-4xl font-black text-dark tracking-tight">Latest News</h2>
          <div className="h-1 flex-grow bg-primary/10 rounded-none max-w-xs hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
          <TweetCard 
            account="@innovationhubug"
            date="July 1, 2025"
            text="Calling all Ugandan ICT entrepreneurs! Do you have an ICT-enabled product or service that's already attracting customers? Take your innovation to the next level with the UJ-Connect Accelerator Program, your launchpad for revenue growth and investment readiness. Apply now:…"
            link="https://twitter.com/innovationhubug/status/1939990963188834665"
          />
          <TweetCard 
            account="@innovationhubug"
            date="June 30, 2025"
            text="Welcome to the National ICT Innovation Hub, where ideas grow, startups thrive, and innovation meets opportunity! We're proud to offer more than just space. Our hub is designed to inspire creativity and collaboration, featuring a fully equipped co-working area, meeting rooms, a…"
            link="https://twitter.com/innovationhubug/status/1939564563680149870"
          />
        </div>

        {/* Newsletters Subsection */}
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-black text-dark mb-6 text-center uppercase tracking-widest">Subscribe to NiiH Post</h3>
          <div className="bg-white p-8 rounded-none border border-gray-200">
            <p className="text-gray-500 font-bold mb-6 text-center text-sm">
              Enter your email to receive our monthly newsletter.
            </p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-grow px-6 py-4 rounded-none border-2 border-transparent focus:border-primary bg-light outline-none transition-all font-bold"
                required
              />
              <button 
                type="submit"
                className="bg-primary text-white px-8 py-4 rounded-none font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all whitespace-nowrap"
              >
                Join Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
