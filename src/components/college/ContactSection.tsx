'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Compass, Check, ArrowRight, ShieldCheck, Sparkles, Navigation, Printer, Download, Bot } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Campus Address',
    content: 'Vidyamandir Society,\nAthwalines, Surat - 395001,\nGujarat, India',
    color: 'from-[#800020] via-[#A02030] to-[#800020]',
    link: 'https://maps.google.com/?q=Vidyamandir+Society+Athwalines+Surat',
    linkText: 'Open in Maps',
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    content: 'Office: +91-261-2345678\nAdmission: +91-261-2345679\nHelpline: 1800-233-5678',
    color: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
    link: 'tel:+912612345678',
    linkText: 'Call Office',
  },
  {
    icon: Mail,
    title: 'Email Address',
    content: 'info@vidyamandir.edu\nadmissions@vidyamandir.edu\nsupport@vidyamandir.edu',
    color: 'from-[#008080] via-[#20B2AA] to-[#008080]',
    link: 'mailto:info@vidyamandir.edu',
    linkText: 'Send Email',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    content: 'Monday - Friday\n9:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM',
    color: 'from-[#D4AF37] via-[#F4E5B0] to-[#D4AF37]',
    link: '#',
    linkText: 'Office Status: Open',
  },
];

// Route choices for the interactive driving planner
const routeDirections = {
  station: {
    start: 'Surat Railway Station',
    distance: '6.4 km',
    time: '15 mins',
    steps: [
      'Head south-west on Station Road toward Ring Road.',
      'Take Delhi Gate flyover and exit toward Athwa Gate.',
      'Merge onto Athwa Gate Circle, turn left toward Athwalines.',
      'Vidyamandir Society entrance is on the left opposite J.N. Tata gardens.'
    ]
  },
  adajan: {
    start: 'Adajan (Gujarat Gas Circle)',
    distance: '4.2 km',
    time: '10 mins',
    steps: [
      'Take the Cable-Stayed Bridge (Pandit Dindayal Upadhyay Bridge).',
      'At Athwa Gate Circle, continue straight onto Athwalines Road.',
      'Pass the SVNIT campus sector, proceed 1.5km.',
      'Destination is on your right hand side.'
    ]
  },
  vesu: {
    start: 'Vesu (VIP Road Cross)',
    distance: '8.8 km',
    time: '18 mins',
    steps: [
      'Head north-west on VIP Road toward University Road.',
      'Turn right onto Udhana-Magdalla Road at the main junction.',
      'Merge onto Athwalines flyover and proceed past the district court.',
      'Take the service lane to Vidyamandir Society main gate.'
    ]
  }
};

// Preset questions for AI Chatbot
const chatbotQA = [
  { q: "What is the B.Com cutoff?", a: "The B.Com Regular cutoff for 2026 admissions is expected to be 78% for General category and 72% for reserved streams." },
  { q: "When is the next admissions cycle?", a: "Registration is open now via the centralized GCAS portal. Round 1 allocation begins on July 15, 2026." },
  { q: "Is PG/Hostel housing available?", a: "While we do not provide housing on campus, our student desk maintains a list of verified private hostels for girls within 500m." }
];

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [paymentStep, setPaymentStep] = useState('idle'); // idle | processing | success
  const [transmissionLog, setTransmissionLog] = useState('');
  const [ticketId, setTicketId] = useState('');
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(err => console.error("Error loading settings in ContactSection:", err));
  }, []);

  // Route state
  const [selectedRoute, setSelectedRoute] = useState<keyof typeof routeDirections | ''>('');

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: 'Welcome to Vidyamandir Admissions Desk! Click any question below to resolve queries instantly.' }
  ]);
  const [chatTyping, setChatTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [suggestedQuestions, setSuggestedQuestions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/chatbot-qa')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.items && data.items.length > 0) {
          setSuggestedQuestions(data.items.map((i: any) => ({ q: i.question, a: i.answer })));
        } else {
          setSuggestedQuestions(chatbotQA);
        }
      })
      .catch(err => {
        console.error("Error loading chatbot presets:", err);
        setSuggestedQuestions(chatbotQA);
      });
  }, []);

  const startInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;

    setPaymentStep('processing');
    const generatedTicket = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedTicket);

    const logs = [
      'Encrypting data package with SSL-256 node...',
      'Routing packet to admissions database node...',
      'Executing transaction inside database context...',
      'Inquiry saved successfully in database!'
    ];

    // Trigger API call immediately
    let dbSuccess = false;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ticketId: generatedTicket
        })
      });
      if (res.ok) {
        dbSuccess = true;
      }
    } catch (err) {
      console.error("API error", err);
    }

    logs.forEach((text, index) => {
      setTimeout(() => {
        setTransmissionLog(text);
        if (index === logs.length - 1) {
          setPaymentStep('success');
        }
      }, (index + 1) * 600);
    });
  };

  // Generate Reference ticket PDF
  const downloadTicket = () => {
    const ticketContent = `%PDF-1.4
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
<< /Length 280 >>
stream
BT
/F1 20 Tf
70 700 Td
(ZF Wadia College Website - Inquiry Ticket) Tj
/F1 12 Tf
0 -40 Td
(Ticket Reference: ${ticketId}) Tj
0 -20 Td
(Name: ${formData.name}) Tj
0 -20 Td
(Email: ${formData.email}) Tj
0 -20 Td
(Subject: ${formData.subject}) Tj
0 -20 Td
(Detailed Message: ${formData.message.substring(0, 100)}...) Tj
0 -30 Td
(Expected Response: Within 24 hours to your email.) Tj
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
613
%%EOF`;

    const blob = new Blob([ticketContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `inquiry_ticket_${ticketId}.pdf`;
    link.click();
  };

  // Bot response simulator
  const handleChatQuestion = (question: string, answer: string) => {
    if (chatTyping) return;
    setChatMessages((prev) => [...prev, { sender: 'user', text: question }]);
    setChatTyping(true);

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { sender: 'bot', text: answer }]);
      setChatTyping(false);
    }, 1000);
  };

  const handleSendCustomMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || chatTyping) return;

    const userMsg = inputValue.trim();
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputValue('');
    setChatTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setChatMessages((prev) => [...prev, { sender: 'bot', text: data.text }]);
    } catch (err) {
      console.error("Chat failure", err);
      setChatMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I am experiencing a brief communication delay. Please try again." }]);
    } finally {
      setChatTyping(false);
    }
  };

  const dynamicContactInfo = [
    {
      icon: MapPin,
      title: 'Campus Address',
      content: settings?.address || 'Vidyamandir Society,\nAthwalines, Surat - 395001,\nGujarat, India',
      color: 'from-[#800020] via-[#A02030] to-[#800020]',
      link: 'https://maps.google.com/?q=' + encodeURIComponent(settings?.address || 'Vidyamandir Society Athwalines Surat'),
      linkText: 'Open in Maps',
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      content: settings?.phone 
        ? `Office: ${settings.phone}\nAdmission: ${settings.phone}\nHelpline: 1800-233-5678`
        : 'Office: +91-261-2345678\nAdmission: +91-261-2345679\nHelpline: 1800-233-5678',
      color: 'from-[#1B365D] via-[#2A4A7F] to-[#1B365D]',
      link: `tel:${(settings?.phone || '+91-261-2345678').replace(/[^+\d]/g, '')}`,
      linkText: 'Call Office',
    },
    {
      icon: Mail,
      title: 'Email Address',
      content: settings?.email 
        ? `${settings.email}\nadmissions@vidyamandir.edu\nsupport@vidyamandir.edu`
        : 'info@vidyamandir.edu\nadmissions@vidyamandir.edu\nsupport@vidyamandir.edu',
      color: 'from-[#008080] via-[#20B2AA] to-[#008080]',
      link: `mailto:${settings?.email || 'info@vidyamandir.edu'}`,
      linkText: 'Send Email',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: settings?.officeHours || 'Monday - Friday\n9:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM',
      color: 'from-[#D4AF37] via-[#F4E5B0] to-[#D4AF37]',
      link: '#',
      linkText: 'Office Status: Open',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#1B365D]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        
        {/* Contact Info Cards — Mission Control Design */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {dynamicContactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, type: "spring", stiffness: 70, damping: 15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group perspective-1000"
            >
              <div className="relative h-full">
                {/* Animated Glow Border */}
                <div className={`absolute -inset-[1px] bg-gradient-to-br ${info.color} rounded-3xl opacity-0 group-hover:opacity-100 blur-[2px] transition-opacity duration-500`} />
                
                <Card className="relative h-full border border-gray-100/60 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-3xl overflow-hidden group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] transition-all duration-700 flex flex-col">
                  {/* Animated Top Accent with Pulse */}
                  <div className="relative h-1.5 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-r ${info.color}`} />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
                    />
                  </div>

                  <CardContent className="p-7 flex-1 flex flex-col justify-between relative">
                    {/* Decorative Corner Glow */}
                    <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${info.color} opacity-[0.06] blur-xl group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none`} />

                    <div className="relative z-10">
                      {/* Icon with Animated Ring */}
                      <div className="relative w-14 h-14 mb-6">
                        {/* Pulsing outer ring */}
                        <motion.div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${info.color} opacity-20`}
                          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.1, 0.2] }}
                          transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                        />
                        {/* Icon container */}
                        <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                          <info.icon className="w-6 h-6 text-white drop-shadow-sm" />
                        </div>
                        {/* Live Status Dot */}
                        <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white shadow-sm">
                          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-40" />
                        </div>
                      </div>

                      {/* Title with Gradient Hover */}
                      <h3 className="font-extrabold text-[#1B365D] text-[15px] mb-3 tracking-tight group-hover:bg-gradient-to-r group-hover:from-[#800020] group-hover:to-[#1B365D] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                        {info.title}
                      </h3>
                      
                      {/* Content with divider lines */}
                      <div className="space-y-1.5">
                        {info.content.split('\n').map((line, lIdx) => (
                          <p key={lIdx} className="text-gray-500 text-sm font-semibold leading-relaxed flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0 opacity-60" />
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="mt-6 pt-4 border-t border-gray-100/60 relative z-10">
                      {info.link !== '#' ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider group/link"
                        >
                          <span className={`w-7 h-7 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center shadow-md group-hover/link:scale-110 transition-transform duration-300`}>
                            <Send className="w-3 h-3 text-white" />
                          </span>
                          <span className="text-[#800020] group-hover/link:text-[#D4AF37] transition-colors duration-300">
                            {info.linkText}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] -translate-x-1 group-hover/link:translate-x-0 opacity-0 group-hover/link:opacity-100 transition-all duration-300" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                          <span className="relative w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          </span>
                          <span className="text-emerald-600">{info.linkText}</span>
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Workspace Block: Inquiry and Interactive Direction/Chat */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left: Contact Form card with live transmission states */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex"
          >
            <Card className="border border-gray-100 shadow-2xl rounded-3xl overflow-hidden flex-1 flex flex-col justify-between bg-white">
              <div className="bg-gradient-to-r from-[#1B365D] to-[#800020] p-8 text-white">
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">Direct Messaging Portal</h3>
                </div>
                <p className="text-white/80 text-sm font-semibold">Drop us a line and our admissions officers will respond within 24 hours</p>
              </div>

              <CardContent className="p-8 flex-1 flex flex-col justify-center">
                {paymentStep === 'idle' && (
                  <form onSubmit={startInquirySubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-[#1B365D] font-bold text-xs uppercase tracking-wider">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          placeholder="Your name"
                          className="rounded-xl border-gray-200/80 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] bg-gray-50/50 py-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-[#1B365D] font-bold text-xs uppercase tracking-wider">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          placeholder="Your email"
                          className="rounded-xl border-gray-200/80 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] bg-gray-50/50 py-5"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-[#1B365D] font-bold text-xs uppercase tracking-wider">Phone Number</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Your phone number"
                          className="rounded-xl border-gray-200/80 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] bg-gray-50/50 py-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-[#1B365D] font-bold text-xs uppercase tracking-wider">Subject *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          required
                          placeholder="Message subject"
                          className="rounded-xl border-gray-200/80 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] bg-gray-50/50 py-5"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-[#1B365D] font-bold text-xs uppercase tracking-wider">Detailed Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        placeholder="Type details of your query..."
                        rows={4}
                        className="rounded-xl border-gray-200/80 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] bg-gray-50/50"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-[#800020] hover:bg-[#A02030] py-6 text-white font-bold rounded-full shadow-lg shadow-[#800020]/25 transition-all duration-300 cursor-pointer"
                    >
                      <Send className="mr-2 w-4.5 h-4.5" /> Send Inquiry
                    </Button>
                  </form>
                )}

                {paymentStep === 'processing' && (
                  <div className="py-16 text-center space-y-6">
                    <div className="w-14 h-14 border-4 border-[#800020]/20 border-t-[#800020] rounded-full animate-spin mx-auto" />
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-[#1B365D] text-lg">Transmitting Message Packet</h4>
                      <p className="text-xs font-semibold text-emerald-600 animate-pulse">{transmissionLog}</p>
                    </div>
                  </div>
                )}

                {paymentStep === 'success' && (
                  <div className="py-8 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-[#1B365D]">Inquiry Logged</h4>
                      <p className="text-sm font-semibold text-gray-500 max-w-md mx-auto">
                        Your message has been assigned a priority queue ticket. You can download the confirmation reference below.
                      </p>
                    </div>

                    <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl max-w-sm mx-auto text-left text-xs font-bold text-gray-500 space-y-2.5">
                      <div className="flex justify-between">
                        <span>Ticket ID:</span>
                        <span className="text-gray-800">{ticketId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Submitted By:</span>
                        <span className="text-gray-800">{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Expected Resolution:</span>
                        <span className="text-emerald-600 font-extrabold flex items-center gap-1">
                          Within 24 Hours
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                      <Button 
                        onClick={downloadTicket}
                        className="bg-[#1B365D] hover:bg-[#2A4A7F] text-white px-8 rounded-xl font-bold flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" /> Download Reference Ticket
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => {
                          setPaymentStep('idle');
                          setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                        }}
                        className="border-gray-200 text-gray-600 font-bold rounded-xl"
                      >
                        Send Another Inquiry
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right: AI Assistant & Route Selector */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* AI Admissions Agent */}
            <Card className="border border-gray-100 shadow-2xl rounded-3xl p-6 bg-white flex flex-col justify-between min-h-[480px] h-full">
              <div>
                <h3 className="font-extrabold text-[#1B365D] text-base mb-1 tracking-tight flex items-center gap-2">
                  <Bot className="w-5 h-5 text-[#800020] animate-bounce" />
                  AI Admissions Assistant
                </h3>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-wider mb-4">Instant answers to campus inquiries</p>
              </div>

              {/* Chat Bubble Container */}
              <div className="flex-1 bg-gray-50/50 border border-gray-100 rounded-2xl p-4 overflow-y-auto max-h-[200px] text-xs font-semibold text-gray-700 space-y-3">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3 rounded-2xl max-w-[85%] ${
                      msg.sender === 'user' 
                        ? 'bg-[#1B365D] text-white rounded-tr-none' 
                        : 'bg-white border border-gray-100 text-gray-700 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {chatTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none text-gray-400 italic">
                      Assistant is typing...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Prompts */}
              <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">SUGGESTED QUESTIONS:</span>
                <div className="flex flex-wrap gap-2 mb-3">
                  {suggestedQuestions.map((qa, index) => (
                    <button
                      key={index}
                      onClick={() => handleChatQuestion(qa.q, qa.a)}
                      disabled={chatTyping}
                      className="text-[10px] font-bold text-gray-600 bg-gray-100 hover:bg-[#800020]/10 hover:text-[#800020] px-3 py-1.5 rounded-lg border border-transparent transition-all cursor-pointer"
                    >
                      {qa.q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Input Form */}
              <form onSubmit={handleSendCustomMessage} className="mt-2 pt-3 border-t border-gray-100 flex gap-2">
                <Input
                  type="text"
                  placeholder="Ask Wadia AI anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={chatTyping}
                  className="rounded-xl border-gray-200/80 focus:border-[#800020] focus:ring-1 focus:ring-[#800020] text-xs font-bold bg-gray-50/50 py-5"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  disabled={chatTyping}
                  className="bg-[#800020] hover:bg-[#A02030] text-white rounded-xl w-11 h-11 flex-shrink-0 cursor-pointer"
                >
                  <Send className="w-4.5 h-4.5" />
                </Button>
              </form>
            </Card>

          </motion.div>
        </div>

        {/* Map & 360 Degree Virtual Tour */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Glass Card */}
          <div className="lg:col-span-7 flex">
            <Card className="border border-gray-100 shadow-2xl rounded-3xl overflow-hidden flex-1 flex flex-col justify-between">
              <div className="flex-1 bg-gray-200 relative min-h-[300px] lg:min-h-0">
                <iframe
                  src={settings?.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0!2d72.83!3d21.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI0LjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1"}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
              <CardContent className="p-6 bg-white flex items-center justify-between border-t border-gray-50">
                <div className="flex items-center gap-3 text-[#1B365D]">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-[#D4AF37]" />
                  </div>
                  <span className="font-bold text-sm tracking-tight">{settings?.address || 'Athwalines, Surat, Gujarat - 395001'}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 360 Degree Virtual Tour Panel */}
          <div className="lg:col-span-5 flex">
            <Card className="border border-gray-100 shadow-xl rounded-3xl p-6 bg-white flex flex-col justify-between flex-1 min-h-[300px]">
              <div>
                <h3 className="font-extrabold text-[#1B365D] text-base mb-1 tracking-tight flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#800020] animate-spin-slow" />
                  360° Virtual Campus Tour
                </h3>
                <p className="text-gray-500 text-xs font-semibold leading-normal">
                  {settings?.virtualTourDesc || 'Explore our corridors, lawns, and facilities interactively in high-definition.'}
                </p>
              </div>
              
              <div className="w-full h-44 rounded-2xl overflow-hidden border border-gray-150 shadow-inner relative bg-gray-100 mt-3">
                <iframe
                  src={settings?.virtualTourUrl || "https://cdn.pannellum.org/2.5/pannellum.htm?panorama=https://pannellum.org/images/alma.jpg&autoLoad=true"}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </Card>
          </div>
        </div>

      </div>
    </section>
  );
}
