'use client';

import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Users, Clock, Award, Star, Sparkles, ArrowRight, BookOpen, Target, Zap, GraduationCap, Heart, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const vocationalStreams = [
  {
    slug: 'fashion-designing',
    title: 'Fashion Designing Studio',
    shortDesc: 'Master garment construction, textile science, draping techniques, and professional pattern making.',
    icon: '👗',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
    tag: 'Creative Arts',
    accent: '#E91E63',
    gradient: 'from-pink-500 to-rose-600',
    bgGlow: 'bg-pink-500/8',
    borderColor: 'border-pink-500/20 hover:border-pink-500/50',
    duration: '1 Year Certificate',
    students: '120+',
    rating: '4.8',
    highlights: ['Pattern Making', 'Textile Science', 'Draping', 'CAD Design'],
  },
  {
    slug: 'beauty-cosmetology',
    title: 'Beauty Culture & Cosmetology',
    shortDesc: 'Professional certification in skincare science, hair styling, makeup artistry, and salon management.',
    icon: '💄',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    tag: 'Wellness',
    accent: '#9C27B0',
    gradient: 'from-purple-500 to-violet-600',
    bgGlow: 'bg-purple-500/8',
    borderColor: 'border-purple-500/20 hover:border-purple-500/50',
    duration: '1 Year Certificate',
    students: '90+',
    rating: '4.9',
    highlights: ['Skincare Science', 'Hair Design', 'Bridal Makeup', 'Salon Mgmt'],
  },
  {
    slug: 'computer-lab',
    title: 'Computer Lab & IT Skills',
    shortDesc: 'Master digital tools, office productivity suites, internet technologies, and basic programming fundamentals.',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    tag: 'Technology',
    accent: '#00BCD4',
    gradient: 'from-cyan-500 to-teal-600',
    bgGlow: 'bg-cyan-500/8',
    borderColor: 'border-cyan-500/20 hover:border-cyan-500/50',
    duration: '6 Months Certificate',
    students: '200+',
    rating: '4.7',
    highlights: ['MS Office Suite', 'Tally ERP', 'Web Basics', 'Data Entry'],
  },
];

const whyChooseData = [
  { icon: Target, title: 'Industry-Ready Skills', desc: 'Curriculum designed with direct industry input for job-readiness.' },
  { icon: Users, title: 'Expert Faculty', desc: 'Learn from certified professionals with 10+ years experience.' },
  { icon: Zap, title: 'Hands-On Training', desc: '80% practical studio hours with real-world project assignments.' },
  { icon: Shield, title: 'Certified Programs', desc: 'Recognized certifications valued by employers across Gujarat.' },
  { icon: GraduationCap, title: 'Placement Support', desc: 'Dedicated placement cell connecting graduates to top employers.' },
  { icon: Heart, title: 'Affordable Fees', desc: 'Government-subsidized programs with scholarship opportunities.' },
];

export default function VocationalPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <SubpageHero 
        title="Vocational Training & Careers"
        category="Skill Development"
        description="Industry-ready certifications, hands-on studio training, and professional skills that transform careers."
        backgroundImage="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80"
      />

      {/* Vocational Streams Showcase */}
      <section className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-pink-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Our Programs</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#1B365D] mt-3 mb-6 tracking-tight">
              Professional Studio Training
            </h2>
            <div className="flex items-center justify-center gap-3 mt-4 mb-6">
              <div className="h-[2px] w-8 bg-[#D4AF37]/40 rounded-full" />
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <div className="h-[2px] w-8 bg-[#D4AF37]/40 rounded-full" />
            </div>
            <p className="text-gray-500 font-medium max-w-2xl mx-auto">
              Transform your passion into a profession with our industry-certified vocational programs designed for career excellence.
            </p>
          </motion.div>

          {/* Stream Cards */}
          <div className="grid lg:grid-cols-3 gap-8 mb-24 max-w-6xl mx-auto">
            {vocationalStreams.map((stream, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: "spring", stiffness: 80 }}
              >
                <Link href={`/vocational/${stream.slug}`} className="block group">
                  <Card className={`h-full overflow-hidden border ${stream.borderColor} shadow-[0_15px_40px_rgba(0,0,0,0.04)] rounded-2xl hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col max-w-sm mx-auto`}>
                    {/* Cover Image - Medium height */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={stream.image}
                        alt={stream.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      
                      {/* Floating Tag */}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider text-white bg-white/20 backdrop-blur-md border border-white/25">
                          {stream.tag}
                        </span>
                      </div>
                      
                      {/* Rating Badge */}
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/20 backdrop-blur-md border border-white/25 rounded-full px-2 py-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-[10px] font-extrabold">{stream.rating}</span>
                      </div>

                      {/* Bottom overlay info */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-white/90 text-[10px] font-bold">
                            <Clock className="w-3 h-3" /> {stream.duration}
                          </span>
                          <span className="flex items-center gap-1 text-white/90 text-[10px] font-bold">
                            <Users className="w-3 h-3" /> {stream.students}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Content - Medium padding */}
                    <CardContent className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-2xl">{stream.icon}</span>
                          <h3 className="text-lg font-extrabold text-[#1B365D] group-hover:text-[#800020] transition-colors leading-tight">
                            {stream.title}
                          </h3>
                        </div>
                        <p className="text-gray-500 text-xs leading-relaxed font-medium mb-4">
                          {stream.shortDesc}
                        </p>
                        
                        {/* Skills Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {stream.highlights.map((tag, tIdx) => (
                            <span key={tIdx} className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100 text-[9px] font-bold uppercase tracking-wider text-gray-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                        <span className="text-xs font-black uppercase tracking-wider text-[#800020] flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                          View Faculty & Details
                          <ArrowRight className="w-4 h-4" />
                        </span>
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stream.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                          <ChevronRight className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-16">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Advantages</span>
              <h3 className="text-3xl md:text-4xl font-black text-[#1B365D] mt-3 tracking-tight">
                Why Choose Vidyamandir Vocational?
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-400"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#800020]/10 to-[#D4AF37]/10 flex items-center justify-center mb-4 border border-[#800020]/10">
                    <item.icon className="w-6 h-6 text-[#800020]" />
                  </div>
                  <h4 className="font-extrabold text-[#1B365D] text-base mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* NEP 2020 Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] rounded-3xl p-8 md:p-12 text-white border border-[#D4AF37]/25 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-tr from-[#D4AF37]/10 to-transparent blur-2xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
              <div className="lg:w-1/2 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#D4AF37] mb-6">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  NEP 2020 COMPLIANT
                </span>
                <h3 className="text-3xl md:text-4xl font-black mb-4 tracking-tight leading-tight">
                  National Education Policy 2020
                </h3>
                <p className="text-white/80 mb-8 leading-relaxed font-medium">
                  Our vocational streams are fully aligned with NEP 2020 guidelines, offering flexible entry/exit points, credit-based systems, and multidisciplinary learning pathways.
                </p>
                <Link href="/academics">
                  <Button className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#1B365D] font-extrabold px-8 py-6 rounded-full shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 cursor-pointer">
                    Learn About NEP Implementation
                  </Button>
                </Link>
              </div>

              <div className="lg:w-1/2 grid sm:grid-cols-2 gap-4 w-full">
                {[
                  { icon: BookOpen, title: 'Multidisciplinary', desc: 'Blend arts, commerce, and vocational fields.' },
                  { icon: Award, title: 'Choice Based Credits', desc: 'Earn credits across customizable courses.' },
                  { icon: Target, title: 'Vocational Alignment', desc: 'Practical skills embedded in courses.' },
                  { icon: GraduationCap, title: 'Flexible Entry/Exit', desc: 'Certificates, diplomas, or degrees.' },
                ].map((item, index) => (
                  <div key={index} className="bg-white/[0.04] backdrop-blur-md rounded-2xl p-5 border border-white/10 hover:border-[#D4AF37]/50 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <h4 className="font-extrabold text-[#D4AF37] mb-1.5 text-sm">{item.title}</h4>
                    <p className="text-white/70 text-xs leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
