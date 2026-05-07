"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Sprout, Rocket, Building, ChevronDown, Download, FileText, CheckCircle2 } from 'lucide-react';

const stages = [
  {
    id: "01",
    name: "Ideation",
    icon: <Lightbulb size={32} />,
    shortDesc: "A startup at the ideation stage is in its earliest stages of development — evaluating viability, brainstorming, and researching the problem to solve.",
    fullDesc: "At the Ideation stage, your startup is a concept being refined. The National ICT Innovation Hub provides the environment to test your assumptions, research the market, and build the foundation of your future company. We help you transition from a 'big idea' to a viable prototype through peer learning and expert guidance.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/IDEA-SUBMITT-1024x942.png"
  },
  {
    id: "02",
    name: "Incubation",
    icon: <Sprout size={32} />,
    shortDesc: "A startup being nurtured by an incubator program — focused on validation, market research, and early product development.",
    fullDesc: "The Incubation stage is where your idea takes physical form. This 6-12 month program is designed to support startups with a prototype or MVP. We provide structured mentorship, business modeling workshops, and the technical infrastructure needed to achieve product-market fit.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/Incubation-01.png"
  },
  {
    id: "03",
    name: "Accelerator",
    icon: <Rocket size={32} />,
    shortDesc: "A startup with an established product, initial traction, and focus on rapid growth through targeted investments.",
    fullDesc: "Our Accelerator stage is for high-potential startups ready to scale. You have a working product, some customers, and are looking to grow exponentially. We connect you with venture capital, help you optimize your sales funnel, and prepare you for regional or global market entry.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/Accelerator-Stage.png"
  },
  {
    id: "04",
    name: "Tech SME",
    icon: <Building size={32} />,
    shortDesc: "A small and medium enterprise in the process of growing — consolidating market position and achieving profitability.",
    fullDesc: "For Tech SMEs, the focus is on sustainability and operational excellence. We support established tech companies in streamlining their operations, exploring new revenue streams, and maintaining their competitive edge in the Ugandan digital economy.",
    image: "https://innovationhub.ug/wp-content/uploads/2024/02/TECH-SME-01.png"
  }
];

const faqs = [
  { q: "What types of startups can apply?", a: "Any ICT-enabled startup at any stage from ideation to Tech SME is welcome to apply. We look for innovative solutions solving real problems." },
  { q: "What documents do I need?", a: "To proceed, you typically need a Company Profile (1-pager), a Pitch Deck (Presentation), and details of a primary Contact Person." },
  { q: "What support will I receive?", a: "Successful applicants receive co-working space, high-speed internet, mentorship, business advisory services, and access to our partner network." },
  { q: "Is there a fee to join?", a: "Membership structures may vary. Please contact us at info@innovationhub.ug for current membership and incubation fee information." },
  { q: "Where is the Hub located?", a: "We are located at the UICT Nakawa Campus, New Port Bell Road, Kampala, Uganda." }
];

export default function ApplyPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary pt-32 pb-16 text-white min-h-[280px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">Apply Today</h1>
            <p className="text-xl md:text-2xl font-bold mb-6 text-white/90">
              The Catalyst for Homegrown Digital Solutions
            </p>
            <p className="text-lg text-white/80 max-w-4xl mb-8 leading-relaxed font-medium">
              Welcome to the National ICT Innovation Hub (NIIH). We create an environment for ICT innovators facing challenges with workspace, limited internet connectivity and searching for creative spaces that spur thinking.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — ALL STARTUP STAGES (SEQUENTIAL) */}
      <section className="bg-white">
        {stages.map((stage, index) => {
          const isEven = index % 2 !== 0;
          return (
            <div key={stage.id} className={`py-24 ${isEven ? 'bg-light' : 'bg-white'}`}>
              <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 md:gap-24`}>
                  {/* Image Column */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 relative w-full aspect-square max-w-[440px] flex justify-center"
                  >
                    <Image 
                      src={stage.image} 
                      alt={stage.name}
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </motion.div>

                  {/* Text Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 space-y-8"
                  >
                    <div className="flex items-center space-x-4 mb-2">
                      <span className="text-4xl font-black text-primary/20">{stage.id}</span>
                      <div className="text-primary">{stage.icon}</div>
                    </div>
                    
                    <div>
                      <h2 className="text-3xl md:text-5xl font-black text-dark mb-6 tracking-tight leading-tight">
                        {stage.name} <span className="text-primary">Stage</span>
                      </h2>
                      <p className="text-lg text-gray-500 font-bold leading-relaxed">
                        {stage.fullDesc}
                      </p>
                    </div>

                    <div className="bg-white p-8 rounded-none border border-gray-200">
                      <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Requirements to proceed:</h4>
                      <ul className="space-y-4">
                        {['Company Profile (1 Pager)', 'Presentation (Pitch Deck)', 'Contact Person'].map((item, i) => (
                          <li key={i} className="flex items-center space-x-3 text-dark font-bold">
                            <CheckCircle2 size={18} className="text-primary shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <a
                        href="mailto:info@innovationhub.ug"
                        className="bg-primary text-white px-8 py-4 rounded-none font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all inline-flex items-center group"
                      >
                        Submit Application
                        <Rocket className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* SECTION 4 — PROCESS DOCUMENT DOWNLOAD */}
      <section className="py-16 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-4 flex items-center justify-center lg:justify-start">
                <FileText className="mr-3 text-white/50" />
                Processes and Procedure Document
              </h2>
              <p className="text-lg text-white/80 font-bold">
                This document defines the processes and procedures involved during an innovator journey through the National ICT Innovation Hub.
              </p>
            </div>
            <button className="bg-white text-primary px-10 py-5 rounded-none font-black text-lg hover:bg-gray-100 transition-all uppercase tracking-widest inline-flex items-center whitespace-nowrap group">
              <Download className="mr-3 group-hover:translate-y-1 transition-transform" />
              Download PDF
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full bg-white/5 opacity-50"></div>
      </section>

      {/* SECTION 5 — FAQ ACCORDION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-dark mb-4 tracking-tight">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-none"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`rounded-none border transition-all overflow-hidden ${
                  openFaq === index ? 'border-primary bg-light' : 'border-gray-100 hover:border-primary/30'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left"
                >
                  <span className="text-lg font-black text-dark">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    className="text-primary shrink-0 ml-4"
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8"
                    >
                      <p className="text-gray-500 font-bold leading-relaxed border-t border-primary/10 pt-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
