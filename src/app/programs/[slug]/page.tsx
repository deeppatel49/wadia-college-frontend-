'use client';

import { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Award, GraduationCap, ChevronRight, Briefcase, Mail, CheckCircle2, ArrowLeft, ArrowRight, UserCheck, Star, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Program Data Mapping
const programData = {
  'bcom': {
    name: 'Bachelor of Commerce (B.Com)',
    level: 'Undergraduate',
    duration: '3 Years (6 Semesters)',
    facultyType: 'Faculty of Commerce',
    accentColor: '#800020', // Maroon
    hoverAccent: '#A02030',
    college: 'N.K. Jhota College of Commerce & Arts',
    overview: 'Equips students with comprehensive skills in accounting, finance, taxation, auditing, and corporate management, preparing them for premium careers in the business world.',
    curriculum: [
      { sem: 'Semester I & II', subjects: ['Financial Accounting', 'Business Economics', 'Business Communication', 'Environmental Studies'] },
      { sem: 'Semester III & IV', subjects: ['Corporate Accounting', 'Cost Accounting', 'Income Tax Law & Practice', 'Company Law'] },
      { sem: 'Semester V & VI', subjects: ['Management Accounting', 'Auditing', 'Financial Management', 'Indirect Taxes (GST)'] },
    ],
    careers: [
      { title: 'Chartered Accountant (CA)', demand: 95 },
      { title: 'Financial Analyst', demand: 88 },
      { title: 'Tax Consultant', demand: 85 },
      { title: 'Investment Banker', demand: 80 },
    ],
    faculty: [
      {
        name: 'Dr. Anjali Desai',
        designation: 'Head of Department & Professor',
        teaching: 'Financial Accounting, Auditing & Financial Reporting',
        experience: '22 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        education: 'Ph.D in Finance, M.Com (Gold Medalist)',
      },
      {
        name: 'Prof. Rajesh Mehta',
        designation: 'Assistant Professor',
        teaching: 'Business Economics & Strategic Management',
        experience: '14 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
        education: 'M.Phil in Economics, NET Qualified',
      },
    ],
  },
  'mcom': {
    name: 'Master of Commerce (M.Com)',
    level: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    facultyType: 'Faculty of Commerce',
    accentColor: '#800020',
    hoverAccent: '#A02030',
    college: 'N.K. Jhota College of Commerce & Arts',
    overview: 'An advanced postgraduate program designed for deep expertise in quantitative finance, strategic management, and corporate reporting.',
    curriculum: [
      { sem: 'Semester I & II', subjects: ['Strategic Management', 'Quantitative Finance', 'Business Environment', 'Managerial Economics'] },
      { sem: 'Semester III & IV', subjects: ['Advanced Financial Accounting', 'Research Methodology', 'Corporate Tax Planning', 'Dissertation'] },
    ],
    careers: [
      { title: 'Finance Controller', demand: 92 },
      { title: 'Business Consultant', demand: 89 },
      { title: 'Academic Researcher / Professor', demand: 85 },
      { title: 'Corporate Secretary', demand: 80 },
    ],
    faculty: [
      {
        name: 'Dr. Smita Patel',
        designation: 'Associate Professor',
        teaching: 'Quantitative Techniques & Financial Markets',
        experience: '18 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        education: 'Ph.D in Statistics, MBA in Finance',
      },
      {
        name: 'Dr. Vikram Shah',
        designation: 'Senior Professor',
        teaching: 'Advanced Corporate Tax & Accounting',
        experience: '25 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
        education: 'Ph.D in Commerce, Chartered Accountant (FCA)',
      },
    ],
  },
  'bcom-ca': {
    name: 'B.Com with Computer Applications',
    level: 'Undergraduate',
    duration: '3 Years (6 Semesters)',
    facultyType: 'Faculty of Commerce',
    accentColor: '#800020',
    hoverAccent: '#A02030',
    college: 'N.K. Jhota College of Commerce & Arts',
    overview: 'A unique blend of modern commerce principles with corporate database management systems, IT laws, and computerised accounting systems (Tally Prime & ERP).',
    curriculum: [
      { sem: 'Semester I & II', subjects: ['Computer Fundamentals', 'Office Automation', 'Financial Accounting', 'Programming in C'] },
      { sem: 'Semester III & IV', subjects: ['Database Management Systems', 'E-Commerce Applications', 'Corporate Accounting', 'Web Design (HTML/CSS/JS)'] },
      { sem: 'Semester V & VI', subjects: ['Computerised Accounting (Tally)', 'Management Information Systems', 'Cyber Law', 'Software Project'] },
    ],
    careers: [
      { title: 'Tally & ERP Administrator', demand: 94 },
      { title: 'E-Commerce Specialist', demand: 90 },
      { title: 'Database Analyst', demand: 86 },
      { title: 'Digital Business Manager', demand: 82 },
    ],
    faculty: [
      {
        name: 'Prof. Neha Shah',
        designation: 'Head of IT & Associate Professor',
        teaching: 'Database Management Systems & E-Commerce',
        experience: '16 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
        education: 'M.Tech in Computer Science, MCA',
      },
      {
        name: 'Prof. Keyur Patel',
        designation: 'Assistant Professor',
        teaching: 'Web Development & Computerised Accounting',
        experience: '10 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
        education: 'M.Sc in IT, Tally Certified Professional',
      },
    ],
  },
  'ba': {
    name: 'Bachelor of Arts (B.A)',
    level: 'Undergraduate',
    duration: '3 Years (6 Semesters)',
    facultyType: 'Faculty of Arts',
    accentColor: '#1B365D', // Navy
    hoverAccent: '#2A4A7F',
    college: "Z.F. Wadia Women's College",
    overview: 'Offers a rich curriculum in history, Sanskrit, language literature, and sociology, encouraging deep critical thinking, cultural appreciation, and philosophical study.',
    curriculum: [
      { sem: 'Semester I & II', subjects: ['History of Ancient India', 'Sanskrit Grammar & Literature', 'Introduction to Sociology', 'Foundation English'] },
      { sem: 'Semester III & IV', subjects: ['Medieval Indian History', 'Sanskrit Poetics', 'Indian Society & Culture', 'General Psychology'] },
      { sem: 'Semester V & VI', subjects: ['Modern Indian History & Politics', 'Sanskrit Drama', 'Social Philosophy & Ethics', 'Research Methodology'] },
    ],
    careers: [
      { title: 'Civil Services / Public Admin', demand: 90 },
      { title: 'Social Worker & NGO Manager', demand: 86 },
      { title: 'Museum & Heritage Curator', demand: 80 },
      { title: 'Cultural Relations Officer', demand: 78 },
    ],
    faculty: [
      {
        name: 'Dr. Devayani Singh',
        designation: 'Professor & Head of Humanities',
        teaching: 'Ancient Indian Culture, History & Sociology',
        experience: '20 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=400&q=80',
        education: 'Ph.D in Ancient Indian History, M.A. in Sociology',
      },
      {
        name: 'Dr. Rameshwar Jha',
        designation: 'Professor',
        teaching: 'Sanskrit Literature & Vedic Philosophy',
        experience: '24 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        education: 'Ph.D in Sanskrit Literature, Acharya (Sanskrit)',
      },
    ],
  },
  'ma-english': {
    name: 'Master of Arts (M.A) - English',
    level: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    facultyType: 'Faculty of Arts',
    accentColor: '#1B365D',
    hoverAccent: '#2A4A7F',
    college: "Z.F. Wadia Women's College",
    overview: 'An advanced exploration of English literature from the Elizabethan era to post-colonial and modern literary criticism, perfecting communication and literary analysis.',
    curriculum: [
      { sem: 'Semester I & II', subjects: ['Shakespearean Drama & Poetry', 'Victorian & Romantic Literature', 'Introduction to Linguistics', 'Literary Theory'] },
      { sem: 'Semester III & IV', subjects: ['Post-Colonial Literatures', 'American & Indian Writing in English', 'Modern Literary Criticism', 'Thesis/Research Seminar'] },
    ],
    careers: [
      { title: 'Content Writer & Editor', demand: 94 },
      { title: 'Public Relations Specialist', demand: 90 },
      { title: 'Language Instructor & Educator', demand: 88 },
      { title: 'Publishing Executive', demand: 82 },
    ],
    faculty: [
      {
        name: 'Dr. Sarah Williams',
        designation: 'Head of English Department & Professor',
        teaching: 'Shakespearean Drama & Literary Criticism',
        experience: '21 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
        education: 'Ph.D in English Literature, MA in Literature',
      },
      {
        name: 'Prof. Aarav Mehta',
        designation: 'Assistant Professor',
        teaching: 'Romantic Poetry & Modern Communication English',
        experience: '12 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        education: 'MA in English Literature, NET & SLET Certified',
      },
    ],
  },
  'commerce': {
    name: 'Faculty of Commerce Hub',
    level: 'Undergraduate & Postgraduate',
    duration: 'UG (3 Years) & PG (2 Years)',
    facultyType: 'N.K. Jhota College of Commerce & Arts',
    accentColor: '#800020',
    hoverAccent: '#A02030',
    college: 'N.K. Jhota College of Commerce & Arts',
    overview: 'Combining academic excellence with real-world financial skills. The Faculty of Commerce houses three premium programs (B.Com, M.Com, B.Com with Computer Applications) and a distinguished teaching faculty of industry veterans.',
    curriculum: [
      { sem: 'B.Com Program Modules', subjects: ['Financial Accounting', 'Corporate Accounting', 'Management Accounting', 'Income Tax Law', 'Auditing', 'Indirect Taxes (GST)'] },
      { sem: 'M.Com Program Modules', subjects: ['Strategic Management', 'Quantitative Finance', 'Managerial Economics', 'Corporate Tax Planning', 'Research Methodology'] },
      { sem: 'B.Com (Computer Applications)', subjects: ['Computer Fundamental Systems', 'Database Management', 'E-Commerce Applications', 'Web Development', 'Tally Prime'] },
    ],
    careers: [
      { title: 'Chartered Accountant (CA)', demand: 95 },
      { title: 'Corporate Finance Controller', demand: 92 },
      { title: 'Database & ERP Administrator', demand: 90 },
      { title: 'Investment Banker', demand: 85 },
    ],
    faculty: [
      {
        name: 'Dr. Anjali Desai',
        designation: 'Head of Department & Professor',
        teaching: 'Financial Accounting, Auditing & Financial Reporting',
        experience: '22 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        education: 'Ph.D in Finance, M.Com (Gold Medalist)',
      },
      {
        name: 'Dr. Vikram Shah',
        designation: 'Senior Professor',
        teaching: 'Advanced Corporate Tax & Accounting',
        experience: '25 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
        education: 'Ph.D in Commerce, Chartered Accountant (FCA)',
      },
      {
        name: 'Prof. Neha Shah',
        designation: 'Head of IT & Associate Professor',
        teaching: 'Database Management Systems & E-Commerce',
        experience: '16 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
        education: 'M.Tech in Computer Science, MCA',
      },
      {
        name: 'Prof. Rajesh Mehta',
        designation: 'Assistant Professor',
        teaching: 'Business Economics & Strategic Management',
        experience: '14 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
        education: 'M.Phil in Economics, NET Qualified',
      },
    ],
  },
  'arts': {
    name: 'Faculty of Arts Hub',
    level: 'Undergraduate & Postgraduate',
    duration: 'UG (3 Years) & PG (2 Years)',
    facultyType: "Z.F. Wadia Women's College",
    accentColor: '#1B365D',
    hoverAccent: '#2A4A7F',
    college: "Z.F. Wadia Women's College",
    overview: 'Dedicated to the exploration of human thought, literature, history, and sociology. The Faculty of Arts offers Bachelor of Arts (B.A.) and Master of Arts (M.A. - English) programs mentored by acclaimed humanities professors.',
    curriculum: [
      { sem: 'B.A. Program Modules', subjects: ['History of Ancient India', 'Sanskrit Grammar & Literature', 'Indian Society & Culture', 'General Psychology'] },
      { sem: 'M.A. English Modules', subjects: ['Shakespearean Drama & Poetry', 'Victorian & Romantic Literature', 'Literary Criticism', 'Post-Colonial Literature'] },
    ],
    careers: [
      { title: 'Content Writer & Editor', demand: 94 },
      { title: 'Civil Services / Public Admin', demand: 90 },
      { title: 'Language Instructor & Educator', demand: 88 },
      { title: 'Cultural Heritage Curator', demand: 80 },
    ],
    faculty: [
      {
        name: 'Dr. Devayani Singh',
        designation: 'Professor & Head of Humanities',
        teaching: 'Ancient Indian Culture, History & Sociology',
        experience: '20 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=400&q=80',
        education: 'Ph.D in Ancient Indian History, M.A. in Sociology',
      },
      {
        name: 'Dr. Sarah Williams',
        designation: 'Head of English Department & Professor',
        teaching: 'Shakespearean Drama & Literary Criticism',
        experience: '21 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
        education: 'Ph.D in English Literature, MA in Literature',
      },
      {
        name: 'Dr. Rameshwar Jha',
        designation: 'Professor',
        teaching: 'Sanskrit Literature & Vedic Philosophy',
        experience: '24 Years of Mentorship',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        education: 'Ph.D in Sanskrit Literature, Acharya (Sanskrit)',
      },
    ],
  },
};

export default function ProgramDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const program = programData[slug as keyof typeof programData];

  const [activeTab, setActiveTab] = useState<'faculty' | 'curriculum' | 'careers'>('faculty');
  const [facultySubTab, setFacultySubTab] = useState<'core' | 'adhoc' | 'visiting'>('core');
  const [dbFaculty, setDbFaculty] = useState<any[]>([]);
  const [selectedFaculty, setSelectedFaculty] = useState<any | null>(null);

  useEffect(() => {
    if (slug) {
      fetch(`/api/faculty?programId=${slug}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.items && data.items.length > 0) {
            setDbFaculty(data.items);
          }
        })
        .catch((err) => console.error("Error fetching faculty members:", err));
    }
  }, [slug]);

  if (!program) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navigation />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Program Not Found</h1>
          <p className="text-gray-500 mt-4">The academic program you are looking for does not exist.</p>
          <Link href="/academics" className="mt-8 inline-block">
            <Button className="bg-[#1B365D] hover:bg-[#2A4A7F]">Back to Academics</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const allFacultyList = (dbFaculty && dbFaculty.length > 0) ? dbFaculty : program.faculty;
  const coreFaculty = allFacultyList.filter((f: any) => !f.type || f.type === 'regular');
  const adhocFaculty = allFacultyList.filter((f: any) => f.type === 'adhoc');
  const visitingFaculty = allFacultyList.filter((f: any) => f.type === 'visiting');

  useEffect(() => {
    if (coreFaculty.length > 0) {
      setFacultySubTab('core');
    } else if (adhocFaculty.length > 0) {
      setFacultySubTab('adhoc');
    } else if (visitingFaculty.length > 0) {
      setFacultySubTab('visiting');
    }
  }, [dbFaculty]);

  const renderFacultyCard = (member: any, index: number) => (
    <motion.div
      key={index}
      whileHover={{ y: -8 }}
      onClick={() => setSelectedFaculty(member)}
      className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-gray-200 transition-all duration-500 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Member Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <img 
            src={member.avatar} 
            alt={member.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {/* Accent Overlay */}
          <div 
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"
          />
          <div className="absolute bottom-4 left-6 right-6">
            <span 
              className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white"
              style={{ backgroundColor: program.accentColor }}
            >
              {member.designation}
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white mt-2 drop-shadow-sm">
              {member.name}
            </h3>
          </div>
        </div>

        {/* Details */}
        <div className="p-8 space-y-5">
          <div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Credentials (Qualification)</span>
            <p className="text-sm font-bold text-[#1B365D] bg-[#f8f9fc] p-3 rounded-xl border border-gray-100">
              {member.education}
            </p>
          </div>
          <div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Specialization & Study Area</span>
            <p className="text-sm text-gray-600 font-semibold leading-relaxed">
              Study Area: <span className="font-extrabold text-[#1B365D]">{member.teaching}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Mentoring Stat */}
      <div className="px-8 pb-8 pt-4 border-t border-gray-100/70 flex items-center justify-between">
        <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
          <UserCheck className="w-4 h-4" style={{ color: program.accentColor }} /> {member.experience}
        </span>
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full w-10 h-10 hover:bg-gray-50 border border-gray-100"
          style={{ color: program.accentColor }}
        >
          <Mail className="w-4.5 h-4.5" />
        </Button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden font-sans">
      <Navigation />

      {/* Hero Header Banner */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-black z-0" />
        <div 
          className="absolute inset-0 opacity-10 z-0" 
          style={{
            backgroundImage: `radial-gradient(${program.accentColor} 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <Link 
            href="/academics" 
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Academics
          </Link>

          <div className="max-w-4xl">
            <span 
              className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/20 inline-block mb-4"
              style={{ color: program.accentColor, borderColor: `${program.accentColor}40` }}
            >
              {program.facultyType}
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6">
              {program.name}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed mb-8">
              {program.overview}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/10">
              <div>
                <span className="text-xs font-bold text-gray-400 block mb-1 uppercase tracking-widest">Institution</span>
                <span className="font-extrabold text-sm md:text-base text-white">{program.college}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 block mb-1 uppercase tracking-widest">Duration</span>
                <span className="font-extrabold text-sm md:text-base text-white flex items-center gap-1.5">
                  <Clock className="w-4 h-4" style={{ color: program.accentColor }} /> {program.duration}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 block mb-1 uppercase tracking-widest">Level</span>
                <span className="font-extrabold text-sm md:text-base text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4" style={{ color: program.accentColor }} /> {program.level}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 block mb-1 uppercase tracking-widest">Eligibility</span>
                <span className="font-extrabold text-sm md:text-base text-white flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" style={{ color: program.accentColor }} /> HSC Passed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dynamic Workspace Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          
          {/* Creative Section Accents */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-white shadow-sm border border-gray-100 mb-4 animate-bounce">
              <Star className="w-5 h-5" style={{ color: program.accentColor }} />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Interactive Program Workspace</h2>
            <p className="text-gray-500 mt-2 font-medium">Explore faculty profiles, curriculum metrics, and career projections.</p>
          </div>

          {/* Premium Workspace Tab Switcher */}
          <div className="max-w-md mx-auto mb-16 p-1.5 bg-gray-100/70 border border-gray-200/50 rounded-full flex justify-between shadow-inner">
            <button
              onClick={() => setActiveTab('faculty')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'faculty' 
                  ? 'bg-white text-gray-900 shadow-md transform scale-105' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Faculty Profiles
            </button>
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'curriculum' 
                  ? 'bg-white text-gray-900 shadow-md transform scale-105' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Curriculum Info
            </button>
            <button
              onClick={() => setActiveTab('careers')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'careers' 
                  ? 'bg-white text-gray-900 shadow-md transform scale-105' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Career Outcomes
            </button>
          </div>

          {/* Dynamic Content Panel */}
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'faculty' && (
                <motion.div
                  key="faculty"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  {/* Category Filter Selector Buttons */}
                  {((coreFaculty.length > 0 ? 1 : 0) + (adhocFaculty.length > 0 ? 1 : 0) + (visitingFaculty.length > 0 ? 1 : 0) > 1) && (
                    <div className="flex flex-wrap justify-center gap-3 max-w-xl mx-auto p-1.5 bg-gray-100/70 border border-gray-250/50 rounded-2xl md:rounded-full">
                      {coreFaculty.length > 0 && (
                        <button
                          onClick={() => setFacultySubTab('core')}
                          className="flex-1 py-2.5 px-5 rounded-xl md:rounded-full font-bold text-xs transition-all duration-300 shadow-sm cursor-pointer"
                          style={facultySubTab === 'core' ? { backgroundColor: program.accentColor, color: '#fff' } : { color: '#6B7280' }}
                        >
                          Core Faculty ({coreFaculty.length})
                        </button>
                      )}
                      {adhocFaculty.length > 0 && (
                        <button
                          onClick={() => setFacultySubTab('adhoc')}
                          className="flex-1 py-2.5 px-5 rounded-xl md:rounded-full font-bold text-xs transition-all duration-300 shadow-sm cursor-pointer"
                          style={facultySubTab === 'adhoc' ? { backgroundColor: program.accentColor, color: '#fff' } : { color: '#6B7280' }}
                        >
                          Ad-hoc Faculty ({adhocFaculty.length})
                        </button>
                      )}
                      {visitingFaculty.length > 0 && (
                        <button
                          onClick={() => setFacultySubTab('visiting')}
                          className="flex-1 py-2.5 px-5 rounded-xl md:rounded-full font-bold text-xs transition-all duration-300 shadow-sm cursor-pointer"
                          style={facultySubTab === 'visiting' ? { backgroundColor: program.accentColor, color: '#fff' } : { color: '#6B7280' }}
                        >
                          Visiting Faculty ({visitingFaculty.length})
                        </button>
                      )}
                    </div>
                  )}

                  {/* Core / Regular Faculty Section */}
                  {facultySubTab === 'core' && (
                    <div className="space-y-6">
                      <div className="border-l-4 pl-4 py-1" style={{ borderColor: program.accentColor }}>
                        <h3 className="text-xl font-extrabold text-[#1B365D] tracking-tight">Core / Regular Faculty</h3>
                        <p className="text-xs text-gray-500 font-semibold">Permanent members of the academic department</p>
                      </div>
                      {coreFaculty.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-8">
                          {coreFaculty.map((member, index) => renderFacultyCard(member, index))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100 text-sm font-semibold text-gray-400">
                          No core faculty records loaded in database.
                        </div>
                      )}
                    </div>
                  )}

                  {/* Ad-hoc Faculty Section */}
                  {facultySubTab === 'adhoc' && (
                    <div className="space-y-6">
                      <div className="border-l-4 pl-4 py-1" style={{ borderColor: program.accentColor }}>
                        <h3 className="text-xl font-extrabold text-[#1B365D] tracking-tight">Ad-hoc Faculty</h3>
                        <p className="text-xs text-gray-500 font-semibold">Temporary academic appointees for specialized courses</p>
                      </div>
                      {adhocFaculty.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-8">
                          {adhocFaculty.map((member, index) => renderFacultyCard(member, index))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100 text-sm font-semibold text-gray-400">
                          No ad-hoc faculty records loaded in database.
                        </div>
                      )}
                    </div>
                  )}

                  {/* Visiting Faculty Section */}
                  {facultySubTab === 'visiting' && (
                    <div className="space-y-6">
                      <div className="border-l-4 pl-4 py-1" style={{ borderColor: program.accentColor }}>
                        <h3 className="text-xl font-extrabold text-[#1B365D] tracking-tight">Visiting Faculty</h3>
                        <p className="text-xs text-gray-500 font-semibold">Guest lecturers and industry professionals</p>
                      </div>
                      {visitingFaculty.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-8">
                          {visitingFaculty.map((member, index) => renderFacultyCard(member, index))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100 text-sm font-semibold text-gray-400">
                          No visiting faculty records loaded in database.
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'curriculum' && (
                <motion.div
                  key="curriculum"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  {program.curriculum.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md hover:border-gray-200 transition-all duration-300"
                    >
                      <div className="flex items-center gap-5">
                        <div 
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg shadow-md"
                          style={{ backgroundColor: program.accentColor }}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#1B365D]">{item.sem}</h3>
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Course Structure</span>
                        </div>
                      </div>

                      {/* Course tags */}
                      <div className="flex flex-wrap gap-2 md:max-w-2xl">
                        {item.subjects.map((sub, sIndex) => (
                          <span
                            key={sIndex}
                            className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-gray-50 border border-gray-100 hover:border-[#D4AF37]/30 hover:bg-white text-[#1B365D] transition-colors"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'careers' && (
                <motion.div
                  key="careers"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="grid md:grid-cols-2 gap-8"
                >
                  {program.careers.map((career, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white border border-gray-100 rounded-3xl p-8 shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-extrabold text-lg text-[#1B365D]">{career.title}</h3>
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider"
                          style={{ color: program.accentColor, backgroundColor: `${program.accentColor}10` }}
                        >
                          Hiring Demand
                        </span>
                      </div>
                      
                      {/* Interactive Progress Bar */}
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${career.demand}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: program.accentColor }}
                          />
                        </div>
                        <div className="flex justify-between text-xs font-bold text-gray-500">
                          <span>Standard Demand Meter</span>
                          <span style={{ color: program.accentColor }}>{career.demand}% Active</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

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

                <span 
                  className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white"
                  style={{ backgroundColor: program.accentColor }}
                >
                  {selectedFaculty.type === 'adhoc' ? 'Ad-hoc Faculty' : selectedFaculty.type === 'visiting' ? 'Visiting Faculty' : 'Core Faculty'}
                </span>

                <h4 className="text-xl font-black text-[#1B365D] mt-2">{selectedFaculty.name}</h4>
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

      <Footer />
    </div>
  );
}
