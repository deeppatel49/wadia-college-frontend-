'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/college/Navigation';
import { AboutSection } from '@/components/college/AboutSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';
import { resolveAssetUrl } from '@/lib/utils';

export default function AboutPage() {
  const [heroData, setHeroData] = useState({
    title: "About Our Institution",
    category: "Institutional Philosophy",
    description: "Empowering women through academic excellence, vocational training, and social service values since 1951.",
    backgroundImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80"
  });

  useEffect(() => {
    fetch('/api/content/about-tabs')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items) {
          const heroItem = data.items.find((item: any) => item.key === 'about-hero');
          if (heroItem) {
            setHeroData({
              title: heroItem.title || "About Our Institution",
              category: heroItem.highlights || "Institutional Philosophy",
              description: heroItem.content || "Empowering women through academic excellence, vocational training, and social service values since 1951.",
              backgroundImage: heroItem.icon && heroItem.icon.trim() !== ''
                ? resolveAssetUrl(heroItem.icon)
                : "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80"
            });
          }
        }
      })
      .catch(err => console.error("About page settings load error:", err));
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title={heroData.title}
        category={heroData.category}
        description={heroData.description}
        backgroundImage={heroData.backgroundImage}
      />

      {/* Main Content */}
      <div className="flex-1">
        <AboutSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
