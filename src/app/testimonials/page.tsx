'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const defaultTestimonials = [
  {
    name: 'Pooja R. Shah',
    role: 'B.Com Graduate (2020)',
    company: 'Financial Analyst at EY India',
    quote: 'The rigorous commerce academics at N.K. Jhota combined with career counseling prepared me for the corporate environment. Fostering independence was their priority.',
    avatar: '👩‍💼',
  },
  {
    name: 'Dr. Neha J. Mehta',
    role: 'B.A. English Graduate (2018)',
    company: 'Assistant Professor, MSU Baroda',
    quote: 'The literary exposure and leadership opportunities as student coordinators in Z.F. Wadia College laid the foundation of my career in higher academics.',
    avatar: '👩‍🏫',
  },
  {
    name: 'Anjali D. Parmar',
    role: 'Fashion Studio Alumna (2021)',
    company: 'Founder, AESTHETE Design Studio',
    quote: 'The vocational skill center gave me practical studio access and business planning mentorship. I launched my design label right after college.',
    avatar: '👗',
  },
];

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.testimonials && data.testimonials.length > 0) {
          setTestimonials(data.testimonials);
        }
      })
      .catch((err) => console.error('Error fetching testimonials:', err));
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <SubpageHero
        title="Alumnae Testimonials"
        category="Voices of Success"
        description="Read inspiring stories and experiences shared by our proud graduates."
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />

      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden flex-1">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          {/* Back button */}
          <div className="flex items-center gap-2 text-sm mb-12">
            <Link href="/" className="text-[#800020] font-bold hover:underline flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </div>

          <div className="text-center mb-16">
            <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Wall of Fame</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">What Our Students Say</h2>
            <div className="flex items-center justify-center gap-2 mt-4 text-[#800020]">
              <div className="h-[2px] w-6 bg-[#800020]/25 rounded-full" />
              <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
              <div className="h-[2px] w-6 bg-[#D4AF37]/25 rounded-full" />
            </div>
          </div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="bg-white border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gray-50 to-transparent rounded-bl-full pointer-events-none" />
                <div>
                  <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {testimonial.avatar}
                  </div>
                  <div className="relative mb-6">
                    <span className="text-5xl text-[#D4AF37]/20 absolute -top-5 -left-2 font-serif pointer-events-none select-none">&ldquo;</span>
                    <p className="italic text-gray-600 text-sm leading-relaxed relative z-10 font-medium pl-3">
                      {testimonial.quote}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-gray-100/80">
                  <h4 className="font-extrabold text-[#1B365D] text-base">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">{testimonial.role}</p>
                  <span className="inline-block mt-2.5 px-3 py-1 rounded-md bg-[#800020]/5 text-[#800020] text-[10px] font-black uppercase tracking-wider">
                    {testimonial.company}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
