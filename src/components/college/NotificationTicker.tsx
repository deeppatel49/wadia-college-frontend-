'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Bell, Calendar, Award, AlertCircle, Flame, Sparkles } from 'lucide-react';

const notifications = [
  { icon: Calendar, text: 'Admissions Open for Academic Year 2026-27 - Apply Now!', type: 'admission', color: 'text-emerald-400' },
  { icon: Award, text: 'NAAC Re-accreditation with Grade A - Congratulations to all!', type: 'achievement', color: 'text-[#D4AF37]' },
  { icon: Bell, text: 'Annual Cultural Festival "Utsav" - Registrations Open', type: 'event', color: 'text-pink-400' },
  { icon: AlertCircle, text: 'Mid-Semester Examinations Schedule Released - Check Portal', type: 'alert', color: 'text-blue-400' },
  { icon: Calendar, text: 'Career Fair 2026 - 50+ Companies Participating', type: 'event', color: 'text-purple-400' },
  { icon: Award, text: 'Students Selected for State Level Sports Championship', type: 'achievement', color: 'text-orange-400' },
];

export function NotificationTicker() {
  const [notificationsList, setNotificationsList] = useState<any[]>(notifications);

  useEffect(() => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.notifications && data.notifications.length > 0) {
          const mapped = data.notifications.map((item: any) => {
            const icons: any = { Bell, Calendar, Award, AlertCircle, Sparkles };
            let iconComp = Bell;
            if (item.type === 'admission') iconComp = Calendar;
            else if (item.type === 'achievement') iconComp = Award;
            else if (item.type === 'alert') iconComp = AlertCircle;
            else if (item.type === 'event') iconComp = Bell;

            return {
              icon: iconComp,
              text: item.text,
              type: item.type,
              color: item.color || 'text-white'
            };
          });
          setNotificationsList(mapped);
        }
      })
      .catch(err => console.error("Notifications fetch error:", err));
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef);

  return (
    <div 
      ref={containerRef}
      className="relative overflow-hidden py-4 bg-gradient-to-r from-[#0F1D33] via-[#1B365D] to-[#0F1D33] border-y border-[#D4AF37]/20"
    >
      {/* Animated Background Glow */}
      <motion.div
        animate={{
          x: ['-50%', '50%', '-50%'],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent"
      />

      {/* Left Fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0F1D33] to-transparent z-10" />
      {/* Right Fade */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0F1D33] to-transparent z-10" />

      <div className="flex items-center">
        {/* Static Badge */}
        <div className="flex-shrink-0 px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#F4E5B0] text-[#1B365D] font-bold text-sm rounded-r-full mr-6 z-10 shadow-lg shadow-[#D4AF37]/30">
          <Flame className="w-4 h-4 inline mr-2 animate-pulse" />
          Live Updates
        </div>

        {/* Scrolling Ticker */}
        <div className="overflow-hidden whitespace-nowrap flex-1">
          <motion.div
            className="inline-flex gap-12"
            animate={isInView ? { x: ['0%', '-50%'] } : {}}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...notificationsList, ...notificationsList].map((notification, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-3 text-white/90 text-sm font-medium"
              >
                <span className={`p-2 rounded-full bg-white/10 ${notification.color}`}>
                  <notification.icon className="w-4 h-4" />
                </span>
                {notification.text}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
