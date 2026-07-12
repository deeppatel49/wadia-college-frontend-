'use client';

import { useState, useMemo, useSyncExternalStore, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, GraduationCap, Calendar, Award, Star, Heart, BookOpen, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { resolveAssetUrl } from '@/lib/utils';

interface WelcomePopupProps {
  onClose: () => void;
}

// Hook for client-side only rendering
function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// Hook to check if popup was shown (disabled for reload behavior)
function useWasPopupShown() {
  return false;
}

// Generate random positions for particles (client-side only)
function useParticlePositions(count: number) {
  return useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: Math.random() * 100, // percentage
      y: Math.random() * 100,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 3,
    }));
  }, [count]);
}

export function WelcomePopup({ onClose }: WelcomePopupProps) {
  const isClient = useIsClient();
  const wasShown = useWasPopupShown();
  const [isVisible, setIsVisible] = useState(true);
  const [popup, setPopup] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const particlePositions = useParticlePositions(30);

  useEffect(() => {
    fetch('/api/welcome-popup')
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data?.popup) {
          setPopup(data.popup);
          setIsVisible(data.popup.isActive);
        }
      })
      .catch((error) => console.error("Welcome poster fetch error:", error))
      .finally(() => setLoading(false));
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  // If popup was already shown, call onClose once
  if (wasShown && isVisible) {
    queueMicrotask(() => onClose());
  }

  if (!isClient || wasShown || loading || !popup || !isVisible) return null;

  const links = [
    { text: popup.linkText1, href: popup.linkUrl1, icon: GraduationCap },
    { text: popup.linkText2, href: popup.linkUrl2, icon: Sparkles },
    { text: popup.linkText3, href: popup.linkUrl3, icon: Award },
    { text: popup.linkText4, href: popup.linkUrl4, icon: BookOpen }
  ].filter(l => l.text && l.href);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 cursor-pointer"
          onClick={handleClose}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-black/90">
            {/* Animated gradient orbs */}
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-[#800020]/50 to-[#D4AF37]/30 rounded-full blur-[100px]"
            />
            <motion.div
              animate={{
                scale: [1.5, 1, 1.5],
                rotate: [360, 180, 0],
              }}
              transition={{ duration: 12, repeat: Infinity }}
              className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-r from-[#1B365D]/50 to-[#008080]/30 rounded-full blur-[80px]"
            />
            
            {/* Floating particles */}
            {particlePositions.map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                }}
                animate={{
                  y: [0, -100],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: pos.duration,
                  repeat: Infinity,
                  delay: pos.delay,
                }}
              />
            ))}
          </div>

          {/* Popup Content */}
          <motion.div
            initial={{ scale: 0.5, y: 100, opacity: 0, rotateX: 20 }}
            animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.5, y: 100, opacity: 0, rotateX: -20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl cursor-default"
            style={{ perspective: '1000px' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Split Grid Layout Card */}
            <div className="relative grid grid-cols-1 md:grid-cols-12 bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] border border-white/20 shadow-2xl overflow-hidden rounded-3xl">
              
              {/* Left Side Content */}
              <div className="md:col-span-7 p-8 md:p-12 pt-24 md:pt-24 relative flex flex-col justify-between min-h-[450px]">
                
                {/* Curved White Header Badge */}
                <div className="absolute top-0 left-0 bg-white rounded-br-[40px] pr-8 pb-4 pl-6 pt-4 flex items-center gap-3 shadow-lg z-10">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 overflow-hidden border border-gray-100">
                    <img src="/logo.jpg" alt="Vidyamandir Society Logo" className="w-full h-full object-contain p-0.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-[#1B365D] leading-tight">Vidyamandir Society</h3>
                    <p className="text-[10px] text-[#800020] font-black leading-none mt-0.5">{popup.title}</p>
                  </div>
                </div>

                {/* Subtitle */}
                <div className="mb-6 mt-6 md:mt-4">
                  <h4 className="text-white/90 text-sm font-semibold tracking-wider uppercase mb-1">
                    {popup.subtitle}
                  </h4>
                  <div className="h-0.5 w-24 bg-pink-500 rounded-full" />
                </div>

                {/* Quick Action Links */}
                <div className="space-y-4 mb-8">
                  {links.map((link, idx) => (
                    <Link
                      key={idx}
                      href={link.href}
                      target="_blank"
                      onClick={handleClose}
                      className="block"
                    >
                      <motion.div
                        whileHover={{ x: 6, scale: 1.01 }}
                        className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group cursor-pointer"
                      >
                        <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 group-hover:bg-[#D4AF37]/20 group-hover:text-[#D4AF37] transition-colors">
                          <link.icon className="w-5 h-5" />
                        </div>
                        <span className="text-white text-sm font-medium leading-snug group-hover:text-[#D4AF37] transition-colors">
                          {link.text}
                        </span>
                      </motion.div>
                    </Link>
                  ))}
                </div>

                {/* Main CTA Button */}
                <div>
                  <Link href={popup.ctaUrl} target="_blank" onClick={handleClose} className="block w-full md:w-auto">
                    <Button
                      size="lg"
                      className="w-full md:w-auto bg-gradient-to-r from-pink-500 to-[#800020] text-white hover:from-pink-600 hover:to-[#A02030] font-bold px-8 py-6 rounded-full shadow-lg shadow-pink-500/20 transition-all border border-pink-400/20 cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <GraduationCap className="w-5 h-5" />
                        {popup.ctaText}
                      </span>
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Side Image Column */}
              <div className="md:col-span-5 relative min-h-[300px] md:min-h-full overflow-hidden">
                {/* Diagonal Pink Wave Ribbons separating the columns */}
                <div className="absolute top-0 bottom-0 -left-6 w-12 bg-pink-500/20 transform skew-x-12 z-10 pointer-events-none hidden md:block" />
                <div className="absolute top-0 bottom-0 -left-3 w-6 bg-[#800020]/40 transform skew-x-12 z-10 pointer-events-none hidden md:block" />
                <div className="absolute top-0 bottom-0 -left-1 w-3 bg-[#D4AF37]/30 transform skew-x-12 z-10 pointer-events-none hidden md:block" />
                
                {/* Student Photo */}
                <img
                  src={resolveAssetUrl(popup.imageUrl)}
                  alt="Wadia College Student"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Backdrop overlay gradient on the image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 md:bg-gradient-to-l md:from-transparent md:to-black/30 pointer-events-none" />
              </div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition-colors border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
