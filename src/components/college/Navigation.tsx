'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const navigationData = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'About Us',
    href: '/about',
    submenu: [
      { title: 'Vision, Mission & Motto', href: '/about' },
      { title: 'Leadership & Governing Council', href: '/about' },
      { title: 'Safety & Security Console', href: '/about' },
      { title: 'Core Values', href: '/about' },
    ],
  },
  {
    title: 'Academics',
    href: '/academics',
    submenu: [
      { title: 'Faculty of Commerce (N.K. Jhota)', href: '/academics' },
      { title: 'Faculty of Arts (Z.F. Wadia)', href: '/academics' },
      { title: 'NEP Implementation Guidelines', href: '/academics' },
      { title: 'Ad-hoc & Visiting Faculty', href: '/academics' },
    ],
  },
  {
    title: 'Vocational',
    href: '/vocational',
    submenu: [
      { title: 'Fashion Designing Studio', href: '/vocational' },
      { title: 'Beauty Culture & Grooming', href: '/vocational' },
      { title: 'Computer Lab', href: '/vocational' },
    ],
  },
  {
    title: 'Student Life',
    href: '/student-life',
    submenu: [
      { title: 'National Service Scheme (NSS)', href: '/student-life' },
      { title: 'Cultural Committee & Fests', href: '/student-life' },
      { title: 'Sports, Yoga & Wellness', href: '/student-life' },
    ],
  },
  {
    title: 'Student Corner',
    href: '/student-corner',
    submenu: [
      { title: 'Fees & Payment Gateways', href: '/student-corner/fees' },
      { title: 'Scholarship Portals', href: '/student-corner/scholarships' },
      { title: 'Remedial Assistance Cells', href: '/student-corner/remedial' },
      { title: 'Placement Cell', href: '/student-corner/placement' },
    ],
  },
  {
    title: 'Infrastructure',
    href: '/infrastructure',
    submenu: [
      { title: 'Campus CCTV Security', href: '/infrastructure' },
      { title: 'Digital Libraries', href: '/infrastructure' },
      { title: 'IT Computer Labs', href: '/infrastructure' },
    ],
  },
  {
    title: 'Contact',
    href: '/contact',
  },
];


export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navigationItems, setNavigationItems] = useState<any[]>(navigationData);
  const [settings, setSettings] = useState<any>({
    phone: '+91-261-2345678',
    email: 'info@vidyamandir.edu',
    address: 'Athwalines, Surat',
    facebookUrl: '#',
    twitterUrl: '#',
    instagramUrl: '#',
    youtubeUrl: '#',
    admissionStatus: 'Apply Now 2026-27'
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    // Fetch dynamic navigation links
    fetch('/api/navigation?t=' + Date.now())
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          const formatted = data.items.map((item: any) => ({
            title: item.title,
            href: item.href,
            submenu: item.other_NavigationItem && item.other_NavigationItem.length > 0 
              ? item.other_NavigationItem.map((sub: any) => ({ title: sub.title, href: sub.href }))
              : undefined
          }));
          setNavigationItems(formatted);
        }
      })
      .catch(err => console.error("Navigation load error:", err));

    // Fetch dynamic settings
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(err => console.error("Settings load error:", err));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Header Alert Ribbon */}
      <div className="hidden lg:block bg-gradient-to-r from-[#1B365D] via-[#0F1D33] to-[#800020] text-white text-xs border-b border-white/5 py-2.5">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 font-semibold">
            <a href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-[#D4AF37] transition-all">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{settings.phone}</span>
            </a>
            <span className="text-white/20">|</span>
            <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-[#D4AF37] transition-all">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{settings.email}</span>
            </a>
            <span className="text-white/20">|</span>
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 hover:text-[#D4AF37] transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{settings.address}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 border-r border-white/10 pr-5">
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#D4AF37] transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
              <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#D4AF37] transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#D4AF37] transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
              <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#D4AF37] transition-colors"><Youtube className="w-3.5 h-3.5" /></a>
            </div>
            <div className="flex items-center gap-1.5 text-[#D4AF37] font-black tracking-widest uppercase text-[10px]">
              <Star className="w-3 h-3 animate-pulse" />
              <span>NAAC A Grade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl border-gray-150 shadow-[0_12px_40px_rgba(0,0,0,0.06)] py-3.5' 
            : 'bg-white/95 backdrop-blur-sm border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            
            {/* College Logo Plaque */}
            <a href="/" className="flex items-center gap-3.5 group">
              <div className="w-12 h-12 md:w-13 md:h-13 rounded-2xl bg-white flex items-center justify-center border border-[#D4AF37]/25 shadow-md group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <img src="/logo.jpg" alt="Vidyamandir Society Logo" className="w-full h-full object-contain p-0.5" />
              </div>
              <div>
                <h1 className="text-sm md:text-base font-black text-[#1B365D] leading-tight tracking-tight uppercase group-hover:text-[#800020] transition-colors">
                  Vidyamandir Society
                </h1>
                <p className="text-[10px] text-[#800020] font-bold tracking-wider uppercase mt-0.5">Est. 1951 • Surat</p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1.5">
              {navigationItems.map((item) => (
                <div
                  key={item.title}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.title)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm font-bold text-[#1B365D] hover:text-[#800020] hover:bg-[#800020]/5 transition-all"
                  >
                    <span>{item.title}</span>
                    {item.submenu && <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#800020]" />}
                  </a>
                  
                  {/* Dropdown Menu Overlay */}
                  <AnimatePresence>
                    {item.submenu && activeDropdown === item.title && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.25 }}
                        className="absolute top-full left-0 min-w-[260px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-150 p-3 mt-1.5 z-[100]"
                      >
                        {item.submenu.map((subItem) => (
                          <a
                            key={subItem.title}
                            href={subItem.href}
                            className="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold text-gray-700 hover:bg-[#800020]/5 hover:text-[#800020] transition-all group"
                          >
                            <span>{subItem.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Call to Action Trigger */}
            <div className="hidden xl:flex items-center gap-4">
              <a
                href="https://share.google/8muDWlzgmTTh6vbC9"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[#800020] hover:bg-[#A02030] text-white font-extrabold px-6 py-5.5 rounded-full shadow-lg shadow-[#800020]/15 hover:shadow-xl hover:shadow-[#800020]/25 transition-all duration-300 hover:scale-105 cursor-pointer border border-[#D4AF37]/35 pulse-glow">
                  {settings.admissionStatus}
                </Button>
              </a>
            </div>

            {/* Mobile Navigation Trigger Button */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="xl:hidden">
                <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-gray-100 cursor-pointer">
                  <Menu className="w-6 h-6 text-[#1B365D]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[310px] p-0 border-l border-gray-100">
                <div className="h-full flex flex-col">
                  {/* Mobile Header Banner */}
                  <div className="p-6 bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] text-white border-b border-[#D4AF37]/20 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-tr from-[#D4AF37]/10 to-transparent blur-lg pointer-events-none" />
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-white/20">
                        <img src="/logo.jpg" alt="Vidyamandir Society Logo" className="w-full h-full object-contain p-0.5" />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileOpen(false)}
                        className="text-white hover:bg-white/10 w-9 h-9 rounded-lg"
                      >
                        <X className="w-5.5 h-5.5" />
                      </Button>
                    </div>
                    <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#D4AF37]">Vidyamandir Society</h3>
                    <p className="text-xs text-white/70 mt-1 font-semibold">Excellence in Girls&apos; Education Since 1951</p>
                  </div>

                  {/* Mobile Navigation Items */}
                  <div className="flex-1 overflow-y-auto py-4 px-2">
                    <Accordion type="single" collapsible className="w-full space-y-1">
                      {navigationItems.map((item) => (
                        <div key={item.title}>
                          {item.submenu ? (
                            <AccordionItem value={item.title} className="border-b border-transparent">
                              <AccordionTrigger className="px-4 py-3.5 text-[#1B365D] font-extrabold text-sm hover:bg-gray-50 hover:no-underline rounded-xl">
                                {item.title}
                              </AccordionTrigger>
                              <AccordionContent className="pb-2 pl-4">
                                <div className="space-y-1 border-l-2 border-gray-100 pl-3.5 py-1">
                                  {item.submenu.map((subItem) => (
                                    <a
                                      key={subItem.title}
                                      href={subItem.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block py-2.5 text-xs font-bold text-gray-500 hover:text-[#800020]"
                                    >
                                      {subItem.title}
                                    </a>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ) : (
                            <a
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block px-4 py-3.5 text-[#1B365D] font-extrabold text-sm hover:bg-gray-50 rounded-xl"
                            >
                              {item.title}
                            </a>
                          )}
                        </div>
                      ))}
                    </Accordion>
                  </div>

                  {/* Mobile CTA Footer */}
                  <div className="p-6 border-t border-gray-100 bg-gray-50">
                    <a
                      href="https://share.google/8muDWlzgmTTh6vbC9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button className="w-full bg-[#800020] hover:bg-[#A02030] text-white font-extrabold py-6 rounded-full shadow-lg transition-all cursor-pointer">
                        Apply Now 2026-27
                      </Button>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

          </div>
        </div>
      </motion.nav>
    </>
  );
}
