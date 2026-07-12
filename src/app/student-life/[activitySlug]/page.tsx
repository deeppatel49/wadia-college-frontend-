'use client';

import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, ZoomIn } from 'lucide-react';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import Link from 'next/link';

// ─── IMAGE DATA PER ACTIVITY ──────────────────────────────────────────────────

const IMAGES: Record<string, { id: number; title: string; category: string; url: string }[]> = {
  cultural: [
    {
      id: 1,
      title: 'Traditional Garba Night',
      category: 'Navratri Festival',
      url: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 2,
      title: 'Annual Day Stage Performance',
      category: 'Drama & Theatre',
      url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 3,
      title: 'Classical Vocal Championship',
      category: 'Performing Arts',
      url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 4,
      title: 'Kathak Classical Dance Recital',
      category: 'Classical Dance',
      url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 5,
      title: 'Youth Fest Fashion Pageant',
      category: 'Cultural Fest',
      url: 'https://images.unsplash.com/photo-1496449903678-c8dd7459a24b?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 6,
      title: 'Inter-College Debate Shield',
      category: 'Literary Arts',
      url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 7,
      title: 'Diwali Campus Celebration',
      category: 'Festival',
      url: 'https://images.unsplash.com/photo-1574015974293-817f0ebebb74?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 8,
      title: 'Graduation Ceremony 2024',
      category: 'Academic Event',
      url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 9,
      title: 'Republic Day Flag Hoisting',
      category: 'National Event',
      url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&auto=format&fit=crop&q=85',
    },
  ],
  nss: [
    {
      id: 1,
      title: 'Village Community Service Camp',
      category: 'Winter Camp',
      url: 'https://images.unsplash.com/photo-1593113630400-ea4288922559?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 2,
      title: 'Blood Donation Drive 2024',
      category: 'Medical Camp',
      url: 'https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 3,
      title: 'Clean India Road Drive',
      category: 'Swachh Bharat',
      url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 4,
      title: 'Tree Plantation Initiative',
      category: 'Green Earth',
      url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 5,
      title: 'Rural Education Outreach',
      category: 'Literacy Drive',
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 6,
      title: 'NSS Felicitation Ceremony',
      category: 'Award Night',
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 7,
      title: 'Voter Awareness Campaign',
      category: 'Civic Duty',
      url: 'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 8,
      title: 'Women Safety Workshop',
      category: 'Social Welfare',
      url: 'https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=900&auto=format&fit=crop&q=85',
    },
  ],
  sports: [
    {
      id: 1,
      title: 'State Volleyball Champions',
      category: 'Volleyball',
      url: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 2,
      title: 'Track & Field Athletics Meet',
      category: 'Athletics',
      url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 3,
      title: 'Yoga & Wellness Day',
      category: 'Wellness',
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 4,
      title: 'Badminton Inter-Class League',
      category: 'Badminton',
      url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 5,
      title: 'Cricket Gold Trophy Lift',
      category: 'Cricket',
      url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 6,
      title: 'Swimming Championship',
      category: 'Aquatics',
      url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 7,
      title: 'Gym & Strength Training',
      category: 'Fitness',
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 8,
      title: 'Annual Sports Day March',
      category: 'Sports Day',
      url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&auto=format&fit=crop&q=85',
    },
    {
      id: 9,
      title: 'Archery & Outdoor Events',
      category: 'Outdoor Sports',
      url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&auto=format&fit=crop&q=85',
    },
  ],
};

// ─── PAGE META ────────────────────────────────────────────────────────────────

const PAGE_META: Record<string, { label: string; subtitle: string; accent: string; bg: string }> = {
  cultural: {
    label: 'Cultural Arts & Festival Gallery',
    subtitle: 'Relive the magic of stage dramas, Garba nights, fashion pageants, and literary fests.',
    accent: '#a855f7',
    bg: 'from-purple-700 via-pink-600 to-rose-600',
  },
  nss: {
    label: 'National Service Scheme (NSS)',
    subtitle: 'Snapshots of our 200+ volunteers serving communities — camps, drives, and social missions.',
    accent: '#f97316',
    bg: 'from-orange-600 via-amber-500 to-yellow-500',
  },
  sports: {
    label: 'Sports & Athletic Cell',
    subtitle: 'Championship wins, track meets, yoga sessions, and the trophies that define our legacy.',
    accent: '#3b82f6',
    bg: 'from-blue-700 via-cyan-600 to-sky-500',
  },
};

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function StudentLifeDetailPage({ params }: { params: Promise<{ activitySlug: string }> }) {
  const { activitySlug } = use(params);

  const meta = PAGE_META[activitySlug] ?? {
    label: 'Student Life',
    subtitle: 'Explore campus activities.',
    accent: '#1B365D',
    bg: 'from-slate-700 to-slate-900',
  };

  const images = IMAGES[activitySlug] ?? [];
  const [active, setActive] = useState<(typeof images)[0] | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const openImage = (img: (typeof images)[0], idx: number) => {
    setActive(img);
    setActiveIdx(idx);
  };

  const prev = () => {
    const idx = (activeIdx - 1 + images.length) % images.length;
    setActive(images[idx]);
    setActiveIdx(idx);
  };

  const next = () => {
    const idx = (activeIdx + 1) % images.length;
    setActive(images[idx]);
    setActiveIdx(idx);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Navigation />

      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <div className={`pt-32 pb-14 bg-gradient-to-br ${meta.bg} text-white relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute -bottom-10 left-0 right-0 h-20 bg-gray-50" style={{ clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <Link
            href="/student-life"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Student Life
          </Link>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3 max-w-2xl">{meta.label}</h1>
          <p className="text-white/75 text-sm font-semibold max-w-xl leading-relaxed">{meta.subtitle}</p>
          <div className="mt-5 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-xs font-bold text-white">
            <ZoomIn className="w-3.5 h-3.5" /> Click any photo to view full screen
          </div>
        </div>
      </div>

      {/* ── Gallery Grid ────────────────────────────────────────────── */}
      <div className="flex-1 py-14">
        <div className="container mx-auto px-4 max-w-6xl">

          {images.length === 0 ? (
            <div className="text-center py-24 text-gray-400 font-semibold">No images found for this section.</div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {images.map((img, index) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
                  onClick={() => openImage(img, index)}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110 block"
                    loading="lazy"
                  />

                  {/* Category pill — always visible */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow"
                      style={{ background: meta.accent }}
                    >
                      {img.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <h3 className="text-white font-bold text-sm leading-snug">{img.title}</h3>
                    <span className="text-white/60 text-[10px] font-semibold mt-1 flex items-center gap-1">
                      <ZoomIn className="w-3 h-3" /> Tap to expand
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setActive(null)}
          >
            {/* Close */}
            <button
              onClick={() => setActive(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl font-bold transition-colors z-10"
            >
              ‹
            </button>

            {/* Image */}
            <motion.div
              key={active.id}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="relative max-w-5xl w-full px-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.url}
                alt={active.title}
                className="w-full max-h-[78vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="mt-5 text-center">
                <span
                  className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 text-white"
                  style={{ background: meta.accent }}
                >
                  {active.category}
                </span>
                <h3 className="text-white font-bold text-lg">{active.title}</h3>
                <p className="text-white/40 text-xs mt-1">{activeIdx + 1} / {images.length}</p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl font-bold transition-colors z-10"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
