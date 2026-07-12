'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Award, BookOpen, HelpCircle, FileText, Download, ChevronRight, Sparkles, Briefcase, CheckCircle2, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useState, useEffect } from 'react';

const studentServices = [
  {
    id: 'fees',
    icon: CreditCard,
    title: 'Fees & Online Payment',
    description: 'Transparent fee structures with direct digital gateways for instant validation.',
    color: 'from-[#800020] via-[#A02030] to-[#800020]',
    features: ['Direct NetBanking', 'UGC Installment Plans', 'Receipt History'],
    glow: 'rgba(128,0,32,0.15)',
  },
  {
    id: 'scholarships',
    icon: Award,
    title: 'Scholarship Portals',
    description: 'Direct institutional pathways for state, central, and minority support programs.',
    color: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
    features: ['MYSY Scholarship', 'Digital Gujarat', 'EBC Concessions'],
    glow: 'rgba(27,54,93,0.15)',
  },
  {
    id: 'remedial',
    icon: BookOpen,
    title: 'Remedial Support',
    description: 'Dedicated mentorship cells for continuous course reviews and doubt assistance.',
    color: 'from-[#008080] via-[#20B2AA] to-[#008080]',
    features: ['Doubt Workshops', 'Extra Mock Tests', 'Personal Mentoring'],
    glow: 'rgba(0,128,128,0.15)',
  },
  {
    id: 'placement',
    icon: Briefcase,
    title: 'Placement Cell',
    description: 'Active corporate recruitment desks connecting graduates with national companies.',
    color: 'from-[#D4AF37] via-[#C5A028] to-[#D4AF37]',
    features: ['TCS & Wipro Drives', 'Mock Resumes & GDs', 'Placement Statistics'],
    glow: 'rgba(212,175,55,0.15)',
  },
];

const faqs = [
  {
    question: 'How is the admission merit calculated?',
    answer: 'Admissions are processed through the centralized online registration. Merit is evaluated based on board exam scores in relevant subjects, following Gujarat University guidelines. Document verification and merit list updates are published here real-time.',
  },
  {
    question: 'Can I apply for multiple scholarships simultaneously?',
    answer: 'Yes! Students can apply for both governmental schemes (MYSY/Digital Gujarat) and private merit scholarships. Our dedicated scholarship desk assists in compiling documentation to prevent duplicate scheme rejections.',
  },
  {
    question: 'Is hostel facility available on campus?',
    answer: 'No, the college does not currently provide hostel facilities on campus. However, our student assistance desk helps out-of-town students find safe, verified private hostels and paying guest (PG) accommodations located within walking distance of the campus.',
  },
  {
    question: 'Are coaching cells available for career competitive exams?',
    answer: 'Yes, our Competitive Exam Cell offers structured coaching and review sessions for GPSC, UPSC, and Banking examinations. These cells host regular guest lectures by civil service officers.',
  },
];

const downloads = [
  { title: 'Academic Calendar 2026-27', type: 'PDF Document', size: '1.4 MB', slug: 'calendar' },
  { title: 'Official College Brochure', type: 'PDF Document', size: '9.2 MB', slug: 'brochure' },
  { title: 'B.Com & B.A. Fee Circular', type: 'PDF Document', size: '1.1 MB', slug: 'fees' },
  { title: 'NEP Implementation Map', type: 'PDF Document', size: '3.5 MB', slug: 'nep' },
];

export function StudentCornerSection() {
  const [showPlacementModal, setShowPlacementModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', course: 'B.Com', year: '2026' });
  const [services, setServices] = useState<any[]>(studentServices);
  const [faqsList, setFaqsList] = useState<any[]>(faqs);
  const [downloadsList, setDownloadsList] = useState<any[]>(downloads);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/placements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          cgpa: '7.5',
          stream: formData.course,
          tcs: true,
          wipro: false
        })
      });
      if (res.ok) {
        setFormSubmitted(true);
        setTimeout(() => {
          setFormSubmitted(false);
          setShowPlacementModal(false);
          setFormData({ name: '', email: '', course: 'B.Com', year: '2026' });
        }, 2500);
      } else {
        alert("Registration failed. Please check parameters.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to the placement gateway.");
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#placement') {
      setShowPlacementModal(true);
    }

    // Fetch support services
    fetch('/api/student-corner/services')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.services && data.services.length > 0) {
          const mapped = data.services.map((item: any) => {
            const icons: any = { CreditCard, Award, BookOpen, Briefcase };
            const matchedIcon = icons[item.icon] || BookOpen;
            return {
              id: item.id,
              icon: matchedIcon,
              title: item.title,
              description: item.description,
              color: item.color || 'from-[#800020] via-[#A02030] to-[#800020]',
              features: item.features ? item.features.split(',').map((f: string) => f.trim()) : [],
              glow: item.color?.includes('800020') ? 'rgba(128,0,32,0.15)' : 'rgba(27,54,93,0.15)'
            };
          });
          setServices(mapped);
        }
      })
      .catch(err => console.error("Services fetch error:", err));

    // Fetch FAQs
    fetch('/api/faqs')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.faqs && data.faqs.length > 0) {
          setFaqsList(data.faqs);
        }
      })
      .catch(err => console.error("FAQs fetch error:", err));

    // Fetch Circular Downloads
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.documents && data.documents.length > 0) {
          const mapped = data.documents.map((d: any) => ({
            title: d.title,
            type: d.type || 'PDF Document',
            size: d.size || '1.0 MB',
            slug: d.id
          }));
          setDownloadsList(mapped);
        }
      })
      .catch(err => console.error("Documents fetch error:", err));
  }, []);


  return (
    <section id="student-corner" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#1B365D]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Student Corner</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1B365D] mt-3 mb-6 tracking-tight">
            Support Systems &amp; Resources
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-4 mb-6">
            <div className="h-1 w-2 bg-[#800020] rounded-full" />
            <div className="h-1 w-10 bg-gradient-to-r from-[#800020] to-[#D4AF37] rounded-full" />
            <div className="h-1 w-2 bg-[#D4AF37] rounded-full" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Everything you need for a comfortable academic journey - from digital payment pathways to direct administrative downloads.
          </p>
        </motion.div>

        {/* Services Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, type: "spring", stiffness: 90 }}
            >
              <Link href={`/student-corner/${service.id}`} target="_blank" className="block h-full">
                <Card 
                  className="h-full border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.03)] rounded-3xl overflow-hidden hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between group"
                  style={{ boxShadow: `0 15px 30px rgba(0,0,0,0.03), 0 5px 15px ${service.glow}` }}
                >
                  <div className={`h-2.5 bg-gradient-to-r ${service.color}`} />
                  <CardContent className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-md shadow-black/10 group-hover:scale-105 transition-transform duration-300`}>
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-extrabold text-[#1B365D] text-lg mb-3 tracking-tight">{service.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">{service.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                      {service.features.map((feature, fIndex) => (
                        <span
                          key={fIndex}
                          className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100/50 text-gray-700 text-[10px] font-bold"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Split Layout: FAQ and Downloads */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: FAQs Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 md:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-10 h-10 rounded-xl bg-[#800020]/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-[#800020]" />
              </div>
              <h3 className="text-2xl font-black text-[#1B365D] tracking-tight">Frequently Asked Queries</h3>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqsList.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`} 
                  className="bg-white rounded-2xl border border-gray-100/80 px-6 transition-all duration-300 hover:border-[#D4AF37]/50 shadow-sm"
                >
                  <AccordionTrigger className="text-left font-bold text-[#1B365D] hover:no-underline text-base py-5 tracking-tight">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 font-medium leading-relaxed pb-5 text-sm border-t border-gray-50/50 pt-3">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* Right: Downloads Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 md:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.03)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#1B365D]/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#1B365D]" />
                </div>
                <h3 className="text-2xl font-black text-[#1B365D] tracking-tight">Administrative Files</h3>
              </div>

              <div className="space-y-4">
                {downloadsList.map((download, index) => (
                  <Link
                    key={index}
                    href={`/documents/${download.slug}`}
                    target="_blank"
                    className="block w-full"
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center justify-between p-4.5 bg-white border border-gray-100 rounded-2xl hover:border-[#D4AF37]/45 hover:shadow-md transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center shadow-inner group-hover:bg-[#800020]/10 transition-colors">
                          <FileText className="w-5 h-5 text-[#D4AF37] group-hover:text-[#800020] transition-colors" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-[#1B365D] text-sm leading-snug tracking-tight">{download.title}</h4>
                          <p className="text-xs font-semibold text-gray-500 mt-1">{download.type} • {download.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl text-[#800020] hover:bg-[#800020]/10 border border-transparent hover:border-[#800020]/25 transition-all">
                        <Download className="w-4.5 h-4.5" />
                      </Button>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/documents/brochure" target="_blank" className="block w-full">
              <Button className="w-full mt-8 bg-[#1B365D] hover:bg-[#2A4A7F] text-white py-6 rounded-full font-bold shadow-lg shadow-[#1B365D]/25 transition-all duration-300">
                View Document Archive <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Placement Cell Interactive Modal */}
      <AnimatePresence>
        {showPlacementModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPlacementModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-[#D4AF37]/25 flex flex-col md:flex-row"
            >
              {/* Left Column: Hiring Stats & Partners */}
              <div className="md:w-5/12 bg-gradient-to-br from-[#1B365D] via-[#102340] to-[#800020] text-white p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest block mb-2">Institutional Pride</span>
                  <h4 className="text-2xl font-black tracking-tight mb-6">Placement &amp; Careers Cell</h4>
                  
                  {/* Hiring Stats */}
                  <div className="space-y-4 mb-8">
                    <div>
                      <span className="text-white/60 text-[10px] font-bold block">PLACEMENT RATE</span>
                      <span className="text-2xl font-extrabold text-[#D4AF37]">92% Verified</span>
                    </div>
                    <div>
                      <span className="text-white/60 text-[10px] font-bold block">AVG PACKAGE</span>
                      <span className="text-2xl font-extrabold text-[#D4AF37]">4.2 LPA</span>
                    </div>
                    <div>
                      <span className="text-white/60 text-[10px] font-bold block">MAX PACKAGE</span>
                      <span className="text-2xl font-extrabold text-[#D4AF37]">8.5 LPA</span>
                    </div>
                  </div>
                </div>

                {/* Recruiting Partners */}
                <div>
                  <span className="text-white/60 text-[9px] font-bold tracking-widest uppercase block mb-3">Hiring Partners</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[9px] font-black tracking-wider uppercase border border-white/10">TCS</span>
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[9px] font-black tracking-wider uppercase border border-white/10">Wipro</span>
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[9px] font-black tracking-wider uppercase border border-white/10">ICICI Bank</span>
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[9px] font-black tracking-wider uppercase border border-white/10">L&amp;T</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Registration Form */}
              <div className="md:w-7/12 p-8 relative">
                {/* Close Button */}
                <button
                  onClick={() => setShowPlacementModal(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-[#800020] bg-gray-50 hover:bg-gray-100 p-2 rounded-full border border-gray-100 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mb-6 animate-bounce">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h5 className="text-xl font-extrabold text-[#1B365D] tracking-tight">Successfully Registered!</h5>
                    <p className="text-gray-500 text-xs font-semibold max-w-xs mx-auto mt-3">
                      Your career profile is submitted. The placement officer will review and email you mock schedule dates.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div>
                      <h4 className="text-lg font-black text-[#1B365D] tracking-tight">Register for 2026 Campus Drive</h4>
                      <p className="text-gray-400 text-[11px] font-medium mt-1">Submit your details to receive invite codes.</p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      <div>
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Priyanshi Mehta"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-150 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none text-xs font-semibold text-gray-700 bg-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider block mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. priyanshi@gmail.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-150 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none text-xs font-semibold text-gray-700 bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider block mb-1">Active Stream</label>
                          <select
                            value={formData.course}
                            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-150 focus:border-[#D4AF37] outline-none text-xs font-semibold text-gray-700 bg-white"
                          >
                            <option>B.Com</option>
                            <option>M.Com</option>
                            <option>B.A.</option>
                            <option>M.A.</option>
                            <option>Vocational</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider block mb-1">Passing Year</label>
                          <select
                            value={formData.year}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-150 focus:border-[#D4AF37] outline-none text-xs font-semibold text-gray-700 bg-white"
                          >
                            <option>2026</option>
                            <option>2027</option>
                            <option>Already Passed</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full mt-4 bg-[#800020] hover:bg-[#A02030] text-white py-5 rounded-full font-bold shadow-lg shadow-[#800020]/20 transition-all duration-300">
                      Submit Student Profile
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
