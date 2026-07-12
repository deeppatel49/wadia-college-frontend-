'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Mail, Lock, AlertCircle, ArrowRight, Loader2, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('admin_token');
      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const res = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        
        if (data.success && data.user && data.user.role === 'admin') {
          setUser(data.user);
        } else {
          localStorage.removeItem('admin_token');
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkAuth();
  }, []);

  // Handle Login Submit
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('admin_token', data.token);
        setUser(data.user);
      } else {
        setError(data.error || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      console.error("Login request error:", err);
      setError("Server connection failed. Verify the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setUser(null);
  };

  // Loading spinner for checking authentication
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#070b14] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#800020]/20 to-[#D4AF37]/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#1B365D]/20 to-[#008080]/10 blur-[100px] pointer-events-none" />
        <Loader2 className="w-12 h-12 text-[#D4AF37] animate-spin mb-4" />
        <p className="text-white/60 font-medium tracking-wider text-sm uppercase">Securing Connection...</p>
      </div>
    );
  }

  // If logged in, render the dashboard
  if (user) {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  // Render Premium Glassmorphic Login Portal
  return (
    <div className="min-h-screen bg-[#070b14] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Dynamic Animated Background Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-[#800020]/30 to-[#D4AF37]/10 blur-[120px] pointer-events-none"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-[#1B365D]/30 to-[#008080]/10 blur-[120px] pointer-events-none"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="w-full max-w-md relative z-20"
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#800020]/20 to-[#D4AF37]/20 rounded-3xl blur-xl pointer-events-none" />

        <Card className="bg-[#0b1329]/70 backdrop-blur-2xl border-white/[0.07] shadow-2xl rounded-3xl p-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
          
          <CardContent className="p-0 flex flex-col items-center">
            {/* Shield Logo */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#800020] to-[#A02030] flex items-center justify-center mb-6 shadow-lg border border-white/10 relative group">
              <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-black text-white tracking-tight mb-1 text-center">
              Vidyamandir Society
            </h2>
            <p className="text-xs text-[#D4AF37] font-black tracking-widest uppercase mb-8 flex items-center gap-1.5 justify-center">
              <Star className="w-3 h-3 text-[#D4AF37] animate-pulse" />
              <span>Admin Console</span>
              <Star className="w-3 h-3 text-[#D4AF37] animate-pulse" />
            </p>

            {/* Error Notification */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full mb-6"
                >
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-xs font-semibold">
                    <AlertCircle className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/50 tracking-wider uppercase ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                  <Input
                    type="email"
                    placeholder="admin@wadia.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-11 bg-white/[0.03] border-white/[0.08] text-white placeholder-white/20 rounded-xl h-11 focus:border-[#D4AF37] focus:bg-white/[0.05] transition-all font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/50 tracking-wider uppercase ml-1">Secret Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-11 bg-white/[0.03] border-white/[0.08] text-white placeholder-white/20 rounded-xl h-11 focus:border-[#D4AF37] focus:bg-white/[0.05] transition-all font-semibold"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#070b14] h-12 rounded-xl mt-6 font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 hover:scale-[1.02] cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Authenticate Console</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
