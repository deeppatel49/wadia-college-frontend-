'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Play, Star, Award, GraduationCap, Users, Building2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { resolveAssetUrl } from '@/lib/utils';

const slides = [
  {
    id: 1,
    title: 'Admissions Open',
    subtitle: '2026-27',
    description: 'Shape Your Future with Quality Education',
    cta: 'Apply Now',
    gradient: 'from-[#800020] via-[#A02030] to-[#800020]',
    accent: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80',
    icon: GraduationCap,
    stats: { label: 'Programs', value: '50+' },
    link: 'https://share.google/8muDWlzgmTTh6vbC9',
  },
  {
    id: 2,
    title: 'NAAC Accredited',
    subtitle: 'Grade A (2016-2021)',
    description: 'Excellence in Higher Education Recognized (Cycle: 2016-2021)',
    cta: 'Learn More',
    gradient: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
    accent: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80',
    icon: Award,
    stats: { label: 'Accredited', value: '2016-21' },
    link: '/about',
  },
  {
    id: 3,
    title: 'Skill Development',
    subtitle: 'Vocational',
    description: 'Fashion, Beauty, ICT & Competitive Exams',
    cta: 'Explore',
    gradient: 'from-[#008080] via-[#20B2AA] to-[#008080]',
    accent: '#F4E5B0',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80',
    icon: Star,
    stats: { label: 'Courses', value: '30+' },
    link: '/vocational',
  },
  {
    id: 4,
    title: 'Smart Infrastructure',
    subtitle: 'Digital Class & Projectors',
    description: 'Fully air-conditioned smart classrooms equipped with high-definition digital projectors.',
    cta: 'View Facilities',
    gradient: 'from-[#800020] via-[#2A1F3D] to-[#1B365D]',
    accent: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&q=80',
    icon: Star,
    stats: { label: 'Classrooms', value: 'Smart Tech' },
    link: '/infrastructure',
  },
];

export function ImageSlider() {
  const [slidesList, setSlidesList] = useState<any[]>(slides);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    fetch('/api/hero-slides')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.slides && data.slides.length > 0) {
          const icons: any = { GraduationCap, Award, Star, Sparkles, Building2 };
          const gradients = [
            'from-[#800020] via-[#A02030] to-[#800020]',
            'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
            'from-[#008080] via-[#20B2AA] to-[#008080]',
            'from-[#800020] via-[#2A1F3D] to-[#1B365D]'
          ];
          const mapped = data.slides.map((item: any, index: number) => ({
            id: item.id,
            title: `${item.title1 || ''} ${item.title2 || ''}`,
            subtitle: item.slogan || 'Welcome',
            description: item.description,
            cta: item.motto || 'Learn More',
            gradient: gradients[index % gradients.length],
            accent: '#D4AF37',
            image: resolveAssetUrl(item.imageUrl),
            icon: icons[item.word] || GraduationCap,
            stats: { label: 'Key Focus', value: item.word || '1951' },
            link: '/about'
          }));
          setSlidesList(mapped);
        }
      })
      .catch(err => console.error("Slides fetch error:", err));
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slidesList.length);
  }, [slidesList.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slidesList.length) % slidesList.length);
  }, [slidesList.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="relative h-[550px] md:h-[700px] overflow-hidden bg-black">
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
            scale: { duration: 0.5 }
          }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <motion.img
              src={slidesList[currentSlide].image}
              alt={slidesList[currentSlide].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }}
            />
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slidesList[currentSlide].gradient} opacity-80`} />
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-black/45" />
          </div>

          {/* Animated Geometric Shapes */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Large rotating circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -right-32 -top-32 w-[550px] h-[550px] rounded-full border-2 border-white/5"
            />
            {/* Floating squares */}
            <motion.div
              animate={{
                y: [0, -30, 0],
                rotate: [0, 45, 0],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-24 top-1/4 w-24 h-24 border-2 border-white/10 rounded-2xl"
            />
            <motion.div
              animate={{
                y: [0, 30, 0],
                rotate: [0, -45, 0],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-24 bottom-1/4 w-20 h-20 border border-white/10 rounded-2xl"
            />
            {/* Dots pattern */}
            <div 
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          {/* Content */}
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="grid md:grid-cols-2 gap-8 items-center w-full pb-12 md:pb-20">
              {/* Left Content */}
              <div className="text-white space-y-6">
                {/* Animated Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold"
                >
                  <Sparkles className="w-4 h-4" style={{ color: slidesList[currentSlide].accent }} />
                  <span>{slidesList[currentSlide].subtitle}</span>
                </motion.div>

                {/* Main Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight"
                >
                  {slidesList[currentSlide].title}
                </motion.h2>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-lg md:text-xl text-white/95 leading-relaxed font-medium"
                >
                  {slidesList[currentSlide].description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <Link href={slidesList[currentSlide].link} target="_blank" className="inline-block">
                    <Button
                      size="lg"
                      className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#1B365D] font-extrabold px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 cursor-pointer"
                    >
                      {slidesList[currentSlide].cta}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/virtual-tour" target="_blank" className="inline-block">
                    <Button
                      size="lg"
                      className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#1B365D] font-extrabold px-8 py-6 rounded-full transition-all hover:scale-105 cursor-pointer"
                    >
                      <Play className="mr-2 w-5 h-5 fill-current" />
                      Watch Video
                    </Button>
                  </Link>
                </motion.div>
              </div>

              {/* Right Content - Stats Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="hidden md:flex justify-end"
              >
                <div className="relative">
                  {/* Decorative rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-8 border-2 border-white/5 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-16 border border-white/5 rounded-full"
                  />
                  
                  {/* Stats Card */}
                  <div className="relative bg-white/10 border border-white/20 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
                    {/* Icon */}
                    <div 
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg border border-white/15"
                      style={{ backgroundColor: slidesList[currentSlide].accent }}
                    >
                      {(() => {
                        const IconComponent = slidesList[currentSlide].icon;
                        return <IconComponent className="w-10 h-10 text-white" />;
                      })()}
                    </div>
                    
                    {/* Stats */}
                    <div className="mb-4">
                      <p className="text-white/60 text-sm uppercase tracking-wider mb-1">
                        {slidesList[currentSlide].stats.label}
                      </p>
                      <p 
                        className="text-5xl font-black"
                        style={{ color: slidesList[currentSlide].accent }}
                      >
                        {slidesList[currentSlide].stats.value}
                      </p>
                    </div>
                    
                    {/* Decorative stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-4 h-4 fill-current text-[#D4AF37]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 flex items-center z-20">
        <button
          onClick={() => { setDirection(-1); prevSlide(); }}
          className="ml-4 md:ml-8 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/35 transition-all hover:scale-110 group cursor-pointer border border-white/10"
        >
          <ChevronLeft className="w-7 h-7 md:w-8 md:h-8 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center z-20">
        <button
          onClick={() => { setDirection(1); nextSlide(); }}
          className="mr-4 md:mr-8 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/35 transition-all hover:scale-110 group cursor-pointer border border-white/10"
        >
          <ChevronRight className="w-7 h-7 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Slide Navigation Overlay Panel (Desktop Only) */}
      <div className="absolute bottom-8 left-0 right-0 z-20 px-4 hidden md:block">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-2.5 flex items-center justify-between gap-4 shadow-2xl">
          {slidesList.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1);
                setCurrentSlide(index);
              }}
              className={`flex-1 group py-3 px-5 rounded-2xl text-left border transition-all duration-500 cursor-pointer ${
                index === currentSlide
                  ? 'bg-white border-transparent text-[#1B365D] shadow-md scale-102'
                  : 'bg-transparent border-transparent text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-black uppercase tracking-wider ${index === currentSlide ? 'text-[#800020]' : 'text-white/40'}`}>
                  0{index + 1}
                </span>
                <div className="truncate">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest leading-none text-gray-400 group-hover:text-white/80 transition-colors">
                    {slide.subtitle}
                  </p>
                  <p className={`text-xs font-black tracking-tight mt-1 truncate ${index === currentSlide ? 'text-[#1B365D]' : 'text-white'}`}>
                    {slide.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Dot Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex md:hidden gap-3">
        {slidesList.map((slide, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1);
              setCurrentSlide(index);
            }}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-10 h-2 bg-white rounded-full'
                : 'w-2 h-2 bg-white/40 rounded-full hover:bg-white/60'
            }`}
          />
        ))}
      </div>

    </section>
  );
}
