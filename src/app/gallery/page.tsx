'use client';

import { Navigation } from '@/components/college/Navigation';
import { GallerySection } from '@/components/college/GallerySection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function GalleryPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Visions & Chronicles"
        category="Media Archive"
        description="Archiving active campus life, cultural celebrations, and outstanding student placement success."
        backgroundImage="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1600&q=80"
      />

      {/* Main Content */}
      <div className="flex-1">
        <GallerySection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
