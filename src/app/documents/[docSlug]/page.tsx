'use client';

import { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, ChevronLeft, ChevronRight, CheckCircle2, Star, Clock, Library, ShieldCheck, ArrowDownToLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Document Database Mapping
const documentData = {
  'admissions': {
    title: 'Admissions Prospectus 2026-27',
    size: '2.4 MB',
    pages: '12 Pages',
    type: 'Official PDF Prospectus',
    pdfPath: '/documents/admissions_prospectus.pdf',
    description: 'Detailed guidelines for Undergraduate (B.Com/B.A.) and Postgraduate (M.Com/M.A.) registrations, seat matrices, and GCAS application forms.',
    accent: 'from-[#800020] to-[#A02030]', // Maroon
    chapters: [
      'Admission Schedule & Deadlines',
      'Seat Matrix & Allocation Rules',
      'GCAS Registration Walkthrough',
      'Mandatory Document Checklist',
    ],
    pagesData: [
      { pageNo: 1, title: 'Admissions Open 2026-27', content: 'N.K. Jhota College of Commerce & Arts and Z.F. Wadia Women\'s College welcome new applicants. This prospectus contains official guidelines for admissions to B.Com, B.A, M.Com, and M.A programs.' },
      { pageNo: 2, title: 'Seat Matrices', content: 'B.Com (Regular): 240 Seats | B.Com (Computer Applications): 120 Seats | B.A. Regular: 180 Seats | M.Com: 60 Seats | M.A. English: 40 Seats.' },
      { pageNo: 3, title: 'How to Apply (GCAS)', content: '1. Register at GCAS Portal. 2. Choose Vidyamandir Society Colleges. 3. Fill academic scores. 4. Complete online fee payment. 5. Lock choices.' }
    ]
  },
  'vocational': {
    title: 'Vocational Studio Brochure 2026',
    size: '3.1 MB',
    pages: '8 Pages',
    type: 'Course Brochure',
    pdfPath: '/documents/vocational_brochure.pdf',
    description: 'Explore hands-on vocational training details in Fashion Designing, Cosmetology & Grooming, and Computer Labs tailored for industry placement.',
    accent: 'from-[#1B365D] to-[#2A4A7F]', // Navy
    chapters: [
      'Fashion Design Course Details',
      'Cosmetology & Grooming Labs',
      'Computer Programming Schedules',
      'Industry Collaborations & Certificates',
    ],
    pagesData: [
      { pageNo: 1, title: 'Vocational Training & Careers', content: 'Hands-on training facilities and professional certification paths designed for career readiness. Accredited under National Skill Development guidelines.' },
      { pageNo: 2, title: 'Fashion & Cosmetology', content: 'Our state-of-the-art labs provide practical experience in garment design, textile science, skincare formulations, and cosmetology certifications.' },
      { pageNo: 3, title: 'Computer Lab Modules', content: 'Offering modern digital literacy, database basics, cybersecurity awareness, web designing, and certified accounting (Tally Prime).' }
    ]
  },
  'scholarships': {
    title: 'Scholarship Schemes Guide 2026-27',
    size: '1.8 MB',
    pages: '6 Pages',
    type: 'Financial Aid PDF',
    pdfPath: '/documents/scholarship_guide.pdf',
    description: 'Complete guidebook outlining government scholarship schemes, financial aid assistance cells, and reserved category portals.',
    accent: 'from-[#008080] to-[#20B2AA]', // Teal
    chapters: [
      'Post-Metric Scholarship Schemes',
      'MYSY Portal Eligibility',
      'ZF Wadia Endowment Funds',
      'Ad-hoc Fee Concession Rules',
    ],
    pagesData: [
      { pageNo: 1, title: 'Financial Aid & Support', content: 'No student should be deprived of education due to financial constraints. Learn about internal and external scholarship assistance programs.' },
      { pageNo: 2, title: 'Government Portals', content: 'Detailed eligibility parameters for Digital Gujarat, MYSY (Mukhyamantri Yuva Swavalamban Yojana), and National Scholarship Portal (NSP).' },
      { pageNo: 3, title: 'ZFW Endowment Funds', content: 'Special merit-cum-means assistance provided through community grants, alumni foundations, and institutional endowments.' }
    ]
  },
  'brochure': {
    title: 'General Information Brochure 2026',
    size: '4.5 MB',
    pages: '24 Pages',
    type: 'Comprehensive Campus Brochure',
    pdfPath: '/documents/information_brochure.pdf',
    description: 'Learn about our heritage, NAAC Grade A accreditation details, curriculum guidelines, sports achievements, and campus infrastructure facilities.',
    accent: 'from-[#800020] via-[#2A1F3D] to-[#1B365D]', // Tri-color
    chapters: [
      'Welcome message from Principal Desk',
      'NAAC Accreditation Highlights',
      'Academic Bento offerings',
      'Student Life (NSS, NCC, Sports)',
    ],
    pagesData: [
      { pageNo: 1, title: 'Welcome to Vidyamandir Society', content: 'Empowering women through top-tier education since 1951. An institutional history of excellence, service, and academic brilliance.' },
      { pageNo: 2, title: 'NAAC Accreditation Grade A', content: 'Our colleges are recognized with NAAC Grade A credentials, certifying high standards of teaching, research, infrastructure, and community service.' },
      { pageNo: 3, title: 'Smart Infrastructure & Facilities', content: 'Fully air-conditioned computer labs, digital smart classrooms, rich libraries, and dedicated cells for co-curricular clubs.' }
    ]
  },
  'calendar': {
    title: 'Academic Calendar 2026-27',
    size: '1.4 MB',
    pages: '4 Pages',
    type: 'Academic Schedule PDF',
    pdfPath: '/documents/academic_calendar.pdf',
    description: 'Official calendar outlining academic term schedules, examination slots, national holidays, and co-curricular weeks.',
    accent: 'from-[#1B365D] to-[#2A4A7F]', // Navy
    chapters: [
      'Term Commencement & Dates',
      'Internal Evaluation Calendars',
      'University Exam Periods',
      'Cultural & Sports Schedule',
    ],
    pagesData: [
      { pageNo: 1, title: 'Semester Timelines', content: 'Semester I, III, V classes commence on June 15, 2026. Internal exams commence on September 10, 2026.' },
      { pageNo: 2, title: 'Exam Calendars', content: 'Gujarat University Term examinations are scheduled from October 18, 2026. External valuations lock by November 30.' },
      { pageNo: 3, title: 'Activity Weeks', content: 'Annual Cultural Festival (Wadia Fest) is scheduled for January 5-8, 2027. Sports Meet starts January 20.' }
    ]
  },
  'fees': {
    title: 'B.Com & B.A. Fee Circular 2026-27',
    size: '1.1 MB',
    pages: '2 Pages',
    type: 'Official Fee Structure Circular',
    pdfPath: '/documents/fee_circular.pdf',
    description: 'Complete tuition fees, laboratory fees, sports library amenities fees, and installment schedule instructions.',
    accent: 'from-[#800020] to-[#A02030]', // Maroon
    chapters: [
      'Tuition Fee Matrix',
      'Lab & Library Surcharges',
      'Late Fee Policy & Fines',
      'Payment Portal Instructions',
    ],
    pagesData: [
      { pageNo: 1, title: 'Fee Matrix Per Semester', content: 'B.Com Regular: Rs. 4,500 | B.Com (Computer Applications): Rs. 7,500 | B.A. Regular: Rs. 3,800. Library caution deposits: Rs. 500 (refundable).' },
      { pageNo: 2, title: 'Cutoff & Payments', content: 'All payments must be locked online through the student portal. Cutoff deadline for term fees is July 10, 2026. Late fee of Rs. 100/week applies after that.' }
    ]
  },
  'nep': {
    title: 'NEP Implementation Plan Roadmap',
    size: '3.5 MB',
    pages: '16 Pages',
    type: 'National Education Policy Roadmap',
    pdfPath: '/documents/nep_plan.pdf',
    description: 'Comprehensive guidelines detailing credit allocations, multi-disciplinary major/minor choices, and skill enhancement paths.',
    accent: 'from-[#008080] to-[#20B2AA]', // Teal
    chapters: [
      'Credit Framework Guidelines',
      'Major & Minor Stream Rules',
      'Skill Enhancement Courses (SEC)',
      'Exit & Re-entry Policies',
    ],
    pagesData: [
      { pageNo: 1, title: 'Credit Framework Principles', content: 'Total credits required for a standard 3-Year Bachelor Degree is 120. A 4-Year Honors Degree requires 160 credits.' },
      { pageNo: 2, title: 'Multiple Entry / Exit', content: 'Exit at Year 1: Certificate award | Exit at Year 2: Undergraduate Diploma award | Exit at Year 3: Bachelor Degree | Exit at Year 4: Honors degree.' },
      { pageNo: 3, title: 'Major & Minor Electives', content: 'Commerce students can minor in Arts subjects (like English literature) and vice-versa, promoting cross-disciplinary literacy.' }
    ]
  }
};

export default function DocumentDetailsPage({ params }: { params: Promise<{ docSlug: string }> }) {
  const resolvedParams = use(params);
  const docSlug = resolvedParams.docSlug;
  const documentInfo = documentData[docSlug as keyof typeof documentData];

  const [pdfViewActive, setPdfViewActive] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [dbDoc, setDbDoc] = useState<any>(null);

  useEffect(() => {
    if (docSlug) {
      fetch(`/api/documents?slug=${docSlug}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.found) {
            setDbDoc(data.document);
          }
        })
        .catch((error) => console.error("Document database query error:", error));
    }
  }, [docSlug]);

  const displayTitle = dbDoc?.title || documentInfo?.title || 'Document';
  const displayDescription = dbDoc?.description || documentInfo?.description || 'No description available.';
  const displayPdfPath = dbDoc?.fileUrl || documentInfo?.pdfPath || '#';

  // Handle simulated download animation
  const startDownload = () => {
    if (isDownloading || downloadSuccess) return;
    setIsDownloading(true);
    setDownloadProgress(0);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isDownloading && documentInfo) {
      interval = setInterval(() => {
        setDownloadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsDownloading(false);
            setDownloadSuccess(true);

            // Programmatically trigger a real file download in the browser
            const link = document.createElement('a');
            link.href = displayPdfPath;
            link.download = displayPdfPath.split('/').pop() || 'document.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => setDownloadSuccess(false), 3000);
            return 100;
          }
          return prev + 10;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isDownloading, displayPdfPath]);

  if (!documentInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navigation />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Document Not Found</h1>
          <p className="text-gray-500 mt-4">The document you requested could not be located in our archives.</p>
          <Link href="/" className="mt-8 inline-block">
            <Button className="bg-[#1B365D] hover:bg-[#2A4A7F]">Back to Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden font-sans">
      <Navigation />

      {/* Hero Header Banner */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-black z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors mb-6 group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>

          <div className="max-w-4xl">
            <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-white/10 text-[#D4AF37] border border-white/10 inline-block mb-4">
              {documentInfo.type}
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6">
              {displayTitle}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed">
              {displayDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Dynamic PDF Workspace */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
            
            {/* Left Column: Metadata & Table of Contents */}
            <div className="lg:col-span-5 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)]"
              >
                <h3 className="text-xl font-black text-[#1B365D] mb-6 flex items-center gap-2.5">
                  <Library className="w-5 h-5 text-[#D4AF37]" /> Document Archive Metrics
                </h3>
                
                <div className="grid grid-cols-2 gap-6 border-b border-gray-100 pb-6 mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">File Size</span>
                    <span className="font-extrabold text-gray-700">{documentInfo.size}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Pages</span>
                    <span className="font-extrabold text-gray-700">{documentInfo.pages}</span>
                  </div>
                </div>

                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-4">Included Chapters</h4>
                <ul className="space-y-3.5">
                  {documentInfo.chapters.map((ch, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                      </div>
                      {ch}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Action Buttons Panel */}
              <div className="flex flex-col gap-4">
                <Link href={`/documents/${docSlug}/view`} target="_blank" className="block w-full">
                  <Button
                    className="w-full py-7 rounded-2xl font-bold bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <Eye className="w-5 h-5" />
                    View PDF Document
                  </Button>
                </Link>

                <Button
                  onClick={startDownload}
                  disabled={isDownloading}
                  className="w-full py-7 rounded-2xl font-bold bg-gradient-to-r from-[#1B365D] to-[#800020] hover:from-[#2A4A7F] hover:to-[#A02030] text-white flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer"
                >
                  <ArrowDownToLine className="w-5 h-5" />
                  {isDownloading ? 'Simulating Download...' : 'Download PDF Document'}
                </Button>

                {/* Download Progress Bar */}
                <AnimatePresence>
                  {(isDownloading || downloadSuccess) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gray-50 border border-gray-200/50 p-4 rounded-2xl"
                    >
                      {isDownloading ? (
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs font-bold text-gray-500">
                            <span>Preparing Document Download</span>
                            <span>{downloadProgress}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-[#1B365D] to-[#800020]" 
                              animate={{ width: `${downloadProgress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2.5 text-emerald-600 font-extrabold text-sm">
                          <CheckCircle2 className="w-5 h-5" /> Document Saved Successfully!
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: PDF Interactive Layout Canvas */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-gray-100/50 to-gray-200/20 border border-gray-200/50 p-10 rounded-3xl text-center flex flex-col items-center justify-center min-h-[480px] shadow-sm relative overflow-hidden group"
              >
                {/* Creative Circle Background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white/40 blur-3xl z-0" />
                
                <div className="relative z-10 space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-white border border-gray-100 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <FileText className="w-10 h-10 text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#1B365D] tracking-tight">{displayTitle}</h3>
                    <p className="text-gray-500 mt-2 font-medium max-w-md mx-auto text-sm leading-relaxed">
                      Click below to launch the interactive document workspace, explore chapters, or save a copy to your device.
                    </p>
                  </div>
                  <div className="flex gap-4 justify-center pt-4">
                    <Link href={`/documents/${docSlug}/view`} target="_blank">
                      <Button
                        className="bg-[#1B365D] hover:bg-[#2A4A7F] text-white px-8 py-5 rounded-full font-bold shadow-md cursor-pointer animate-pulse"
                      >
                        View PDF
                      </Button>
                    </Link>
                    <Button
                      onClick={startDownload}
                      variant="outline"
                      className="border-gray-200 hover:bg-white text-gray-700 px-8 py-5 rounded-full font-bold shadow-sm cursor-pointer"
                    >
                      Download
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
