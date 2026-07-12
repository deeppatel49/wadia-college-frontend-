'use client';

import { Navigation } from '@/components/college/Navigation';
import { ContactSection } from '@/components/college/ContactSection';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Dynamic Subpage Hero */}
      <SubpageHero 
        title="Connect With Us"
        category="Get in Touch"
        description="Have questions regarding admissions, fees, or documentation? We are here to guide you."
        backgroundImage="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&q=80"
      />

      {/* Main Content */}
      <div className="flex-1">
        <ContactSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
