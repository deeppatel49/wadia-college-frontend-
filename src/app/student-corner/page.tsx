'use client';

import { Navigation } from '@/components/college/Navigation';
import { StudentCornerSection } from '@/components/college/StudentCornerSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function StudentCornerPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Student Support & Portals"
        category="Resources Console"
        description="Direct scholarship guides, calendar circular downloads, and online portal access points."
        backgroundImage="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1600&q=80"
      />

      {/* Main Content */}
      <div className="flex-1">
        <StudentCornerSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
