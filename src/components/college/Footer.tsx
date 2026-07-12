'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube, ChevronRight, Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const footerLinks = {
  academics: [
    { title: 'Faculty of Commerce', href: '/academics' },
    { title: 'Faculty of Arts', href: '/academics' },
    { title: 'Vocational Courses', href: '/vocational' },
    { title: 'Admissions', href: '/student-corner' },
    { title: 'Academic Calendar', href: '/student-corner' },
    { title: 'Ad-hoc & Visiting Faculty', href: '/academics' },
  ],
  studentCorner: [
    { title: 'Fees Structure', href: '/student-corner/fees' },
    { title: 'Scholarships', href: '/student-corner/scholarships' },
    { title: 'Examination', href: '/student-corner' },
    { title: 'Placement Cell', href: '/student-corner/placement' },
  ],
  about: [
    { title: 'Vision, Mission & Motto', href: '/about' },
    { title: 'Leadership & Governing Council', href: '/about' },
    { title: 'Safety & Security Console', href: '/about' },
    { title: 'Core Values', href: '/about' },
  ],
  resources: [
    { title: 'Gallery', href: '/gallery' },
    { title: 'News & Events', href: '/gallery' },
    { title: 'Submit a Review', href: '#write-review' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<any>({
    collegeName: 'Vidyamandir Society',
    subtitle: 'Est. 1951 | Surat',
    logoUrl: '/logo.jpg',
    phone: '+91-261-2345678',
    email: 'info@vidyamandir.edu',
    address: 'Athwalines, Surat - 395001, Gujarat',
    officeHours: 'Mon-Fri: 9AM - 5PM',
    facebookUrl: '#',
    twitterUrl: '#',
    instagramUrl: '#',
    youtubeUrl: '#',
  });

  const [reviewOpen, setReviewOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', role: '', company: '', quote: '', avatar: '👩‍💼' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch((err) => console.error('Footer settings fetch error:', err));
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.company || !formData.quote) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          setReviewOpen(false);
          setSuccess(false);
          setFormData({ name: '', role: '', company: '', quote: '', avatar: '👩‍💼' });
          window.location.reload();
        }, 1500);
      }
    } catch (err) {
      console.error('Testimonial submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  let pageTitle = 'Home';
  if (pathname === '/') pageTitle = 'Home';
  else if (pathname.startsWith('/about')) pageTitle = 'About Us';
  else if (pathname.startsWith('/academics')) pageTitle = 'Academics';
  else if (pathname.startsWith('/vocational')) pageTitle = 'Vocational';
  else if (pathname.startsWith('/student-life')) pageTitle = 'Student Life';
  else if (pathname.startsWith('/student-corner')) pageTitle = 'Student Corner';
  else if (pathname.startsWith('/infrastructure')) pageTitle = 'Infrastructure';
  else if (pathname.startsWith('/contact')) pageTitle = 'Contact';
  else if (pathname.startsWith('/gallery')) pageTitle = 'Gallery';
  else if (pathname.startsWith('/documents')) pageTitle = 'Documents';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top spacing curve to blend light page background into dark footer */}
      <div className="relative h-20 w-full bg-[#f8f9fc] overflow-hidden pointer-events-none -mb-1">
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
        >
          <path
            d="M0,32 C240,74 480,74 720,32 C960,-10 1200,-10 1440,32 L1440,74 L0,74 Z"
            fill="#1B365D"
          />
        </svg>
      </div>

      <footer className="bg-gradient-to-b from-[#1B365D] to-[#0F1D33] text-white relative">
        {/* Main Footer */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Logo & Info */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center overflow-hidden border border-[#D4AF37]/25 shadow-md group-hover:scale-105 transition-transform duration-300">
                  <img src={settings.logoUrl} alt="Vidyamandir Logo" className="w-full h-full object-contain p-0.5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg group-hover:text-[#D4AF37] transition-colors">{settings.collegeName}</h3>
                  <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-wider mt-0.5">
                    {pageTitle}
                  </p>
                  <p className="text-white/60 text-xs mt-1">{settings.subtitle}</p>
                </div>
              </Link>
              <p className="text-white/70 mb-6 text-sm leading-relaxed">
                Z.F. Wadia Women&apos;s College & N.K. Jhota College of Commerce & Arts - 
                Empowering women through quality education for over 75 years.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-3 hover:text-[#D4AF37] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 flex-shrink-0" />
                  <span className="text-white/70 text-sm hover:underline">{settings.address}</span>
                </a>
                <a href={`tel:${settings.phone}`} className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-white/70 text-sm hover:underline">{settings.phone}</span>
                </a>
                <a href={`mailto:${settings.email}`} className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-white/70 text-sm hover:underline">{settings.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-white/70 text-sm">{settings.officeHours}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                <motion.a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </motion.a>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="font-bold text-[#D4AF37] mb-4">Academics</h4>
              <ul className="space-y-2">
                {footerLinks.academics.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm flex items-center gap-1 group transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#D4AF37] mb-4">Student Corner</h4>
              <ul className="space-y-2">
                {footerLinks.studentCorner.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm flex items-center gap-1 group transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#D4AF37] mb-4">About Us</h4>
              <ul className="space-y-2">
                {footerLinks.about.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm flex items-center gap-1 group transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#D4AF37] mb-4">Resources</h4>
              <ul className="space-y-2">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    {link.href === '#write-review' ? (
                      <button
                        onClick={() => setReviewOpen(true)}
                        className="text-white/70 hover:text-white text-sm flex items-center gap-1 group transition-colors cursor-pointer border-none bg-transparent p-0 text-left font-normal"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        {link.title}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white text-sm flex items-center gap-1 group transition-colors"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        {link.title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 bg-[#0F1D33]/30">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-white/50">
              <div className="flex items-center gap-1.5 justify-center">
                <span>© 2026 {settings.collegeName}. Made with</span>
                <Heart className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                <span>for education</span>
              </div>
              <div className="flex items-center gap-6 justify-center">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-11 h-11 rounded-full bg-[#D4AF37] text-[#1B365D] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow z-50 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4.5 h-4.5" />
        </motion.button>

        {/* Testimonial Review Form Modal Dialog */}
        {reviewOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white text-gray-800 rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#1B365D] to-[#800020] p-6 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">Share Your Wadia Story</h3>
                  <p className="text-xs text-white/70 mt-1">Submit your testimonial & review to the Wall of Fame</p>
                </div>
                <button 
                  onClick={() => setReviewOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body & Form */}
              <div className="p-6 overflow-y-auto flex-1">
                {success ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-black">
                      ✓
                    </div>
                    <h4 className="text-lg font-bold text-[#1B365D]">Thank You!</h4>
                    <p className="text-sm text-gray-500">Your review was submitted and will appear on the Wall of Fame instantly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Pooja R. Shah"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] bg-gray-50/50 font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Role / Year</label>
                        <input 
                          type="text" 
                          required
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          placeholder="e.g. B.Com Graduate (2020)"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] bg-gray-50/50 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Current Company/Status</label>
                        <input 
                          type="text" 
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. EY India"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] bg-gray-50/50 font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Choose Avatar Category</label>
                      <div className="flex gap-3 mt-1">
                        {['👩‍💼', '👩‍🏫', '👗', '💻', '🎓'].map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setFormData({ ...formData, avatar: emoji })}
                            className={`w-11 h-11 text-xl rounded-xl border flex items-center justify-center transition-all ${
                              formData.avatar === emoji 
                                ? 'border-[#800020] bg-[#800020]/5 scale-105' 
                                : 'border-gray-150 bg-white hover:bg-gray-50'
                            }`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Your Review / Quote</label>
                      <textarea 
                        required
                        value={formData.quote}
                        onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                        placeholder="Write your brief testimonial here..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] bg-gray-50/50 font-semibold"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-[#800020] hover:bg-[#A02030] py-6 text-white font-bold rounded-full shadow-lg cursor-pointer"
                      >
                        {submitting ? 'Submitting...' : 'Submit Review'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </footer>
    </>
  );
}
