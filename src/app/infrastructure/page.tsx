'use client';

import { Navigation } from '@/components/college/Navigation';
import { StudentLifeSection } from '@/components/college/StudentLifeSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function InfrastructurePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Smart Campus & Infrastructure"
        category="State-of-the-art Facilities"
        description="Fully air-conditioned smart classrooms, high-speed computer labs, and 150+ CCTV surveillance protocols."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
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
