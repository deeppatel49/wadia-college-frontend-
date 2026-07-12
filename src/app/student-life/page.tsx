'use client';

import { Navigation } from '@/components/college/Navigation';
import { StudentLifeSection } from '@/components/college/StudentLifeSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function StudentLifePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Student Life Ecosystem"
        category="Vibrant Campus"
        description="Engaging sports fields, co-curricular fests, NSS community chapters, and rich growth forums."
        backgroundImage="https://images.unsplash.com/photo-1527891751199-7225231a68dd?w=1600&q=80"
      />

      {/* Main Content */}
      <div className="flex-1">
        <StudentLifeSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
