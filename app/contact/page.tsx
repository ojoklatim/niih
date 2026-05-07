"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Full Name is required';
    if (!formData.email) newErrors.email = 'Email Address is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1 — PAGE HERO BANNER */}
      <section className="bg-primary py-16 text-white min-h-[220px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">Contact Us</h1>
            <p className="text-xl text-white/90 max-w-3xl leading-relaxed">
              The Hub is located inside the Uganda Institute of Information and Communications Technology (UICT) Nakawa Campus — a creative space for ICT innovators.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — CONTACT INFO + MAP */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* LEFT COLUMN: Contact Details */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {/* Card 1 — Address */}
                <div className="flex items-start space-x-6 bg-light p-8 rounded-none border border-gray-200 group">
                  <div className="bg-primary text-white p-4 rounded-none group-hover:scale-110 transition-transform">
                    <MapPin size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-dark">Address</h3>
                    <p className="text-gray-500 font-bold leading-relaxed">
                      New Port Bell Road, UICT Nakawa Campus, Kampala Uganda.
                    </p>
                    <a 
                      href="https://maps.app.goo.gl/2ic7EYQYPPUisGMMA" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary font-black text-xs uppercase tracking-widest hover:underline inline-flex items-center pt-2"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>

                {/* Card 2 — Hours */}
                <div className="flex items-start space-x-6 bg-light p-8 rounded-none border border-gray-200 group">
                  <div className="bg-primary text-white p-4 rounded-none group-hover:scale-110 transition-transform">
                    <Clock size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-dark">Hub Operational Hours</h3>
                    <div className="text-gray-500 font-bold leading-relaxed space-y-1">
                      <p>Mon–Fri: 7:00 AM – 5:00 PM</p>
                      <p>Saturday: 9:00 AM – 5:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Card 3 — Email */}
                <div className="flex items-start space-x-6 bg-light p-8 rounded-none border border-gray-200 group">
                  <div className="bg-primary text-white p-4 rounded-none group-hover:scale-110 transition-transform">
                    <Mail size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-dark">Email</h3>
                    <a 
                      href="mailto:info@innovationhub.ug" 
                      className="text-gray-500 font-bold leading-relaxed hover:text-primary transition-colors block"
                    >
                      info@innovationhub.ug
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] lg:h-full min-h-[400px] rounded-none overflow-hidden border-8 border-white group"
            >
              <iframe
                src="https://www.google.com/maps?q=UICT+Nakawa+Campus+Kampala&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
              <div className="absolute top-6 right-6">
                <div className="bg-white px-4 py-2 rounded-none text-[10px] font-black uppercase tracking-widest text-primary border border-primary/10">
                  NIIH @ UICT Nakawa
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — CONTACT FORM */}
      <section className="py-24 bg-light border-t border-primary/10">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-16 rounded-none border border-gray-200"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-dark mb-4 tracking-tight">Send Us a Message</h2>
              <div className="w-20 h-1 bg-primary/20 mx-auto rounded-none"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-green-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-none flex items-center mb-6"
                  >
                    <CheckCircle2 className="mr-3 shrink-0" />
                    <span className="font-bold">Thank you! Your message has been sent successfully.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 rounded-none bg-light border-2 outline-none transition-all font-bold ${
                      errors.name ? 'border-red-400 focus:border-red-500' : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest ml-2 flex items-center"><AlertCircle size={10} className="mr-1" /> {errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 rounded-none bg-light border-2 outline-none transition-all font-bold ${
                      errors.email ? 'border-red-400 focus:border-red-500' : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest ml-2 flex items-center"><AlertCircle size={10} className="mr-1" /> {errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-none bg-light border-2 border-transparent focus:border-primary outline-none transition-all font-bold"
                    placeholder="+256..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 rounded-none bg-light border-2 outline-none transition-all font-bold ${
                      errors.subject ? 'border-red-400 focus:border-red-500' : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="What is this regarding?"
                  />
                  {errors.subject && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest ml-2 flex items-center"><AlertCircle size={10} className="mr-1" /> {errors.subject}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Message *</label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-none bg-light border-2 outline-none transition-all font-bold resize-none ${
                    errors.message ? 'border-red-400 focus:border-red-500' : 'border-transparent focus:border-primary'
                  }`}
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest ml-2 flex items-center"><AlertCircle size={10} className="mr-1" /> {errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-primary text-white py-5 rounded-none font-black text-xl uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center disabled:opacity-50 group"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                <Send className={`ml-3 transition-transform ${status === 'submitting' ? 'animate-pulse' : 'group-hover:-rotate-12'}`} size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
