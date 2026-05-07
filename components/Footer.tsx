import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="relative block h-12 w-40">
              <Image
                src="https://innovationhub.ug/wp-content/uploads/2024/02/USE-LOGO-HUB-02-1024x440.png"
                alt="National ICT Innovation Hub"
                fill
                className="object-contain"
                unoptimized
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              The National ICT Innovation Hub is a Government of Uganda initiative under the Ministry of ICT and National Guidance to support innovators and startups.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b-2 border-primary w-fit pr-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-white transition-colors">Our Programs</Link></li>
              <li><Link href="/events" className="hover:text-white transition-colors">Upcoming Events</Link></li>
              <li><Link href="/startups" className="hover:text-white transition-colors">Startup Directory</Link></li>
              <li><Link href="/niih-post" className="hover:text-white transition-colors">NiiH Post</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Latest News</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b-2 border-primary w-fit pr-4">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/services" className="hover:text-white transition-colors">Co-working Space</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Mentorship</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Capacity Building</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Market Access</Link></li>
              <li><Link href="/apply" className="hover:text-white transition-colors">Incubation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b-2 border-primary w-fit pr-4">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="text-primary shrink-0" size={18} />
                <span>Nakawa, Kampala, Uganda</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-primary shrink-0" size={18} />
                <span>+256 000 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-primary shrink-0" size={18} />
                <span>info@innovationhub.ug</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} National ICT Innovation Hub. All Rights Reserved.</p>
          <div className="mt-2 space-x-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
