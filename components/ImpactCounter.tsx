"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

interface CounterProps {
  end: number;
  label: string;
  suffix?: string;
  duration?: number;
}

export function StatCounter({ end, label, suffix = "", duration = 2000 }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 30,
    restDelta: 0.001
  });

  const displayValue = useTransform(springValue, (latest) => 
    Math.floor(latest).toLocaleString()
  );

  useEffect(() => {
    if (isInView) {
      springValue.set(end);
    }
  }, [isInView, end, springValue]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center">
      <div className="text-4xl md:text-5xl font-black text-white mb-2">
        <motion.span>{displayValue}</motion.span>{suffix}
      </div>
      <div className="text-[10px] md:text-xs text-white/80 font-bold uppercase tracking-[0.2em]">
        {label}
      </div>
    </div>
  );
}

const defaultStats = [
  { end: 150, label: "Start-Ups Impacted", suffix: "+" },
  { end: 10, label: "Events Hosted", suffix: "+" },
  { end: 10, label: "Trainings", suffix: "+" },
  { end: 40, label: "Young Women", suffix: "%" },
  { end: 1, label: "Programs", suffix: "+" },
  { end: 10, label: "Applications Received", suffix: "+" },
];

export default function ImpactCounter() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-black mb-4">Our Impact On Innovation Eco System</h2>
          <div className="w-16 h-1 bg-white/30 mx-auto rounded-none"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 md:gap-12">
          {defaultStats.map((stat, index) => (
            <StatCounter key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
