"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

const programs = [
  {
    id: 1,
    title: "Digital Skilling & Training",
    body: "Since 1967, International Literacy Day (ILD) has reminded the world of the crucial importance of literacy in building peaceful and sustainable societies. Cisco and the International Telecommunication Union (ITU) are teaming up to promote Digital Literacy as part of the ILD celebrations. From 9th September to 9th October, take part in this initiative aimed at enhancing digital skills and transforming lives.",
    details: [
      "Where? The Uganda Institute of Information and Communication Technology (UICT)",
      "Scan the QR codes to register for the courses and begin your journey towards digital empowerment."
    ],
    image: "https://innovationhub.ug/wp-content/uploads/2024/09/IMG_6507-740x1024.jpg",
    type: "standard"
  },
  {
    id: 2,
    title: "ICT Infrastructure and Shared Services",
    body: "Welcome to our ICT Infrastructure and Shared Services section, where we offer a dynamic environment tailored for innovation. We provide a hub where innovators can access the necessary infrastructure, resources, and collaborative opportunities to thrive. Currently, we accommodate a diverse range of 40 innovators who are working together to create home grown ICT solutions for Uganda.",
    links: [
      { name: "Open Sanction Screening", href: "https://innovationhub.ug/open-sanction-screening/" },
      { name: "SMS Blasting", href: "https://sms.tiketi.events/ams/" }
    ],
    image: "https://innovationhub.ug/wp-content/uploads/2024/03/rsz_infrastructure_01-1024x683.jpg",
    type: "standard"
  },
  {
    id: 3,
    title: "Professional Talks & Mentorship",
    body: "Innovators have access to experienced professionals and coaches who provide invaluable guidance. Whether you're seeking advice on entrepreneurship, technology, or career advancement, our mentors are here to help you navigate your journey. We also offer sessions on essential soft skills including public speaking, elevator pitch, and professional workshops where industry leaders share insights on innovation, leadership, and success in the digital age.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/03/IMG_3078-1-1024x683.jpg",
    type: "standard"
  },
  {
    id: 4,
    title: "Business Development and Advisory",
    body: "From business registration to legal guidance, intellectual property protection, and financial management, we offer comprehensive support tailored to your needs. Our services extend to branding, marketing, product certification, and quality assurance, ensuring your venture is equipped for sustainable growth.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/03/KMC_3034-2.jpg",
    type: "standard"
  },
  {
    id: 5,
    title: "UJ-Connect Online Business Matching Event",
    body: "The UJ-Connect Business Matching Event is a dynamic platform fostering collaboration between Ugandan and Japanese ICT companies. Through engaging sessions, participants explore potential collaborations, share insights, and leverage expertise from both Ugandan and Japanese perspectives. The event bridges geographical boundaries and unlocks new opportunities for growth, technology transfer, and knowledge sharing.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/03/UJ-CONNECT-01-1024x1024.jpeg",
    type: "highlight"
  },
  {
    id: 6,
    title: "EduTech",
    body: "The Edutech Club Monthly Meetup is a hybrid gathering at National ICT Innovation Hub, Nakawa, organized in the first or second week of every month. It serves purposes of Networking, Learning, Collaborative Creation, Knowledge Sharing, Professional Development, and Community Building. The Meetup is a dynamic platform where individuals with an interest in education technology come together to build connections, gain knowledge, and advance Edutech practices.",
    button: { name: "Register", href: "https://www.edutechclub.africa/register" },
    image: "https://innovationhub.ug/wp-content/uploads/2024/03/EDU-TECH-04-1024x1019.jpeg",
    type: "standard"
  }
];

export default function ProgramsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary pt-32 pb-20 text-white min-h-[240px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black mb-4">Our Programs</h1>
            <p className="text-xl md:text-2xl font-bold mb-4 text-white/90">
              The Journey To Success Starts Here
            </p>
            <p className="text-lg text-white/80 max-w-2xl leading-relaxed">
              Our Programs are driven by a desire to effect social change through collaboration between various stakeholders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROGRAM SECTIONS */}
      <section className="bg-white">
        {programs.map((program, index) => {
          const isEven = index % 2 !== 0;
          const isHighlight = program.type === "highlight";

          if (isHighlight) {
            return (
              <div key={program.id} className="py-24 bg-primary/5">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-none p-8 md:p-16 border border-gray-200 flex flex-col lg:flex-row items-center gap-12"
                  >
                    <div className="flex-grow">
                      <span className="bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-4 py-2 rounded-none mb-6 inline-block">Special Program</span>
                      <h2 className="text-3xl md:text-4xl font-black text-dark mb-6 leading-tight">{program.title}</h2>
                      <p className="text-gray-500 font-bold leading-relaxed text-lg">{program.body}</p>
                    </div>
                    <div className="relative w-full lg:w-[400px] aspect-square rounded-none overflow-hidden border-4 border-white">
                      <Image 
                        src={program.image} 
                        alt={program.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          }

          return (
            <div key={program.id} className={`py-24 ${isEven ? 'bg-light' : 'bg-white'}`}>
              <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 md:gap-24`}>
                  {/* Image Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 w-full"
                  >
                    <div className="relative aspect-[4/3] rounded-none overflow-hidden group">
                      <Image 
                        src={program.image} 
                        alt={program.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                    </div>
                  </motion.div>

                  {/* Text Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 space-y-8"
                  >
                    <h2 className="text-3xl md:text-5xl font-black text-dark leading-tight tracking-tight">
                      {program.title}
                    </h2>
                    <p className="text-lg text-gray-500 font-bold leading-relaxed">
                      {program.body}
                    </p>

                    {program.details && (
                      <div className="space-y-4">
                        {program.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start space-x-3 text-gray-600 font-bold">
                            <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {program.links && (
                      <div className="flex flex-wrap gap-4 pt-4">
                        {program.links.map((link, lIdx) => (
                          <a 
                            key={lIdx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white border-2 border-primary/10 text-primary px-6 py-3 rounded-none font-black text-sm uppercase tracking-widest hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center"
                          >
                            {link.name}
                            <ExternalLink size={16} className="ml-2" />
                          </a>
                        ))}
                      </div>
                    )}

                    {program.button && (
                      <div className="pt-4">
                        <a 
                          href={program.button.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-primary text-white px-10 py-5 rounded-none font-black text-lg hover:bg-primary/90 transition-all uppercase tracking-widest inline-block"
                        >
                          {program.button.name}
                        </a>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
