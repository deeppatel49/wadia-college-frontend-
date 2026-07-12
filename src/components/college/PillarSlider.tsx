'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, BookOpen, Award, Briefcase, GraduationCap, Quote, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const pillarSlides = [
  {
    id: 1,
    title: 'Academic Legacy & Heritage',
    tagline: 'SINCE 1951',
    description: 'Empowering generations of women through academic excellence, intellectual liberty, and character development in Surat.',
    accent: '#800020', // Royal Maroon
    secondaryAccent: '#D4AF37', // Gold
    bgGlow: 'from-[#800020]/25 via-[#5C0017]/15 to-transparent',
    image: '/images/legacy_heritage.png',
    icon: GraduationCap,
    stat: '75+',
    statLabel: 'Years of Trust',
    quoteText: 'Nurturing intellect and character since our historic foundation.',
    features: ['Accredited Curricula', 'Expert Faculty Council', 'Rich Library Archives']
  },
  {
    id: 2,
    title: "NAAC Accredited Excellence",
    tagline: 'ACADEMIC RIGOR',
    description: 'Consistently recognized for top-tier academic governance, research publications, and state-of-the-art multimedia classrooms.',
    accent: '#1B365D', // Midnight Navy
    secondaryAccent: '#D4AF37', // Gold
    bgGlow: 'from-[#1B365D]/25 via-[#10223D]/15 to-transparent',
    image: '/images/accredited_excellence.png',
    icon: Award,
    stat: 'Grade A',
    statLabel: 'NAAC Certified',
    quoteText: 'Setting higher standards in regional education benchmarks.',
    features: ['AI-Enabled Classrooms', 'Advanced Research Labs', 'Quality Audits Complied']
  },
  {
    id: 3,
    title: 'Vocational & Skills Studio',
    tagline: 'CAREER BLUEPRINTS',
    description: 'Bridging classrooms and industry with hands-on studios for Fashion Design, Cosmetology, and Computer Applications.',
    accent: '#008080', // Teal
    secondaryAccent: '#F4E5B0', // Ivory Gold
    bgGlow: 'from-[#008080]/25 via-[#005757]/15 to-transparent',
    image: '/images/skills_studio.png',
    icon: Briefcase,
    stat: '98%',
    statLabel: 'Placement Rate',
    quoteText: 'Translating learning potential into professional milestones.',
    features: ['Live Design Labs', 'Corporate Collaborations', 'Placement Cell Links']
  },
  {
    id: 4,
    title: 'Holistic Student Development',
    tagline: 'BEYOND TEXTBOOKS',
    description: 'Fostering socially responsible citizens through structured NCC drills, rural development NSS drives, and state sports.',
    accent: '#D4AF37', // Gold
    secondaryAccent: '#FFFFFF',
    bgGlow: 'from-[#6E5507]/25 via-[#503E05]/15 to-transparent',
    image: '/images/student_development.png',
    icon: Sparkles,
    stat: '15k+',
    statLabel: 'Global Alumnae',
    quoteText: 'Building socially responsible and active global leaders.',
    features: ['NCC & NSS Badges', 'Championship Sports Arena', 'Youth Art Festivals']
  }
];

export function PillarSlider() {
  const [slidesList, setSlidesList] = useState<any[]>(pillarSlides);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Dynamic slides fetch
  useEffect(() => {
    fetch('/api/pillar-slides')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.slides && data.slides.length > 0) {
          const iconsMap: any = { GraduationCap, Award, Briefcase, Sparkles, BookOpen };
          const mapped = data.slides.map((s: any) => ({
            ...s,
            icon: iconsMap[s.icon] || GraduationCap,
            features: typeof s.features === 'string' ? s.features.split(';').map((f: string) => f.trim()).filter(Boolean) : (s.features || [])
          }));
          setSlidesList(mapped);
        }
      })
      .catch(err => console.error("Error loading dynamic pillar slides:", err));
  }, []);
  
  // Auto-play progress loop: 7 seconds per slide
  useEffect(() => {
    if (slidesList.length === 0) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((prevIdx) => (prevIdx + 1) % slidesList.length);
          return 0;
        }
        return prev + 1.43; // ~100 / 70 steps for 7 seconds
      });
    }, 100);

    return () => clearInterval(timer);
  }, [activeIdx, slidesList]);

  const handleTabClick = (idx: number) => {
    setActiveIdx(idx);
    setProgress(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const activeSlide = slidesList[activeIdx] || pillarSlides[0];
  const ActiveIcon = activeSlide.icon || GraduationCap;

  // 3D Parallax Tilt rotations
  const rotateX = mousePos.y * 10;
  const rotateY = mousePos.x * -10;

  return (
    <div className="w-full mb-28 relative">
      {/* Section Header */}
      <div className="text-center mb-16 relative">
        <span className="text-[#800020] font-black text-xs uppercase tracking-[0.35em] block mb-3">Our Core Pillars</span>
        <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight leading-none">
          Pillars of Institutional Excellence
        </h3>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="h-0.5 w-10 bg-[#D4AF37]/50 rounded-full" />
          <Sparkles className="w-5 h-5 text-[#D4AF37] animate-spin" style={{ animationDuration: '6s' }} />
          <div className="h-0.5 w-10 bg-[#D4AF37]/50 rounded-full" />
        </div>
        <p className="text-gray-500 font-medium text-xs md:text-sm max-w-xl mx-auto mt-4 leading-relaxed">
          Nurturing young minds through structured academic heritage, technical proficiency, and global standards of learning.
        </p>
      </div>

      {/* Main Glassmorphic Interactive Dashboard Panel */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 glass-premium rounded-[36px] p-8 lg:p-12 shadow-[0_35px_80px_rgba(0,0,0,0.55)] relative overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {/* Dynamic Background Fluid Glow Orbs */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div 
            className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r ${activeSlide.bgGlow || 'from-[#800020]/25 via-[#5C0017]/15 to-transparent'} blur-[120px] scale-125 transition-all duration-1000`}
          />
          <div 
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/5 blur-[100px] transition-all duration-1000"
          />
          {/* High-end tech pattern overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>

        {/* Left Side: Interactive Sidebar Cockpit Controls (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4 z-10 justify-center">
          <p className="text-[10px] font-black tracking-widest text-[#D4AF37] uppercase mb-1 ml-1 opacity-60">Select Category</p>
          <div className="space-y-3">
            {slidesList.map((slide, idx) => {
              const isActive = idx === activeIdx;
              const SlideIcon = slide.icon;

              return (
                <button
                  key={slide.id}
                  onClick={() => handleTabClick(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer flex items-center justify-between gap-4 group ${
                    isActive 
                      ? 'bg-white/[0.04] border-white/25 shadow-[0_10px_30px_rgba(0,0,0,0.3)]' 
                      : 'bg-transparent border-white/[0.04] hover:bg-white/[0.02] hover:border-white/10'
                  }`}
                >
                  {/* Sliding active pill indicator using framer motion layoutId */}
                  {isActive && (
                    <motion.div 
                      layoutId="activePillarPill"
                      className="absolute inset-0 bg-gradient-to-r from-white/[0.02] to-transparent pointer-events-none"
                      style={{ borderLeft: `4px solid ${slide.accent || '#800020'}` }}
                    />
                  )}

                  <div className="flex items-center gap-4">
                    <div 
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                        isActive ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/5 group-hover:border-white/15'
                      }`}
                      style={{ color: isActive ? (slide.accent || '#800020') : 'rgba(255,255,255,0.4)' }}
                    >
                      <SlideIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black uppercase tracking-wider block opacity-40">{slide.tagline}</span>
                      <h5 className={`text-xs font-black tracking-wide transition-colors ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white/90'}`}>
                        {slide.title}
                      </h5>
                    </div>
                  </div>

                  {/* Tiny progress loading line inside the active tab */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                      <motion.div 
                        className="h-full"
                        style={{ backgroundColor: slide.accent || '#800020', width: `${progress}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Creative 3D Sliding Stage (8 cols) */}
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="lg:col-span-8 z-10 bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-3xl p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden"
        >
          {/* Asymmetric border gloss frame */}
          <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -15 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full"
            >
              {/* Slide text and descriptors (7 cols) */}
              <div className="md:col-span-7 space-y-6">
                <span 
                  className="px-4.5 py-2 rounded-full border text-[9px] font-black uppercase tracking-[0.2em] bg-white/5 shadow-sm"
                  style={{ borderColor: `${activeSlide.accent}45`, color: activeSlide.accent }}
                >
                  {activeSlide.tagline}
                </span>

                <h4 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight text-white pt-2">
                  {activeSlide.title}
                </h4>

                <p className="text-white/70 text-xs md:text-sm leading-relaxed font-medium">
                  {activeSlide.description}
                </p>

                {/* Bullets feature list */}
                <div className="space-y-2 pt-2">
                  {activeSlide.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4" style={{ color: activeSlide.accent }} />
                      <span className="text-white/60 text-xs font-semibold">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Creative testimonial quote block */}
                <div className="pt-4 border-t border-white/10 flex gap-3.5 items-start">
                  <Quote className="w-6 h-6 rotate-180 flex-shrink-0" style={{ color: `${activeSlide.accent}80` }} />
                  <p className="text-xs text-white/50 italic font-medium leading-relaxed">
                    {activeSlide.quoteText}
                  </p>
                </div>
              </div>

              {/* Slide interactive visual stack (5 cols) */}
              <div className="md:col-span-5 flex justify-center items-center relative">
                <div className="relative group w-full max-w-[280px] aspect-[4/5] rounded-[24px] overflow-hidden border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.5)]">
                  {/* Visual canvas */}
                  <img 
                    src={activeSlide.image} 
                    alt={activeSlide.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-95"
                  />
                  {/* Subtle color overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                  
                  {/* Floating stats badge overlay inside image */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5">
                      <ActiveIcon className="w-5 h-5" style={{ color: activeSlide.accent }} />
                    </div>
                    <div>
                      <h6 className="text-base font-black leading-none text-white" style={{ color: activeSlide.accent }}>
                        {activeSlide.stat}
                      </h6>
                      <p className="text-[8px] text-white/40 uppercase font-black tracking-wider mt-1">
                        {activeSlide.statLabel}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
