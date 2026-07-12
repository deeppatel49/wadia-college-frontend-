'use client';

import { useParams } from 'next/navigation';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import { SubpageHero } from '@/components/college/SubpageHero';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Users, Clock, Award, Star, Mail, Phone, BookOpen, GraduationCap, ArrowLeft, MapPin, Briefcase, Target, Calendar, Heart, Shield, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const streamData: Record<string, {
  title: string;
  icon: string;
  tag: string;
  heroImage: string;
  accent: string;
  gradient: string;
  duration: string;
  overview: string;
  objectives: string[];
  curriculum: { semester: string; subjects: string[] }[];
  facilities: { title: string; desc: string }[];
  faculty: {
    name: string;
    designation: string;
    qualification: string;
    experience: string;
    specialization: string;
    image: string;
    email: string;
    phone: string;
    achievements: string[];
  }[];
}> = {
  'fashion-designing': {
    title: 'Fashion Designing Studio',
    icon: '👗',
    tag: 'Creative Arts',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=80',
    accent: '#E91E63',
    gradient: 'from-pink-500 to-rose-600',
    duration: '1 Year Certificate Program',
    overview: 'Our Fashion Designing Studio offers a comprehensive program that combines traditional craftsmanship with modern design technology. Students gain hands-on experience in pattern making, draping, textile science, and computer-aided design, preparing them for careers in the dynamic fashion industry.',
    objectives: [
      'Develop foundational skills in garment construction and pattern making',
      'Master draping techniques, fabric selection, and textile analysis',
      'Learn computer-aided fashion design (CAD) and digital illustration',
      'Build a professional portfolio for industry placement',
      'Understand fashion merchandising, retail management, and entrepreneurship',
    ],
    curriculum: [
      { semester: 'Semester 1', subjects: ['Elements of Fashion Design', 'Textile Science & Fabric Analysis', 'Pattern Making Fundamentals', 'Fashion Illustration & Sketching', 'Sewing Lab Practical'] },
      { semester: 'Semester 2', subjects: ['Advanced Draping Techniques', 'CAD for Fashion (CorelDRAW/Illustrator)', 'Garment Construction Projects', 'Fashion Merchandising & Retail', 'Portfolio Development & Exhibition'] },
    ],
    facilities: [
      { title: 'Professional Sewing Lab', desc: 'Equipped with 30+ industrial sewing machines, overlock machines, and pressing equipment.' },
      { title: 'Design Studio', desc: 'Dedicated studio space with cutting tables, dress forms, and fabric storage.' },
      { title: 'Digital Design Lab', desc: 'Computers with CorelDRAW, Adobe Illustrator, and CLO 3D software licenses.' },
      { title: 'Fabric Library', desc: 'Extensive collection of textile swatches, trims, and embellishments for reference.' },
    ],
    faculty: [
      {
        name: 'Prof. Meena R. Desai',
        designation: 'Head of Fashion Designing Department',
        qualification: 'M.Sc. in Textile & Clothing, SNDT University | B.Des Fashion Design, NIFT Gandhinagar',
        experience: '14 Years',
        specialization: 'Pattern Making, Draping & Textile Science',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        email: 'meena.desai@wadia.edu',
        phone: '+91 98250 XXXXX',
        achievements: [
          'Published 8 research papers on traditional Gujarati textile craft preservation',
          'Organized 12 annual fashion shows with 200+ student collections',
          'Trained 500+ students with 85% industry placement rate',
          'Awarded "Best Vocational Educator" by Gujarat Skill Development Mission 2023',
        ],
      },
      {
        name: 'Ms. Priya K. Shah',
        designation: 'Assistant Professor — Garment Construction',
        qualification: 'M.A. Fashion Technology, MSU Baroda | Diploma in Apparel Production, ATDC',
        experience: '8 Years',
        specialization: 'Garment Construction, CAD & Digital Illustration',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        email: 'priya.shah@wadia.edu',
        phone: '+91 99250 XXXXX',
        achievements: [
          'Expert in CLO 3D virtual garment simulation technology',
          'Mentored students who won Gujarat State Fashion Design Competition',
          'Industry collaboration with Raymond Ltd and Arvind Mills',
        ],
      },
    ],
  },
  'beauty-cosmetology': {
    title: 'Beauty Culture & Cosmetology',
    icon: '💄',
    tag: 'Wellness',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80',
    accent: '#9C27B0',
    gradient: 'from-purple-500 to-violet-600',
    duration: '1 Year Certificate Program',
    overview: 'Our Beauty Culture and Cosmetology program provides professional training in skincare science, advanced hair styling, makeup artistry, and salon business management. Students learn from certified cosmetologists and gain hands-on experience in our state-of-the-art beauty lab.',
    objectives: [
      'Master skincare analysis, treatments, and facial therapy techniques',
      'Develop advanced hair cutting, coloring, and styling skills',
      'Learn professional makeup artistry for bridal, editorial, and theatrical applications',
      'Understand salon management, client consultation, and hygiene protocols',
      'Prepare for industry certifications and self-employment opportunities',
    ],
    curriculum: [
      { semester: 'Semester 1', subjects: ['Skin Biology & Facial Treatments', 'Hair Care Fundamentals & Basic Cuts', 'Manicure, Pedicure & Nail Art', 'Hygiene, Sanitation & Safety', 'Client Communication Skills'] },
      { semester: 'Semester 2', subjects: ['Advanced Hair Coloring & Styling', 'Bridal & Party Makeup Artistry', 'Aromatherapy & Spa Treatments', 'Salon Business Management', 'Portfolio Building & Certification Prep'] },
    ],
    facilities: [
      { title: 'Beauty Training Lab', desc: 'Fully equipped salon-style lab with professional chairs, mirrors, and lighting.' },
      { title: 'Skincare Station', desc: 'Dedicated area with facial steamers, magnifying lamps, and treatment beds.' },
      { title: 'Makeup Studio', desc: 'Professional vanity stations with studio-grade lighting for practice sessions.' },
      { title: 'Product Library', desc: 'Industry-standard products from L\'Oréal, VLCC, and Shahnaz Husain for training.' },
    ],
    faculty: [
      {
        name: 'Dr. Nisha J. Patel',
        designation: 'Head of Cosmetology Department',
        qualification: 'Ph.D. in Cosmetic Science, Gujarat University | CIDESCO International Diploma',
        experience: '16 Years',
        specialization: 'Dermatology, Skincare Science & Spa Therapy',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80',
        email: 'nisha.patel@wadia.edu',
        phone: '+91 98240 XXXXX',
        achievements: [
          'CIDESCO internationally certified beauty therapist',
          'Published research on Ayurvedic skincare integration in modern cosmetology',
          'Guest lecturer at VLCC Institute and Lakme Academy',
          'Trained 800+ graduates, many running successful salons in Surat',
        ],
      },
      {
        name: 'Ms. Fatima A. Khan',
        designation: 'Senior Instructor — Hair & Makeup',
        qualification: 'Advanced Diploma in Hair Design, Pivot Point International | B.Sc. Chemistry',
        experience: '10 Years',
        specialization: 'Advanced Hair Styling, Bridal Makeup & Color Theory',
        image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80',
        email: 'fatima.khan@wadia.edu',
        phone: '+91 97260 XXXXX',
        achievements: [
          'Trained at Pivot Point International Academy, Chicago',
          'Official makeup artist for Gujarat State Beauty Pageant 2022-2024',
          'Specialist in South-Asian bridal and editorial looks',
        ],
      },
    ],
  },
  'computer-lab': {
    title: 'Computer Lab & IT Skills',
    icon: '💻',
    tag: 'Technology',
    heroImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=80',
    accent: '#00BCD4',
    gradient: 'from-cyan-500 to-teal-600',
    duration: '6 Months Certificate Program',
    overview: 'Our Computer Lab and IT Skills program equips students with essential digital literacy, office productivity, and foundational programming skills. Designed for students of all backgrounds, this program ensures graduates are confident with modern computing tools needed in any career path.',
    objectives: [
      'Master Microsoft Office Suite (Word, Excel, PowerPoint) for professional use',
      'Learn financial accounting software including Tally ERP 9/Prime',
      'Develop basic web development skills (HTML, CSS fundamentals)',
      'Understand internet technologies, email management, and cyber security basics',
      'Build speed and accuracy in data entry and typing for competitive examinations',
    ],
    curriculum: [
      { semester: 'Module 1 (3 Months)', subjects: ['Computer Fundamentals & OS', 'MS Word & Document Processing', 'MS Excel & Data Analysis', 'MS PowerPoint Presentations', 'Internet & Email Management'] },
      { semester: 'Module 2 (3 Months)', subjects: ['Tally ERP 9 / Tally Prime', 'Basic Web Development (HTML/CSS)', 'Data Entry & Speed Typing', 'Cyber Security Awareness', 'Project Work & Certification'] },
    ],
    facilities: [
      { title: 'Air-Conditioned Computer Lab', desc: '50+ workstations with latest hardware, high-speed LAN, and dedicated internet.' },
      { title: 'Software Library', desc: 'Licensed copies of MS Office, Tally ERP, Visual Studio Code, and more.' },
      { title: 'Smart Classroom', desc: 'Interactive projectors and digital whiteboards for immersive lectures.' },
      { title: 'Practice Lab', desc: 'Open-access computers for self-study and practice beyond class hours.' },
    ],
    faculty: [
      {
        name: 'Prof. Suresh M. Joshi',
        designation: 'Head of Computer Science Department',
        qualification: 'M.C.A., Gujarat University | M.Sc. IT, VNSGU Surat | UGC NET Qualified',
        experience: '18 Years',
        specialization: 'Database Management, ERP Systems & Networking',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
        email: 'suresh.joshi@wadia.edu',
        phone: '+91 98250 XXXXX',
        achievements: [
          'UGC NET qualified with 18 years of teaching excellence',
          'Authored textbook "Computer Fundamentals for Commerce Students"',
          'Implemented smart lab infrastructure upgrade for Vidyamandir Society',
          'Trained 2000+ students in Tally ERP with 90%+ certification pass rate',
        ],
      },
      {
        name: 'Ms. Ruchi D. Trivedi',
        designation: 'Instructor — Office Applications & Web',
        qualification: 'B.C.A., VNSGU Surat | Diploma in Web Development | Google Certified Educator',
        experience: '6 Years',
        specialization: 'Office Productivity, Web Technologies & Digital Marketing',
        image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80',
        email: 'ruchi.trivedi@wadia.edu',
        phone: '+91 97120 XXXXX',
        achievements: [
          'Google Certified Educator Level 2',
          'Developed custom typing practice software used across 3 campuses',
          'Conducted 50+ workshops on digital literacy for rural students',
        ],
      },
    ],
  },
};

export default function VocationalDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = streamData[slug];

  if (!data) {
    return (
      <main className="min-h-screen flex flex-col bg-white">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-black text-[#1B365D] mb-4">Program Not Found</h2>
            <p className="text-gray-500 mb-8">The vocational stream you are looking for does not exist.</p>
            <Link href="/vocational">
              <Button className="bg-[#800020] text-white font-bold px-8 py-4 rounded-full">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Vocational
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <SubpageHero
        title={data.title}
        category={data.tag}
        description={data.duration}
        backgroundImage={data.heroImage}
      />

      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-12">
            <Link href="/vocational" className="text-[#800020] font-bold hover:underline flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Vocational
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-300" />
            <span className="text-gray-500 font-semibold">{data.title}</span>
          </div>

          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">{data.icon}</span>
              <div>
                <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-1">Program Overview</span>
                <h2 className="text-3xl font-black text-[#1B365D] tracking-tight">{data.title}</h2>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed text-base font-medium max-w-4xl">{data.overview}</p>
          </motion.div>

          {/* Objectives & Curriculum */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="h-full border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
                <div className={`bg-gradient-to-r ${data.gradient} p-6 text-white`}>
                  <div className="flex items-center gap-3">
                    <Target className="w-6 h-6 text-white/80" />
                    <h3 className="text-xl font-black">Learning Objectives</h3>
                  </div>
                </div>
                <CardContent className="p-7">
                  <ul className="space-y-4">
                    {data.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#800020]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[10px] font-black text-[#800020]">{idx + 1}</span>
                        </div>
                        <p className="text-gray-600 text-sm font-medium leading-relaxed">{obj}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="h-full border border-gray-100 shadow-xl rounded-3xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#1B365D] to-[#2A4A7F] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-[#D4AF37]" />
                    <h3 className="text-xl font-black">Curriculum Structure</h3>
                  </div>
                </div>
                <CardContent className="p-7 space-y-6">
                  {data.curriculum.map((sem, idx) => (
                    <div key={idx}>
                      <h4 className="font-extrabold text-[#1B365D] text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#D4AF37]" /> {sem.semester}
                      </h4>
                      <div className="space-y-2 pl-6 border-l-2 border-[#D4AF37]/30">
                        {sem.subjects.map((sub, sIdx) => (
                          <p key={sIdx} className="text-gray-600 text-sm font-medium flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#800020]" /> {sub}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Facilities */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="text-center mb-12">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Infrastructure</span>
              <h3 className="text-3xl font-black text-[#1B365D] mt-3 tracking-tight">Studio Facilities</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.facilities.map((fac, idx) => (
                <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#1B365D]/10 flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-[#1B365D]" />
                  </div>
                  <h4 className="font-extrabold text-[#1B365D] text-sm mb-2">{fac.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed font-medium">{fac.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ========== FACULTY SECTION ========== */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-center mb-16">
              <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Meet Our Experts</span>
              <h3 className="text-3xl md:text-4xl font-black text-[#1B365D] mt-3 tracking-tight">
                Faculty & Instructors
              </h3>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="h-[2px] w-8 bg-[#D4AF37]/40 rounded-full" />
                <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
                <div className="h-[2px] w-8 bg-[#D4AF37]/40 rounded-full" />
              </div>
              <p className="text-gray-500 font-medium max-w-xl mx-auto mt-4 text-sm">
                Our faculty brings decades of real-world experience and industry certifications to the classroom.
              </p>
            </div>

            <div className="space-y-10">
              {data.faculty.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                >
                  <Card className="overflow-hidden border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.06)] rounded-3xl hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] transition-all duration-500">
                    <div className="flex flex-col lg:flex-row">
                      {/* Faculty Image */}
                      <div className="lg:w-80 h-80 lg:h-auto relative overflow-hidden flex-shrink-0">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-transparent" />
                        
                        {/* Experience Badge */}
                        <div className="absolute bottom-4 left-4 lg:top-4 lg:left-4 lg:bottom-auto">
                          <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white bg-gradient-to-r ${data.gradient} shadow-lg`}>
                            {member.experience} Experience
                          </span>
                        </div>
                      </div>

                      {/* Faculty Details */}
                      <CardContent className="p-8 flex-1">
                        <div className="mb-6">
                          <h4 className="text-2xl font-black text-[#1B365D] mb-1">{member.name}</h4>
                          <p className="text-[#800020] font-bold text-sm mb-3">{member.designation}</p>
                          
                          <div className="grid sm:grid-cols-2 gap-3 mb-5">
                            <div className="flex items-start gap-2.5">
                              <GraduationCap className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                              <div>
                                <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Qualification</span>
                                <p className="text-gray-700 text-xs font-semibold leading-relaxed mt-0.5">{member.qualification}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <Sparkles className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                              <div>
                                <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Specialization</span>
                                <p className="text-gray-700 text-xs font-semibold leading-relaxed mt-0.5">{member.specialization}</p>
                              </div>
                            </div>
                          </div>

                          {/* Contact */}
                          <div className="flex flex-wrap items-center gap-4 mb-6">
                            <a href={`mailto:${member.email}`} className="flex items-center gap-1.5 text-xs text-gray-500 font-bold hover:text-[#800020] transition-colors">
                              <Mail className="w-3.5 h-3.5" /> {member.email}
                            </a>
                            <span className="flex items-center gap-1.5 text-xs text-gray-500 font-bold">
                              <Phone className="w-3.5 h-3.5" /> {member.phone}
                            </span>
                          </div>
                        </div>

                        {/* Achievements */}
                        <div>
                          <h5 className="text-xs font-black uppercase tracking-wider text-[#1B365D] mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#D4AF37]" /> Key Achievements
                          </h5>
                          <ul className="space-y-2.5">
                            {member.achievements.map((ach, aIdx) => (
                              <li key={aIdx} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 flex-shrink-0" />
                                <p className="text-gray-600 text-sm font-medium leading-relaxed">{ach}</p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 bg-gradient-to-r from-[#1B365D] via-[#2A1F3D] to-[#800020] rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden border border-[#D4AF37]/20"
          >
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-3 tracking-tight">Ready to Begin Your Journey?</h3>
              <p className="text-white/80 font-medium mb-8 max-w-xl mx-auto">
                Admissions are open for the current academic session. Join our {data.title} program and transform your passion into a profession.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="https://share.google/8muDWlzgmTTh6vbC9" target="_blank">
                  <Button className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#1B365D] font-extrabold px-8 py-6 rounded-full shadow-lg cursor-pointer">
                    Apply Now 2026-27
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold px-8 py-6 rounded-full cursor-pointer">
                    Contact Department
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
