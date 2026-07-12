'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flag, Music, Dumbbell, Sparkles, Star, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const studentActivities = [
  {
    slug: 'nss',
    title: 'National Service Scheme (NSS)',
    description: 'Engage in vital community service, social welfare camps, and nation-building workshops.',
    icon: Flag,
    stats: '200+ Active Volunteers',
    color: 'from-orange-500 via-amber-500 to-orange-500',
    glow: 'rgba(249,115,22,0.15)',
  },
  {
    slug: 'cultural',
    title: 'Cultural Arts Committee',
    description: 'Exhibit talents in drama, literature, classical dance, and vocal music on national platforms.',
    icon: Music,
    stats: '50+ Major Fests / Year',
    color: 'from-purple-500 via-pink-500 to-purple-500',
    glow: 'rgba(168,85,247,0.15)',
  },
  {
    slug: 'sports',
    title: 'Sports & Athletic Cell',
    description: 'Compete in state-level cricket, track and field, volleyball, and wellness yoga coaching.',
    icon: Dumbbell,
    stats: '30+ State Trophies Won',
    color: 'from-blue-500 via-cyan-500 to-blue-500',
    glow: 'rgba(59,130,246,0.15)',
  },
];

const achievements = [
  { title: 'State Cricket Gold Champions', year: '2024', category: 'Sports', icon: Trophy, color: 'text-amber-500 bg-amber-500/10' },
  { title: 'Best NSS University Unit Award', year: '2024', category: 'Community', icon: Flag, color: 'text-orange-500 bg-orange-500/10' },
  { title: 'Gujarat Youth Debate Winner', year: '2024', category: 'Academic', icon: Star, color: 'text-blue-500 bg-blue-500/10' },
  { title: 'Inter-College Fashion Shield', year: '2023', category: 'Design', icon: Sparkles, color: 'text-pink-500 bg-pink-500/10' },
];

const facilities = [
  { category: 'Academics', icon: '🏫', title: 'Smart Classrooms', desc: 'Air-conditioned lecture rooms with smart digital displays.' },
  { category: 'Academics', icon: '💻', title: 'Computer Lab', desc: 'High-speed desktop rigs for vocational programming.' },
  { category: 'Recreation', icon: '🏟️', title: 'Sports Ground', desc: 'Indoor courts and outdoor fields for athletic meets.' },
  { category: 'Safety & Utility', icon: '🛡️', title: 'CCTV Secure Campus', desc: '150+ cameras with continuous guards security.' },
  { category: 'Safety & Utility', icon: '🚗', title: 'Vehicle Parking Area', desc: 'Secured bays for student and staff cycles/cars.' },
];

export function StudentLifeSection() {
  const [activities, setActivities] = useState<any[]>(studentActivities);
  const [achievementsList, setAchievementsList] = useState<any[]>(achievements);
  const [facilitiesList, setFacilitiesList] = useState<any[]>(facilities);

  useEffect(() => {
    // Fetch achievements
    fetch('/api/student-life/achievements')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.achievements && data.achievements.length > 0) {
          const mapped = data.achievements.map((item: any) => {
            const icons: any = { Trophy, Flag, Star, Sparkles };
            const colors: any = {
              Sports: 'text-amber-500 bg-amber-500/10',
              Community: 'text-orange-500 bg-orange-500/10',
              Academic: 'text-blue-500 bg-blue-500/10',
              Design: 'text-pink-500 bg-pink-500/10'
            };
            return {
              title: item.title,
              year: item.year,
              category: item.category,
              icon: icons[item.category] || Trophy,
              color: colors[item.category] || 'text-blue-500 bg-blue-500/10'
            };
          });
          setAchievementsList(mapped);
        }
      })
      .catch(err => console.error("Achievements load error:", err));

    // Fetch activities
    fetch('/api/student-life/activities')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.activities && data.activities.length > 0) {
          const mapped = data.activities.map((item: any) => {
            const icons: any = { Flag, Music, Dumbbell };
            return {
              slug: item.id,
              title: item.title,
              description: item.description,
              icon: icons[item.icon] || Flag,
              stats: item.stats,
              color: item.color || 'from-orange-500 via-amber-500 to-orange-500',
              glow: item.color?.includes('orange') ? 'rgba(249,115,22,0.15)' : (item.color?.includes('purple') ? 'rgba(168,85,247,0.15)' : 'rgba(59,130,246,0.15)')
            };
          });
          setActivities(mapped);
        }
      })
      .catch(err => console.error("Activities load error:", err));

    // Fetch facilities
    fetch('/api/student-life/facilities')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.facilities && data.facilities.length > 0) {
          const mapped = data.facilities.map((item: any) => ({
            category: 'Campus',
            icon: item.icon,
            title: item.title,
            desc: item.description
          }));
          setFacilitiesList(mapped);
        }
      })
      .catch(err => console.error("Facilities load error:", err));
  }, []);

  return (
    <section id="student-life" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#800020] font-bold text-xs uppercase tracking-[0.3em]">Student Life</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1B365D] mt-3 mb-6 tracking-tight">
            Vibrant Campus Ecosystem
          </h2>
          <div className="relative w-24 h-2.5 mx-auto mt-4 mb-6">
            <div className="absolute inset-x-0 top-0.5 h-1 bg-[#1B365D] rounded-full opacity-35" />
            <div className="absolute left-1/4 w-12 h-2 bg-gradient-to-r from-[#D4AF37] to-[#800020] rounded-full shadow-sm animate-pulse" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Discover a holistic student experience with rich co-curricular groups, safety assurances, and premium campus facilities.
          </p>
        </motion.div>

        {/* Activities Overlapping Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 80 }}
            >
              <Link href={`/student-life/${activity.slug}`} target="_blank" className="block h-full">
                <Card 
                  className="h-full border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.02)] rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.07)] hover:-translate-y-2.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
                  style={{ boxShadow: `0 15px 30px rgba(0,0,0,0.02), 0 5px 20px ${activity.glow}` }}
                >
                  <div className={`h-2.5 bg-gradient-to-r ${activity.color}`} />
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center mb-6 shadow-md shadow-black/10 group-hover:scale-105 transition-transform duration-300`}>
                        <activity.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-extrabold text-[#1B365D] text-lg mb-3 tracking-tight">{activity.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">{activity.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[#1B365D] text-[10px] font-bold tracking-wide uppercase mt-4 w-fit">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                      {activity.stats}
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Featured Achievements Panel */}
        <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 md:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.02)] mb-24">
          <div className="flex items-center justify-between border-b border-gray-200/60 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[#D4AF37]" />
              <h3 className="text-2xl font-black text-[#1B365D] tracking-tight">Recent Laurels</h3>
            </div>
            <span className="text-xs font-bold text-[#800020] uppercase tracking-wider">Aesthetic Trophies</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievementsList.map((ach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-gray-100/80 shadow-sm flex items-start gap-4 hover:border-[#D4AF37]/50 hover:shadow-md transition-all duration-300"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${ach.color}`}>
                  <ach.icon className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1B365D] text-sm leading-snug tracking-tight mb-1">{ach.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-500">{ach.year}</span>
                    <span className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200/50 text-gray-600 text-[9px] font-black uppercase tracking-wider">
                      {ach.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Infrastructure Bento */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-black text-[#1B365D] mb-3">Campus Infrastructure</h3>
            <p className="text-gray-500 font-medium">State-of-the-art facilities providing an optimal environment for growth</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {facilitiesList.map((fac, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_10px_25px_rgba(0,0,0,0.015)] hover:border-[#D4AF37]/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{fac.icon}</div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#1B365D]/5 text-[#1B365D] text-[9px] font-black uppercase tracking-wider mb-2">
                    {fac.category}
                  </span>
                  <h4 className="font-extrabold text-[#1B365D] text-sm md:text-base tracking-tight mb-1">{fac.title}</h4>
                  <p className="text-gray-500 text-xs font-semibold leading-normal">{fac.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
