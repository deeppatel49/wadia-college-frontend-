'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  Compass, 
  MessageSquare, 
  Heart, 
  Trophy 
} from 'lucide-react';
import { WelcomePopup } from '@/components/college/WelcomePopup';
import { Navigation } from '@/components/college/Navigation';
import { NotificationTicker } from '@/components/college/NotificationTicker';
import { QuickStats } from '@/components/college/QuickStats';
import { HeroSection } from '@/components/college/HeroSection';
import { Footer } from '@/components/college/Footer';
import { AboutSection } from '@/components/college/AboutSection';
import { HeritageTimeline } from '@/components/college/HeritageTimeline';
import { StudentCornerSection } from '@/components/college/StudentCornerSection';
import { ContactSection } from '@/components/college/ContactSection';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Scroll Progress Bar
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#800020] to-[#1B365D] origin-left z-[100]"
      style={{ scaleX }}
    />
  );
}

// Wave Divider
function WaveDivider() {
  return (
    <div className="relative h-32 overflow-hidden bg-gradient-to-b from-[#0a0a1a] to-white">
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          fill="#f8f9fc"
          d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
        />
      </svg>
    </div>
  );
}

// Bento pathways data
const bentoPaths = [
  {
    title: 'Faculty of Commerce',
    desc: 'Empowering future business leaders and accountants with industry-integrated education.',
    link: '/academics',
    badge: 'N.K. Jhota College',
    accent: '#800020',
    colorClass: 'from-[#800020]/15 via-[#800020]/5 to-transparent',
    borderColor: 'hover:border-[#800020]/45',
    icon: GraduationCap,
  },
  {
    title: 'Faculty of Arts',
    desc: 'Fostering creative intellect, literature, and social sciences in a progressive environment.',
    link: '/academics',
    badge: 'Z.F. Wadia College',
    accent: '#1B365D',
    colorClass: 'from-[#1B365D]/15 via-[#1B365D]/5 to-transparent',
    borderColor: 'hover:border-[#1B365D]/45',
    icon: BookOpen,
  },
  {
    title: 'Vocational Streams',
    desc: 'Hands-on training in Fashion Design, Cosmetology, and Computer Lab to ensure professional readiness.',
    link: '/vocational',
    badge: 'Skill Studio',
    accent: '#D4AF37',
    colorClass: 'from-[#D4AF37]/15 via-[#D4AF37]/5 to-transparent',
    borderColor: 'hover:border-[#D4AF37]/45',
    icon: Sparkles,
  },
];

// Testimonials data
const alumniTestimonials = [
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

// Campus Life Teaser data
const campusLifeTeasers = [
  {
    title: 'National Service Scheme',
    badge: 'NSS Support',
    desc: 'Student volunteers leading blood donation, rural development, and environmental drives in Surat.',
    link: '/student-life',
    accent: '#800020',
  },
  {
    title: 'Cultural Festivals',
    badge: 'Youth Utsav',
    desc: 'Drama, music, and traditional dance competitions celebrating creativity on state stages.',
    link: '/student-life',
    accent: '#008080',
  },
  {
    title: 'Sports & Athletics Cell',
    badge: 'Championships',
    desc: 'Structured coaching programs in yoga, field athletics, and cricket tournaments.',
    link: '/student-life',
    accent: '#1B365D',
  },
];

export default function Home() {
  const [showPopup, setShowPopup] = useState(true);
  const [testimonials, setTestimonials] = useState(alumniTestimonials);

  useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.testimonials && data.testimonials.length > 0) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(err => console.error("Testimonial fetch error:", err));
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Welcome Popup */}
      <WelcomePopup onClose={() => setShowPopup(false)} />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section with 3D Animation */}
      <HeroSection />

      {/* Notification Ticker */}
      <NotificationTicker />

      {/* Quick Stats Counter */}
      <QuickStats />


      {/* Wave Divider to light layout background */}
      <WaveDivider />

      {/* About Institution Section */}
      <AboutSection />

      {/* Page Content Container */}
      <div className="bg-[#f8f9fc] pb-16">
        <div className="container mx-auto px-4">

          {/* Section 1: Academic Bento Grid */}
          <div id="offerings" className="mb-24 mt-12">
            <div className="text-center mb-16">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Academic Offerings</span>
              <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Explore Our Pathways</h3>
              <div className="flex items-center justify-center gap-3 mt-4 mb-6 text-[#1B365D]">
                <span className="text-xs font-semibold text-[#D4AF37]">[</span>
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-semibold text-[#D4AF37]">]</span>
              </div>
              <p className="text-gray-500 font-medium max-w-2xl mx-auto mt-4 text-sm md:text-base">
                Find the program tailored to your professional ambitions. We offer comprehensive undergraduate, postgraduate, and vocational streams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {bentoPaths.map((path, idx) => {
                const Icon = path.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 90 }}
                    className="relative group cursor-pointer"
                  >
                    <Link href={path.link} className="block">
                      <Card className={`h-full border border-gray-150/60 bg-gradient-to-br ${path.colorClass} ${path.borderColor} rounded-3xl p-8 shadow-sm transition-all duration-300 hover:shadow-lg flex flex-col justify-between overflow-hidden`}>
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                              <Icon className="w-6 h-6" style={{ color: path.accent }} />
                            </div>
                            <span className="px-3.5 py-1.5 rounded-lg bg-white/70 backdrop-blur-md border border-gray-100 text-[9px] font-black uppercase tracking-widest text-gray-500">
                              {path.badge}
                            </span>
                          </div>

                          <h4 className="text-xl font-extrabold text-[#1B365D] mb-3 group-hover:text-[#800020] transition-colors">
                            {path.title}
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                            {path.desc}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mt-8 group-hover:translate-x-1.5 transition-transform" style={{ color: path.accent }}>
                          <span>Learn More</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Section 2: NAAC Pride Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] border border-[#D4AF37]/35 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl mb-24"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
              <div className="space-y-4 max-w-2xl text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#D4AF37]">
                  <Award className="w-4 h-4" />
                  ACCREDITED EXCELLENCE
                </span>
                <h3 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                  NAAC Accredited Grade &apos;A&apos;
                </h3>
                <p className="text-white/80 font-medium leading-relaxed">
                  Vidyamandir Society has maintained a stellar track record of high academic standards, quality infrastructure, and outstanding student outcomes since 1951.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link href="/about">
                  <Button className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#1B365D] font-extrabold px-8 py-6 rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer">
                    Read Governing Profile
                  </Button>
                </Link>
                <Link href="/student-corner">
                  <Button variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 font-bold px-8 py-6 rounded-full transition-all hover:scale-105 cursor-pointer">
                    Download Documents
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Section 3: Interactive Heritage Timeline */}
          <div className="mb-24">
            <HeritageTimeline />
          </div>

          {/* Section 4: Alumni Testimonials */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Wall of Fame</span>
              <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Voices of Success</h3>
              <div className="flex items-center justify-center gap-2 mt-4 text-[#800020]">
                <div className="h-[2px] w-6 bg-[#800020]/25 rounded-full" />
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                <div className="h-[2px] w-6 bg-[#D4AF37]/25 rounded-full" />
              </div>
              <p className="text-gray-500 font-medium max-w-2xl mx-auto mt-4 text-sm md:text-base">
                Hear from our distinguished alumnae who are making an impact in academia, corporate finance, and creative industries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, idx) => (
                <motion.div
                  key={idx}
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

            {testimonials.length > 3 && (
              <div className="text-center mt-12">
                <Link href="/testimonials">
                  <Button className="bg-[#800020] hover:bg-[#A02030] text-white font-bold px-8 py-6 rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer">
                    View All Reviews ({testimonials.length})
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Section 5: Campus Life Teaser */}
          <div className="mb-12">
            <div className="text-center mb-16">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Extracurriculars</span>
              <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Co-Curricular Engagement</h3>
              <div className="flex items-center justify-center gap-2 mt-4 text-[#D4AF37]">
                <div className="h-[2px] w-8 bg-[#D4AF37]/35 rounded-full" />
                <Trophy className="w-4 h-4 text-[#D4AF37]" />
                <div className="h-[2px] w-8 bg-[#D4AF37]/35 rounded-full" />
              </div>
              <p className="text-gray-500 font-medium max-w-2xl mx-auto mt-4 text-sm md:text-base">
                Discover co-curricular committees, sports coaching, and community support groups on campus.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {campusLifeTeasers.map((teaser, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  className="bg-white border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.015)] rounded-3xl p-8 flex flex-col justify-between group cursor-pointer"
                >
                  <Link href={teaser.link} className="block">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-block px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-wider text-white" style={{ backgroundColor: teaser.accent }}>
                          {teaser.badge}
                        </span>
                        <Trophy className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <h4 className="font-extrabold text-[#1B365D] text-lg mb-2 group-hover:text-[#800020] transition-colors">
                        {teaser.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                        {teaser.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mt-6 group-hover:translate-x-1.5 transition-transform" style={{ color: teaser.accent }}>
                      <span>View Life at Campus</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Student Corner Support Section */}
      <StudentCornerSection />

      {/* Contact Us Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
