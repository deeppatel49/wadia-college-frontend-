import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, BookOpen, Quote, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Milestone {
  year: string;
  period: string;
  title: string;
  description: string;
  stats: string;
  statsLabel: string;
  quote: string;
  color: string;
  image: string;
  features: string[];
}

const defaultMilestones: Milestone[] = [
  {
    year: '1951',
    period: 'FOUNDATION ERA',
    title: 'Inception of Vidyamandir Society',
    description: 'Established with the pioneer vision of educating women in South Gujarat, breaking traditional barriers to open paths of high-quality literacy.',
    stats: '1st Women\'s Center',
    statsLabel: 'In South Gujarat',
    quote: "Our founders laid the cornerstone of regional progress, believing that educating a woman elevates the entire society.",
    color: '#800020',
    image: '/images/timeline_1951.png',
    features: ['Pioneer Women Education', 'Charitable Trust Foundation', 'Historic Surat Campus']
  },
  {
    year: '1972',
    period: 'ACADEMIC DIVERSIFICATION',
    title: 'Dedication of N.K. Jhota College',
    description: 'Commerce and arts departments were consolidated under a purpose-built campus in Athwalines, introducing structured banking and accountancy degrees.',
    stats: '500+ Students',
    statsLabel: 'Enrolled Year One',
    quote: "Diversifying pathways opened up avenues for young women to enter corporate and administrative sectors.",
    color: '#1B365D',
    image: '/images/timeline_1972.png',
    features: ['Dedicated Commerce Wing', 'Surat University Affiliation', 'Banking Curricula Introduced']
  },
  {
    year: '2003',
    period: 'SKILL ACCELERATION',
    title: 'Launch of Vocational Studios',
    description: 'Created hands-on studios for Fashion Design, Cosmetology, and Computer Applications to complement degrees with practical job skills.',
    stats: '100% Practical',
    statsLabel: 'Studio Access Labs',
    quote: "Fostering entrepreneurial skills directly inside the academic curriculum to encourage female startup founders.",
    color: '#008080',
    image: '/images/timeline_2003.png',
    features: ['Fashion Design Workshop', 'Cosmetology Practice Labs', 'Tech Skills Certification']
  },
  {
    year: '2026',
    period: 'MODERN INNOVATION',
    title: 'NAAC Grade A & Smart Campus',
    description: 'Equipped with smart multimedia classrooms, digital research libraries, active placement cells, and recognized as a benchmark institution.',
    stats: '15k+ Alumnae',
    statsLabel: 'Global Network',
    quote: "Leading regional benchmarks in tech-integrated collegiate governance and creative stream specializations.",
    color: '#D4AF37',
    image: '/images/timeline_2026.png',
    features: ['Grade A Certification', 'Interactive Smart Classes', 'Active Corporate Placements']
  }
];

export function HeritageTimeline() {
  const [milestonesList, setMilestonesList] = useState<Milestone[]>(defaultMilestones);
  const [activeIdx, setActiveIdx] = useState(3); // Start with 2026
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API}/api/milestones`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          const parsed = data.items.map((item: any) => ({
            ...item,
            features: item.features ? item.features.split(';').map((f: string) => f.trim()) : []
          }));
          setMilestonesList(parsed);
          setActiveIdx(parsed.length - 1);
        }
      })
      .catch(err => console.error("Failed to fetch heritage milestones:", err));
  }, []);

  const activeMilestone = milestonesList[activeIdx] || defaultMilestones[0];

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % milestonesList.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + milestonesList.length) % milestonesList.length);
  };

  // 3D Parallax tilt effect
  const rotateX = mousePos.y * 12;
  const rotateY = mousePos.x * -12;

  return (
    <div className="w-full relative">
      {/* Section Header */}
      <div className="text-center mb-16 relative">
        <span className="text-[#800020] font-black text-xs uppercase tracking-[0.35em] block mb-3">Chronological Heritage</span>
        <h3 className="text-3xl md:text-5xl font-black text-[#1B365D] tracking-tight leading-none">
          Our Journey of Empowerment
        </h3>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="h-0.5 w-10 bg-[#D4AF37]/50 rounded-full" />
          <Calendar className="w-5 h-5 text-[#800020] animate-pulse" />
          <div className="h-0.5 w-10 bg-[#D4AF37]/50 rounded-full" />
        </div>
        <p className="text-gray-500 font-medium text-xs md:text-sm max-w-xl mx-auto mt-4 leading-relaxed">
          Tracing seventy-five years of academic brilliance, structural evolution, and career accelerator milestones in Surat.
        </p>
      </div>

      {/* Main Interactive Stage Box */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 glass-premium rounded-[36px] p-8 lg:p-12 shadow-[0_35px_80px_rgba(0,0,0,0.55)] relative overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {/* Dynamic Background Glow */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[130px] scale-125 transition-all duration-1000"
            style={{ 
              background: `radial-gradient(circle, ${activeMilestone.color}25 0%, transparent 70%)` 
            }}
          />
          {/* Grid background tech pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>

        {/* Timeline Path Ribbon (Span across all 12 cols on top) */}
        <div className="lg:col-span-12 z-10 border-b border-white/10 pb-6 mb-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest block opacity-75">Milestones Timeline</span>
            <div className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          </div>

          {/* Interactive Years Selector */}
          <div className="relative flex items-center justify-center gap-1 sm:gap-4 bg-slate-950/60 backdrop-blur-md p-1.5 rounded-2xl border border-white/5">
            {milestonesList.map((ms, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={ms.year}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all duration-300 relative cursor-pointer ${
                    isActive 
                      ? 'text-white shadow-md' 
                      : 'text-white/40 hover:text-white/80'
                  }`}
                  style={{
                    backgroundColor: isActive ? ms.color : 'transparent'
                  }}
                >
                  {ms.year}
                </button>
              );
            })}
          </div>

          {/* Nav buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handlePrev}
              size="icon"
              variant="outline"
              className="w-9 h-9 rounded-xl border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleNext}
              size="icon"
              variant="outline"
              className="w-9 h-9 rounded-xl border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Left Side: Milestone Content Details (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between z-10 min-h-[380px] lg:pr-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase block mb-2" style={{ color: activeMilestone.color }}>
                  {activeMilestone.period}
                </span>
                <h4 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-none mb-4">
                  {activeMilestone.title}
                </h4>
                <p className="text-slate-400 font-semibold text-xs md:text-sm leading-relaxed max-w-xl">
                  {activeMilestone.description}
                </p>
              </div>

              {/* Checklist Features */}
              <div className="space-y-2.5">
                {activeMilestone.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-3.5 text-xs text-white/90">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="font-semibold">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Custom Quote Panel */}
              <div className="relative p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-4">
                <Quote className="w-8 h-8 opacity-20 shrink-0" style={{ color: activeMilestone.color }} />
                <p className="text-[11px] md:text-xs text-slate-300 italic font-semibold leading-relaxed">
                  &ldquo;{activeMilestone.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Showcase Illustration Frame (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ rotateY: 30, scale: 0.95, opacity: 0 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              exit={{ rotateY: -30, scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.45 }}
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: 'preserve-3d'
              }}
              className="relative group w-full max-w-[300px] aspect-[4/5] rounded-[32px] overflow-hidden border border-white/15 shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
            >
              {/* Visual image */}
              <img 
                src={activeMilestone.image} 
                alt={activeMilestone.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Floating Stat Badge */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5">
                  <Sparkles className="w-5 h-5" style={{ color: activeMilestone.color }} />
                </div>
                <div>
                  <h6 className="text-base font-black leading-none text-white" style={{ color: activeMilestone.color }}>
                    {activeMilestone.stats}
                  </h6>
                  <p className="text-[8px] text-white/40 uppercase font-black tracking-wider mt-1">
                    {activeMilestone.statsLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
