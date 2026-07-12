'use client';

import { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Home, Printer, ZoomIn, ZoomOut, CheckCircle2, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Document Database Mapping
const documentData = {
  'admissions': {
    title: 'Admissions Prospectus 2026-27',
    pages: '12 Pages',
    accent: '#800020',
    pdfPath: '/documents/admissions_prospectus.pdf',
    pagesData: [
      { pageNo: 1, title: 'Admissions Open 2026-27', content: 'N.K. Jhota College of Commerce & Arts and Z.F. Wadia Women\'s College welcome new applicants. This prospectus contains official guidelines for admissions to B.Com, B.A, M.Com, and M.A programs.' },
      { pageNo: 2, title: 'Seat Matrices', content: 'B.Com (Regular): 240 Seats | B.Com (Computer Applications): 120 Seats | B.A. Regular: 180 Seats | M.Com: 60 Seats | M.A. English: 40 Seats.' },
      { pageNo: 3, title: 'How to Apply (GCAS)', content: '1. Register at GCAS Portal. 2. Choose Vidyamandir Society Colleges. 3. Fill academic scores. 4. Complete online fee payment. 5. Lock choices.' }
    ]
  },
  'vocational': {
    title: 'Vocational Studio Brochure 2026',
    pages: '8 Pages',
    accent: '#1B365D',
    pdfPath: '/documents/vocational_brochure.pdf',
    pagesData: [
      { pageNo: 1, title: 'Vocational Training & Careers', content: 'Hands-on training facilities and professional certification paths designed for career readiness. Accredited under National Skill Development guidelines.' },
      { pageNo: 2, title: 'Fashion & Cosmetology', content: 'Our state-of-the-art labs provide practical experience in garment design, textile science, skincare formulations, and cosmetology certifications.' },
      { pageNo: 3, title: 'Computer Lab Modules', content: 'Offering modern digital literacy, database basics, cybersecurity awareness, web designing, and certified accounting (Tally Prime).' }
    ]
  },
  'scholarships': {
    title: 'Scholarship Schemes Guide 2026-27',
    pages: '6 Pages',
    accent: '#008080',
    pdfPath: '/documents/scholarship_guide.pdf',
    pagesData: [
      { pageNo: 1, title: 'Financial Aid & Support', content: 'No student should be deprived of education due to financial constraints. Learn about internal and external scholarship assistance programs.' },
      { pageNo: 2, title: 'Government Portals', content: 'Detailed eligibility parameters for Digital Gujarat, MYSY (Mukhyamantri Yuva Swavalamban Yojana), and National Scholarship Portal (NSP).' },
      { pageNo: 3, title: 'ZFW Endowment Funds', content: 'Special merit-cum-means assistance provided through community grants, alumni foundations, and institutional endowments.' }
    ]
  },
  'brochure': {
    title: 'General Information Brochure 2026',
    pages: '24 Pages',
    accent: '#800020',
    pdfPath: '/documents/information_brochure.pdf',
    pagesData: [
      { pageNo: 1, title: 'Welcome to Vidyamandir Society', content: 'Empowering women through top-tier education since 1951. An institutional history of excellence, service, and academic brilliance.' },
      { pageNo: 2, title: 'NAAC Accreditation Grade A', content: 'Our colleges are recognized with NAAC Grade A credentials, certifying high standards of teaching, research, infrastructure, and community service.' },
      { pageNo: 3, title: 'Smart Infrastructure & Facilities', content: 'Fully air-conditioned computer labs, digital smart classrooms, rich libraries, and dedicated cells for co-curricular clubs.' }
    ]
  },
  'calendar': {
    title: 'Academic Calendar 2026-27',
    pages: '4 Pages',
    accent: '#1B365D',
    pdfPath: '/documents/academic_calendar.pdf',
    pagesData: [
      { pageNo: 1, title: 'Semester Timelines', content: 'Semester I, III, V classes commence on June 15, 2026. Internal exams commence on September 10, 2026.' },
      { pageNo: 2, title: 'Exam Calendars', content: 'Gujarat University Term examinations are scheduled from October 18, 2026. External valuations lock by November 30.' },
      { pageNo: 3, title: 'Activity Weeks', content: 'Annual Cultural Festival (Wadia Fest) is scheduled for January 5-8, 2027. Sports Meet starts January 20.' }
    ]
  },
  'fees': {
    title: 'B.Com & B.A. Fee Circular 2026-27',
    pages: '2 Pages',
    accent: '#800020',
    pdfPath: '/documents/fee_circular.pdf',
    pagesData: [
      { pageNo: 1, title: 'Fee Matrix Per Semester', content: 'B.Com Regular: Rs. 4,500 | B.Com (Computer Applications): Rs. 7,500 | B.A. Regular: Rs. 3,800. Library caution deposits: Rs. 500 (refundable).' },
      { pageNo: 2, title: 'Cutoff & Payments', content: 'All payments must be locked online through the student portal. Cutoff deadline for term fees is July 10, 2026. Late fee of Rs. 100/week applies after that.' }
    ]
  },
  'nep': {
    title: 'NEP Implementation Plan Roadmap',
    pages: '16 Pages',
    accent: '#008080',
    pdfPath: '/documents/nep_plan.pdf',
    pagesData: [
      { pageNo: 1, title: 'Credit Framework Principles', content: 'Total credits required for a standard 3-Year Bachelor Degree is 120. A 4-Year Honors Degree requires 160 credits.' },
      { pageNo: 2, title: 'Multiple Entry / Exit', content: 'Exit at Year 1: Certificate award | Exit at Year 2: Undergraduate Diploma award | Exit at Year 3: Bachelor Degree | Exit at Year 4: Honors degree.' },
      { pageNo: 3, title: 'Major & Minor Electives', content: 'Commerce students can minor in Arts subjects (like English literature) and vice-versa, promoting cross-disciplinary literacy.' }
    ]
  }
};

export default function StandalonePdfPage({ params }: { params: Promise<{ docSlug: string }> }) {
  const resolvedParams = use(params);
  const docSlug = resolvedParams.docSlug;
  const doc = documentData[docSlug as keyof typeof documentData];

  const [currentPage, setCurrentPage] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const startDownload = () => {
    if (isDownloading || downloadSuccess || !doc) return;
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);

      // Trigger the real file download programmatically
      const link = document.createElement('a');
      link.href = doc.pdfPath;
      link.download = doc.pdfPath.split('/').pop() || 'document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => setDownloadSuccess(false), 2500);
    }, 1500);
  };

  if (!doc) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl font-bold">Document Viewer Error</h1>
        <p className="text-gray-400 mt-2">Requested file was not located.</p>
        <Link href="/" className="mt-6">
          <Button className="bg-[#1B365D]">Return to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col text-slate-100 select-none relative overflow-hidden">
      
      {/* Top PDF Reader Toolbar */}
      <header className="h-16 bg-slate-900 border-b border-white/5 flex items-center justify-between px-6 z-20 shadow-md">
        
        {/* Left Toolbar Options */}
        <div className="flex items-center gap-4">
          <Link href={`/documents/${docSlug}`}>
            <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full text-gray-400 hover:text-white hover:bg-white/5">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="hidden md:block">
            <h1 className="font-extrabold text-sm text-gray-200 tracking-tight leading-none">{doc.title}</h1>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mt-1">Standalone Reader Portal</span>
          </div>
        </div>

        {/* Center Toolbar Controls (Page Swapper & Zoom) */}
        <div className="flex items-center gap-6 bg-slate-950 border border-white/5 py-1 px-4 rounded-full shadow-inner">
          <div className="flex items-center gap-2">
            <Button
              disabled={currentPage === 0}
              onClick={() => setCurrentPage((c) => Math.max(0, c - 1))}
              variant="ghost"
              size="icon"
              className="w-7 h-7 rounded-full text-gray-400 hover:text-white disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-xs font-bold text-gray-300 min-w-[70px] text-center">
              Page {currentPage + 1} / {doc.pagesData.length}
            </span>
            <Button
              disabled={currentPage === doc.pagesData.length - 1}
              onClick={() => setCurrentPage((c) => Math.min(doc.pagesData.length - 1, c + 1))}
              variant="ghost"
              size="icon"
              className="w-7 h-7 rounded-full text-gray-400 hover:text-white disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="w-[1px] h-4 bg-white/10 hidden sm:block" />

          <div className="items-center gap-1.5 hidden sm:flex">
            <Button
              disabled={zoomLevel <= 70}
              onClick={() => setZoomLevel((z) => Math.max(70, z - 15))}
              variant="ghost"
              size="icon"
              className="w-7 h-7 rounded-full text-gray-400 hover:text-white"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-[10px] font-black text-gray-300 w-10 text-center">{zoomLevel}%</span>
            <Button
              disabled={zoomLevel >= 150}
              onClick={() => setZoomLevel((z) => Math.min(150, z + 15))}
              variant="ghost"
              size="icon"
              className="w-7 h-7 rounded-full text-gray-400 hover:text-white"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5">
          <Button
            onClick={startDownload}
            disabled={isDownloading}
            className="bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 font-bold rounded-xl px-4 py-4 text-xs h-9 cursor-pointer flex items-center gap-1.5"
          >
            {isDownloading ? (
              <RotateCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            Download PDF
          </Button>

          <Link href="/">
            <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full text-gray-400 hover:text-white hover:bg-white/5">
              <Home className="w-4.5 h-4.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Fullscreen PDF Page Canvas */}
      <main className="flex-1 overflow-auto bg-slate-950/65 flex items-center justify-center p-6 md:p-12 relative">
        
        {/* Floating Side Nav Chevrons */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:block">
          <Button
            disabled={currentPage === 0}
            onClick={() => setCurrentPage((c) => Math.max(0, c - 1))}
            className="w-12 h-12 rounded-full bg-slate-900 border border-white/5 text-gray-400 hover:text-white shadow-xl hover:scale-105 transition-all disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:block">
          <Button
            disabled={currentPage === doc.pagesData.length - 1}
            onClick={() => setCurrentPage((c) => Math.min(doc.pagesData.length - 1, c + 1))}
            className="w-12 h-12 rounded-full bg-slate-900 border border-white/5 text-gray-400 hover:text-white shadow-xl hover:scale-105 transition-all disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Dynamic PDF Page Rendering Frame */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${zoomLevel}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: zoomLevel / 100 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="bg-white text-gray-900 rounded-3xl w-full max-w-2xl min-h-[480px] flex flex-col justify-between p-8 md:p-12 shadow-2xl relative border border-white/10"
            style={{ 
              transformOrigin: 'center center',
            }}
          >
            {/* Grid blueprint guidelines inside PDF page */}
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_0)] bg-[size:20px_20px] opacity-40 rounded-3xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                  Document ID: ZFW-BROCHURE-2026
                </span>
                <span className="text-xs font-black text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1 rounded-full">
                  Page 0{doc.pagesData[currentPage].pageNo}
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-black text-[#1B365D] tracking-tight leading-tight">
                  {doc.pagesData[currentPage].title}
                </h2>
                <p className="text-sm md:text-base font-semibold text-gray-600 leading-relaxed pt-2">
                  {doc.pagesData[currentPage].content}
                </p>
              </div>
            </div>

            <div className="relative z-10 border-t border-gray-100 pt-6 mt-12 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span>Vidyamandir Society</span>
              <span className="text-[#800020]">Academic Portal</span>
            </div>
          </motion.div>
        </AnimatePresence>

      </main>

      {/* Floating Success Indicator (Download Finished) */}
      <AnimatePresence>
        {downloadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white font-extrabold px-6 py-4 rounded-2xl shadow-xl flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-white" />
            PDF Download Completed Successfully!
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
