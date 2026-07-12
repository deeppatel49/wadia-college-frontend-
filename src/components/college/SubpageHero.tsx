'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

interface SubpageHeroProps {
  title: string;
  category: string;
  description: string;
  backgroundImage: string;
  metadata?: { icon: React.ComponentType<any>; text: string }[];
  backLink?: string;
}

export function SubpageHero({
  title,
  category,
  description,
  backgroundImage,
  metadata,
  backLink,
}: SubpageHeroProps) {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 14 },
    },
  };

  return (
    <div className="pt-36 pb-20 bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] text-white relative overflow-hidden border-b border-[#D4AF37]/20 flex items-center justify-center min-h-[350px]">
      
      {/* Background Image with Ken Burns Pan/Zoom Animation */}
      <motion.img
        src={backgroundImage}
        alt={title}
        animate={{
          scale: [1, 1.05, 1],
          x: [0, 10, 0],
          y: [0, -5, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-25 pointer-events-none"
      />

      {/* Glassmorphic Ambient Floating Light Streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#D4AF37]/15 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -40, 40, 0],
            y: [0, 40, -40, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#800020]/20 to-transparent blur-3xl"
        />
      </div>

      {/* Dark tint overlay for text safety */}
      <div className="absolute inset-0 bg-black/15 pointer-events-none z-0" />

      {/* Main Content Area */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center space-y-5"
        >
          {/* Top navigation row: back button / category badge */}
          <motion.div variants={itemVariants} className="flex justify-center items-center gap-4 flex-wrap">
            {backLink && (
              <Link
                href={backLink}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#1B365D] border border-white/15 hover:border-[#D4AF37] text-xs font-extrabold uppercase tracking-wider transition-all duration-300 shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </Link>
            )}
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/15 backdrop-blur-md border border-[#D4AF37]/25 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">
              {category}
            </span>
          </motion.div>

          {/* Page Heading */}
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-white/95 to-white/90 bg-clip-text text-transparent drop-shadow-md"
          >
            {title}
          </motion.h1>

          {/* Description Text */}
          <motion.p 
            variants={itemVariants} 
            className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-semibold leading-relaxed"
          >
            {description}
          </motion.p>

          {/* Optional Meta Info (e.g. date, location, read-time) */}
          {metadata && metadata.length > 0 && (
            <motion.div 
              variants={itemVariants} 
              className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-white/70 border-t border-white/10 max-w-xl mx-auto"
            >
              {metadata.map((meta, idx) => {
                const IconComponent = meta.icon;
                return (
                  <div key={idx} className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4 text-[#D4AF37]" />
                    <span>{meta.text}</span>
                  </div>
                );
              })}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
