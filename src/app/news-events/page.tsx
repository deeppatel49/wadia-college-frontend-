'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight, Calendar, ArrowRight, Rss } from 'lucide-react';
import { newsEvents as DEFAULT_NEWS_EVENTS } from '@/data/newsEvents';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function NewsEventsListPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'news' | 'event'>('all');
  const [itemsList, setItemsList] = useState(DEFAULT_NEWS_EVENTS);

  useEffect(() => {
    fetch('/api/news-events')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          setItemsList(data.items);
        }
      })
      .catch(err => console.error("Fetch news error:", err));
  }, []);

  const filteredItems = itemsList.filter(
    (item) => activeFilter === 'all' || item.type === activeFilter
  );

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="News & Events Chronicles"
        category="Institutional Updates"
        description="Stay updated with the latest achievements, press releases, workshops, and milestones of our colleges."
        backgroundImage="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1600&q=80"
        metadata={[
          { icon: Rss, text: "Official Press & Calendar Updates" }
        ]}
      />

      {/* Main Content Area */}
      <div className="flex-1 py-16 bg-white">
        <div className="container mx-auto px-4 space-y-12">
          
          {/* Filtering Tabs */}
          <div className="flex justify-center items-center gap-4">
            {(['all', 'news', 'event'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-[#800020] text-white shadow-md shadow-[#800020]/25'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                {filter === 'all' ? '🌐 All' : filter === 'news' ? '📰 News' : '📅 Events'}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href={`/news-events/${item.id}`} className="block h-full group">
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
                        
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center gap-2 text-xs">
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
                          
                          <h2 className="font-extrabold text-[#1B365D] text-lg leading-snug tracking-tight group-hover:text-[#800020] transition-colors">
                            {item.title}
                          </h2>
                          
                          <p className="text-gray-500 text-sm leading-relaxed font-medium line-clamp-3">
                            {item.description}
                          </p>
                        </CardContent>
                      </div>

                      <div className="px-6 pb-6 pt-4 border-t border-gray-50 flex items-center justify-between text-[#1B365D] text-xs font-bold uppercase tracking-wider group-hover:text-[#800020] transition-colors">
                        <span>Read Full Story</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16 space-y-4">
              <p className="text-gray-400 font-medium">No articles found matching this filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
