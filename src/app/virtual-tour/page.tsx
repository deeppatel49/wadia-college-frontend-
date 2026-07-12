'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, MapPin, Building, GraduationCap, Users, Clock, ArrowRight, Shield, Medal, Landmark, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/college/Navigation';
import { Footer } from '@/components/college/Footer';
import Link from 'next/link';

export default function VirtualTourPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeZone, setActiveZone] = useState('main');
  const [videoError, setVideoError] = useState(false);
  const [simulatedTime, setSimulatedTime] = useState(0);
  const [simulatedIndex, setSimulatedIndex] = useState(0);

  const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  // Slideshow frames for the simulated video tour fallback
  const simulatedFrames = [
    { image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000&q=80', title: 'Main Administration Wing', subtitle: 'Entrance Plaza' },
    { image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1000&q=80', title: 'Z.F. Wadia Digital Library', subtitle: 'Research corridors' },
    { image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=80', title: 'Vocational Studio Wing', subtitle: 'Fashion & IT Labs' },
    { image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1000&q=80', title: 'Sports Grounds Complex', subtitle: 'Athletics & Courts' }
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Simulated playback time incrementer when video fails or is in fallback mode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && videoError) {
      interval = setInterval(() => {
        setSimulatedTime((prev) => {
          const nextTime = prev + 1;
          if (nextTime % 5 === 0) {
            setSimulatedIndex((prevIdx) => (prevIdx + 1) % simulatedFrames.length);
          }
          if (nextTime >= 100) {
            return 0;
          }
          return nextTime;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, videoError]);

  const togglePlay = () => {
    if (videoError) {
      setIsPlaying(!isPlaying);
      return;
    }

    const video = document.getElementById('campus-tour-video') as HTMLVideoElement;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play().catch((err) => {
          console.log("Play failed, switching to simulated player:", err);
          setVideoError(true);
        });
      }
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoError) {
      setIsMuted(!isMuted);
      return;
    }

    const video = document.getElementById('campus-tour-video') as HTMLVideoElement;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFullscreen = () => {
    const videoContainer = document.getElementById('tour-player-container');
    if (videoContainer) {
      if (videoContainer.requestFullscreen) {
        videoContainer.requestFullscreen();
      }
    }
  };

  // Timeline highlights in the video tour
  const tourTimeline = [
    { time: "0:05", title: "Aerial Drone Overview", desc: "Panoramic view of our sprawling green campus and administrative structures." },
    { time: "0:30", title: "Central Library Wing", desc: "A tour inside our fully digitized study halls containing over 20,000 reference logs." },
    { time: "1:05", title: "Fashion & Designing Studio", desc: "Showcasing student garments and modern design machines." },
    { time: "1:40", title: "Ad-hoc Computer Labs", desc: "State-of-the-art computer arrays outfitted with modern programming software." }
  ];

  // College Zones detail dictionary
  const campusZones = {
    'main': {
      title: 'Administrative Block & Plaza',
      desc: 'The architectural focal point of Vidyamandir Society houses our administration cells, admissions inquiries counter, and the Governing Council meeting chambers.',
      stats: ['3 Floors', 'Central AC', 'Admissions Cell'],
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80'
    },
    'library': {
      title: 'Z.F. Wadia Digital Library',
      desc: 'Equipped with digital catalog access, high-speed Wi-Fi research desks, and separate reference corridors for Commerce and Arts research papers.',
      stats: ['20k+ Books', '80 Desks', 'E-Journal Access'],
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80'
    },
    'labs': {
      title: 'Vocational & Computer Labs',
      desc: 'Our newly updated Computer Lab and Fashion Designing studios provide students with modern drafting tools, premium sewing equipment, and dynamic IT servers.',
      stats: ['150+ PCs', 'High-Speed LAN', 'Garment Racks'],
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80'
    },
    'sports': {
      title: 'Athletics Ground & Indoor Complex',
      desc: 'Our college features dedicated outdoor volleyball courts, high-grade running tracks, and tables for indoor games like Table Tennis and Chess.',
      stats: ['Outdoor Court', 'Indoor Arena', 'Yoga Center'],
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=80'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden font-sans">
      <Navigation />

      {/* Hero Header Banner */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-black z-0" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-white/10 text-[#D4AF37] border border-white/10 inline-block mb-4 animate-pulse">
            Interactive Experience
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6">
            Virtual Campus Tour
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed max-w-2xl mx-auto">
            Experience our premium campus infrastructure, state-of-the-art labs, and interactive classrooms virtually.
          </p>
        </div>
      </section>

      {/* Main Video & Details Workspace */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Interactive Video Player */}
            <div className="lg:col-span-8 space-y-8">
              <div 
                id="tour-player-container"
                className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black border border-gray-100 group select-none"
              >
                {isMounted && !videoError ? (
                  // Native HTML5 Video Element
                  <video
                    id="campus-tour-video"
                    className="w-full h-full object-cover"
                    preload="metadata"
                    onClick={togglePlay}
                    controls={false}
                    onError={() => {
                      console.log("Video source error encountered, switching to cinematic slideshow player fallback.");
                      setVideoError(true);
                    }}
                  >
                    <source src={videoUrl} type="video/mp4" />
                    <p className="text-white text-center p-4">Your browser does not support HTML5 video codecs.</p>
                  </video>
                ) : (
                  // Creative Cinematic Slideshow Player Fallback
                  <div className="w-full h-full relative bg-slate-950 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={simulatedIndex}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 0.85, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0"
                      >
                        <img 
                          src={simulatedFrames[simulatedIndex].image} 
                          alt={simulatedFrames[simulatedIndex].title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />
                      </motion.div>
                    </AnimatePresence>

                    {/* Virtual Status Bar */}
                    <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-2 z-10">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">Drone Simulation Playback</span>
                    </div>

                    {/* Overlay Details */}
                    <div className="absolute left-8 bottom-20 z-10 space-y-1">
                      <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">
                        {simulatedFrames[simulatedIndex].subtitle}
                      </span>
                      <h3 className="text-white text-xl md:text-2xl font-black tracking-tight">
                        {simulatedFrames[simulatedIndex].title}
                      </h3>
                    </div>
                  </div>
                )}

                {/* Video Play Overlay */}
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center pointer-events-none transition-opacity duration-300 opacity-100">
                  {!isPlaying && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-20 rounded-full bg-white text-[#800020] flex items-center justify-center shadow-2xl pointer-events-auto cursor-pointer"
                      onClick={togglePlay}
                    >
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </motion.div>
                  )}
                </div>

                {/* Custom Control Toolbar */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 flex flex-col gap-3 text-white z-10">
                  {/* Timeline Bar for Fallback */}
                  {videoError && (
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#D4AF37] to-[#800020] transition-all duration-100"
                        style={{ width: `${simulatedTime}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        onClick={togglePlay}
                        variant="ghost"
                        size="icon"
                        className="w-10 h-10 rounded-full text-white hover:bg-white/10"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </Button>
                      <Button
                        onClick={toggleMute}
                        variant="ghost"
                        size="icon"
                        className="w-10 h-10 rounded-full text-white hover:bg-white/10"
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase text-gray-300 tracking-wider">Drone Tour Preview</span>
                      <Button
                        onClick={handleFullscreen}
                        variant="ghost"
                        size="icon"
                        className="w-10 h-10 rounded-full text-white hover:bg-white/10"
                      >
                        <Maximize2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Timeline Tour Highlights */}
              <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                <h3 className="text-2xl font-black text-[#1B365D] mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-[#D4AF37]" /> Video Highlights
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {tourTimeline.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-start p-4 bg-gray-50/50 hover:bg-gray-50 border border-transparent hover:border-gray-100 rounded-2xl transition-all">
                      <span className="text-xs font-black text-white bg-[#800020] px-2.5 py-1 rounded-full flex-shrink-0">
                        {item.time}
                      </span>
                      <div>
                        <h4 className="font-extrabold text-sm text-gray-800 mb-1">{item.title}</h4>
                        <p className="text-xs font-semibold text-gray-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Campus Details & Zone Switcher */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                <h3 className="text-xl font-black text-[#1B365D] mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" /> Explore Zones
                </h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Select a section to view details</p>
                
                {/* Zone Switcher buttons */}
                <div className="space-y-3">
                  {[
                    { id: 'main', label: 'Administration Wing', icon: Landmark },
                    { id: 'library', label: 'Wadia Digital Library', icon: Landmark },
                    { id: 'labs', label: 'Fashion & IT Labs', icon: Building },
                    { id: 'sports', label: 'Athletics & Complex', icon: Sparkles }
                  ].map((zone) => (
                    <Button
                      key={zone.id}
                      onClick={() => setActiveZone(zone.id)}
                      className={`w-full justify-start py-5 px-4 rounded-xl font-bold flex items-center gap-3 border transition-all ${
                        activeZone === zone.id
                          ? 'bg-[#1B365D] hover:bg-[#2A4A7F] text-white border-transparent'
                          : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-100'
                      }`}
                    >
                      <zone.icon className="w-4 h-4 flex-shrink-0" />
                      {zone.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Dynamic Zone Details display */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white border border-gray-100 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] overflow-hidden"
                >
                  <img
                    className="w-full h-48 object-cover"
                    src={campusZones[activeZone as keyof typeof campusZones].image}
                    alt={campusZones[activeZone as keyof typeof campusZones].title}
                  />
                  <div className="p-8 space-y-4">
                    <h3 className="text-xl font-black text-[#1B365D]">
                      {campusZones[activeZone as keyof typeof campusZones].title}
                    </h3>
                    <p className="text-sm font-semibold text-gray-500 leading-relaxed">
                      {campusZones[activeZone as keyof typeof campusZones].desc}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {campusZones[activeZone as keyof typeof campusZones].stats.map((stat, i) => (
                        <span key={i} className="text-[10px] font-black text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          {stat}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
