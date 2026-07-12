'use client';

import { Navigation } from '@/components/college/Navigation';
import { AcademicsSection } from '@/components/college/AcademicsSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function AcademicsPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Programs & Departments"
        category="Academics"
        description="Nurturing commercial expertise and liberal arts foundations structured under modern NEP guidelines."
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />

      {/* Main Content */}
      <div className="flex-1">
        <AcademicsSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
