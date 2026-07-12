'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ChevronDown, Play, ArrowRight, Sparkles, GraduationCap, Trophy, Users, BookOpen, Star as StarIcon, Heart, Award, Zap, Globe, Shield, Calendar, Clock, Building2, Medal, Crown, Diamond, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// Dynamically import the heavy 3D visual component to improve initial load performance
const Hero3D = dynamic(() => import('./Hero3D'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0a0a1a]" />
});

// Animated counter component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={nodeRef} className="font-bold">{count.toLocaleString()}{suffix}</span>;
}


const heroStats = [
  { icon: GraduationCap, value: 75, suffix: '+', label: 'Years of Excellence', color: 'from-amber-400 to-orange-500' },
  { icon: Users, value: 5000, suffix: '+', label: 'Students', color: 'from-rose-400 to-pink-500' },
  { icon: Trophy, value: 98, suffix: '%', label: 'Placement Rate', color: 'from-emerald-400 to-teal-500' },
  { icon: BookOpen, value: 50, suffix: '+', label: 'Programs', color: 'from-blue-400 to-indigo-500' },
];

// Helper to detect WebGL support
function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

export function HeroSection() {
  const [hasWebGL, setHasWebGL] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Hero slide data from backend (Hero3D configuration settings)
  const [heroSlide, setHeroSlide] = useState<{
    slogan: string; title1: string; title2: string; title3: string;
    motto: string; description: string; imageUrl: string;
    node1: string; node2: string; node3: string; node4: string;
  } | null>(null);
  const [bgImage, setBgImage] = useState('/hero-bg.png');

  useEffect(() => {
    setHasWebGL(detectWebGL());
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Fetch hero 3D settings from backend
    const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API}/api/hero3d`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.settings) {
          setHeroSlide(data.settings);
          if (data.settings.imageUrl) setBgImage(data.settings.imageUrl);
        }
      })
      .catch(err => console.error('Failed to fetch hero 3D settings:', err));

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Parallax 3D tilt values
  const rotateX = mousePos.y * 16; 
  const rotateY = mousePos.x * -16;
  const rightRotateX = mousePos.y * -20;
  const rightRotateY = mousePos.x * 20;

  return (
    <section 
      ref={containerRef}
      id="home" 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a1a]"
      style={{ perspective: '1200px' }}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0">
        {/* Blurred Background Image (Temporarily local, future backend-driven) */}
        {bgImage && (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 filter blur-[6px] scale-105"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
        )}
        {/* Large animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-[#800020]/40 to-[#D4AF37]/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#1B365D]/40 to-[#008080]/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#D4AF37]/30 to-[#800020]/20 blur-[80px]"
        />
      </div>



      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 z-10 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-20 container mx-auto px-4 py-20 lg:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content inside a 3D-parallax Glass Panel */}
          <div className="lg:col-span-7 flex justify-center lg:justify-start">
            <motion.div
              style={{ 
                rotateX: isMobile ? 0 : rotateX, 
                rotateY: isMobile ? 0 : rotateY, 
                transformStyle: "preserve-3d" 
              }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="relative p-8 md:p-12 rounded-[36px] glass-premium shadow-[0_35px_80px_rgba(0,0,0,0.55)] overflow-hidden group flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-500 hover:border-white/15"
            >
              {/* Radial gradient shine sweeps */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/15 transition-all duration-700 pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#800020]/10 rounded-full blur-2xl group-hover:bg-[#800020]/15 transition-all duration-700 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

              {/* Top Motto Badge */}
              <motion.div 
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#800020]/40 via-[#2A1F3D]/30 to-[#1B365D]/40 border-2 border-[#D4AF37]/60 shadow-[0_0_30px_rgba(212,175,55,0.3)] mb-8 transition-all hover:border-[#D4AF37] hover:shadow-[0_0_40px_rgba(212,175,55,0.45)]"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
                  <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FDE68A] to-[#D4AF37] tracking-wider">
                    {heroSlide?.motto || 'સ્ત્રીશિક્ષા જગતારિણી'}
                  </span>
                </div>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37] text-center">
                  Women&apos;s Education Enlightens The World
                </span>
              </motion.div>

              {/* Society Name */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-[#D4AF37]/90 text-xs md:text-sm font-black tracking-[0.45em] uppercase mb-4"
              >
                {heroSlide?.slogan || 'Vidyamandir Society'}
              </motion.p>

              {/* Main College Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-black mb-3 leading-tight tracking-tight drop-shadow-md"
              >
                <span className="bg-gradient-to-r from-[#FFFFFF] via-[#F3EAD3] to-[#D4AF37] bg-clip-text text-transparent">
                  {heroSlide?.title1 || 'Z.F. Wadia'}
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#FBBF24] via-[#FDE68A] to-[#D4AF37] bg-clip-text text-transparent drop-shadow-sm">
                  {heroSlide?.title2 || "Women's College"}
                </span>
              </motion.h1>

              {/* Second College Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-2xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight"
              >
                <span className="bg-gradient-to-r from-[#FFFFFF] via-[#F3EAD3] to-[#D4AF37] bg-clip-text text-transparent">
                  {heroSlide?.title3 ? heroSlide.title3.split('\n')[0] : '& N.K. Jhota College'}
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#FBBF24] via-[#FDE68A] to-[#D4AF37] bg-clip-text text-transparent">
                  {heroSlide?.title3 ? (heroSlide.title3.split('\n')[1] || 'of Commerce & Arts') : 'of Commerce & Arts'}
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-base md:text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed font-medium"
              >
                {heroSlide?.description || "Empowering women through top-tier education since 1951. Surat's premier institution committed to academic brilliance, leadership, and research."}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <Button
                  onClick={() => {
                    document.getElementById('offerings')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-[#D4AF37] to-[#F4E5B0] text-[#1B365D] font-bold px-10 py-7 text-lg rounded-full shadow-lg shadow-[#D4AF37]/20 hover:shadow-xl hover:shadow-[#D4AF37]/35 transition-all duration-300 w-full sm:w-auto cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2 justify-center">
                    Explore Streams
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#F4E5B0] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
                <Button
                  onClick={() => {
                    document.getElementById('heritage')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  size="lg"
                  variant="outline"
                  className="group relative overflow-hidden border-2 border-white/10 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 font-bold px-10 py-7 text-lg rounded-full backdrop-blur-sm bg-white/5 hover:bg-[#800020]/20 transition-all duration-300 w-full sm:w-auto cursor-pointer"
                >
                  <span className="flex items-center gap-2 justify-center">
                    <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Our Heritage
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Dynamic 3D Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[450px] lg:h-[500px] w-full bg-gradient-to-tr from-white/[0.01] to-transparent rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm overflow-hidden">
            <div className="w-full h-full absolute inset-0">
              <Hero3D 
                node1={heroSlide?.node1}
                node2={heroSlide?.node2}
                node3={heroSlide?.node3}
                node4={heroSlide?.node4}
              />
            </div>
            {/* Ambient decorative border glow */}
            <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />
          </div>
        </div>

        {/* Stats Cards Section (Staggered beneath) */}
        <div className="mt-24 lg:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {heroStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-black text-white mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-gray-400 font-semibold">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <span className="text-sm font-medium text-gray-400 mb-2">Scroll to Explore</span>
          <div className="w-8 h-12 rounded-full border-2 border-[#D4AF37]/50 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#D4AF37]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
