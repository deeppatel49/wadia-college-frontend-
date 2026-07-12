'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Settings, 
  Megaphone, 
  Menu as MenuIcon, 
  Sliders, 
  GraduationCap, 
  Briefcase, 
  FileText, 
  Smile, 
  Calendar, 
  Image as ImageIcon, 
  MessageSquare, 
  CreditCard, 
  UserCheck, 
  Users, 
  LogOut, 
  Loader2, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Upload, 
  AlertCircle, 
  Info,
  TrendingUp,
  FileCheck,
  ShieldCheck,
  Award,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({
    inquiries: 0,
    placements: 0,
    payments: 0,
    testimonials: 0,
    news: 0,
    gallery: 0,
    programs: 0,
    courses: 0
  });

  // Modal / Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const [uploadingFile, setUploadingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load section data
  useEffect(() => {
    loadSectionData();
    loadDashboardStats();
  }, [activeSection]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('admin_token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  const loadDashboardStats = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const [inqRes, placeRes, payRes, testRes, newsRes, galRes, progRes, courseRes] = await Promise.all([
        fetch('/api/inquiries', { headers }).then(r => r.json()),
        fetch('/api/placements', { headers }).then(r => r.json()),
        fetch('/api/payments', { headers }).then(r => r.json()),
        fetch('/api/testimonials').then(r => r.json()),
        fetch('/api/news-events').then(r => r.json()),
        fetch('/api/gallery').then(r => r.json()),
        fetch('/api/programs').then(r => r.json()),
        fetch('/api/courses').then(r => r.json())
      ]);

      setStats({
        inquiries: inqRes.success ? inqRes.inquiries.length : 0,
        placements: placeRes.success ? placeRes.registrations.length : 0,
        payments: payRes.success ? payRes.payments.length : 0,
        testimonials: testRes.success ? testRes.testimonials.length : 0,
        news: newsRes.success ? newsRes.news.length : 0,
        gallery: galRes.success ? galRes.items.length : 0,
        programs: progRes.success ? progRes.programs.length : 0,
        courses: courseRes.success ? courseRes.courses.length : 0
      });
    } catch (e) {
      console.error("Failed to load dashboard stats:", e);
    }
  };

  const loadSectionData = async () => {
    if (activeSection === 'overview') return;
    setLoading(true);
    setItems([]);
    
    let url = '';
    const token = localStorage.getItem('admin_token');
    const headers = { 'Authorization': `Bearer ${token}` };

    switch (activeSection) {
      case 'settings':
      case 'seo': url = '/api/settings'; break;
      case 'welcome': url = '/api/welcome-popup'; break;
      case 'navigation': url = '/api/navigation/all'; break;
      case 'testimonials': url = '/api/testimonials'; break;
      case 'programs': url = '/api/programs'; break;
      case 'faculty': url = '/api/faculty'; break;
      case 'courses': url = '/api/courses'; break;
      case 'about-tabs': url = '/api/content/about-tabs'; break;
      case 'core-values': url = '/api/content/core-values'; break;
      case 'safety': url = '/api/content/safety-measures'; break;
      case 'security': url = '/api/content/security-features'; break;
      case 'services': url = '/api/student-corner/services'; break;
      case 'faqs': url = '/api/faqs'; break;
      case 'documents': url = '/api/documents'; break;
      case 'achievements': url = '/api/student-life/achievements'; break;
      case 'activities': url = '/api/student-life/activities'; break;
      case 'facilities': url = '/api/student-life/facilities'; break;
      case 'inquiries': url = '/api/inquiries'; break;
      case 'placements': url = '/api/placements'; break;
      case 'payments': url = '/api/payments'; break;
      case 'news': url = '/api/news-events'; break;
      case 'notifications': url = '/api/notifications/all'; break;
      case 'gallery': url = '/api/gallery'; break;
      case 'hero-slides': url = '/api/hero-slides'; break;
      case 'pillar-slides': url = '/api/pillar-slides'; break;
      case 'hero3d': url = '/api/hero3d'; break;
      case 'milestones': url = '/api/milestones'; break;
      case 'stats': url = '/api/quick-stats'; break;
      case 'users': url = '/api/users'; break;
    }

    if (!url) {
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(url, { headers });
      const data = await res.json();
      if (res.status === 401) {
        toast.error("Session expired. Please log in again.");
        onLogout();
        return;
      }

      if (data.success) {
        if (activeSection === 'settings' || activeSection === 'seo') {
          setFormData(data.settings);
        } else if (activeSection === 'welcome') {
          setFormData(data.popup);
        } else if (activeSection === 'hero3d') {
          setFormData(data.settings);
        } else {
          const keys = ['items', 'testimonials', 'programs', 'courses', 'services', 'faqs', 'documents', 'achievements', 'activities', 'facilities', 'inquiries', 'registrations', 'payments', 'news', 'notifications', 'slides', 'stats', 'users'];
          const dataKey = keys.find(k => data[k] !== undefined);
          setItems(dataKey ? data[dataKey] : []);
        }
      } else {
        toast.error(data.error || "Failed to fetch section data.");
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  // File Upload Handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: uploadData
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success("File uploaded successfully.");
        // Auto map based on field type
        if (activeSection === 'welcome' || activeSection === 'settings' || activeSection === 'seo' || activeSection === 'hero3d' || activeSection === 'pillar-slides' || activeSection === 'milestones' || activeSection === 'gallery' || activeSection === 'about-tabs' || activeSection === 'faculty') {
          const imageFields = ['imageUrl', 'logoUrl', 'fileUrl', 'avatarUrl', 'avatar', 'image'];
          const field = imageFields.find(f => formData[f] !== undefined) || 'imageUrl';
          setFormData({ ...formData, [field]: data.fileUrl });
        } else if (activeSection === 'documents') {
          setFormData({ ...formData, fileUrl: data.fileUrl, size: data.fileSize });
        }
      } else {
        toast.error(data.error || "File upload failed.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload connection failed.");
    } finally {
      setUploadingFile(false);
    }
  };

  // Submit global setting / welcome popup changes
  const handleStaticSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let url = '';
    if (activeSection === 'settings' || activeSection === 'seo') {
      url = '/api/settings';
    } else if (activeSection === 'welcome') {
      url = '/api/welcome-popup';
    } else if (activeSection === 'hero3d') {
      url = '/api/hero3d';
    }
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Settings updated successfully.");
      } else {
        toast.error(data.error || "Failed to update settings.");
      }
    } catch (e) {
      console.error(e);
      toast.error("Save connection failed.");
    } finally {
      setLoading(false);
    }
  };

  // CRUD Operations: Open create/edit modal
  const openModal = (item: any = null) => {
    setEditItem(item);
    if (item) {
      setFormData({ ...item });
    } else {
      // Set empty structures
      const defaults: any = {};
      if (activeSection === 'navigation') { defaults.order = 0; defaults.parentId = ''; }
      if (activeSection === 'testimonials') { defaults.avatar = '👩‍💼'; }
      if (activeSection === 'programs') { defaults.color = 'from-[#800020] to-[#A02030]'; defaults.order = 0; }
      if (activeSection === 'faculty') { defaults.type = 'regular'; defaults.order = 0; }
      if (activeSection === 'courses') { defaults.order = 0; }
      if (activeSection === 'about-tabs') { defaults.order = 0; }
      if (activeSection === 'core-values') { defaults.order = 0; }
      if (activeSection === 'safety') { defaults.order = 0; }
      if (activeSection === 'security') { defaults.order = 0; defaults.color = '#800020'; }
      if (activeSection === 'services') { defaults.order = 0; }
      if (activeSection === 'faqs') { defaults.order = 0; }
      if (activeSection === 'documents') { defaults.type = 'PDF'; defaults.order = 0; }
      if (activeSection === 'achievements') { defaults.order = 0; }
      if (activeSection === 'activities') { defaults.order = 0; }
      if (activeSection === 'facilities') { defaults.order = 0; }
      if (activeSection === 'news') { defaults.type = 'news'; defaults.order = 0; }
      if (activeSection === 'notifications') { defaults.type = 'event'; defaults.color = 'text-[#D4AF37]'; defaults.isActive = true; defaults.order = 0; }
      if (activeSection === 'gallery') { defaults.order = 0; }
      if (activeSection === 'hero-slides') { defaults.order = 0; }
      if (activeSection === 'pillar-slides') { defaults.accent = '#800020'; defaults.icon = 'GraduationCap'; defaults.order = 0; }
      if (activeSection === 'stats') { defaults.order = 0; defaults.featured = false; }
      if (activeSection === 'users') { defaults.role = 'admin'; }
      setFormData(defaults);
    }
    setIsModalOpen(true);
  };

  // CRUD Operations: Submit form
  const handleCrudSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const isEdit = !!editItem;
    let url = '';
    
    switch (activeSection) {
      case 'navigation': url = isEdit ? `/api/navigation/${editItem.id}` : '/api/navigation'; break;
      case 'testimonials': url = isEdit ? `/api/testimonials/${editItem.id}` : '/api/testimonials'; break;
      case 'programs': url = isEdit ? `/api/programs/${editItem.id}` : '/api/programs'; break;
      case 'faculty': url = isEdit ? `/api/faculty/${editItem.id}` : '/api/faculty'; break;
      case 'courses': url = isEdit ? `/api/courses/${editItem.id}` : '/api/courses'; break;
      case 'about-tabs': url = isEdit ? `/api/content/about-tabs/${editItem.id}` : '/api/content/about-tabs'; break;
      case 'core-values': url = isEdit ? `/api/content/core-values/${editItem.id}` : '/api/content/core-values'; break;
      case 'safety': url = isEdit ? `/api/content/safety-measures/${editItem.id}` : '/api/content/safety-measures'; break;
      case 'security': url = isEdit ? `/api/content/security-features/${editItem.id}` : '/api/content/security-features'; break;
      case 'services': url = isEdit ? `/api/student-corner/services/${editItem.id}` : '/api/student-corner/services'; break;
      case 'faqs': url = isEdit ? `/api/faqs/${editItem.id}` : '/api/faqs'; break;
      case 'documents': url = isEdit ? `/api/documents/${editItem.id}` : '/api/documents'; break;
      case 'achievements': url = isEdit ? `/api/student-life/achievements/${editItem.id}` : '/api/student-life/achievements'; break;
      case 'activities': url = isEdit ? `/api/student-life/activities/${editItem.id}` : '/api/student-life/activities'; break;
      case 'facilities': url = isEdit ? `/api/student-life/facilities/${editItem.id}` : '/api/student-life/facilities'; break;
      case 'news': url = isEdit ? `/api/news-events/${editItem.id}` : '/api/news-events'; break;
      case 'notifications': url = isEdit ? `/api/notifications/${editItem.id}` : '/api/notifications'; break;
      case 'gallery': url = isEdit ? `/api/gallery/${editItem.id}` : '/api/gallery'; break;
      case 'hero-slides': url = isEdit ? `/api/hero-slides/${editItem.id}` : '/api/hero-slides'; break;
      case 'pillar-slides': url = isEdit ? `/api/pillar-slides/${editItem.id}` : '/api/pillar-slides'; break;
      case 'stats': url = isEdit ? `/api/quick-stats/${editItem.id}` : '/api/quick-stats'; break;
      case 'users': url = isEdit ? `/api/users/${editItem.id}` : '/api/auth/register'; break;
    }

    try {
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (data.success) {
        toast.success(isEdit ? "Record updated successfully." : "Record created successfully.");
        setIsModalOpen(false);
        loadSectionData();
      } else {
        toast.error(data.error || "Save operation failed.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Save connection failed.");
    } finally {
      setLoading(false);
    }
  };

  // CRUD Operations: Delete record
  const handleDelete = async (id: any) => {
    if (!confirm("Are you sure you want to permanently delete this record?")) return;
    setLoading(true);

    let url = '';
    switch (activeSection) {
      case 'navigation': url = `/api/navigation/${id}`; break;
      case 'testimonials': url = `/api/testimonials/${id}`; break;
      case 'programs': url = `/api/programs/${id}`; break;
      case 'faculty': url = `/api/faculty/${id}`; break;
      case 'courses': url = `/api/courses/${id}`; break;
      case 'about-tabs': url = `/api/content/about-tabs/${id}`; break;
      case 'core-values': url = `/api/content/core-values/${id}`; break;
      case 'safety': url = `/api/content/safety-measures/${id}`; break;
      case 'security': url = `/api/content/security-features/${id}`; break;
      case 'services': url = `/api/student-corner/services/${id}`; break;
      case 'faqs': url = `/api/faqs/${id}`; break;
      case 'documents': url = `/api/documents/${id}`; break;
      case 'achievements': url = `/api/student-life/achievements/${id}`; break;
      case 'activities': url = `/api/student-life/activities/${id}`; break;
      case 'facilities': url = `/api/student-life/facilities/${id}`; break;
      case 'inquiries': url = `/api/inquiries/${id}`; break;
      case 'placements': url = `/api/placements/${id}`; break;
      case 'payments': url = `/api/payments/${id}`; break;
      case 'news': url = `/api/news-events/${id}`; break;
      case 'notifications': url = `/api/notifications/${id}`; break;
      case 'gallery': url = `/api/gallery/${id}`; break;
      case 'hero-slides': url = `/api/hero-slides/${id}`; break;
      case 'pillar-slides': url = `/api/pillar-slides/${id}`; break;
      case 'stats': url = `/api/quick-stats/${id}`; break;
      case 'users': url = `/api/users/${id}`; break;
    }

    try {
      const res = await fetch(url, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Record deleted successfully.");
        loadSectionData();
      } else {
        toast.error(data.error || "Delete operation failed.");
      }
    } catch (e) {
      console.error(e);
      toast.error("Delete connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, category: 'admin' },
    { id: 'settings', label: 'Global Site Settings', icon: Settings, category: 'core' },
    { id: 'seo', label: 'SEO & Meta Tags', icon: Sliders, category: 'core' },
    { id: 'welcome', label: 'Welcome Alert Poster', icon: Megaphone, category: 'core' },
    { id: 'navigation', label: 'Dynamic Navigation Menu', icon: MenuIcon, category: 'core' },
    { id: 'pillar-slides', label: 'Excellence Pillars', icon: Award, category: 'home' },
    { id: 'hero3d', label: 'Main 3D Hero Settings', icon: Sliders, category: 'home' },
    { id: 'milestones', label: 'Heritage Milestones', icon: Calendar, category: 'home' },
    { id: 'stats', label: 'Home Page Quick Stats', icon: TrendingUp, category: 'home' },
    { id: 'notifications', label: 'Live Notification Ticker', icon: Megaphone, category: 'home' },
    { id: 'programs', label: 'Academic Programs', icon: GraduationCap, category: 'academic' },
    { id: 'faculty', label: 'Faculty Members', icon: Users, category: 'academic' },
    { id: 'courses', label: 'Vocational Streams', icon: Briefcase, category: 'academic' },
    { id: 'about-tabs', label: 'Leader Desks', icon: Users, category: 'about' },
    { id: 'core-values', label: 'Core Values', icon: Heart, category: 'about' },
    { id: 'safety', label: 'Safety Measures', icon: Smile, category: 'about' },
    { id: 'security', label: 'Security Features', icon: UserCheck, category: 'about' },
    { id: 'services', label: 'Student Support services', icon: FileCheck, category: 'student' },
    { id: 'faqs', label: 'FAQs management', icon: MessageSquare, category: 'student' },
    { id: 'documents', label: 'Circular downloads', icon: FileText, category: 'student' },
    { id: 'achievements', label: 'Achievements panel', icon: Smile, category: 'student' },
    { id: 'activities', label: 'Student activities', icon: Smile, category: 'student' },
    { id: 'facilities', label: 'Campus facilities', icon: Smile, category: 'student' },
    { id: 'inquiries', label: 'Contact Inquiries log', icon: MessageSquare, category: 'submissions' },
    { id: 'placements', label: 'Placement Cell logs', icon: Briefcase, category: 'submissions' },
    { id: 'payments', label: 'Fees Payment history', icon: CreditCard, category: 'submissions' },
    { id: 'news', label: 'Timeline News & Events', icon: Calendar, category: 'content' },
    { id: 'testimonials', label: 'Alumnae Testimonials', icon: Smile, category: 'content' },
    { id: 'gallery', label: 'Campus Photo Gallery', icon: ImageIcon, category: 'content' },
    { id: 'users', label: 'Administrative Accounts', icon: Users, category: 'admin' }
  ];

  return (
    <div className="min-h-screen bg-[#070b14] flex text-white font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-80 bg-[#0b1329] border-r border-white/[0.05] flex flex-col justify-between flex-shrink-0 z-30">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-white/[0.05] flex items-center gap-3 bg-gradient-to-r from-[#800020]/25 to-transparent">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#800020] to-[#A02030] flex items-center justify-center border border-white/10 shadow-lg">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight text-white uppercase leading-none">Wadia College</h2>
              <p className="text-[9px] text-[#D4AF37] font-black tracking-widest uppercase mt-1 leading-none">Management Cockpit</p>
            </div>
          </div>

          {/* User profile */}
          <div className="p-5 border-b border-white/[0.05] bg-white/[0.01]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center font-bold text-[#D4AF37] text-xs">
                {user.name ? user.name[0].toUpperCase() : 'A'}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-black truncate">{user.name || 'Admin User'}</h4>
                <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">{user.role}</span>
              </div>
            </div>
          </div>

          {/* Menu scrolling list */}
          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-190px)] custom-scrollbar">
            {['admin', 'core', 'home', 'academic', 'about', 'student', 'submissions', 'content'].map(cat => {
              const categoryItems = menuItems.filter(i => i.category === cat);
              return (
                <div key={cat} className="space-y-1 pt-3 first:pt-0">
                  <span className="px-3 text-[9px] font-black uppercase tracking-widest text-[#D4AF37]/50 block mb-1">
                    {cat === 'core' ? 'System configuration' : cat}
                  </span>
                  {categoryItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-black tracking-wide transition-all group cursor-pointer ${
                          isActive 
                            ? 'bg-gradient-to-r from-[#800020] to-[#800020]/45 text-white shadow-md border border-[#800020]/20' 
                            : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 group-hover:scale-110 transition-transform ${isActive ? 'text-[#D4AF37]' : 'text-white/40 group-hover:text-white/70'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-white/[0.05]">
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full justify-center gap-2 border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-300 font-black uppercase tracking-wider text-xs rounded-xl h-11 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-[#070b14] flex flex-col h-screen overflow-hidden relative">
        {/* Background glow orb */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#800020]/5 blur-[120px] pointer-events-none" />

        {/* Top Navbar */}
        <header className="h-16 border-b border-white/[0.05] bg-[#0b1329]/20 backdrop-blur-md px-8 flex items-center justify-between z-20 flex-shrink-0">
          <div>
            <h2 className="text-base font-black tracking-tight uppercase">
              {menuItems.find(i => i.id === activeSection)?.label || 'Console Panel'}
            </h2>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-0.5">Control panel node integration</p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>API Gateway Connected</span>
            </span>
          </div>
        </header>

        {/* Dynamic section body */}
        <section className="flex-1 p-8 overflow-y-auto relative z-10 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              {activeSection === 'overview' ? (
                /* ----------------- OVERVIEW SECTION ----------------- */
                <div className="space-y-8">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { label: "Contact Inquiries", value: stats.inquiries, color: "from-[#800020] to-[#A02030]", icon: MessageSquare, id: 'inquiries' },
                      { label: "Placements registrations", value: stats.placements, color: "from-[#1B365D] to-[#2A4A7F]", icon: Briefcase, id: 'placements' },
                      { label: "Fee payments logged", value: stats.payments, color: "from-[#008080] to-[#20B2AA]", icon: CreditCard, id: 'payments' },
                      { label: "Alumnae testimonials", value: stats.testimonials, color: "from-[#D4AF37] to-[#C5A028]", icon: Smile, id: 'testimonials' }
                    ].map(card => {
                      const Icon = card.icon;
                      return (
                        <Card 
                          key={card.label} 
                          onClick={() => setActiveSection(card.id)}
                          className="bg-[#0b1329]/40 border-white/[0.05] hover:border-[#D4AF37]/35 transition-all shadow-md group cursor-pointer overflow-hidden rounded-2xl relative"
                        >
                          <div className={`absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b ${card.color}`} />
                          <CardContent className="p-6 flex justify-between items-center">
                            <div>
                              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest block mb-1">{card.label}</span>
                              <h3 className="text-3xl font-black text-white">{card.value}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:border-[#D4AF37]/25 transition-colors">
                              <Icon className="w-5 h-5 text-[#D4AF37]" />
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Split logs */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Database Health Info */}
                    <Card className="bg-[#0b1329]/20 backdrop-blur-md border-white/[0.05] rounded-3xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/[0.02] to-transparent rounded-bl-full pointer-events-none" />
                      <div className="flex items-center gap-3.5 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20">
                          <Info className="w-5 h-5 text-[#D4AF37]" />
                        </div>
                        <div>
                          <h4 className="font-black text-white text-base">Backend Node Configuration</h4>
                          <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Database engine health logs</p>
                        </div>
                      </div>
                      <div className="space-y-3.5 text-xs text-white/70">
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          <span className="font-bold text-white/50">Primary Database Engine</span>
                          <span className="font-black text-white">Supabase PostgreSQL</span>
                        </div>
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          <span className="font-bold text-white/50">ORM query builder</span>
                          <span className="font-black text-white">Prisma client v6.19</span>
                        </div>
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          <span className="font-bold text-white/50">API gateway server</span>
                          <span className="font-black text-white">Express.js (Node v25.8)</span>
                        </div>
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          <span className="font-bold text-white/50">Active Session Admin</span>
                          <span className="font-black text-[#D4AF37]">{user.email}</span>
                        </div>
                      </div>
                    </Card>

                    {/* Quick shortcuts */}
                    <Card className="bg-[#0b1329]/20 backdrop-blur-md border-white/[0.05] rounded-3xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/[0.02] to-transparent rounded-bl-full pointer-events-none" />
                      <div className="flex items-center gap-3.5 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#800020]/10 flex items-center justify-center border border-[#800020]/20">
                          <Sliders className="w-5 h-5 text-[#800020]" />
                        </div>
                        <div>
                          <h4 className="font-black text-white text-base">Quick Content Actions</h4>
                          <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Fast shortcuts to edit panels</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { label: 'Update alert popup', id: 'welcome' },
                          { label: 'Change phone / settings', id: 'settings' },
                          { label: 'Edit menu list', id: 'navigation' },
                          { label: 'Manage core pillars', id: 'pillar-slides' },
                          { label: 'Manage degrees list', id: 'programs' },
                          { label: 'Upload PDF circulars', id: 'documents' }
                        ].map(act => (
                          <Button
                            key={act.id}
                            onClick={() => setActiveSection(act.id)}
                            className="bg-white/[0.02] border border-white/[0.05] hover:border-[#D4AF37]/35 text-white/80 hover:text-white justify-start px-4 h-11 text-xs font-bold rounded-xl transition-all hover:-translate-y-0.5 cursor-pointer"
                          >
                            {act.label}
                          </Button>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              ) : (
                /* ----------------- DYNAMIC DATA LIST / FORMS SECTIONS ----------------- */
                <div className="space-y-8">
                  {/* Action banner (for lists) */}
                  {activeSection !== 'settings' && activeSection !== 'welcome' && (
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-white/40 font-bold uppercase tracking-wider">
                        {loading ? 'fetching records...' : `${items.length} records found`}
                      </div>
                      
                      {activeSection !== 'inquiries' && activeSection !== 'placements' && activeSection !== 'payments' && (
                        <Button
                          onClick={() => openModal()}
                          className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#070b14] px-4 font-black uppercase tracking-wider text-xs rounded-xl h-10 flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] transition-transform"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add New Entry</span>
                        </Button>
                      )}
                    </div>
                  )}

                  {/* Loading Wrapper */}
                  {loading && items.length === 0 ? (
                    <div className="h-64 flex flex-col items-center justify-center">
                      <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin mb-2" />
                      <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Loading dynamic tables...</p>
                    </div>
                  ) : (
                    /* RENDER VIEW TABLES OR FORMS */
                    <div className="bg-[#0b1329]/10 border border-white/[0.05] rounded-3xl overflow-hidden shadow-lg">
                      {activeSection === 'settings' || activeSection === 'seo' || activeSection === 'welcome' || activeSection === 'hero3d' ? (
                        /* Static configuration forms */
                        <form onSubmit={handleStaticSubmit} className="p-8 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.keys(formData).filter(k => k !== 'id' && k !== 'updatedAt').filter(key => {
                              if (activeSection === 'seo') {
                                return key === 'seoTitle' || key === 'seoDescription' || key === 'seoKeywords';
                              } else if (activeSection === 'settings') {
                                return key !== 'seoTitle' && key !== 'seoDescription' && key !== 'seoKeywords';
                              }
                              return true;
                            }).map(key => {
                              const value = formData[key];
                              const isBoolean = typeof value === 'boolean';
                              const isLong = key === 'address' || key === 'seoDescription' || key === 'description' || key === 'subtitle' && activeSection === 'welcome';
                              
                              return (
                                <div key={key} className={`space-y-1.5 ${isLong ? 'md:col-span-2' : ''}`}>
                                  <label className="text-[10px] font-black text-white/50 tracking-wider uppercase ml-1">
                                    {key.replace(/([A-Z])/g, ' $1')}
                                  </label>
                                  {isBoolean ? (
                                    <div className="flex items-center gap-3 py-2 pl-1">
                                      <Switch 
                                        checked={value} 
                                        onCheckedChange={(checked) => setFormData({ ...formData, [key]: checked })} 
                                      />
                                      <span className="text-xs font-bold text-white/70">{value ? 'Active' : 'Disabled'}</span>
                                    </div>
                                  ) : isLong ? (
                                    <Textarea
                                      value={value || ''}
                                      onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                                      className="w-full bg-white/[0.02] border-white/[0.08] text-white rounded-xl focus:border-[#D4AF37] font-semibold text-xs py-3"
                                    />
                                  ) : (
                                    <div className="relative">
                                      <Input
                                        type="text"
                                        value={value || ''}
                                        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                                        className="w-full bg-white/[0.02] border-white/[0.08] text-white rounded-xl focus:border-[#D4AF37] h-10 font-semibold text-xs pr-10"
                                      />
                                      {(key === 'logoUrl' || key === 'imageUrl') && (
                                        <button 
                                          type="button" 
                                          onClick={() => fileInputRef.current?.click()}
                                          className="absolute right-3 top-2.5 w-5 h-5 text-white/40 hover:text-white"
                                        >
                                          <Upload className="w-4 h-4" />
                                        </button>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileUpload} 
                            style={{ display: 'none' }} 
                            accept="image/*,application/pdf"
                          />

                          <Button
                            type="submit"
                            disabled={loading || uploadingFile}
                            className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#070b14] px-6 font-black uppercase tracking-wider text-xs rounded-xl h-11 flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] transition-transform"
                          >
                            {loading || uploadingFile ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                            <span>Save Configuration</span>
                          </Button>
                        </form>
                      ) : (
                        /* CRUD Table lists */
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader className="bg-white/[0.02] border-b border-white/[0.05]">
                              <TableRow className="hover:bg-transparent border-b border-white/[0.05]">
                                {getTableHeaders().map(h => (
                                  <TableHead key={h} className="text-[10px] font-black text-white/50 tracking-widest uppercase py-4 pl-6">{h}</TableHead>
                                ))}
                                <TableHead className="text-[10px] font-black text-white/50 tracking-widest uppercase py-4 pl-6 text-right pr-8">Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            
                            <TableBody>
                              {items.length === 0 ? (
                                <TableRow>
                                  <TableCell colSpan={10} className="text-center py-12 text-xs text-white/30 font-bold uppercase tracking-widest">No entries recorded in database.</TableCell>
                                </TableRow>
                              ) : (
                                items.map((item, idx) => (
                                  <TableRow key={item.id || idx} className="hover:bg-white/[0.01] border-b border-white/[0.03]">
                                    {getRowData(item).map((val, cellIdx) => (
                                      <TableCell key={cellIdx} className="text-xs font-semibold py-4 pl-6 max-w-xs truncate text-white/80">{val}</TableCell>
                                    ))}
                                    <TableCell className="text-right py-4 pr-8 space-x-2">
                                      {activeSection !== 'inquiries' && activeSection !== 'placements' && activeSection !== 'payments' && (
                                        <Button
                                          onClick={() => openModal(item)}
                                          size="icon"
                                          variant="ghost"
                                          className="w-8 h-8 rounded-lg hover:bg-white/5 hover:text-[#D4AF37] text-white/40 cursor-pointer"
                                        >
                                          <Edit className="w-3.5 h-3.5" />
                                        </Button>
                                      )}
                                      <Button
                                        onClick={() => handleDelete(item.id)}
                                        size="icon"
                                        variant="ghost"
                                        className="w-8 h-8 rounded-lg hover:bg-red-500/10 hover:text-red-400 text-white/40 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))
                              )}
                            </TableBody>
                          </Table>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      {/* CRUD Edit / Create Modal Dialogue */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#0b1329] border border-white/[0.08] rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative z-10"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/[0.05] flex justify-between items-center bg-gradient-to-r from-[#800020]/25 to-transparent">
                <h3 className="text-sm font-black uppercase tracking-wider text-white">
                  {editItem ? 'Edit Entry Details' : 'Create New Entry'}
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-6 h-6 text-white/40 hover:text-white rounded-lg hover:bg-white/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCrudSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 gap-4">
                  {getFormFields().map(field => (
                    <div key={field.name} className="space-y-1.5">
                      <label className="text-[10px] font-black text-white/50 tracking-wider uppercase ml-1">
                        {field.label}
                      </label>
                      {field.type === 'switch' ? (
                        <div className="flex items-center gap-3 py-1">
                          <Switch 
                            checked={!!formData[field.name]} 
                            onCheckedChange={(checked) => setFormData({ ...formData, [field.name]: checked })} 
                          />
                          <span className="text-xs font-bold text-white/60">{formData[field.name] ? 'Active/True' : 'Disabled/False'}</span>
                        </div>
                      ) : field.type === 'textarea' ? (
                        <Textarea
                          required={field.required}
                          value={formData[field.name] || ''}
                          onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                          className="w-full bg-white/[0.02] border-white/[0.08] text-white rounded-xl focus:border-[#D4AF37] font-semibold text-xs py-2 min-h-24"
                        />
                      ) : field.type === 'select' ? (
                        <Select 
                          value={formData[field.name] || ''} 
                          onValueChange={(val) => setFormData({ ...formData, [field.name]: val })}
                        >
                          <SelectTrigger className="w-full bg-[#0b1329] border-white/[0.08] text-white rounded-xl focus:border-[#D4AF37] text-xs font-semibold h-10">
                            <SelectValue placeholder="Choose select value" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#0b1329] border-white/[0.08] text-white rounded-xl">
                            {field.options?.map((opt: any) => (
                              <SelectItem key={opt.value} value={opt.value} className="text-xs font-semibold hover:bg-white/5 focus:bg-white/5">{opt.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="relative">
                          <Input
                            required={field.required}
                            type={field.type}
                            value={formData[field.name] === undefined ? '' : formData[field.name]}
                            onChange={(e) => setFormData({ ...formData, [field.name]: field.type === 'number' ? parseInt(e.target.value) || 0 : e.target.value })}
                            className="w-full bg-white/[0.02] border-white/[0.08] text-white rounded-xl focus:border-[#D4AF37] h-10 font-semibold text-xs pr-10"
                          />
                          {field.uploadable && (
                            <button 
                              type="button" 
                              onClick={() => fileInputRef.current?.click()}
                              className="absolute right-3 top-2.5 w-5 h-5 text-white/40 hover:text-white"
                            >
                              <Upload className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  style={{ display: 'none' }} 
                  accept="image/*,application/pdf"
                />

                {/* Footer Save Button */}
                <div className="pt-4 border-t border-white/[0.05] flex justify-end gap-3 mt-6">
                  <Button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    variant="outline"
                    className="border-white/[0.08] hover:bg-white/5 text-white font-black uppercase tracking-wider text-xs rounded-xl h-11 px-5 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || uploadingFile}
                    className="bg-[#D4AF37] hover:bg-[#F4E5B0] text-[#070b14] px-6 font-black uppercase tracking-wider text-xs rounded-xl h-11 flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] transition-transform"
                  >
                    {loading || uploadingFile ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                    <span>{editItem ? 'Update changes' : 'Save entry'}</span>
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

  // Dynamic headers config helper
  function getTableHeaders() {
    switch (activeSection) {
      case 'navigation': return ['ID / Key', 'Title text', 'Hyperlink (href)', 'Order #', 'Parent ID'];
      case 'testimonials': return ['Avatar', 'Alumnae Name', 'Academic Title', 'Job Organization', 'Quote Message'];
      case 'programs': return ['ID', 'Degree Name', 'Stream Faculty', 'College Unit', 'Duration', 'Level', 'Order'];
      case 'faculty': return ['Photo', 'Name', 'Program ID', 'Designation', 'Type', 'Teaching Area', 'Experience', 'Education', 'Order'];
      case 'courses': return ['Icon', 'Stream Title', 'Description', 'Badge Tag', 'Order'];
      case 'about-tabs': return ['Key', 'Title Name', 'Highlights', 'Order'];
      case 'core-values': return ['Icon', 'Title', 'Description', 'Order'];
      case 'safety': return ['Icon', 'Safety Metric', 'Badge Highlight', 'Order'];
      case 'security': return ['Icon', 'Feature Name', 'Description', 'Stat Value', 'Stat Label', 'Order'];
      case 'services': return ['Icon', 'Portal Service', 'Description', 'Key Tags', 'Order'];
      case 'faqs': return ['Question', 'Answer text', 'Order'];
      case 'documents': return ['ID / Category', 'Circular Title', 'Doc Type', 'File Size', 'Order'];
      case 'achievements': return ['Title Description', 'Year', 'Category', 'Order'];
      case 'activities': return ['Icon', 'Committee Group', 'Description', 'Stat Counts', 'Order'];
      case 'facilities': return ['Icon', 'Facility Name', 'Description', 'Order'];
      case 'inquiries': return ['Ticket Ref', 'Sender Name', 'Email address', 'Phone', 'Subject', 'Message'];
      case 'placements': return ['Student Name', 'Target Company', 'Phone / Contact', 'Academic CGPA'];
      case 'payments': return ['Student ID / Name', 'Amount (INR)', 'Payment Status', 'Checkout PDF Code'];
      case 'news': return ['Type', 'Event Title', 'Schedule Date', 'Description', 'Order'];
      case 'notifications': return ['Ticker Text', 'Color Class', 'Badge Type', 'Status', 'Order'];
      case 'gallery': return ['Photo', 'Image Title', 'Category', 'Description', 'Order'];
      case 'hero-slides': return ['Photo', 'Slide Moto', 'Headline 1', 'Headline 2', 'Order'];
      case 'pillar-slides': return ['Photo', 'Pillar Title', 'Tagline', 'Accent Hex', 'Stat Value', 'Stat Label', 'Order'];
      case 'milestones': return ['Photo', 'Year', 'Period Tag', 'Milestone Title', 'Accent Hex', 'Stat Value', 'Stat Label', 'Order'];
      case 'stats': return ['Icon', 'Stats Value', 'Display suffix', 'Label', 'Order'];
      case 'users': return ['Email address', 'Name', 'Role Privilege'];
      default: return [];
    }
  }

  // Dynamic cell row map helper
  function getRowData(item: any) {
    switch (activeSection) {
      case 'navigation': return [item.id, item.title, item.href, item.order, item.parentId || 'Main Link'];
      case 'testimonials': return [item.avatar, item.name, item.role, item.company, item.quote];
      case 'programs': return [item.id, item.name, item.faculty, item.college, item.duration, item.level, item.order];
      case 'faculty': return [
        <img key={item.id} src={item.avatar} className="w-10 h-10 rounded-lg object-cover" />,
        item.name, item.programId, item.designation, (item.type || 'regular').toUpperCase(), item.teaching, item.experience, item.education, item.order
      ];
      case 'courses': return [item.icon, item.title, item.description, item.features, item.order];
      case 'about-tabs': return [item.key, item.title, item.highlights, item.order];
      case 'core-values': return [item.icon, item.title, item.description, item.order];
      case 'safety': return [item.icon, item.text, item.highlight, item.order];
      case 'security': return [item.icon, item.title, item.description, item.stat, item.statLabel, item.order];
      case 'services': return [item.icon, item.title, item.description, item.features, item.order];
      case 'faqs': return [item.question, item.answer, item.order];
      case 'documents': return [item.id, item.title, item.type, item.size, item.order];
      case 'achievements': return [item.title, item.year, item.category, item.order];
      case 'activities': return [item.icon, item.title, item.description, item.stats, item.order];
      case 'facilities': return [item.icon, item.title, item.description, item.order];
      case 'inquiries': return [item.ticketId, item.name, item.email, item.phone || 'none', item.subject, item.message];
      case 'placements': return [item.studentId, item.company, item.phone, item.gpa];
      case 'payments': return [item.studentId, `₹${item.amount.toFixed(2)}`, item.status.toUpperCase(), item.receiptPdf];
      case 'news': return [item.type.toUpperCase(), item.title, item.date, item.description, item.order];
      case 'notifications': return [item.text, item.color, item.type, item.isActive ? 'ACTIVE' : 'INACTIVE', item.order];
      case 'gallery': return [
        <img key={item.id} src={item.imageUrl} className="w-10 h-10 rounded-lg object-cover" />,
        item.title, item.category, item.description || 'none', item.order
      ];
      case 'hero-slides': return [
        <img key={item.id} src={item.imageUrl} className="w-10 h-10 rounded-lg object-cover" />,
        item.motto, item.title1, item.title2, item.order
      ];
      case 'pillar-slides': return [
        <img key={item.id} src={item.image} className="w-10 h-10 rounded-lg object-cover" />,
        item.title, item.tagline, item.accent, item.stat, item.statLabel, item.order
      ];
      case 'milestones': return [
        <img key={item.id} src={item.image} className="w-10 h-10 rounded-lg object-cover" />,
        item.year, item.period, item.title, item.color, item.stats, item.statsLabel, item.order
      ];
      case 'stats': return [item.icon, item.value, item.suffix, item.label, item.order];
      case 'users': return [item.email, item.name || 'none', item.role.toUpperCase()];
      default: return [];
    }
  }

  // Dynamic form editor field helper
  function getFormFields() {
    switch (activeSection) {
      case 'navigation': return [
        { label: 'Menu Key ID (e.g. contact)', name: 'id', type: 'text', required: true },
        { label: 'Display Menu Title', name: 'title', type: 'text', required: true },
        { label: 'Hyperlink href (e.g. /contact)', name: 'href', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true },
        { label: 'Parent Menu ID (Leave blank for main links)', name: 'parentId', type: 'text', required: false }
      ];
      case 'testimonials': return [
        { label: 'Name of Alumnae', name: 'name', type: 'text', required: true },
        { label: 'Avatar emoji / icon (e.g. 👩‍💼)', name: 'avatar', type: 'text', required: true },
        { label: 'Academic Title / Year (e.g. B.Com Graduate 2020)', name: 'role', type: 'text', required: true },
        { label: 'Current Job / Designation (e.g. Analyst at EY)', name: 'company', type: 'text', required: true },
        { label: 'Quote Testimony', name: 'quote', type: 'textarea', required: true }
      ];
      case 'programs': return [
        { label: 'Program ID / Slug (e.g. bcom)', name: 'id', type: 'text', required: true },
        { label: 'Course Name', name: 'name', type: 'text', required: true },
        { label: 'Stream Faculty', name: 'faculty', type: 'text', required: true },
        { label: 'College Unit (e.g. N.K. Jhota College)', name: 'college', type: 'text', required: true },
        { label: 'Duration (e.g. 3 Years)', name: 'duration', type: 'text', required: true },
        { label: 'Level (Undergraduate/Postgraduate)', name: 'level', type: 'text', required: true },
        { label: 'Display theme color (e.g. from-[#800020] to-[#A02030])', name: 'color', type: 'text', required: false },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'faculty': return [
        { label: 'Faculty Member ID', name: 'id', type: 'text', required: true },
        { label: 'Program ID (e.g. ba, bcom)', name: 'programId', type: 'select', required: true, options: [
          { label: 'Bachelor of Commerce (B.Com)', value: 'bcom' },
          { label: 'Master of Commerce (M.Com)', value: 'mcom' },
          { label: 'B.Com with Computer Applications', value: 'bcom-ca' },
          { label: 'Bachelor of Arts (B.A)', value: 'ba' },
          { label: 'Master of Arts (M.A) - English', value: 'ma-english' }
        ]},
        { label: 'Full Name', name: 'name', type: 'text', required: true },
        { label: 'Designation', name: 'designation', type: 'text', required: true },
        { label: 'Faculty Category Type', name: 'type', type: 'select', required: true, options: [
          { label: 'Regular Faculty', value: 'regular' },
          { label: 'Ad-hoc Faculty', value: 'adhoc' },
          { label: 'Visiting Faculty', value: 'visiting' }
        ], default: 'regular' },
        { label: 'Teaching Specialization', name: 'teaching', type: 'text', required: true },
        { label: 'Experience (e.g. 20 Years of Mentorship)', name: 'experience', type: 'text', required: true },
        { label: 'Education / Credentials', name: 'education', type: 'text', required: true },
        { label: 'Photo Avatar URL', name: 'avatar', type: 'text', required: true, uploadable: true },
        { label: 'Professional Biography / Description', name: 'bio', type: 'textarea', required: false },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'courses': return [
        { label: 'Course ID Key', name: 'id', type: 'text', required: true },
        { label: 'Vocational Stream Title', name: 'title', type: 'text', required: true },
        { label: 'Details / Description', name: 'description', type: 'textarea', required: true },
        { label: 'Emoji Icon (e.g. 👗)', name: 'icon', type: 'text', required: true },
        { label: 'Category / Tag (e.g. Creative Arts)', name: 'features', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'about-tabs': return [
        { label: 'Desk key ID (e.g. chairman)', name: 'id', type: 'text', required: true },
        { label: 'Desk key role (e.g. chairman)', name: 'key', type: 'text', required: true },
        { label: 'Leader Full Name', name: 'title', type: 'text', required: true },
        { label: 'Avatar Icon / Photo URL', name: 'icon', type: 'text', required: true, uploadable: true },
        { label: 'Quote / Desk message content (must be valid JSON matching deskData schema or pure text)', name: 'content', type: 'textarea', required: true },
        { label: 'Short Highlights Description', name: 'highlights', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'core-values': return [
        { label: 'Value ID', name: 'id', type: 'text', required: true },
        { label: 'Value Title', name: 'title', type: 'text', required: true },
        { label: 'Details / Description', name: 'description', type: 'textarea', required: true },
        { label: 'Lucide Icon Name (e.g. Award, Heart)', name: 'icon', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'safety': return [
        { label: 'Safety ID', name: 'id', type: 'text', required: true },
        { label: 'Safety Metric Policy Text', name: 'text', type: 'text', required: true },
        { label: 'Lucide Icon Name (e.g. Eye, Phone)', name: 'icon', type: 'text', required: true },
        { label: 'Badge Highlight (e.g. 24/7 Support)', name: 'highlight', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'security': return [
        { label: 'Security ID', name: 'id', type: 'text', required: true },
        { label: 'Feature Name', name: 'title', type: 'text', required: true },
        { label: 'Description Details', name: 'description', type: 'textarea', required: true },
        { label: 'Lucide Icon Name (e.g. Video, Fingerprint)', name: 'icon', type: 'text', required: true },
        { label: 'Badge Highlight (e.g. ID Verification)', name: 'highlight', type: 'text', required: true },
        { label: 'Statistic Value (e.g. 150+)', name: 'stat', type: 'text', required: true },
        { label: 'Statistic Label (e.g. Cameras Active)', name: 'statLabel', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'services': return [
        { label: 'Service ID slug (e.g. placement)', name: 'id', type: 'text', required: true },
        { label: 'Portal Service Title', name: 'title', type: 'text', required: true },
        { label: 'Service Description Details', name: 'description', type: 'textarea', required: true },
        { label: 'Lucide Icon Name (e.g. CreditCard, Briefcase)', name: 'icon', type: 'text', required: true },
        { label: 'Color Theme (e.g. from-[#800020] to-[#A02030])', name: 'color', type: 'text', required: true },
        { label: 'Key Features / Tags (comma separated list)', name: 'features', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'faqs': return [
        { label: 'Question Query Text', name: 'question', type: 'textarea', required: true },
        { label: 'Answer Response Text', name: 'answer', type: 'textarea', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'documents': return [
        { label: 'Document ID slug (e.g. calendar)', name: 'id', type: 'text', required: true },
        { label: 'Circular Title', name: 'title', type: 'text', required: true },
        { label: 'File Type (e.g. PDF)', name: 'type', type: 'text', required: true },
        { label: 'File Size (e.g. 1.2 MB)', name: 'size', type: 'text', required: true },
        { label: 'PDF file attachment URL', name: 'fileUrl', type: 'text', required: true, uploadable: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'achievements': return [
        { label: 'Achievement ID', name: 'id', type: 'text', required: true },
        { label: 'Co-curricular Achievement Title', name: 'title', type: 'text', required: true },
        { label: 'Awarded Year', name: 'year', type: 'text', required: true },
        { label: 'Category (Sports/Community/Academic)', name: 'category', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'activities': return [
        { label: 'Activity ID (e.g. nss)', name: 'id', type: 'text', required: true },
        { label: 'Activity / Committee Name', name: 'title', type: 'text', required: true },
        { label: 'Details Description', name: 'description', type: 'textarea', required: true },
        { label: 'Lucide Icon Name (e.g. Flag, Music, Dumbbell)', name: 'icon', type: 'text', required: true },
        { label: 'Stat description (e.g. 200+ Volunteers)', name: 'stats', type: 'text', required: true },
        { label: 'Color classes (e.g. from-orange-500 to-amber-500)', name: 'color', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'facilities': return [
        { label: 'Facility ID', name: 'id', type: 'text', required: true },
        { label: 'Campus Facility Name', name: 'title', type: 'text', required: true },
        { label: 'Emoji Icon (e.g. 🏫)', name: 'icon', type: 'text', required: true },
        { label: 'Facility Details Description', name: 'description', type: 'textarea', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'news': return [
        { label: 'News Event ID', name: 'id', type: 'text', required: true },
        { label: 'Post Category Type (news/event)', name: 'type', type: 'select', required: true, options: [{ label: 'News Post', value: 'news' }, { label: 'Event Schedule', value: 'event' }] },
        { label: 'Post Title', name: 'title', type: 'text', required: true },
        { label: 'Release Schedule Date (e.g. July 01, 2026)', name: 'date', type: 'text', required: true },
        { label: 'Timeline Description details', name: 'description', type: 'textarea', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'notifications': return [
        { label: 'Notification ID', name: 'id', type: 'text', required: true },
        { label: 'Ticker alert announcement text', name: 'text', type: 'text', required: true },
        { label: 'Color classes (e.g. text-[#D4AF37])', name: 'color', type: 'text', required: true },
        { label: 'Alert Type (admission/achievement/event/alert)', name: 'type', type: 'text', required: true },
        { label: 'Active status indicator', name: 'isActive', type: 'switch', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'gallery': return [
        { label: 'Photo Item ID', name: 'id', type: 'text', required: true },
        { label: 'Album Title', name: 'title', type: 'text', required: true },
        { label: 'Category Album (Campus/Academics/Vocational/Student Life)', name: 'category', type: 'text', required: true },
        { label: 'Details Description', name: 'description', type: 'textarea', required: false },
        { label: 'Photo URL', name: 'imageUrl', type: 'text', required: true, uploadable: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'hero-slides': return [
        { label: 'Slide ID', name: 'id', type: 'text', required: true },
        { label: 'Top slogan banner', name: 'slogan', type: 'text', required: true },
        { label: 'Slogan Highlight Word', name: 'word', type: 'text', required: true },
        { label: 'Headline Title 1', name: 'title1', type: 'text', required: true },
        { label: 'Headline Title 2', name: 'title2', type: 'text', required: true },
        { label: 'Headline Title 3 (Sub-institutions)', name: 'title3', type: 'text', required: true },
        { label: 'College Motto text', name: 'motto', type: 'text', required: true },
        { label: 'Details Description', name: 'description', type: 'textarea', required: true },
        { label: 'Slide Background Photo URL', name: 'imageUrl', type: 'text', required: true, uploadable: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'pillar-slides': return [
        { label: 'Pillar Title', name: 'title', type: 'text', required: true },
        { label: 'Tagline (e.g. SINCE 1951)', name: 'tagline', type: 'text', required: true },
        { label: 'Pillar Description', name: 'description', type: 'textarea', required: true },
        { label: 'Color Accent Hex Code (e.g. #800020)', name: 'accent', type: 'text', required: true },
        { label: 'Lucide Icon Name (GraduationCap, Award, Briefcase, Sparkles, BookOpen)', name: 'icon', type: 'text', required: true },
        { label: 'Banner Image URL / File', name: 'image', type: 'text', required: true, uploadable: true },
        { label: 'Statistic Counter Value (e.g. 75+)', name: 'stat', type: 'text', required: true },
        { label: 'Statistic Label (e.g. Years of Trust)', name: 'statLabel', type: 'text', required: true },
        { label: 'Side Testimonial Quote Text', name: 'quoteText', type: 'textarea', required: true },
        { label: 'Features Checklist (Semi-colon separated, e.g. Feature 1; Feature 2)', name: 'features', type: 'textarea', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'milestones': return [
        { label: 'Milestone Year (e.g. 1951)', name: 'year', type: 'text', required: true },
        { label: 'Period Era Tag (e.g. FOUNDATION ERA)', name: 'period', type: 'text', required: true },
        { label: 'Milestone Title', name: 'title', type: 'text', required: true },
        { label: 'Milestone Description', name: 'description', type: 'textarea', required: true },
        { label: 'Theme Accent Color Hex (e.g. #800020)', name: 'color', type: 'text', required: true },
        { label: 'Showcase Image URL / Path', name: 'image', type: 'text', required: true, uploadable: true },
        { label: 'Quick Stat Value (e.g. 15k+)', name: 'stats', type: 'text', required: true },
        { label: 'Quick Stat Label (e.g. Global Alumnae)', name: 'statsLabel', type: 'text', required: true },
        { label: 'Side Highlight Quote Text', name: 'quote', type: 'textarea', required: true },
        { label: 'Features Bullet Checklist (Semi-colon separated)', name: 'features', type: 'textarea', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'stats': return [
        { label: 'Stat ID', name: 'id', type: 'text', required: true },
        { label: 'Lucide Icon Name (e.g. GraduationCap)', name: 'icon', type: 'text', required: true },
        { label: 'Counter Value Target', name: 'value', type: 'number', required: true },
        { label: 'Value suffix display (e.g. +)', name: 'suffix', type: 'text', required: false },
        { label: 'Counter Label title', name: 'label', type: 'text', required: true },
        { label: 'Featured badge status', name: 'featured', type: 'switch', required: true },
        { label: 'Short description details', name: 'description', type: 'text', required: true },
        { label: 'Sort Order Priority', name: 'order', type: 'number', required: true }
      ];
      case 'users': return [
        { label: 'Email address', name: 'email', type: 'email', required: true },
        { label: 'Staff Full Name', name: 'name', type: 'text', required: true },
        { label: 'Secret Password (leave blank on update to keep current)', name: 'password', type: 'password', required: !editItem },
        { label: 'System Privilege Role', name: 'role', type: 'select', required: true, options: [{ label: 'Administrator', value: 'admin' }] }
      ];
      default: return [];
    }
  }
}
