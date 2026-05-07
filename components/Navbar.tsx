"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Programs', href: '/programs' },
  { name: 'Startups', href: '/startups' },
  { name: 'Events', href: '/events' },
  { name: 'NiiH Post', href: '/niih-post' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-12",
        (isScrolled || isOpen) 
          ? "bg-dark border-b border-white/10 py-3" 
          : "bg-transparent py-4 md:py-8 bg-gradient-to-b from-black/40 to-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="relative h-8 w-28 md:w-36">
          <Image
            src="https://innovationhub.ug/wp-content/uploads/2024/02/cropped-USE-LOGO-HUB-120x40.png"
            alt="National ICT Innovation Hub"
            fill
            className="object-contain brightness-0 invert"
            unoptimized
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-black transition-all hover:text-primary tracking-widest uppercase text-white drop-shadow-sm",
                pathname === link.href ? "text-primary border-b-2 border-primary" : "hover:text-white/80"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/apply"
            className="bg-primary text-white px-6 py-2 rounded-none font-bold text-sm hover:bg-secondary transition-all"
          >
            APPLY NOW
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-white transition-colors drop-shadow-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden absolute top-full left-0 right-0 border-b border-white/10 bg-dark backdrop-blur-md"
          >
            <div className="flex flex-col p-8 space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-black uppercase tracking-[0.2em] transition-colors text-white",
                    pathname === link.href ? "text-primary" : "hover:text-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/apply"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-white px-6 py-4 rounded-none font-black text-sm text-center hover:bg-secondary transition-all uppercase tracking-[0.2em]"
              >
                APPLY NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
