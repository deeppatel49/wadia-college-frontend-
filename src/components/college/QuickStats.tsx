'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Users, Building, Trophy, BookOpen, Globe, Heart, Star, Zap, Award, Calendar, Building2, Sparkles } from 'lucide-react';

const stats = [
  { icon: GraduationCap, number: 75, suffix: '+', label: 'Years of Excellence', color: 'from-amber-400 to-orange-500', description: 'Shaping futures since 1951', featured: true },
  { icon: Users, number: 5000, suffix: '+', label: 'Students Enrolled', color: 'from-rose-400 to-pink-500', description: 'Growing community of learners', featured: false },
  { icon: Building, number: 2, suffix: '', label: 'Premier Colleges', color: 'from-blue-400 to-indigo-500', description: 'Z.F. Wadia & N.K. Jhota', featured: false },
  { icon: Trophy, number: 150, suffix: '+', label: 'Awards Won', color: 'from-emerald-400 to-teal-500', description: 'Excellence recognized', featured: false },
  { icon: BookOpen, number: 50, suffix: '+', label: 'Courses Offered', color: 'from-purple-400 to-violet-500', description: 'Diverse academic programs', featured: false },
  { icon: Globe, number: 98, suffix: '%', label: 'Placement Rate', color: 'from-cyan-400 to-blue-500', description: 'Career success stories', featured: false },
];

function AnimatedCounter({ value, suffix = '', inView }: { value: number; suffix?: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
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
  }, [inView, value]);

  return (
    <span className="text-4xl md:text-5xl font-black text-white">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function QuickStats() {
  const [statsList, setStatsList] = useState<any[]>(stats);

  useEffect(() => {
    fetch('/api/quick-stats')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.stats && data.stats.length > 0) {
          const mapped = data.stats.map((item: any) => {
            const icons: any = { GraduationCap, Users, Building, Trophy, BookOpen, Globe, Heart, Star, Zap, Award, Calendar, Building2, Sparkles };
            const colors = [
              'from-amber-400 to-orange-500',
              'from-rose-400 to-pink-500',
              'from-blue-400 to-indigo-500',
              'from-emerald-400 to-teal-500',
              'from-purple-400 to-violet-500',
              'from-cyan-400 to-blue-500'
            ];
            const idx = data.stats.indexOf(item);
            return {
              icon: icons[item.icon] || GraduationCap,
              number: item.value,
              suffix: item.suffix || '',
              label: item.label,
              color: colors[idx % colors.length],
              description: item.description,
              featured: item.featured
            };
          });
          setStatsList(mapped);
        }
      })
      .catch(err => console.error("Stats fetch error:", err));
  }, []);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);


  return (
    <section 
      ref={sectionRef} 
      className="relative py-32 overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 bg-gradient-to-br from-[#0F1D33] via-[#1B365D] to-[#800020]"
      />
      
      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(128, 0, 32, 0.3) 0%, transparent 50%)`,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Floating Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-20 left-20 w-64 h-64 rounded-full bg-gradient-to-r from-[#D4AF37]/30 to-[#800020]/20 blur-[80px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gradient-to-r from-[#1B365D]/30 to-[#D4AF37]/20 blur-[100px]"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Legacy Hero - Prominent Year Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="relative max-w-4xl mx-auto">
            {/* Glowing ring effect */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 -m-4 flex items-center justify-center pointer-events-none"
            >
              <svg className="w-full h-full" viewBox="0 0 400 200">
                <defs>
                  <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#800020" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <ellipse cx="200" cy="100" rx="195" ry="95" fill="none" stroke="url(#ringGradient)" strokeWidth="2" strokeDasharray="10,5" />
              </svg>
            </motion.div>

            {/* Main Legacy Card */}
            <div className="relative bg-gradient-to-r from-[#1B365D]/80 via-[#800020]/80 to-[#1B365D]/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-[#D4AF37]/30 shadow-2xl overflow-hidden">
              {/* Animated shine effect */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />

              <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                {/* Since 1951 */}
                <motion.div 
                  className="text-center"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Building2 className="w-6 h-6 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Established</span>
                  </div>
                  <motion.div
                    animate={{ 
                      textShadow: ['0 0 20px rgba(212,175,55,0.5)', '0 0 40px rgba(212,175,55,0.8)', '0 0 20px rgba(212,175,55,0.5)']
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl md:text-8xl font-black text-white tracking-tight"
                  >
                    1951
                  </motion.div>
                  <p className="text-white/70 mt-2">Vidyamandir Society</p>
                </motion.div>

                {/* Decorative Divider */}
                <div className="hidden md:flex flex-col items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-full border-2 border-dashed border-[#D4AF37]/50 flex items-center justify-center"
                  >
                    <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                  </motion.div>
                </div>

                {/* 75+ Years */}
                <motion.div 
                  className="text-center"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Calendar className="w-6 h-6 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Legacy</span>
                  </div>
                  <div className="flex items-baseline justify-center gap-1">
                    <motion.span
                      animate={{ 
                        backgroundPosition: ['0% center', '100% center', '0% center'],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      style={{ backgroundSize: '200% auto' }}
                      className="text-6xl md:text-8xl font-black bg-gradient-to-r from-[#D4AF37] via-[#F4E5B0] to-[#D4AF37] bg-clip-text text-transparent"
                    >
                      75
                    </motion.span>
                    <span className="text-4xl md:text-5xl font-bold text-[#D4AF37]">+</span>
                  </div>
                  <p className="text-white/70 mt-2">Years of Excellence</p>
                </motion.div>
              </div>

              {/* Bottom Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex justify-center"
              >
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#800020]/20 border border-[#D4AF37]/30">
                  <Star className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-white font-semibold">NAAC Accredited Grade A Institution</span>
                  <Award className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-[#D4AF37]/30 mb-6"
          >
            <Star className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-white font-semibold">Our Legacy in Numbers</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F4E5B0]">
              Excellence
            </span>
            {' '}That Speaks
          </h2>
          
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Seven decades of nurturing minds and building futures
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {statsList.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`group relative ${stat.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
              
              {/* Card */}
              <div className={`relative h-full p-6 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 group-hover:border-[#D4AF37]/50 transition-all duration-500 ${stat.featured ? 'flex flex-col justify-center' : ''}`}>
                {/* Featured Badge */}
                {stat.featured && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E5B0] text-[#1B365D] text-xs font-bold"
                  >
                    ⭐ LEGACY
                  </motion.div>
                )}
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 mb-4 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg ${stat.featured ? 'mx-auto' : ''}`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </motion.div>
                
                {/* Counter */}
                <div className={`mb-2 ${stat.featured ? 'text-center' : ''}`}>
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} inView={isInView} />
                </div>
                
                {/* Label */}
                <h3 className={`text-white font-bold mb-1 ${stat.featured ? 'text-center text-xl' : ''}`}>{stat.label}</h3>
                <p className={`text-white/50 text-xs ${stat.featured ? 'text-center' : ''}`}>{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-6 p-4 rounded-2xl bg-gradient-to-r from-white/5 to-white/10 border border-white/10">
            <div className="flex -space-x-3">
              {[Award, Heart, Zap].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E5B0] flex items-center justify-center border-2 border-[#0F1D33]">
                  <Icon className="w-5 h-5 text-[#1B365D]" />
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-white font-semibold">NAAC Accredited</p>
              <p className="text-white/60 text-sm">Grade A Institution</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
