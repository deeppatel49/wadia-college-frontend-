'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};
import { Users, ChevronRight, Award, BookOpen, Heart, Shield, ShieldCheck, Video, Phone, Eye, CheckCircle2, UserCheck, Fingerprint, Flame, Star, Sparkles, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PillarSlider } from './PillarSlider';



const deskData = [
  {
    id: 'chairman',
    role: 'Chairman',
    name: 'Shri. Harshvardhan R. Wadia',
    title: 'President, Vidyamandir Society',
    quote: "Education is the cornerstone of progress. At Vidyamandir Society, we do not just teach—we empower. Our mission is to nurture young women with character, resilience, and the intellect required to lead and transform a global society. By cultivating a culture of innovation, equity, and moral strength, we prepare our students to step forward as anchors of positive change in their communities.",
    stats: [
      { label: 'Philanthropy Legacy', value: '30+ Yrs' },
      { label: 'Institutions Led', value: '10+' }
    ],
    avatarUrl: '/avatars/chairman.png'
  },
  {
    id: 'vp',
    role: 'Vice President',
    name: 'Smt. Devayani H. Jhota',
    title: 'Vice President, Vidyamandir Society',
    quote: "Empowering women is the single most effective tool for societal advancement. Our colleges are dedicated to creating a secure, supportive, and intellectually stimulating ecosystem where every female student can discover her voice, refine her skills, and step confidently into any professional arena. We believe in leadership without boundaries.",
    stats: [
      { label: 'Leadership Tenure', value: '20+ Yrs' },
      { label: 'Alumni Mentored', value: '15k+' }
    ],
    avatarUrl: '/avatars/vp.png'
  },
  {
    id: 'secretary',
    role: 'Secretary',
    name: 'Dr. Rameshwar J. Jhota',
    title: 'Secretary, Governing Council',
    quote: "Modern education requires a harmonious blend of bleeding-edge digital infrastructure and timeless cultural values. We are continuously investing in advanced laboratories, libraries, and security features to ensure that our campus remains a sanctuary of learning. We equip our students to excel in the competitive global economy while keeping them grounded.",
    stats: [
      { label: 'Education Admin', value: '22+ Yrs' },
      { label: 'Academic Councils', value: '5+' }
    ],
    avatarUrl: '/avatars/secretary.png'
  },
  {
    id: 'principal',
    role: 'Principal',
    name: 'Dr. Jayesh N. Chuhan',
    title: 'Principal, Z.F. Wadia & N.K. Jhota College',
    quote: "As educators, our primary duty is to trigger curiosity and build critical thinking. We encourage our students to look beyond textbook definitions, participate in active research, engage in national initiatives like NCC/NSS, and pursue vocational excellence. Our academic programs are designed to turn potential into performance.",
    stats: [
      { label: 'Academic Experience', value: '25+ Yrs' },
      { label: 'Research Publications', value: '50+' }
    ],
    avatarUrl: '/avatars/principal.png'
  }
];

const values = [
  { icon: Award, title: 'Excellence', description: 'Striving for the highest standards in education.' },
  { icon: BookOpen, title: 'Knowledge', description: 'Fostering intellectual curiosity and lifelong learning.' },
  { icon: Heart, title: 'Integrity', description: 'Upholding ethical values and honesty in all endeavors.' },
  { icon: Users, title: 'Inclusivity', description: 'Welcoming students from all backgrounds.' },
];

const securityFeatures = [
  {
    id: 'cctv',
    icon: Video,
    title: 'CCTV Surveillance',
    description: 'Over 150 high-definition cameras strategically placed across campus with AI-powered analytics.',
    highlight: 'AI Motion Detection',
    stat: '150+',
    statLabel: 'Cameras Active',
  },
  {
    id: 'guards',
    icon: UserCheck,
    title: 'Trained Personnel',
    description: 'Professional security guards providing round-the-clock protection and emergency response.',
    highlight: '24/7 Patrols',
    stat: '30+',
    statLabel: 'Guards Assigned',
  },
  {
    id: 'biometric',
    icon: Fingerprint,
    title: 'Biometric Controls',
    description: 'Advanced biometric access gates at entry/exit nodes with real-time student attendance logs.',
    highlight: 'ID Verification',
    stat: '100%',
    statLabel: 'Secure Gateway',
  },
  {
    id: 'fire',
    icon: Flame,
    title: 'Fire Safety Systems',
    description: 'Advanced smoke detection, automated wet-riser sprinklers, and regular evacuation drills for complete safety.',
    highlight: 'Fire Code Compliant',
    stat: '100%',
    statLabel: 'Safety Audited',
  },
];

const safetyMeasures = [
  { icon: Eye, text: 'Real-time monitoring of all entry/exit points', highlight: '24/7 Active' },
  { icon: Phone, text: 'Dedicated helpline: 1800-233-5678', highlight: '24/7 Support' },
  { icon: CheckCircle2, text: 'Anti-ragging committee & grievance cell', highlight: 'Zero Tolerance' },
];

export function AboutSection() {
  const [activeLeader, setActiveLeader] = useState('chairman');
  const [leaders, setLeaders] = useState<any[]>([]);
  const [coreValues, setCoreValues] = useState<any[]>([]);
  const [safetyMeasuresState, setSafetyMeasuresState] = useState<any[]>([]);
  const [securityFeaturesState, setSecurityFeaturesState] = useState<any[]>([]);

  const [mottoState, setMottoState] = useState({
    title: "સ્ત્રીશિક્ષા જગતારિણી",
    quote: "“Women's Education Enlightens The World” — Since 1951, this driving philosophy has guided our efforts to shape enlightened individuals who lead communities."
  });
  const [visionState, setVisionState] = useState({
    title: "Holistic Empowerment",
    quote: "To be a benchmark institution of global academic standard, dedicated to cultivating critical thinking, self-reliance, and leadership excellence in young women."
  });
  const [missionState, setMissionState] = useState<string[]>([
    "Provide quality, accessible education for all.",
    "Foster critical thinking and research.",
    "Promote active community engagement.",
    "Nurture responsible global citizens."
  ]);

  useEffect(() => {
    Promise.all([
      fetch('/api/content/about-tabs').then(res => res.json()),
      fetch('/api/content/core-values').then(res => res.json()),
      fetch('/api/content/safety-measures').then(res => res.json()),
      fetch('/api/content/security-features').then(res => res.json()),
    ])
      .then(([tabsRes, valuesRes, safetyRes, securityRes]) => {
        if (tabsRes.success && tabsRes.items && tabsRes.items.length > 0) {
          // Filter out philosophy items from governing council tabs list
          const leaderItems = tabsRes.items.filter((item: any) => !item.key.startsWith('philosophy-'));
          const parsedLeaders = leaderItems.map((item: any) => {
            try {
              return JSON.parse(item.content);
            } catch (e) {
              return {
                id: item.id,
                role: item.key,
                name: item.title,
                title: item.title,
                quote: item.content,
                avatarUrl: item.icon || '/avatars/chairman.png',
                stats: []
              };
            }
          });
          setLeaders(parsedLeaders);
          if (parsedLeaders.length > 0) {
            setActiveLeader(parsedLeaders[0].id);
          }

          // Fetch Motto configuration from database
          const mottoItem = tabsRes.items.find((item: any) => item.key === 'philosophy-motto');
          if (mottoItem) {
            try {
              const parsed = JSON.parse(mottoItem.content);
              setMottoState({ title: parsed.title || mottoItem.title, quote: parsed.quote || parsed.description || mottoItem.content });
            } catch (e) {
              setMottoState({ title: mottoItem.title, quote: mottoItem.content });
            }
          }

          // Fetch Vision configuration from database
          const visionItem = tabsRes.items.find((item: any) => item.key === 'philosophy-vision');
          if (visionItem) {
            try {
              const parsed = JSON.parse(visionItem.content);
              setVisionState({ title: parsed.title || visionItem.title, quote: parsed.quote || parsed.description || visionItem.content });
            } catch (e) {
              setVisionState({ title: visionItem.title, quote: visionItem.content });
            }
          }

          // Fetch Mission configuration from database
          const missionItem = tabsRes.items.find((item: any) => item.key === 'philosophy-mission');
          if (missionItem) {
            try {
              const parsed = JSON.parse(missionItem.content);
              if (parsed.items) {
                setMissionState(parsed.items);
              }
            } catch (e) {
              setMissionState(missionItem.content.split(';').map((s: string) => s.trim()));
            }
          }
        }
        if (valuesRes.success && valuesRes.items && valuesRes.items.length > 0) {
          setCoreValues(valuesRes.items);
        }
        if (safetyRes.success && safetyRes.items && safetyRes.items.length > 0) {
          setSafetyMeasuresState(safetyRes.items);
        }
        if (securityRes.success && securityRes.items && securityRes.items.length > 0) {
          setSecurityFeaturesState(securityRes.items);
        }
      })
      .catch(err => console.error("Error loading About Us section data:", err));
  }, []);

  const deskDataList = leaders.length > 0 ? leaders : deskData;
  const coreValuesList = coreValues.length > 0 ? coreValues : values;
  const safetyMeasuresList = safetyMeasuresState.length > 0 ? safetyMeasuresState : safetyMeasures;
  const securityFeaturesList = securityFeaturesState.length > 0 ? securityFeaturesState : securityFeatures;

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#1B365D]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* New Creative & Unique Pillars Slider */}
        <PillarSlider />

        {/* Vision, Mission & Motto Section */}
        <div className="mb-24 mt-8">
          <div className="text-center mb-16">
            <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Our Philosophy</span>
            <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Vision, Mission &amp; Motto</h3>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-0.5 w-8 bg-[#D4AF37]/50 rounded-full" />
              <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
              <div className="h-0.5 w-8 bg-[#D4AF37]/50 rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Our Motto */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-br from-[#800020]/10 via-[#2A1F3D]/5 to-transparent rounded-3xl p-8 border border-[#800020]/20 shadow-sm flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#800020]/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#800020]/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6 text-[#800020]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#800020] block mb-2">Our Motto</span>
                <h4 className="text-3xl font-black text-[#1B365D] tracking-tight leading-tight mb-4">
                  {mottoState.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                  {mottoState.quote}
                </p>
              </div>
            </motion.div>

            {/* Card 2: Our Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-br from-[#1B365D]/5 via-[#2A4A7F]/5 to-transparent rounded-3xl p-8 border border-[#1B365D]/10 shadow-sm flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1B365D]/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#1B365D]/10 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-[#1B365D]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1B365D] block mb-2">Our Vision</span>
                <h4 className="text-2xl font-black text-[#1B365D] tracking-tight leading-snug mb-4">
                  {visionState.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {visionState.quote}
                </p>
              </div>
            </motion.div>

            {/* Card 3: Our Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-8 border border-gray-100/80 shadow-[0_15px_40px_rgba(0,0,0,0.015)] flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] block mb-2">Our Mission</span>
                
                <ul className="space-y-3.5 mt-4">
                  {missionState.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 text-xs font-semibold leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Leadership Showcase Section */}
        <div className="mb-24" id="leadership">
          <div className="text-center mb-16">
            <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em] block mb-2">Our Governance</span>
            <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Leadership &amp; Governing Council</h3>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              <div className="h-1 w-12 bg-[#1B365D] rounded-full" />
              <div className="h-1 w-2 bg-[#D4AF37] rounded-full" />
              <div className="h-1.5 w-1.5 bg-[#800020] rounded-full animate-ping" />
            </div>
            <p className="text-gray-500 font-semibold max-w-2xl mx-auto mt-4 text-sm md:text-base">
              Meet the visionary administrators driving our institution&apos;s academic excellence and commitment to women&apos;s empowerment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left selector panel */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {deskDataList.map((desk) => (
                <button
                  key={desk.id}
                  onClick={() => setActiveLeader(desk.id)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer w-full group ${
                    activeLeader === desk.id
                      ? 'bg-[#1B365D] border-transparent text-white shadow-xl shadow-[#1B365D]/15'
                      : 'bg-white border-gray-100 text-[#1B365D] hover:bg-gray-50/55 hover:border-gray-200'
                  }`}
                >
                  <div 
                    className="relative w-14 h-14 rounded-full overflow-hidden border-2 flex-shrink-0 transition-transform duration-500 group-hover:scale-105"
                    style={{ borderColor: activeLeader === desk.id ? '#D4AF37' : '#E5E7EB' }}
                  >
                    <img src={desk.avatarUrl} alt={desk.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="truncate">
                    <span className={`text-[9px] font-black uppercase tracking-widest leading-none ${activeLeader === desk.id ? 'text-[#D4AF37]' : 'text-[#800020]'}`}>
                      {desk.role}
                    </span>
                    <h4 className="font-extrabold text-sm md:text-base mt-1 truncate">
                      {desk.name}
                    </h4>
                    <p className={`text-[10px] font-semibold mt-0.5 truncate ${activeLeader === desk.id ? 'text-white/60' : 'text-gray-400'}`}>
                      {desk.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right details panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {deskDataList.map((desk) => {
                  if (desk.id !== activeLeader) return null;
                  return (
                    <motion.div
                      key={desk.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white border border-gray-150/60 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row gap-8 h-full relative overflow-hidden justify-between items-center"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
                      
                      {/* Left: Leader description & Stats */}
                      <div className="flex-1 space-y-6">
                        <div className="space-y-2">
                          <span className="inline-block px-3 py-1 rounded-md bg-[#800020]/5 text-[#800020] text-[10px] font-black uppercase tracking-widest border border-[#800020]/10">
                            {desk.role}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-black text-[#1B365D] tracking-tight leading-tight">
                            {desk.name}
                          </h3>
                          <p className="text-gray-400 text-xs font-black uppercase tracking-wider">
                            {desk.title}
                          </p>
                        </div>

                        {/* Quote Block */}
                        <div className="relative border-l-3 border-[#D4AF37] pl-5 py-1">
                          <span className="text-5xl text-[#D4AF37]/20 absolute -top-5 -left-1 font-serif pointer-events-none select-none">&ldquo;</span>
                          <p className="italic text-gray-600 text-sm md:text-base leading-relaxed relative z-10 font-semibold text-justify">
                            {desk.quote}
                          </p>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                          {desk.stats.map((stat: any, idx: number) => (
                            <div key={idx} className="bg-gray-55 border border-gray-100 rounded-2xl p-4 text-center hover:bg-gray-100/50 transition-colors shadow-sm">
                              <span className="text-[#800020] font-black text-lg block leading-tight">{stat.value}</span>
                              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block mt-1.5 leading-tight">{stat.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Large Leader Image */}
                      <div className="w-full md:w-64 flex-shrink-0 self-stretch flex items-center justify-center">
                        <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-gray-150 shadow-inner group bg-gray-50">
                          <img src={desk.avatarUrl} alt={desk.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                          <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20">
                            Governing Council Member
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Campus Safety Features Grid */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#800020]/10 to-[#800020]/15 border border-[#800020]/25 text-[#800020] text-xs font-black tracking-widest uppercase mb-4">
              <Shield className="w-4 h-4" />
              CAMPUS SAFETY &amp; SECURITY
            </span>
            <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight">Active Campus Safeguards</h3>
            <div className="flex items-center justify-center gap-2 mt-4 text-[#800020]">
              <div className="h-[2px] w-6 bg-gradient-to-r from-transparent to-[#800020]" />
              <ShieldCheck className="w-4 h-4 text-[#800020]" />
              <div className="h-[2px] w-6 bg-gradient-to-l from-transparent to-[#800020]" />
            </div>
            <p className="text-gray-500 font-medium max-w-2xl mx-auto mt-4 text-sm md:text-base">
              Our campus is equipped with institutional safety protocols to ensure a secure, supportive environment for all students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityFeaturesList.map((feat) => {
              return (
                <motion.div
                  key={feat.id}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl p-6 border bg-white border-gray-100/80 shadow-[0_15px_40px_rgba(0,0,0,0.015)] hover:shadow-[0_20px_50px_rgba(212,175,55,0.06)] hover:border-[#D4AF37]/35 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shadow-sm">
                        {typeof feat.icon === 'string' ? (
                          <DynamicIcon name={feat.icon} className="w-6 h-6 text-[#800020]" />
                        ) : (
                          <feat.icon className="w-6 h-6 text-[#800020]" />
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider bg-green-50 text-green-700 border border-green-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        ACTIVE
                      </span>
                    </div>

                    <h4 className="font-extrabold text-base text-[#1B365D] mb-1.5 group-hover:text-[#800020] transition-colors">{feat.title}</h4>
                    <p className="text-xs leading-relaxed font-semibold text-gray-500">{feat.description}</p>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl mt-6 border bg-gray-50/80 border-gray-100">
                    <div>
                      <span className="text-xl font-black text-[#1B365D]">{feat.stat}</span>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">{feat.statLabel}</p>
                    </div>
                    <span className="text-[#800020] text-[10px] font-black uppercase tracking-wider">{feat.highlight}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Safety Measures List */}
        <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 md:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.02)] mb-24">
          <div className="flex items-center gap-3 mb-8 border-b border-gray-200/60 pb-6">
            <div className="w-10 h-10 rounded-xl bg-[#800020]/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#800020]" />
            </div>
            <h3 className="text-2xl font-black text-[#1B365D] tracking-tight">Active Safety Directives</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyMeasuresList.map((measure, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:border-[#D4AF37]/50 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  {typeof measure.icon === 'string' ? (
                    <DynamicIcon name={measure.icon} className="w-5.5 h-5.5 text-[#D4AF37]" />
                  ) : (
                    <measure.icon className="w-5.5 h-5.5 text-[#D4AF37]" />
                  )}
                </div>
                <div>
                  <span className="text-[#1B365D] text-sm font-extrabold block tracking-tight leading-snug">{measure.text}</span>
                  <span className="text-[#800020] text-[10px] font-black uppercase tracking-wider mt-0.5 block">{measure.highlight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values Grid */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-black text-[#1B365D] mb-3">Our Core Foundations</h3>
            <p className="text-gray-500 font-medium">The values that guide our administrative and academic culture</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {coreValuesList.map((val, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-[0_10px_25px_rgba(0,0,0,0.015)] border border-gray-100 hover:border-[#D4AF37]/40 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#800020] to-[#1B365D] flex items-center justify-center shadow-lg shadow-black/5">
                  {typeof val.icon === 'string' ? (
                    <DynamicIcon name={val.icon} className="w-6 h-6 text-[#D4AF37]" />
                  ) : (
                    <val.icon className="w-6 h-6 text-[#D4AF37]" />
                  )}
                </div>
                <h4 className="font-extrabold text-[#1B365D] text-base mb-1 tracking-tight">{val.title}</h4>
                <p className="text-gray-500 text-xs font-semibold leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
