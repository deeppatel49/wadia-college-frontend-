'use client';

import { motion } from 'framer-motion';
import { Calendar, Building, Sparkles, ChevronRight, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { newsEvents as DEFAULT_NEWS_EVENTS } from '@/data/newsEvents';
import { useState, useEffect } from 'react';
import { resolveAssetUrl } from '@/lib/utils';

const DEFAULT_GALLERY_ITEMS = [
  { 
    id: 1, 
    category: 'Campus', 
    title: 'Main Campus', 
    icon: Building, 
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    count: '6 Photos',
    date: 'Est. 1951'
  },
  { 
    id: 2, 
    category: 'Events', 
    title: 'Annual Day 2024', 
    icon: Calendar, 
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
    count: '6 Photos',
    date: 'Feb 2024'
  },
  { 
    id: 6, 
    category: 'Events', 
    title: 'Cultural Utsav', 
    icon: Sparkles, 
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    count: '6 Photos',
    date: 'Dec 2024'
  },
];


export function GallerySection() {
  const [galleryItems, setGalleryItems] = useState(DEFAULT_GALLERY_ITEMS);
  const [newsList, setNewsList] = useState(DEFAULT_NEWS_EVENTS);

  useEffect(() => {
    // Fetch gallery albums
    fetch('/api/gallery-albums')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          const iconMap: Record<string, any> = {
            'Building': Building,
            'Calendar': Calendar,
            'Sparkles': Sparkles
          };
          const formatted = data.items.map((item: any) => {
            const countImages = JSON.parse(item.imagesJson || '[]').length;
            let iconComponent = iconMap[item.icon] || Building;
            if (item.category.toLowerCase().includes('event') && !item.icon) {
              iconComponent = Calendar;
            }
            return {
              id: item.id,
              category: item.category,
              title: item.title,
              icon: iconComponent,
              image: resolveAssetUrl(item.imageUrl),
              count: `${countImages} Photos`,
              date: item.date
            };
          });
          setGalleryItems(formatted);
        }
      })
      .catch(err => console.error("Gallery items fetch error:", err));

    // Fetch news & events
    fetch('/api/news-events')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          setNewsList(data.items.slice(0, 4));
        }
      })
      .catch(err => console.error("News events fetch error:", err));
  }, []);
  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Gallery &amp; Events</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1B365D] mt-3 mb-6 tracking-tight">
            Visions &amp; Campus Chronicles
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4 mb-6 text-[#1B365D]/60">
            <div className="h-1 w-1 bg-[#D4AF37] rounded-full" />
            <div className="h-0.5 w-10 bg-gradient-to-r from-[#D4AF37]/50 to-[#1B365D]/50 rounded-full" />
            <div className="h-1 w-1 bg-[#1B365D] rounded-full" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Explore the active campus life, upcoming timelines, events, and accolades of our colleges.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-24">
          {galleryItems.map((item, index) => (
            <Link href={`/gallery/${item.id}`} key={item.id} className="block relative group">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
                whileHover={{ y: -6 }}
                className="aspect-square rounded-3xl overflow-hidden border border-gray-100 shadow-md relative group flex flex-col justify-between p-6 cursor-pointer bg-gray-900 w-full"
              >
                {/* Background Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 group-hover:from-black/95 transition-all duration-300 pointer-events-none" />

                {/* Top Badges (Glassmorphic) */}
                <div className="relative z-10 flex justify-between items-center w-full">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] font-black uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 backdrop-blur-md border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] font-black uppercase tracking-wider">
                    {item.count}
                  </span>
                </div>

                {/* Bottom Details Section */}
                <div className="relative z-10 space-y-3 w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#800020]/90 backdrop-blur-md border border-[#800020]/20 flex items-center justify-center text-white shadow-md group-hover:bg-[#D4AF37] group-hover:text-[#1B365D] transition-colors duration-300">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-white/60 font-semibold tracking-wider">
                      {item.date}
                    </span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-xl font-black text-white leading-tight tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-[#D4AF37] text-[9px] font-black uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Explore Album &rarr;
                      </p>
                    </div>
                    
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#800020] group-hover:text-white transition-all duration-300 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* News & Events Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-black text-[#1B365D] mb-3">News &amp; Events</h3>
          <p className="text-gray-500 font-medium">Keep track of our institutional achievements and announcements</p>
        </motion.div>

        {/* News Showcase Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {newsList.map((item, index) => (
            <Link href={`/news-events/${item.id}`} key={item.id} className="block h-full group">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 90 }}
                className="h-full"
              >
                <Card className="h-full border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.03)] rounded-3xl overflow-hidden hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col justify-between cursor-pointer bg-white">
                  <div>
                    {/* Card Image Header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className={`h-1.5 ${item.type === 'news' ? 'bg-[#800020]' : 'bg-[#008080]'}`} />
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-4 text-xs">
                        <span
                          className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-wider ${
                            item.type === 'news'
                              ? 'bg-[#800020]/10 text-[#800020]'
                              : 'bg-[#008080]/10 text-[#008080]'
                          }`}
                        >
                          {item.type === 'news' ? '📰 News' : '📅 Event'}
                        </span>
                        <span className="text-gray-400 font-semibold">{item.date}</span>
                      </div>
                      <h4 className="font-extrabold text-[#1B365D] text-base leading-snug tracking-tight mb-3 group-hover:text-[#800020] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-medium line-clamp-3">{item.description}</p>
                    </CardContent>
                  </div>
                  <div className="px-6 pb-6 pt-4 border-t border-gray-50 flex items-center justify-between text-[#1B365D] text-xs font-bold uppercase tracking-wider group-hover:text-[#800020] transition-colors">
                    <span>Read Story</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/news-events">
            <Button className="bg-[#800020] hover:bg-[#A02030] text-white py-6 px-10 rounded-full font-bold shadow-lg shadow-[#800020]/25 transition-all duration-300">
              View All News &amp; Events
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
