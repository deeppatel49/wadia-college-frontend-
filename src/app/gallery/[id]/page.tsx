'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Maximize2, Download, Image as ImageIcon, Calendar } from 'lucide-react';
import { SubpageHero } from '@/components/college/SubpageHero';

interface AlbumData {
  title: string;
  category: string;
  description: string;
  date: string;
  images: { url: string; caption: string }[];
}

const ALBUMS: Record<string, AlbumData> = {
  '1': {
    title: 'Main Campus',
    category: 'Campus',
    description: 'A visual tour of our modern campus infrastructure, academic wings, and state-of-the-art facilities.',
    date: 'Est. 1951 | Surat',
    images: [
      { url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80', caption: 'Administrative Wing & Main Block' },
      { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', caption: 'Main Entrance & Assembly Plaza' },
      { url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80', caption: 'Wadia Digital Library Study Hall' },
      { url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80', caption: 'Science Lab & Experiment Labs' },
      { url: 'https://images.unsplash.com/photo-1527891751199-7225231a68dd?w=1200&q=80', caption: 'Student Activity & Recreation Center' },
      { url: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&q=80', caption: 'State-of-the-art Seminar Hall' },
    ]
  },
  '2': {
    title: 'Annual Day 2024',
    category: 'Events',
    description: 'Celebrating academic honors, stage performances, and institutional milestones.',
    date: 'February 2024',
    images: [
      { url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1200&q=80', caption: 'Grand Stage & Awards Backdrop' },
      { url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80', caption: 'Inaugural Address by Chief Guest' },
      { url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80', caption: 'Vibrant Dance Performance' },
      { url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1200&q=80', caption: 'College Music Choir Performance' },
      { url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80', caption: 'Theatrical Drama Enactment' },
      { url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80', caption: 'Felicitation of Academic Rank Holders' },
    ]
  },
  '6': {
    title: 'Cultural Utsav',
    category: 'Events',
    description: 'Our annual youth festival showcasing diverse talents, arts, and vibrant regional cultures.',
    date: 'December 2024',
    images: [
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80', caption: 'Vibrant Traditional Garba Night' },
      { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80', caption: 'Main Arena Lighting & Stage Setup' },
      { url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80', caption: 'Folk Dance Competition' },
      { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=80', caption: 'Inter-College Talent Hunt Showcase' },
      { url: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?w=1200&q=80', caption: 'Vibrant Food Festival & Stalls' },
      { url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1200&q=80', caption: 'Fine Arts & Rangoli Creations' },
    ]
  }
};

export default function AlbumGalleryPage() {
  const params = useParams();
  const id = params?.id as string;

  const [album, setAlbum] = useState<AlbumData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/gallery-albums/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.item) {
          let images = [];
          try {
            images = JSON.parse(data.item.imagesJson || '[]');
          } catch (e) {}
          setAlbum({
            title: data.item.title,
            category: data.item.category,
            description: data.item.description || '',
            date: data.item.date || '',
            images: images
          });
        } else {
          setAlbum(ALBUMS[id] || null);
        }
      })
      .catch(() => {
        setAlbum(ALBUMS[id] || null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navigation />
        <div className="flex-1 flex items-center justify-center pt-32 pb-16">
          <div className="text-gray-400 text-sm font-semibold animate-pulse">Loading Album Gallery...</div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!album) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-16 px-4">
          <div className="text-center space-y-4 max-w-md">
            <div className="w-16 h-16 bg-[#800020]/10 text-[#800020] rounded-full flex items-center justify-center mx-auto">
              <ImageIcon className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-[#1B365D]">Album Not Found</h1>
            <p className="text-gray-500 text-sm">
              The gallery album you are looking for does not exist or has been moved.
            </p>
            <Link 
              href="/gallery" 
              className="inline-flex items-center gap-2 bg-[#800020] hover:bg-[#A02030] text-white py-3 px-6 rounded-full font-bold shadow-md transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Gallery
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev === 0 ? album.images.length - 1 : prev! - 1));
    }
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev === album.images.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title={album.title}
        category={`${album.category} Album`}
        description={album.description}
        backgroundImage={album.images[0]?.url || "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1600&q=80"}
        backLink="/gallery"
        metadata={[
          { icon: Calendar, text: album.date },
          { icon: ImageIcon, text: `${album.images.length} High-Res Images` }
        ]}
      />

      {/* Main Image Grid */}
      <div className="flex-1 bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {album.images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, type: 'spring', stiffness: 90 }}
                whileHover={{ y: -4 }}
                className="group relative cursor-pointer aspect-[4/3] rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300"
                onClick={() => setActiveImageIndex(index)}
              >
                {/* Image */}
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Glassmorphism Bottom Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between">
                  <div className="text-white space-y-1">
                    <p className="text-xs text-[#D4AF37] font-black uppercase tracking-wider">{album.category}</p>
                    <p className="font-extrabold text-sm line-clamp-1">{img.caption}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#1B365D] flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4"
            onClick={() => setActiveImageIndex(null)}
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between text-white py-2 px-4 z-10">
              <span className="text-xs font-semibold text-white/60">
                {activeImageIndex + 1} / {album.images.length}
              </span>
              <div className="flex items-center gap-4">
                <a 
                  href={album.images[activeImageIndex].url}
                  download={`gallery-${id}-${activeImageIndex + 1}.jpg`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
                  onClick={(e) => e.stopPropagation()}
                  title="Open Original Image"
                >
                  <Download className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setActiveImageIndex(null)}
                  className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Stage (Image and Nav Arrows) */}
            <div className="flex-1 flex items-center justify-center relative px-12">
              {/* Prev Arrow */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Central Image Container */}
              <motion.div
                key={activeImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative max-w-5xl max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl bg-black/40 border border-white/5 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={album.images[activeImageIndex].url}
                  alt={album.images[activeImageIndex].caption}
                  className="max-w-full max-h-[75vh] object-contain select-none"
                />
              </motion.div>

              {/* Next Arrow */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="text-center py-6 px-4 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
              <motion.p 
                key={activeImageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white text-base font-extrabold tracking-wide"
              >
                {album.images[activeImageIndex].caption}
              </motion.p>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                {album.title} Collection
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </main>
  );
}
