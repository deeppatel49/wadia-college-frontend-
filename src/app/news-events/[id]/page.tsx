'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Calendar, Tag, User, MapPin, Clock, BookOpen, ChevronRight, ImageIcon } from 'lucide-react';
import { newsEvents } from '@/data/newsEvents';
import { SubpageHero } from '@/components/college/SubpageHero';
import { useState, useEffect } from 'react';

export default function NewsEventDetailPage() {
  const params = useParams();
  const idStr = params?.id as string;
  const id = parseInt(idStr, 10);
  
  const [currentItem, setCurrentItem] = useState<any>(null);
  const [otherItems, setOtherItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!idStr) return;
    setLoading(true);
    fetch(`/api/news-events/${idStr}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.item) {
          let contentParsed = data.item.content;
          try {
            if (typeof contentParsed === 'string' && (contentParsed.startsWith('[') || contentParsed.startsWith('{'))) {
              contentParsed = JSON.parse(contentParsed);
            }
          } catch (e) {}
          
          if (!Array.isArray(contentParsed)) {
            contentParsed = [data.item.description];
          }
          
          setCurrentItem({
            ...data.item,
            content: contentParsed
          });
        } else {
          const localItem = newsEvents.find(item => item.id.toString() === idStr);
          if (localItem) setCurrentItem(localItem);
        }
      })
      .catch(() => {
        const localItem = newsEvents.find(item => item.id.toString() === idStr);
        if (localItem) setCurrentItem(localItem);
      })
      .finally(() => setLoading(false));

    fetch('/api/news-events')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items) {
          setOtherItems(data.items.filter((item: any) => item.id.toString() !== idStr).slice(0, 3));
        } else {
          setOtherItems(newsEvents.filter(item => item.id.toString() !== idStr).slice(0, 3));
        }
      })
      .catch(() => {
        setOtherItems(newsEvents.filter(item => item.id.toString() !== idStr).slice(0, 3));
      });
  }, [idStr]);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navigation />
        <div className="flex-1 flex items-center justify-center pt-32 pb-16">
          <div className="text-gray-400 text-sm font-semibold animate-pulse">Loading Chronicles...</div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!currentItem) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-16 px-4">
          <div className="text-center space-y-4 max-w-md">
            <div className="w-16 h-16 bg-[#800020]/10 text-[#800020] rounded-full flex items-center justify-center mx-auto">
              <ImageIcon className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-[#1B365D]">Article Not Found</h1>
            <p className="text-gray-500 text-sm">
              The news article or event you are looking for does not exist or has been archived.
            </p>
            <Link 
              href="/news-events" 
              className="inline-flex items-center gap-2 bg-[#800020] hover:bg-[#A02030] text-white py-3 px-6 rounded-full font-bold shadow-md transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to News &amp; Events
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title={currentItem.title}
        category={currentItem.type === 'news' ? '📰 News' : '📅 Event'}
        description={currentItem.description}
        backgroundImage={currentItem.image}
        backLink="/news-events"
        metadata={[
          { icon: Calendar, text: currentItem.date },
          { icon: Clock, text: currentItem.readTimeOrDuration },
          { 
            icon: currentItem.type === 'news' ? User : MapPin, 
            text: currentItem.locationOrAuthor 
          }
        ]}
      />

      {/* Main Content Area */}
      <div className="flex-1 bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            
            {/* Left/Main Column: Article Body */}
            <div className="lg:col-span-2 space-y-8">
              {/* Feature Image */}
              <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-gray-100">
                <img 
                  src={currentItem.image} 
                  alt={currentItem.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Story Content */}
              <div className="prose max-w-none text-gray-700 text-base md:text-lg leading-relaxed font-medium space-y-6">
                {currentItem.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Right Column: Other Stories */}
            <div className="space-y-8">
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 space-y-6">
                <h3 className="font-extrabold text-[#1B365D] text-lg tracking-tight pb-3 border-b border-gray-200">
                  Other Stories
                </h3>
                
                <div className="space-y-6">
                  {otherItems.map((story) => (
                    <Link key={story.id} href={`/news-events/${story.id}`} className="block group">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px]">
                          <span
                            className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                              story.type === 'news'
                                ? 'bg-[#800020]/10 text-[#800020]'
                                : 'bg-[#008080]/10 text-[#008080]'
                            }`}
                          >
                            {story.type === 'news' ? 'News' : 'Event'}
                          </span>
                          <span className="text-gray-400 font-semibold">{story.date}</span>
                        </div>
                        <h4 className="font-extrabold text-sm text-[#1B365D] leading-snug tracking-tight group-hover:text-[#800020] transition-colors line-clamp-2">
                          {story.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] text-[#800020] font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Read Story</span>
                          <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
