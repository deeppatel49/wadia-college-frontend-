'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, BookOpen, Clock, ChevronRight, Award, Sparkles, Star, Lightbulb, Compass, Target, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const DEFAULT_ACADEMIC_PROGRAMS = [
  {
    faculty: 'Faculty of Commerce',
    college: 'N.K. Jhota College of Commerce & Arts',
    programs: [
      { name: 'Bachelor of Commerce (B.Com)', duration: '3 Years', level: 'Undergraduate', slug: 'bcom' },
      { name: 'Master of Commerce (M.Com)', duration: '2 Years', level: 'Postgraduate', slug: 'mcom' },
      { name: 'B.Com with Computer Applications', duration: '3 Years', level: 'Undergraduate', slug: 'bcom-ca' },
    ],
    color: 'from-[#800020] via-[#A02030] to-[#800020]',
    badgeColor: 'border-[#D4AF37] text-[#D4AF37]',
  },
  {
    faculty: 'Faculty of Arts',
    college: "Z.F. Wadia Women's College",
    programs: [
      { name: 'Bachelor of Arts (B.A)', duration: '3 Years', level: 'Undergraduate', slug: 'ba' },
      { name: 'Master of Arts (M.A) - English', duration: '2 Years', level: 'Postgraduate', slug: 'ma-english' },
    ],
    color: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
    badgeColor: 'border-blue-400 text-blue-300',
  },
];

const DEFAULT_VOCATIONAL_PROGRAMS = [
  {
    title: 'Fashion Designing Studio',
    description: 'Learn garment construction, design principles, and textile science.',
    icon: '👗',
    color: 'border-pink-500/25 bg-pink-500/5 hover:border-pink-500/50',
    tag: 'Creative Arts',
  },
  {
    title: 'Beauty Culture & Cosmetology',
    description: 'Professional certification in cosmetology, skincare, and hair design.',
    icon: '💄',
    color: 'border-rose-500/25 bg-rose-500/5 hover:border-rose-500/50',
    tag: 'Wellness',
  },
  {
    title: 'Computer Lab',
    description: 'Digital tools, office suites, and computer basics for modern careers.',
    icon: '💻',
    color: 'border-cyan-500/25 bg-cyan-500/5 hover:border-cyan-500/50',
    tag: 'Technology',
  },
];

const nepData = [
  { title: 'Multidisciplinary System', description: 'Blend arts, commerce, and vocational fields seamlessly.', icon: Compass },
  { title: 'Choice Based Credits (CBCS)', description: 'Earn credits dynamically across customizable courses.', icon: Lightbulb },
  { title: 'Vocational Alignment', description: 'Practical skills embedded directly within courses.', icon: Target },
  { title: 'Exit & Entry Options', description: 'Flexible entry and exits with certs, diplomas, or degrees.', icon: Award },
];

export function AcademicsSection() {
  const [academicPrograms, setAcademicPrograms] = useState(DEFAULT_ACADEMIC_PROGRAMS);
  const [vocationalPrograms, setVocationalPrograms] = useState(DEFAULT_VOCATIONAL_PROGRAMS);
  const [adhocFaculty, setAdhocFaculty] = useState<any[]>([]);
  const [visitingFaculty, setVisitingFaculty] = useState<any[]>([]);
  const [isAdhocOpen, setIsAdhocOpen] = useState(false);
  const [isVisitingOpen, setIsVisitingOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<any | null>(null);
  const [selectedVocational, setSelectedVocational] = useState<any | null>(null);

  useEffect(() => {
    // Fetch academics
    fetch('/api/programs')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.programs && data.programs.length > 0) {
          const grouped = data.programs.reduce((acc: any[], current: any) => {
            let group = acc.find(g => g.faculty === current.faculty);
            if (!group) {
              group = {
                faculty: current.faculty,
                college: current.college,
                programs: [],
                color: current.color || 'from-[#800020] via-[#A02030] to-[#800020]',
                badgeColor: current.faculty.toLowerCase().includes('commerce') 
                  ? 'border-[#D4AF37] text-[#D4AF37]' 
                  : 'border-blue-400 text-blue-300'
              };
              acc.push(group);
            }
            group.programs.push({
              name: current.name,
              duration: current.duration,
              level: current.level,
              slug: current.id
            });
            return acc;
          }, []);
          setAcademicPrograms(grouped);
        }
      })
      .catch(err => console.error("Academics fetch error:", err));

    // Fetch courses
    fetch('/api/courses')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.courses && data.courses.length > 0) {
          const borderColors = [
            'border-pink-500/25 bg-pink-500/5 hover:border-pink-500/50',
            'border-rose-500/25 bg-rose-500/5 hover:border-rose-500/50',
            'border-cyan-500/25 bg-cyan-500/5 hover:border-cyan-500/50'
          ];
          const formatted = data.courses.map((c: any, index: number) => ({
            title: c.title,
            description: c.description,
            icon: c.icon,
            color: borderColors[index % borderColors.length],
            tag: c.features || 'Vocational'
          }));
          setVocationalPrograms(formatted);
        }
      })
      .catch(err => console.error("Courses fetch error:", err));

    // Fetch all faculty members for adhoc and visiting
    fetch('/api/faculty')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items) {
          const adhoc = data.items.filter((item: any) => item.type === 'adhoc');
          const visiting = data.items.filter((item: any) => item.type === 'visiting');
          setAdhocFaculty(adhoc);
          setVisitingFaculty(visiting);
        }
      })
      .catch(err => console.error("Faculty fetch error:", err));
  }, []);

  return (
    <section id="academics" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Academics</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1B365D] mt-3 mb-6 tracking-tight">
            Academic Excellence &amp; Pathways
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4 mb-6 text-[#1B365D]">
            <span className="text-xs font-semibold text-[#D4AF37]">[</span>
            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-semibold text-[#D4AF37]">]</span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Explore our state-of-the-art undergraduate, postgraduate, and specialized vocational programs structured under modern NEP guidelines.
          </p>
        </motion.div>

        {/* Academic Bento Grid (Commerce & Arts) */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          {academicPrograms.map((faculty, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, type: "spring", stiffness: 80 }}
              className="lg:col-span-6"
            >
              <Card className="h-full overflow-hidden border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.06)] rounded-3xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col group">
                {/* Header Gradient Panel */}
                <div className={`bg-gradient-to-r ${faculty.color} p-8 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
                      <GraduationCap className="w-7 h-7 text-[#D4AF37]" />
                    </div>
                    <div>
                      <div className={`inline-block px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider mb-2 ${faculty.badgeColor}`}>
                        {index === 0 ? 'Accredited Unit' : 'Premier Division'}
                      </div>
                      <h3 className="text-2xl font-black tracking-tight">{faculty.faculty}</h3>
                      <p className="text-white/80 text-xs mt-1 font-semibold">{faculty.college}</p>
                    </div>
                  </div>
                </div>

                {/* Programs List */}
                <CardContent className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {faculty.programs.map((program, pIndex) => (
                      <Link
                        key={pIndex}
                        href={`/programs/${program.slug}`}
                        target="_blank"
                        className="block w-full cursor-pointer"
                      >
                        <motion.div
                          whileHover={{ x: 6 }}
                          className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100/50 hover:bg-white hover:border-[#D4AF37]/40 hover:shadow-md transition-all duration-300"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-sm">
                              <BookOpen className="w-4 h-4 text-[#800020]" />
                            </div>
                            <div>
                              <h4 className="font-bold text-[#1B365D] text-sm md:text-base leading-snug">{program.name}</h4>
                              <div className="flex items-center gap-4 text-xs text-gray-500 mt-1 font-semibold">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-gray-400" /> {program.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Award className="w-3.5 h-3.5 text-gray-400" /> {program.level}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#D4AF37] transition-colors" />
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={index === 0 ? '/programs/commerce' : '/programs/arts'}
                    target="_blank"
                    className="block w-full"
                  >
                    <Button className="w-full mt-8 bg-gradient-to-r from-[#1B365D] to-[#800020] hover:from-[#2A4A7F] hover:to-[#A02030] text-white py-6 rounded-full font-bold shadow-lg transition-all duration-300">
                      Explore Admissions Info
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Vocational & Skill Development Showcase */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-black text-[#1B365D] mb-3">Vocational Training &amp; Careers</h3>
            <p className="text-gray-500 font-medium">Equipping students with industry-ready certifications and skills</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vocationalPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedVocational(program)}
                className={`rounded-3xl p-6 border shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-300 ${program.color} flex flex-col justify-between group cursor-pointer`}
              >
                <div>
                  <div className="text-4xl mb-5 transform group-hover:scale-110 transition-transform duration-300">{program.icon}</div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white border border-gray-100 text-[#800020] text-[10px] font-black uppercase tracking-wider mb-3">
                    {program.tag}
                  </span>
                  <h4 className="font-extrabold text-[#1B365D] text-lg mb-2">{program.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{program.description}</p>
                </div>
                <div className="flex items-center gap-1 text-[#800020] text-xs font-bold uppercase tracking-wider">
                  <span>Learn details</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ad-hoc & Visiting Faculty Dynamic Section */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Distinguished Educators</span>
            <h3 className="text-3xl md:text-4xl font-black text-[#1B365D] mt-3 mb-4">Ad-hoc &amp; Visiting Faculty</h3>
            <p className="text-gray-500 max-w-2xl mx-auto font-medium text-sm">
              Connecting students with specialized academic researchers and industry practitioners from diverse fields. Click to explore profiles.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Ad-hoc Faculty Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              {/* Clickable Header */}
              <div 
                onClick={() => setIsAdhocOpen(!isAdhocOpen)}
                className="flex justify-between items-center cursor-pointer select-none pb-4 border-b border-gray-200/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#800020]/10 flex items-center justify-center animate-pulse">
                    <GraduationCap className="w-6 h-6 text-[#800020]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-[#1B365D]">Ad-hoc Faculty</h4>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">Appointees supporting key departmental subjects</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-[#800020]/10 text-[#800020] border border-[#800020]/15 rounded-full text-[10px] font-black uppercase tracking-wider">
                    {adhocFaculty.length} Appointees
                  </span>
                  <motion.div
                    animate={{ rotate: isAdhocOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </motion.div>
                </div>
              </div>

              {/* Collapsible Content */}
              <AnimatePresence>
                {isAdhocOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {adhocFaculty.length > 0 ? (
                      <div className="space-y-4">
                        {adhocFaculty.map((member, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ scale: 1.01 }}
                            onClick={() => setSelectedFaculty(member)}
                            className="bg-white border border-gray-100 p-4 rounded-2xl flex gap-4 items-center shadow-sm hover:border-[#800020]/25 transition-all duration-300 cursor-pointer hover:shadow-md"
                          >
                            <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-gray-150 flex-shrink-0">
                              <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="px-2 py-0.5 bg-gray-50 text-[#800020] border border-gray-100 rounded text-[9px] font-black uppercase tracking-wider block w-fit mb-1">{member.designation}</span>
                              <h5 className="font-extrabold text-sm text-[#1B365D] truncate">{member.name}</h5>
                              <p className="text-[10px] text-gray-500 font-semibold truncate">Credentials: {member.education}</p>
                              <p className="text-[10px] text-gray-500 font-semibold truncate">Teaching: {member.teaching}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-xs font-semibold text-gray-400">
                        No ad-hoc faculty records loaded in database.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Visiting Faculty Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              {/* Clickable Header */}
              <div 
                onClick={() => setIsVisitingOpen(!isVisitingOpen)}
                className="flex justify-between items-center cursor-pointer select-none pb-4 border-b border-gray-200/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center animate-pulse">
                    <GraduationCap className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-[#1B365D]">Visiting Faculty</h4>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">Industry professionals and guest lecturers</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/15 rounded-full text-[10px] font-black uppercase tracking-wider">
                    {visitingFaculty.length} Experts
                  </span>
                  <motion.div
                    animate={{ rotate: isVisitingOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </motion.div>
                </div>
              </div>

              {/* Collapsible Content */}
              <AnimatePresence>
                {isVisitingOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {visitingFaculty.length > 0 ? (
                      <div className="grid sm:grid-cols-2 gap-4">
                        {visitingFaculty.map((member, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ y: -4 }}
                            onClick={() => setSelectedFaculty(member)}
                            className="bg-white border border-gray-100 p-4 rounded-2xl flex gap-3.5 items-center shadow-sm hover:border-[#D4AF37]/45 transition-all duration-300 cursor-pointer hover:shadow-md"
                          >
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-150 flex-shrink-0">
                              <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="px-2 py-0.5 bg-gray-50 text-[#D4AF37] border border-gray-100 rounded text-[9px] font-black uppercase tracking-wider block w-fit mb-1">{member.designation}</span>
                              <h5 className="font-extrabold text-xs text-[#1B365D] truncate">{member.name}</h5>
                              <p className="text-[9px] text-gray-500 font-semibold truncate leading-none mb-1">{member.education}</p>
                              <p className="text-[9px] text-gray-400 font-semibold truncate leading-none">Exp: {member.experience}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-xs font-semibold text-gray-400">
                        No visiting faculty records loaded in database.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* NEP 2020 Interactive Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1B365D] via-[#2A1F3D] to-[#800020] rounded-3xl p-8 md:p-12 text-white border border-[#D4AF37]/25 relative overflow-hidden shadow-2xl"
        >
          {/* Shine effect */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-tr from-[#D4AF37]/10 to-transparent blur-2xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
            <div className="lg:w-1/2 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#D4AF37] mb-6">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                NEP 2020 COMPLIANT CAMPUS
              </span>
              <h3 className="text-3xl md:text-4xl font-black mb-4 tracking-tight leading-tight">
                National Education Policy (NEP) 2020
              </h3>
              <p className="text-white/80 mb-8 leading-relaxed font-medium">
                Our institution has fully implemented NEP 2020 guidelines, offering students a flexible, 
                multidisciplinary education system that prepares them for the challenges of the 21st century.
              </p>
              <Button className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#1B365D] font-extrabold px-8 py-6 rounded-full shadow-lg shadow-[#D4AF37]/20 transition-all duration-300">
                Learn About NEP Implementation
              </Button>
            </div>
            
            <div className="lg:w-1/2 grid sm:grid-cols-2 gap-4 w-full">
              {nepData.map((item, index) => (
                <div key={index} className="bg-white/[0.04] backdrop-blur-md rounded-2xl p-5 border border-white/10 hover:border-[#D4AF37]/50 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h4 className="font-extrabold text-[#D4AF37] mb-1.5 text-sm md:text-base">{item.title}</h4>
                  <p className="text-white/70 text-xs leading-normal">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Faculty Profile Modal Overlay */}
      <AnimatePresence>
        {selectedFaculty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm cursor-pointer"
            onClick={() => setSelectedFaculty(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl overflow-y-auto max-h-[90vh] cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedFaculty(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center mt-2">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-gray-150 shadow-md bg-gray-50 mb-4">
                  <img src={selectedFaculty.avatar} alt={selectedFaculty.name} className="w-full h-full object-cover" />
                </div>

                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mb-2 ${
                  selectedFaculty.type === 'adhoc' ? 'bg-[#800020]/10 text-[#800020]' : 'bg-[#D4AF37]/10 text-[#D4AF37]'
                }`}>
                  {selectedFaculty.type === 'adhoc' ? 'Ad-hoc Faculty' : 'Visiting Faculty'}
                </span>

                <h4 className="text-xl font-black text-[#1B365D]">{selectedFaculty.name}</h4>
                <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">{selectedFaculty.designation}</p>

                <div className="w-full mt-6 space-y-3.5 text-left border-t border-b border-gray-100 py-6">
                  <div className="grid grid-cols-12 gap-2 text-xs">
                    <span className="col-span-4 font-extrabold text-gray-400 uppercase tracking-wider">Education:</span>
                    <span className="col-span-8 font-semibold text-gray-700">{selectedFaculty.education}</span>
                  </div>
                  <div className="grid grid-cols-12 gap-2 text-xs">
                    <span className="col-span-4 font-extrabold text-gray-400 uppercase tracking-wider">Teaching:</span>
                    <span className="col-span-8 font-semibold text-gray-700">{selectedFaculty.teaching}</span>
                  </div>
                  <div className="grid grid-cols-12 gap-2 text-xs">
                    <span className="col-span-4 font-extrabold text-gray-400 uppercase tracking-wider">Experience:</span>
                    <span className="col-span-8 font-semibold text-gray-700">{selectedFaculty.experience}</span>
                  </div>
                </div>

                <div className="w-full mt-6 text-left">
                  <h5 className="text-xs font-extrabold text-[#1B365D] uppercase tracking-wider mb-2">Professional Bio</h5>
                  <p className="text-xs font-semibold text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {selectedFaculty.bio ? selectedFaculty.bio : `${selectedFaculty.name} serves as a ${selectedFaculty.designation} at the institution. With a strong educational background of ${selectedFaculty.education}, ${selectedFaculty.name} has dedicated years to mentoring students, specializing in teaching ${selectedFaculty.teaching} with an impressive track record of ${selectedFaculty.experience}.`}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vocational Program Modal Overlay */}
      <AnimatePresence>
        {selectedVocational && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm cursor-pointer"
            onClick={() => setSelectedVocational(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl overflow-y-auto max-h-[90vh] cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedVocational(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center mt-2">
                <div className="text-5xl mb-4 bg-gray-50 w-20 h-20 rounded-2xl flex items-center justify-center shadow-inner">
                  {selectedVocational.icon}
                </div>

                <span className="px-3 py-1 bg-[#800020]/10 text-[#800020] border border-[#800020]/15 rounded-full text-[10px] font-black uppercase tracking-wider mb-2">
                  {selectedVocational.tag}
                </span>

                <h4 className="text-2xl font-black text-[#1B365D]">{selectedVocational.title}</h4>
                <p className="text-xs font-semibold text-gray-500 mt-2 max-w-sm">{selectedVocational.description}</p>

                <div className="w-full mt-6 text-left border-t border-gray-100 pt-6">
                  <h5 className="text-xs font-extrabold text-[#1B365D] uppercase tracking-wider mb-2">Curriculum Overview</h5>
                  <p className="text-xs font-semibold text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 mb-4">
                    A comprehensive certification program designed to transition students into career paths within the industry. It covers practical labs, projects, and industrial alignment.
                  </p>

                  <h5 className="text-xs font-extrabold text-[#1B365D] uppercase tracking-wider mb-2">Key Career Opportunities</h5>
                  <div className="flex flex-wrap gap-2">
                    {["Specialist Practitioner", "Private Entrepreneur", "Consultant", "Corporate Professional"].map((job, jIdx) => (
                      <span key={jIdx} className="px-3 py-1 bg-white border border-gray-200 text-gray-600 rounded-full text-[10px] font-bold">
                        {job}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
