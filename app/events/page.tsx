"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, ExternalLink, Download } from 'lucide-react';

const hubEvents = [
  { id: 1, title: "Enabel Training", date: "Feb 23–24, 2026", day: "23", month: "FEB", time: "8:00am–5:00pm", venue: "Visual Space" },
  { id: 2, title: "UDAP MISSION MEETING", date: "Feb 23–25, 2026", day: "23", month: "FEB", time: "8:00am–5:00pm", venue: "Board Room" },
  { id: 3, title: "MTIC Acceleration Program", date: "Feb 24, 2026", day: "24", month: "FEB", time: "8:00am–5:00pm", venue: "Smart Ideas" },
  { id: 4, title: "Innovators Launch Pad, Investor Narrative & Demo Readiness", date: "Feb 24, 2026", day: "24", month: "FEB", time: "8:00am–5:00pm", venue: "Visual Space" },
  { id: 5, title: "UJ Connect ToTs for regional Hubs", date: "Feb 25–26, 2026", day: "25", month: "FEB", time: "8:00am–5:00pm", venue: "Visual Space" },
  { id: 6, title: "Innovators Launch Pad, Investor & Partner Readiness Clinic", date: "Feb 26, 2026", day: "26", month: "FEB", time: "8:00am–5:00pm", venue: "Board Room" },
  { id: 7, title: "UJ Connect Kaizen workshop", date: "Feb 26, 2026", day: "26", month: "FEB", time: "8:00am–5:00pm", venue: "Visual Space" },
  { id: 8, title: "Digital Transformation review meeting", date: "Feb 26–27, 2026", day: "26", month: "FEB", time: "8:00am–5:00pm", venue: "Board Room" },
  { id: 9, title: "ICTAU CIO Roundtable", date: "Feb 27, 2026", day: "27", month: "FEB", time: "7:00am–9:00am", venue: "Board Room" },
  { id: 10, title: "UJ Connect Demo Day", date: "Feb 27, 2026", day: "27", month: "FEB", time: "8:00am–5:00pm", venue: "Auditorium" },
];

const studioEvents = [
  { id: 11, title: "Podcast Recording Session", date: "March 02, 2026", day: "02", month: "MAR", time: "10:00am–12:00pm", venue: "Studio A" },
  { id: 12, title: "Video Content Creation Workshop", date: "March 05, 2026", day: "05", month: "MAR", time: "2:00pm–5:00pm", venue: "Production Suite" },
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<'hub' | 'studio'>('hub');

  const events = activeTab === 'hub' ? hubEvents : studioEvents;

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
            <h1 className="text-4xl md:text-5xl font-black mb-4">Events & Booking</h1>
            <p className="text-xl text-white/90">
              Stay connected with what's happening at the National ICT Innovation Hub
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — CALENDAR TAB NAVIGATION */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-center md:justify-start space-x-4 mb-12">
            <button
              onClick={() => setActiveTab('hub')}
              className={`px-8 py-3 rounded-none font-black text-sm uppercase tracking-widest transition-all ${
                activeTab === 'hub' 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-primary border-2 border-primary/20 hover:border-primary'
              }`}
            >
              Hub Calendar
            </button>
            <button
              onClick={() => setActiveTab('studio')}
              className={`px-8 py-3 rounded-none font-black text-sm uppercase tracking-widest transition-all ${
                activeTab === 'studio' 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-primary border-2 border-primary/20 hover:border-primary'
              }`}
            >
              Studio Calendar
            </button>
          </div>

          {/* SECTION 3 — EVENTS LIST */}
          <div className="space-y-6 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                {events.map((event) => (
                  <motion.div
                    key={event.id}
                    whileHover={{ scale: 1.01, x: 5 }}
                    className="bg-white p-6 rounded-none border border-gray-200 flex flex-col md:flex-row items-center gap-6 group transition-all"
                  >
                    {/* LEFT: Date badge */}
                    <div className="bg-primary text-white w-20 h-20 rounded-none flex flex-col items-center justify-center shrink-0">
                      <span className="text-3xl font-black leading-none">{event.day}</span>
                      <span className="text-[10px] font-black uppercase tracking-tighter opacity-80">{event.month}</span>
                    </div>

                    {/* CENTER: Event details */}
                    <div className="flex-grow text-center md:text-left space-y-2">
                      <h3 className="text-xl font-black text-dark group-hover:text-primary transition-colors leading-tight">
                        {event.title}
                      </h3>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-bold text-gray-400 uppercase tracking-widest">
                        <span className="flex items-center"><MapPin size={14} className="mr-1.5 text-primary" /> {event.venue}</span>
                        <span className="flex items-center"><Clock size={14} className="mr-1.5 text-primary" /> {event.time}</span>
                      </div>
                    </div>

                    {/* RIGHT: View Details button */}
                    <div className="shrink-0">
                      <button className="px-6 py-2.5 rounded-none border-2 border-primary text-primary font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                        View Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SUBSCRIBE TO CALENDAR */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white p-10 md:p-16 rounded-none border border-gray-200">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl md:text-3xl font-black text-dark mb-2">Subscribe to Calendar</h2>
                <p className="text-gray-500 font-bold">Keep our latest events synced with your personal calendar.</p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { name: "Google Calendar", href: "https://www.google.com/calendar/render?cid=webcal%3A%2F%2Finnovationhub.ug%2F%3Fpost_type%3Dtribe_events%26ical%3D1%26eventDisplay%3Dlist", icon: <ExternalLink size={16} /> },
                  { name: "iCalendar", href: "webcal://innovationhub.ug/?post_type=tribe_events&ical=1&eventDisplay=list", icon: <Calendar size={16} /> },
                  { name: "Outlook 365", href: "#", icon: <Clock size={16} /> },
                  { name: "Export .ics", href: "https://innovationhub.ug/events/list/?ical=1", icon: <Download size={16} /> },
                ].map((btn, i) => (
                  <a
                    key={i}
                    href={btn.href}
                    className="flex items-center px-6 py-3 rounded-none border-2 border-primary text-primary font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                  >
                    <span className="mr-2">{btn.icon}</span>
                    {btn.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — BOOKING CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Want to book a space at the Hub?
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto font-medium">
              Our spaces include the Auditorium, Board Room, Visual Space, and Smart Ideas room.
            </p>
            <div className="pt-6">
              <Link
                href="/contact"
                className="bg-white text-primary px-10 py-5 rounded-none font-black text-lg hover:bg-gray-100 transition-all uppercase tracking-widest inline-flex items-center group"
              >
                Contact Us to Book
                <Calendar className="ml-3 group-hover:rotate-12 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
