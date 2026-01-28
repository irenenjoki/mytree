import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  TreePine, FileText, Users, Facebook, Twitter, Linkedin, Instagram,
  ChevronRight, PlusCircle, BookOpen, Share2, Lock, Camera, Mail, Phone, MapPin, ShieldCheck,
  ArrowLeft, UserPlus, LogIn, Leaf
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Color palette (unchanged)
const COLORS = {
  green: '#166534', 
  sage: '#A7F3D0',  
  gold: '#FBBF24',  
  dark: '#064E3B',  
  black: '#070707'
};

// Particle class – improved fade & density control
class Particle {
  constructor(canvasHeight, ctx) {
    this.canvasHeight = canvasHeight;
    this.ctx = ctx;
    this.reset();
    this.y = Math.random() * this.canvasHeight * 0.7; // start higher
  }

  reset() {
    this.x = Math.random() * this.ctx.canvas.width;
    this.y = this.canvasHeight + 30;
    this.size = Math.random() * 2.2 + 0.6;
    this.speed = Math.random() * 0.4 + 0.25;
    this.alpha = Math.random() * 0.35 + 0.12;
    this.drift = (Math.random() - 0.5) * 0.25;
  }

  update() {
    this.y -= this.speed;
    this.x += this.drift;
    if (this.y < this.canvasHeight * 0.25) {
      this.alpha = Math.max(0, (this.y / (this.canvasHeight * 0.25)) * 0.45);
    }
    if (this.y < -this.size * 2 || this.alpha <= 0) {
      this.reset();
    }
  }

  draw() {
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    this.ctx.fillStyle = `rgba(167, 243, 208, ${this.alpha})`;
    this.ctx.fill();
  }
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } }
};

const App = () => {
  const canvasRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 70; // slightly denser but still performant

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resizeCanvas();
      particles = Array.from({ length: particleCount }, () => new Particle(canvas.height, ctx));
    };

    let animationFrameId;
    const animate = () => {
      ctx.fillStyle = COLORS.green;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const featureTabs = [
    { 
      title: "Tree Builder", 
      icon: <TreePine className="w-6 h-6" />, 
      content: "Intuitive interface to manually map generations, add portraits, connect siblings, and build rich family structures with unlimited nodes.",
      stat: "Unlimited Nodes",
    },
    { 
      title: "Story Archive", 
      icon: <BookOpen className="w-6 h-6" />, 
      content: "Preserve more than dates — upload voice recordings, scanned documents, letters, photos, and detailed biographies for every family member.",
      stat: "Lossless Storage",
    },
    { 
      title: "Private Sharing", 
      icon: <Share2 className="w-6 h-6" />, 
      content: "Securely invite family members to collaborate. Build your shared history in a private, invite-only space — never exposed to the public web.",
      stat: "Invite Only",
    }
  ];

  const handleAuthRedirect = () => {
    navigate("/register");
  };

  return (
    <div className="bg-white font-sans selection:bg-[#FBBF24]/30 selection:text-[#064E3B]">

      {/* Header – glassmorphism + better spacing */}
      <header className="sticky top-0 z-50 bg-[#166534]/85 backdrop-blur-lg border-b border-[#A7F3D0]/10 shadow-lg">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-[#FBBF24] p-2 rounded-xl shadow-md">
              <TreePine className="w-7 h-7 text-[#064E3B]" />
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              HERITAGE <span className="text-[#A7F3D0]">ROOTS</span>
            </span>
          </div>

          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate('/gurantee')}
              className="hidden md:block text-[#A7F3D0] text-sm font-semibold uppercase tracking-wider hover:text-white transition-colors"
            >
              Terms
            </button>
            <button 
              onClick={handleAuthRedirect}
              className="bg-[#FBBF24] text-[#064E3B] px-7 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-95"
            >
              Sign In
            </button>
          </div>
        </nav>
      </header>

      {/* Hero – improved typography, spacing, button contrast */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#166534]">
        <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-24 lg:py-0">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/12 border border-white/20 text-[#A7F3D0] text-xs font-bold uppercase tracking-[0.25em] mb-10">
              <Leaf className="w-4 h-4" /> Digital Family Legacy
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-10">
              Connect the <span className="text-[#FBBF24]">Generations</span>.<br />
              <span className="font-light italic opacity-90">Preserve Your Story.</span>
            </h1>
            <p className="text-xl text-[#D1FAE5] max-w-xl mb-12 leading-relaxed font-light">
              A beautiful, private space to manually curate your family history — add members, memories, documents and ensure your legacy lives forever.
            </p>
            <div className="flex flex-wrap gap-5">
              <button 
                onClick={handleAuthRedirect}
                className="bg-[#FBBF24] text-[#064E3B] px-12 py-5 rounded-2xl font-bold text-base uppercase tracking-wider shadow-2xl hover:bg-yellow-300 transition-all hover:scale-[1.04] active:scale-95"
              >
                Start Your Tree
              </button>
            </div>
          </motion.div>

          {/* Visual – better border-radius, shadow, hover scale */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.4, duration: 1.1 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-[#FBBF24]/8 blur-3xl rounded-full" />
            <div className="relative border border-white/15 p-5 rounded-3xl bg-white/8 backdrop-blur-xl shadow-2xl overflow-hidden group hover:shadow-3xl transition-shadow duration-500">
              <img 
                src="src\components\images\familytree.png" // ← use public/ or correct path
                alt="Family Tree Visualization"
                className="w-full h-auto rounded-2xl border border-white/10 shadow-inner transform transition-transform duration-700 group-hover:scale-[1.03]"
                onError={e => {
                  e.target.onerror = null;
                  e.target.src = '/images/familytree-fallback.jpg'; // prepare fallback
                }}
              />
              <div className="absolute top-10 right-10 bg-[#FBBF24] p-5 rounded-2xl shadow-xl transform rotate-6 group-hover:rotate-3 transition-transform duration-500">
                <Users className="w-10 h-10 text-[#064E3B]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features – cleaner cards, better mobile stacking */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-[#166534] font-bold uppercase tracking-[0.35em] text-sm mb-5">Core Strengths</h2>
            <p className="text-5xl font-extrabold text-[#064E3B] tracking-tight">What Makes Heritage Roots Special</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left sidebar – vertical nav */}
            <div className="lg:col-span-4 space-y-5">
              {featureTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full flex items-center justify-between p-7 rounded-2xl transition-all border border-gray-200 ${
                    activeTab === idx 
                      ? 'bg-[#166534] text-white border-[#166534] shadow-xl shadow-[#166534]/20' 
                      : 'bg-gray-50 hover:border-[#A7F3D0]/40 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-5 font-semibold uppercase tracking-wider text-sm">
                    <div className={`p-3 rounded-xl ${activeTab === idx ? 'bg-[#FBBF24]/20' : 'bg-gray-100'}`}>
                      {tab.icon}
                    </div>
                    {tab.title}
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform ${activeTab === idx ? 'rotate-90' : ''}`} />
                </button>
              ))}
            </div>
            
            {/* Right content – animated card */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-3xl p-10 lg:p-14 shadow-xl min-h-[420px] flex flex-col"
                >
                  <div className="mb-8 p-5 bg-[#FBBF24]/15 rounded-2xl w-fit text-[#166534]">
                    {featureTabs[activeTab].icon}
                  </div>
                  <h3 className="text-4xl font-extrabold text-[#064E3B] mb-6 tracking-tight">
                    {featureTabs[activeTab].title}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mb-12">
                    {featureTabs[activeTab].content}
                  </p>
                  
                  <div className="mt-auto flex gap-16 border-t border-gray-200 pt-10">
                    <div>
                      <p className="text-xs font-bold text-[#166534] uppercase tracking-widest mb-2">Scale</p>
                      <p className="text-3xl font-extrabold text-[#064E3B]">{featureTabs[activeTab].stat}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#166534] uppercase tracking-widest mb-2">Ownership</p>
                      <p className="text-3xl font-extrabold text-[#064E3B]">You Control</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Mid block – softer skew, better contrast */}
      <section className="bg-[#A7F3D0]/60 py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
          <div className="lg:w-3/5">
            <h3 className="text-5xl lg:text-6xl font-extrabold text-[#064E3B] leading-tight mb-8">
              Don’t Let Stories Disappear.
            </h3>
            <p className="text-2xl text-[#166534] font-light leading-relaxed max-w-3xl">
              We exist to help you immortalize every person who shaped your life — a timeless gift to your descendants.
            </p>
          </div>
          <div className="lg:w-2/5">
            <div className="bg-[#064E3B]/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <Lock className="w-14 h-14 text-[#FBBF24] mb-8" />
              <h4 className="text-2xl font-bold text-white mb-4">End-to-End Encrypted</h4>
              <p className="text-[#A7F3D0] text-lg">
                Your family memories stay private — never shared, never indexed, never sold.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#166534]/5 to-transparent pointer-events-none" />
      </section>

      {/* Final CTA – bigger, bolder */}
      <section className="py-40 bg-[#064E3B] text-white text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-10 tracking-tight leading-tight">
            Ready to Preserve<br />Your Legacy?
          </h2>
          <p className="text-2xl text-[#A7F3D0] mb-14 font-light opacity-90 max-w-3xl mx-auto">
            Join families around the world who are building private, meaningful bridges between past and future.
          </p>
          <button 
            onClick={handleAuthRedirect}
            className="bg-[#FBBF24] text-[#064E3B] text-xl font-bold px-16 py-7 rounded-3xl shadow-2xl hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95"
          >
            Create Your Free Tree
          </button>
        </div>
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <TreePine className="absolute -left-24 -bottom-32 w-[28rem] h-[28rem] rotate-12" />
          <TreePine className="absolute -right-24 -top-32 w-[28rem] h-[28rem] -rotate-12" />
        </div>
      </section>

      {/* Footer – refined spacing */}
      <footer className="bg-[#070707] text-white pt-28 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-10">
              <TreePine className="text-[#FBBF24] w-10 h-10" />
              <span className="font-extrabold text-3xl tracking-tight uppercase">Heritage Roots</span>
            </div>
            <p className="text-white/50 max-w-md mb-12 leading-relaxed italic">
              "History gains power when written by those who lived it."
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="p-4 rounded-full bg-white/8 hover:bg-[#FBBF24] hover:text-[#064E3B] transition-colors">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Other footer columns unchanged but with better text sizes/spacing */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.35em] text-[#FBBF24] mb-10">Resources</h5>
            <ul className="space-y-5 text-sm font-semibold text-white/40 uppercase tracking-wider">
              <li className="hover:text-white cursor-pointer transition-colors">Tree Builder</li>
              <li className="hover:text-white cursor-pointer transition-colors">Document Vault</li>
              <li className="hover:text-white cursor-pointer transition-colors">Research Tools</li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.35em] text-[#FBBF24] mb-10">Legal</h5>
            <ul className="space-y-5 text-sm font-semibold text-white/40 uppercase tracking-wider">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Charter</li>
              <li className="hover:text-white cursor-pointer transition-colors">Data Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors underline decoration-[#FBBF24]/60">Terms of Service</li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.35em] text-[#FBBF24] mb-10">Contact</h5>
            <ul className="space-y-5 text-sm font-semibold text-white/40 uppercase tracking-wider">
              <li className="flex items-center gap-3"><Mail className="w-4 h-4" /> support@heritageroots.com</li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> +254 711 345 897</li>
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> Global</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/8 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-[0.4em] text-white/30">
          <span>© 2026 NaNatec Ltd. All rights reserved.</span>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <ShieldCheck className="w-4 h-4 text-[#FBBF24]" />
            <span>Encrypted & Private</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;