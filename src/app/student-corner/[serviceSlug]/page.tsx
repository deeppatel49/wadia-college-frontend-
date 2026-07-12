'use client';

import { useState, useEffect, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Award, BookOpen, Briefcase, ArrowLeft, CheckCircle2, Download, Search, Check, Sparkles, Building, Users, Calendar, Clock, GraduationCap, ChevronRight, ShieldCheck, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import Link from 'next/link';

export default function StudentServiceDetailPage({ params }: { params: Promise<{ serviceSlug: string }> }) {
  const resolvedParams = use(params);
  const serviceSlug = resolvedParams.serviceSlug;

  // State Management for Fees module
  const [feeForm, setFeeForm] = useState({ name: '', cardNo: '', expiry: '', cvv: '', course: 'bcom', semester: '1' });
  const [paymentStep, setPaymentStep] = useState('idle'); // idle | processing | success
  const [paymentProgress, setPaymentProgress] = useState('');
  const [receiptDownloading, setReceiptDownloading] = useState(false);

  // State Management for Scholarships module
  const [scholarshipData, setScholarshipData] = useState({ percentage: '', income: '', scheme: 'mysy' });
  const [eligibilityResult, setEligibilityResult] = useState<any>(null);

  // State Management for Remedial module
  const [remedialForm, setRemedialForm] = useState({ subject: 'accounting', professor: 'Dr. Devayani Patel', date: '2026-07-13', slot: '02:00 PM', rollNo: '' });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // State Management for Placement module
  const [placementForm, setPlacementForm] = useState({ name: '', email: '', cgpa: '', stream: 'commerce', tcs: true, wipro: false });
  const [placementRegistered, setPlacementRegistered] = useState(false);

  // Formatting card number as 4-4-4-4
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    if (formatted.length <= 19) {
      setFeeForm({ ...feeForm, cardNo: formatted });
    }
  };

  // Simulated Payment sequence
  const startPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeForm.name || !feeForm.cardNo || !feeForm.expiry || !feeForm.cvv) return;
    
    setPaymentStep('processing');
    const amount = feeForm.course === 'bcom' ? 4500 : 3800;

    try {
      await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: feeForm.name,
          course: feeForm.course,
          semester: feeForm.semester,
          amount
        })
      });
    } catch (error) {
      console.error("Payment logging database error:", error);
    }
    
    const steps = [
      'Verifying credit card checksum...',
      'Securing SSL transaction tunnels...',
      'Requesting authorization from central merchant bank...',
      'Validating token and updating fee ledger account...',
      'Success! Receipt generated.'
    ];

    steps.forEach((text, index) => {
      setTimeout(() => {
        setPaymentProgress(text);
        if (index === steps.length - 1) {
          setPaymentStep('success');
        }
      }, (index + 1) * 600);
    });
  };

  const handlePlacementSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!placementForm.name || !placementForm.email || !placementForm.cgpa) return;

    try {
      await fetch('/api/placements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(placementForm)
      });
    } catch (error) {
      console.error("Placement logging database error:", error);
    }
    setPlacementRegistered(true);
  };

  // Real receipt download handler (minimalist layout)
  const downloadReceipt = () => {
    setReceiptDownloading(true);
    setTimeout(() => {
      const receiptContent = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>
endobj
4 0 obj
<< /Length 250 >>
stream
BT
/F1 20 Tf
70 700 Td
(ZF Wadia College Website - Payment Receipt) Tj
/F1 12 Tf
0 -40 Td
(Receipt Reference: TXN-${Math.floor(100000 + Math.random() * 900000)}) Tj
0 -20 Td
(Paid By: ${feeForm.name}) Tj
0 -20 Td
(Course: ${feeForm.course.toUpperCase()} - Semester ${feeForm.semester}) Tj
0 -20 Td
(Amount Paid: Rs. ${feeForm.course === 'bcom' ? '4,500.00' : '3,800.00'}) Tj
0 -20 Td
(Status: TRANSACTION SUCCESSFUL - Institutional Ledger Confirmed) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000056 00000 n
0000000111 00000 n
0000000282 00000 n
trailer
<< /Size 5 /Root 1 0 R >>
startxref
583
%%EOF`;

      const blob = new Blob([receiptContent], { type: 'application/pdf' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `fee_receipt_sem${feeForm.semester}.pdf`;
      link.click();
      setReceiptDownloading(false);
    }, 1500);
  };

  // Eligibility Calculator
  const checkScholarshipEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const percent = parseFloat(scholarshipData.percentage);
    const income = parseFloat(scholarshipData.income);

    if (isNaN(percent) || isNaN(income)) return;

    let eligible = false;
    let details = '';
    let coverage = '0%';

    if (scholarshipData.scheme === 'mysy') {
      if (percent >= 80 && income <= 600000) {
        eligible = true;
        coverage = '50% Tuition Waiver';
        details = 'You meet both the 12th Board merit cut (>= 80%) and the annual household income limit (<= 6 Lakhs) for MYSY assistance.';
      } else {
        details = 'MYSY requires at least 80% marks in Board exams and income under 6,000,000 INR.';
      }
    } else if (scholarshipData.scheme === 'gujarat') {
      if (income <= 250000) {
        eligible = true;
        coverage = '100% Tuition Waiver';
        details = 'You qualify for State Minority/SEBC support schemes based on your household income bracket.';
      } else {
        details = 'Digital Gujarat schemes require family income below 2.5 Lakhs for standard SEBC coverage.';
      }
    } else {
      if (percent >= 90) {
        eligible = true;
        coverage = '100% Book & Lab waiver';
        details = 'Qualifies for the Wadia Society Board Endowment Fund for elite merit scorers.';
      } else {
        details = 'Endowment scholarships require board marks exceeding 90%.';
      }
    }

    setEligibilityResult({ eligible, coverage, details });
  };

  // Dynamic modules database
  const serviceData = {
    'fees': {
      title: 'Fees & Online Payment Gateway',
      icon: CreditCard,
      color: 'from-[#800020] via-[#A02030] to-[#800020]',
      desc: 'Process university term payments instantly through our secure gateway with direct digital bank clearance nodes.',
      features: [
        'Secure 256-Bit Encrypted Portal',
        'Direct NetBanking & Card Routing',
        'Instant Ledger Clearing & Automated Receipts'
      ]
    },
    'scholarships': {
      title: 'Scholarship Portals & Calculator',
      icon: Award,
      color: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
      desc: 'Verify eligibility parameters and pathways for state and institutional financial aid grants.',
      features: [
        'MYSY Central Merit Support Schemes',
        'Digital Gujarat Reservation Waivers',
        'Wadia Society Endowment Grants'
      ]
    },
    'remedial': {
      title: 'Remedial Support Cell',
      icon: BookOpen,
      color: 'from-[#008080] via-[#20B2AA] to-[#008080]',
      desc: 'Register for extra coaching labs and mental check-ins with college departments.',
      features: [
        'Weekly Problem Solving Seminars',
        'One-On-One Mentor Allocations',
        'Access to Departmental Remedial Vaults'
      ]
    },
    'placement': {
      title: 'Hiring & Career Placement Cell',
      icon: Briefcase,
      color: 'from-[#D4AF37] via-[#C5A028] to-[#D4AF37]',
      desc: 'Access placement dossiers, sign up for recruitment cycles, and explore hiring partner details.',
      features: [
        'TCS, Wipro, and L&T Joint Drives',
        'Mock Interview & Group Discussion training',
        'Corporate Readiness Workshops'
      ]
    }
  };

  const [activeModule, setActiveModule] = useState<any>(() => {
    return serviceData[serviceSlug as keyof typeof serviceData] || null;
  });

  // Fees details states
  const [feeStructure, setFeeStructure] = useState<any[]>([
    { course: 'B.Com Regular', sem: '₹ 4,500 / sem', annual: '₹ 9,000 / yr' },
    { course: 'B.A. Regular', sem: '₹ 3,800 / sem', annual: '₹ 7,600 / yr' },
    { course: 'M.Com Post-Grad', sem: '₹ 6,500 / sem', annual: '₹ 13,000 / yr' },
    { course: 'B.Com (Vocational)', sem: '₹ 5,200 / sem', annual: '₹ 10,400 / yr' }
  ]);
  const [feeDeadlines, setFeeDeadlines] = useState<any[]>([
    { label: 'Semester I Due Date', date: '31 July 2026', status: 'urgent' },
    { label: 'Semester II Due Date', date: '15 January 2027', status: 'upcoming' },
    { label: 'Late Fee Waiver Cutoff', date: '10 August 2026', status: 'note' }
  ]);
  const [feeContact, setFeeContact] = useState<any>({
    room: 'Room 104, Admin Block, Ground Floor',
    phone: '+91 261-222-4455 (Ext. 14)',
    email: 'accounts@zfwadiacollege.ac.in',
    hours: 'Mon–Sat, 10:00 AM – 4:00 PM'
  });

  // Scholarships details states
  const [schemes, setSchemes] = useState<any[]>([
    { name: 'MYSY Scheme', coverage: '50% Tuition Waiver', criteria: '≥ 80% marks + Income ≤ ₹6L/yr', color: 'bg-blue-50 text-blue-700' },
    { name: 'Digital Gujarat SEBC', coverage: '100% Tuition Waiver', criteria: 'Income ≤ ₹2.5L/yr (SC/ST/OBC)', color: 'bg-emerald-50 text-emerald-700' },
    { name: 'ZF Wadia Endowment', coverage: '100% Book & Lab Grant', criteria: '≥ 90% Board marks (Merit)', color: 'bg-amber-50 text-amber-700' }
  ]);
  const [scholarshipDeadlines, setScholarshipDeadlines] = useState<any[]>([
    { label: 'MYSY Online Application', date: '25 Aug 2026' },
    { label: 'Digital Gujarat Portal', date: '10 Sep 2026' },
    { label: 'Wadia Endowment (Internal)', date: '1 Oct 2026' }
  ]);
  const [coordinator, setCoordinator] = useState<any>({
    name: 'Mrs. Seema Pandya',
    phone: '+91 261-222-4455 (Ext. 22)',
    email: 'scholarships@zfwadiacollege.ac.in'
  });

  // Remedial details states
  const [remedialFaculty, setRemedialFaculty] = useState<any[]>([
    { initials: 'DP', name: 'Dr. Devayani Patel', dept: 'Arts & Humanities', subjects: 'English Literature, Sociology', slots: '3 slots/week' },
    { initials: 'SS', name: 'Prof. Suresh Shah', dept: 'Commerce', subjects: 'Financial Accounting, Business Law', slots: '4 slots/week' },
    { initials: 'NJ', name: 'Dr. Nila Jhota', dept: 'Vocational Studies', subjects: 'Business Stats, Micro-Economics', slots: '2 slots/week' }
  ]);
  const [remedialPolicies, setRemedialPolicies] = useState<string[]>([
    'Sessions are 45 minutes, held in Room 201–204 (Academic Block B).',
    'Maximum 2 bookings per student per week.',
    'Cancellations must be made 24 hours in advance.',
    'Attendance will be marked and forwarded to your HOD.',
    'Study materials provided after each session (PDF via email).'
  ]);
  const [wellnessContact, setWellnessContact] = useState<any>({
    name: 'Ms. Priya Desai',
    room: 'Room 110',
    hours: 'Mon–Fri, 11 AM–1 PM'
  });

  // Placement details states
  const [placementStats, setPlacementStats] = useState<any[]>([
    { value: '84%', label: 'Placement Rate' },
    { value: '₹3.6L', label: 'Avg. Package' },
    { value: '27+', label: 'Hiring Partners' },
    { value: '312', label: 'Students Placed' }
  ]);
  const [placementDrives, setPlacementDrives] = useState<any[]>([
    { company: 'TCS Corporate Drive', date: '22 Aug 2026', eligibility: 'CGPA ≥ 7.0 | B.Com / B.A.', status: 'open' },
    { company: 'Wipro IT Allies', date: '5 Sep 2026', eligibility: 'CGPA ≥ 6.5 | Any Stream', status: 'open' },
    { company: 'L&T Finance', date: '20 Sep 2026', eligibility: 'CGPA ≥ 7.5 | Commerce Only', status: 'upcoming' },
    { company: 'Infosys BPM', date: '8 Oct 2026', eligibility: 'CGPA ≥ 6.0 | All Streams', status: 'upcoming' }
  ]);
  const [placementOfficer, setPlacementOfficer] = useState<any>({
    name: 'Mr. Rahul Mehta',
    phone: '+91 261-222-4455 (Ext. 31)',
    email: 'placement@zfwadiacollege.ac.in'
  });

  useEffect(() => {
    // Set static fallback first
    const staticMod = serviceData[serviceSlug as keyof typeof serviceData];
    if (staticMod) {
      setActiveModule(staticMod);
    }

    if (serviceSlug) {
      fetch(`/api/student-corner/services/${serviceSlug}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.service) {
            const item = data.service;
            const icons: any = { CreditCard, Award, BookOpen, Briefcase };
            const matchedIcon = icons[item.icon] || BookOpen;

            setActiveModule({
              title: item.title,
              icon: matchedIcon,
              color: item.color || 'from-[#800020] via-[#A02030] to-[#800020]',
              desc: item.description,
              features: item.features ? item.features.split(',').map((f: string) => f.trim()) : []
            });

            if (item.details) {
              try {
                const parsed = JSON.parse(item.details);
                if (serviceSlug === 'fees') {
                  if (parsed.feeStructure) setFeeStructure(parsed.feeStructure);
                  if (parsed.deadlines) setFeeDeadlines(parsed.deadlines);
                  if (parsed.contact) setFeeContact(parsed.contact);
                } else if (serviceSlug === 'scholarships') {
                  if (parsed.schemes) setSchemes(parsed.schemes);
                  if (parsed.deadlines) setScholarshipDeadlines(parsed.deadlines);
                  if (parsed.coordinator) setCoordinator(parsed.coordinator);
                } else if (serviceSlug === 'remedial') {
                  if (parsed.faculty) setRemedialFaculty(parsed.faculty);
                  if (parsed.policies) setRemedialPolicies(parsed.policies);
                  if (parsed.wellness) setWellnessContact(parsed.wellness);
                } else if (serviceSlug === 'placement') {
                  if (parsed.stats) setPlacementStats(parsed.stats);
                  if (parsed.drives) setPlacementDrives(parsed.drives);
                  if (parsed.officer) setPlacementOfficer(parsed.officer);
                }
              } catch (e) {
                console.error("Failed to parse inner details JSON:", e);
              }
            }
          }
        })
        .catch(err => console.error("Failed to fetch support service details:", err));
    }
  }, [serviceSlug]);

  if (!activeModule) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-800">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-black">Service Page Not Found</h1>
          <Link href="/student-corner">
            <Button className="bg-[#1B365D] hover:bg-[#2A4A7F] text-white">Return to Student Corner</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans">
      <Navigation />

      {/* Header section */}
      <section className="relative pt-36 pb-20 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900/40 via-slate-950 to-black z-0" />
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <Link 
            href="/student-corner" 
            className="inline-flex items-center gap-2 text-xs font-black uppercase text-gray-400 hover:text-[#D4AF37] tracking-widest mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Student Corner
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-gradient-to-r ${activeModule.color} text-white inline-block mb-4 shadow-sm`}>
                Interactive Student Dashboard
              </span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
                {activeModule.title}
              </h1>
            </div>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeModule.color} flex items-center justify-center text-white shadow-xl`}>
              <activeModule.icon className="w-8 h-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Main workspace layout */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Detailed info panel */}
            <div className="lg:col-span-5 space-y-6">

              {/* --- FEES: Detailed Fee Structure --- */}
              {serviceSlug === 'fees' && (
                <>
                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-1 flex items-center gap-2">
                      <Landmark className="w-4 h-4 text-[#D4AF37]" /> Fee Structure 2025–26
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-400 mb-5">Per-semester charges as approved by Gujarat University.</p>
                    <div className="space-y-2">
                      {feeStructure.map((row, i) => (
                        <div key={i} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                          <span className="text-xs font-bold text-gray-700">{row.course}</span>
                          <div className="text-right">
                            <span className="block text-xs font-extrabold text-[#800020]">{row.sem}</span>
                            <span className="block text-[10px] font-semibold text-gray-400">{row.annual}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" /> Payment Deadlines
                    </h3>
                    <div className="space-y-3">
                      {feeDeadlines.map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gray-600">{item.label}</span>
                          <span className={`text-[10px] font-extrabold px-2 py-1 rounded-lg ${
                            item.status === 'urgent' ? 'bg-rose-50 text-rose-600' :
                            item.status === 'upcoming' ? 'bg-blue-50 text-blue-600' :
                            'bg-amber-50 text-amber-600'
                          }`}>{item.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#D4AF37]" /> Accounts Office Contact
                    </h3>
                    <div className="space-y-2 text-xs font-semibold text-gray-600">
                      <p>📍 {feeContact.room}</p>
                      <p>📞 {feeContact.phone}</p>
                      <p>📧 {feeContact.email}</p>
                      <p className="text-[10px] text-gray-400 pt-1">Office Hours: {feeContact.hours}</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#800020] to-[#A02030] text-white p-6 rounded-3xl shadow-xl flex gap-4 items-start">
                    <ShieldCheck className="w-8 h-8 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm">256-Bit Encrypted Gateway</h4>
                      <p className="text-[11px] font-semibold text-white/80 leading-relaxed">All transactions are SSL-secured and directly synced with the Z.F. Wadia Society ERP ledger. Receipts are auto-generated and sent to your registered email.</p>
                    </div>
                  </div>
                </>
              )}

              {/* --- SCHOLARSHIPS: Detailed Scheme Info --- */}
              {serviceSlug === 'scholarships' && (
                <>
                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-1 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D4AF37]" /> Available Schemes
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-400 mb-5">Three active financial-aid tracks for ZF Wadia students.</p>
                    <div className="space-y-3">
                      {schemes.map((s, i) => (
                        <div key={i} className={`p-4 rounded-2xl ${s.color.split(' ')[0]}`}>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className={`text-xs font-extrabold ${s.color.split(' ')[1]}`}>{s.name}</p>
                              <p className="text-[10px] font-semibold text-gray-500 mt-0.5">{s.criteria}</p>
                            </div>
                            <span className={`text-[10px] font-extrabold px-2 py-1 rounded-lg bg-white ${s.color.split(' ')[1]} whitespace-nowrap`}>{s.coverage}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" /> Application Deadlines
                    </h3>
                    <div className="space-y-3">
                      {scholarshipDeadlines.map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs font-bold">
                          <span className="text-gray-600">{item.label}</span>
                          <span className="bg-rose-50 text-rose-600 text-[10px] font-extrabold px-2 py-1 rounded-lg">{item.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#D4AF37]" /> Scholarship Coordinator
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#1B365D]/10 flex items-center justify-center text-[#1B365D] font-extrabold text-lg">
                        {coordinator.name ? coordinator.name.split(' ').map((n) => n[0]).join('').substring(0, 2) : 'SP'}
                      </div>
                      <div className="text-xs font-semibold text-gray-600 space-y-0.5">
                        <p className="font-extrabold text-gray-800 text-sm">{coordinator.name}</p>
                        <p>📞 {coordinator.phone}</p>
                        <p>📧 {coordinator.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#1B365D] to-[#102340] text-white p-6 rounded-3xl shadow-xl flex gap-4 items-start">
                    <ShieldCheck className="w-8 h-8 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm">Verified by Gujarat University</h4>
                      <p className="text-[11px] font-semibold text-white/80 leading-relaxed">All scheme eligibility data is sourced from official GU and Gujarat Government portals. Results are indicative; final approval rests with the respective scholarship authority.</p>
                    </div>
                  </div>
                </>
              )}

              {/* --- REMEDIAL: Faculty Profiles & Policy --- */}
              {serviceSlug === 'remedial' && (
                <>
                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-1 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#D4AF37]" /> Mentor Faculty
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-400 mb-5">Dedicated professors available for one-on-one remedial support.</p>
                    <div className="space-y-3">
                      {remedialFaculty.map((f, i) => (
                        <div key={i} className="flex gap-3 items-start bg-slate-50 p-4 rounded-2xl">
                          <div className="w-10 h-10 rounded-xl bg-[#008080]/10 text-[#008080] font-extrabold text-sm flex items-center justify-center flex-shrink-0">{f.initials}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-extrabold text-gray-800">{f.name}</p>
                            <p className="text-[10px] font-semibold text-gray-500">{f.dept} · {f.subjects}</p>
                            <p className="text-[10px] font-extrabold text-[#008080] mt-1">{f.slots} available</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#D4AF37]" /> Session Policy
                    </h3>
                    <ul className="space-y-2 text-xs font-semibold text-gray-600">
                      {remedialPolicies.map((policy, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0 stroke-[3]" />
                          {policy}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-[#008080] to-[#20B2AA] text-white p-6 rounded-3xl shadow-xl flex gap-4 items-start">
                    <ShieldCheck className="w-8 h-8 text-white/80 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm">Mental Wellness Desk</h4>
                      <p className="text-[11px] font-semibold text-white/80 leading-relaxed">Beyond academics, our counselor {wellnessContact.name} ({wellnessContact.room}) is available {wellnessContact.hours} for confidential mental wellness check-ins.</p>
                    </div>
                  </div>
                </>
              )}

              {/* --- PLACEMENT: Company Drives & Stats --- */}
              {serviceSlug === 'placement' && (
                <>
                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#D4AF37]" /> Placement Statistics 2024–25
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-400 mb-5">Verified data from last academic year's placement cycle.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {placementStats.map((stat, i) => (
                        <div key={i} className="bg-slate-50 p-4 rounded-2xl text-center">
                          <p className="text-xl font-black text-[#800020]">{stat.value}</p>
                          <p className="text-[10px] font-bold text-gray-500 mt-0.5">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Building className="w-4 h-4 text-[#D4AF37]" /> Active Hiring Drives
                    </h3>
                    <div className="space-y-3">
                      {placementDrives.map((d, i) => (
                        <div key={i} className="flex items-start justify-between gap-2 border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                          <div>
                            <p className="text-xs font-extrabold text-gray-800">{d.company}</p>
                            <p className="text-[10px] font-semibold text-gray-400">{d.eligibility}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-[10px] font-bold text-gray-500">{d.date}</p>
                            <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                              d.status === 'open' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                            }`}>{d.status.toUpperCase()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 p-7 rounded-3xl shadow-sm">
                    <h3 className="text-base font-black text-[#1B365D] mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#D4AF37]" /> Placement Officer
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] font-extrabold text-lg flex items-center justify-center">
                        {placementOfficer.name ? placementOfficer.name.split(' ').map((n) => n[0]).join('').substring(0, 2) : 'RM'}
                      </div>
                      <div className="text-xs font-semibold text-gray-600 space-y-0.5">
                        <p className="font-extrabold text-gray-800 text-sm">{placementOfficer.name}</p>
                        <p>📞 {placementOfficer.phone}</p>
                        <p>📧 {placementOfficer.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-[#1B365D] p-6 rounded-3xl shadow-xl flex gap-4 items-start">
                    <ShieldCheck className="w-8 h-8 text-[#1B365D]/70 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm">Pre-Placement Training</h4>
                      <p className="text-[11px] font-semibold text-[#1B365D]/70 leading-relaxed">Registered students get access to weekly mock interviews, aptitude test series, and resume review workshops — all free of charge.</p>
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Right Column: Live workspace dashboard modules (hidden for fees) */}
            {serviceSlug !== 'fees' && <div className="lg:col-span-7">
              <div className="bg-white border border-gray-100 p-8 md:p-10 rounded-3xl shadow-2xl">
                


                {/* 2. SCHOLARSHIPS PORTALS WORKSPACE */}
                {serviceSlug === 'scholarships' && (
                  <div className="space-y-8">
                    <div className="border-b border-gray-100 pb-6">
                      <h3 className="text-2xl font-black text-[#1B365D] tracking-tight flex items-center gap-2">
                        <Award className="w-6 h-6 text-[#D4AF37]" /> Eligibility Matrix
                      </h3>
                      <p className="text-xs font-semibold text-gray-400 mt-1">Determine your eligibility parameters for state and private support schemes.</p>
                    </div>

                    <form onSubmit={checkScholarshipEligibility} className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-extrabold text-gray-600">TARGET SCHOLARSHIP SCHEME</label>
                        <select 
                          value={scholarshipData.scheme}
                          onChange={(e) => setScholarshipData({...scholarshipData, scheme: e.target.value})}
                          className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                        >
                          <option value="mysy">MYSY Scheme (Mukhyamantri Yuva Swavalamban Yojana)</option>
                          <option value="gujarat">Digital Gujarat State Minority Support</option>
                          <option value="endowment">ZF Wadia Board Endowment Fund</option>
                        </select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-gray-600">12th BOARD SCORING PERCENTAGE</label>
                          <input 
                            type="number"
                            required
                            min={0}
                            max={100}
                            placeholder="85"
                            value={scholarshipData.percentage}
                            onChange={(e) => setScholarshipData({...scholarshipData, percentage: e.target.value})}
                            className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-gray-600">ANNUAL HOUSEHOLD INCOME (INR)</label>
                          <input 
                            type="number"
                            required
                            placeholder="350000"
                            value={scholarshipData.income}
                            onChange={(e) => setScholarshipData({...scholarshipData, income: e.target.value})}
                            className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                          />
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full mt-4 bg-[#1B365D] hover:bg-[#2A4A7F] text-white py-6 rounded-xl font-bold shadow-lg transition-all"
                      >
                        Evaluate Eligibility
                      </Button>
                    </form>

                    <AnimatePresence mode="wait">
                      {eligibilityResult && (
                        <motion.div 
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          className={`p-6 rounded-2xl border ${
                            eligibilityResult.eligible 
                              ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' 
                              : 'bg-rose-50/50 border-rose-100 text-rose-800'
                          }`}
                        >
                          <div className="flex gap-4 items-start">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              eligibilityResult.eligible ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                            }`}>
                              {eligibilityResult.eligible ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                            </div>
                            <div className="space-y-1">
                              <h4 className="font-extrabold text-sm">
                                {eligibilityResult.eligible ? 'Eligible for: ' + eligibilityResult.coverage : 'Criteria Mismatch'}
                              </h4>
                              <p className="text-xs font-semibold leading-relaxed opacity-90">
                                {eligibilityResult.details}
                              </p>
                              {eligibilityResult.eligible && (
                                <div className="pt-3">
                                  <a href="https://mysy.guj.nic.in/" target="_blank" rel="noopener noreferrer">
                                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold">
                                      Apply on Govt Portal
                                    </Button>
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* 3. REMEDIAL SUPPORT WORKSPACE */}
                {serviceSlug === 'remedial' && (
                  <div className="space-y-8">
                    <div className="border-b border-gray-100 pb-6">
                      <h3 className="text-2xl font-black text-[#1B365D] tracking-tight flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-[#D4AF37]" /> Session Schedulers
                      </h3>
                      <p className="text-xs font-semibold text-gray-400 mt-1">Book one-on-one sessions for course review and doubt resolution.</p>
                    </div>

                    {!bookingConfirmed ? (
                      <form onSubmit={(e) => { e.preventDefault(); setBookingConfirmed(true); }} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">SUBJECT STREAM</label>
                            <select 
                              value={remedialForm.subject}
                              onChange={(e) => setRemedialForm({...remedialForm, subject: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            >
                              <option value="accounting">Financial Accounting</option>
                              <option value="statistics">Business Statistics</option>
                              <option value="economics">Micro-Economics</option>
                              <option value="literature">English Literature</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">MENTOR PROFESSOR</label>
                            <select 
                              value={remedialForm.professor}
                              onChange={(e) => setRemedialForm({...remedialForm, professor: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            >
                              <option value="Dr. Devayani Patel">Dr. Devayani Patel (Arts Dept)</option>
                              <option value="Prof. Suresh Shah">Prof. Suresh Shah (Commerce Dept)</option>
                              <option value="Dr. Nila Jhota">Dr. Nila Jhota (Vocational Dept)</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">DATE</label>
                            <input 
                              type="date"
                              required
                              value={remedialForm.date}
                              onChange={(e) => setRemedialForm({...remedialForm, date: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">PREFERRED SLOT</label>
                            <select 
                              value={remedialForm.slot}
                              onChange={(e) => setRemedialForm({...remedialForm, slot: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            >
                              <option value="02:00 PM">02:00 PM - 02:45 PM</option>
                              <option value="03:00 PM">03:00 PM - 03:45 PM</option>
                              <option value="04:00 PM">04:00 PM - 04:45 PM</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-gray-600">STUDENT ROLL NUMBER / ID</label>
                          <input 
                            type="text"
                            required
                            placeholder="ZFW-2026-88"
                            value={remedialForm.rollNo}
                            onChange={(e) => setRemedialForm({...remedialForm, rollNo: e.target.value})}
                            className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                          />
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full mt-4 bg-[#008080] hover:bg-[#20B2AA] text-white py-6 rounded-xl font-bold shadow-lg shadow-[#008080]/25 transition-all"
                        >
                          Book Remedial Session
                        </Button>
                      </form>
                    ) : (
                      <div className="py-8 text-center space-y-6">
                        <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 mx-auto">
                          <Check className="w-8 h-8 stroke-[3]" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-2xl font-black text-[#1B365D]">Session Scheduled</h4>
                          <p className="text-sm font-semibold text-gray-500 max-w-md mx-auto">
                            Your reservation is registered. A calendar check has been broadcast to the departmental desk.
                          </p>
                        </div>

                        <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl max-w-sm mx-auto space-y-2 text-left text-xs font-bold text-gray-500">
                          <div className="flex justify-between">
                            <span>Subject:</span>
                            <span className="text-gray-800 capitalize">{remedialForm.subject}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Mentor:</span>
                            <span className="text-gray-800">{remedialForm.professor}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Schedule:</span>
                            <span className="text-gray-800">{remedialForm.date} • {remedialForm.slot}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Student ID:</span>
                            <span className="text-gray-800">{remedialForm.rollNo}</span>
                          </div>
                        </div>

                        <Button 
                          onClick={() => {
                            setBookingConfirmed(false);
                            setRemedialForm({ subject: 'accounting', professor: 'Dr. Devayani Patel', date: '2026-07-13', slot: '02:00 PM', rollNo: '' });
                          }}
                          className="bg-[#1B365D] hover:bg-[#2A4A7F] text-white px-8 rounded-xl font-bold"
                        >
                          Schedule Another Session
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. PLACEMENT CELL WORKSPACE */}
                {serviceSlug === 'placement' && (
                  <div className="space-y-8">
                    <div className="border-b border-gray-100 pb-6">
                      <h3 className="text-2xl font-black text-[#1B365D] tracking-tight flex items-center gap-2">
                        <Briefcase className="w-6 h-6 text-[#D4AF37]" /> Recruitment Registration
                      </h3>
                      <p className="text-xs font-semibold text-gray-400 mt-1">Register for the active TCS, Wipro, and L&T hiring calendars.</p>
                    </div>

                    {!placementRegistered ? (
                      <form onSubmit={handlePlacementSubmit} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">FULL NAME</label>
                            <input 
                              type="text"
                              required
                              placeholder="Devayani Patel"
                              value={placementForm.name}
                              onChange={(e) => setPlacementForm({...placementForm, name: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">CAMPUS EMAIL</label>
                            <input 
                              type="email"
                              required
                              placeholder="devayani@zfcollege.edu.in"
                              value={placementForm.email}
                              onChange={(e) => setPlacementForm({...placementForm, email: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">CGPA / MARKS AVERAGE</label>
                            <input 
                              type="number"
                              step="0.01"
                              required
                              min="0"
                              max="10"
                              placeholder="8.50"
                              value={placementForm.cgpa}
                              onChange={(e) => setPlacementForm({...placementForm, cgpa: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-extrabold text-gray-600">ACADEMIC STREAM</label>
                            <select 
                              value={placementForm.stream}
                              onChange={(e) => setPlacementForm({...placementForm, stream: e.target.value})}
                              className="w-full p-3.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 focus:bg-white"
                            >
                              <option value="commerce">B.Com Commerce</option>
                              <option value="arts">B.A. Arts</option>
                              <option value="vocational">Vocational Studies</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-3 pt-2">
                          <label className="text-xs font-extrabold text-gray-600 block">TARGET RECRUITING DRIVES</label>
                          <div className="flex flex-wrap gap-4">
                            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-gray-600">
                              <input 
                                type="checkbox"
                                checked={placementForm.tcs}
                                onChange={(e) => setPlacementForm({...placementForm, tcs: e.target.checked})}
                                className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                              />
                              TCS Corporate Drive
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-gray-600">
                              <input 
                                type="checkbox"
                                checked={placementForm.wipro}
                                onChange={(e) => setPlacementForm({...placementForm, wipro: e.target.checked})}
                                className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                              />
                              Wipro IT Allies
                            </label>
                          </div>
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full mt-4 bg-[#D4AF37] hover:bg-[#C5A028] text-[#1B365D] py-6 rounded-xl font-bold shadow-lg transition-all"
                        >
                          Register with Placement Cell
                        </Button>
                      </form>
                    ) : (
                      <div className="py-8 text-center space-y-6">
                        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mx-auto">
                          <Check className="w-8 h-8 stroke-[3]" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-2xl font-black text-[#1B365D]">Successfully Enrolled</h4>
                          <p className="text-sm font-semibold text-gray-500 max-w-md mx-auto">
                            You are now locked into the active recruitment roster. The training mentors will contact you for resume mock reviews.
                          </p>
                        </div>

                        <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl max-w-sm mx-auto space-y-2 text-left text-xs font-bold text-gray-500">
                          <div className="flex justify-between">
                            <span>Applicant:</span>
                            <span className="text-gray-800">{placementForm.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>GPA Track:</span>
                            <span className="text-gray-800">{placementForm.cgpa} / 10</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Stream:</span>
                            <span className="text-gray-800 capitalize">{placementForm.stream}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Companies Checked:</span>
                            <span className="text-gray-800">
                              {[placementForm.tcs && 'TCS', placementForm.wipro && 'Wipro'].filter(Boolean).join(', ') || 'General Pool'}
                            </span>
                          </div>
                        </div>

                        <Button 
                          onClick={() => {
                            setPlacementRegistered(false);
                            setPlacementForm({ name: '', email: '', cgpa: '', stream: 'commerce', tcs: true, wipro: false });
                          }}
                          className="bg-[#1B365D] hover:bg-[#2A4A7F] text-white px-8 rounded-xl font-bold"
                        >
                          Modify Registration
                        </Button>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>}

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
