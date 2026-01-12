import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  TreePine, FileText, Users, Facebook, Twitter, Linkedin, Instagram,
  ChevronRight, PlusCircle, BookOpen, Share2, Lock, Camera, Mail, Phone, MapPin, ShieldCheck,
  ArrowLeft, UserPlus, LogIn
} from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // <-- import useNavigate
// Define the custom color palette
const COLORS = {
  green: '#166534', 
  sage: '#A7F3D0',  
  gold: '#FBBF24',  
  dark: '#064E3B',  
  black: '#070707'
};

// --- Particle Class for Canvas Animation ---
class Particle {
  constructor(canvasHeight, ctx) {
    this.canvasHeight = canvasHeight;
    this.ctx = ctx;
    this.reset();
    this.y = Math.random() * this.canvasHeight;
  }

  reset() {
    this.x = Math.random() * this.ctx.canvas.width;
    this.y = this.canvasHeight + 10;
    this.size = Math.random() * 2 + 0.5;
    this.speed = Math.random() * 0.3 + 0.2;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.drift = (Math.random() - 0.5) * 0.2;
  }

  update() {
    this.y -= this.speed;
    this.x += this.drift;
    if (this.y < this.canvasHeight * 0.2) {
      this.alpha = (this.y / (this.canvasHeight * 0.2)) * 0.4;
    }
    if (this.y < -this.size || this.alpha <= 0) {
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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const App = () => {
  const canvasRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate(); // <-- add this line

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 50;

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
      icon: <TreePine className="w-5 h-5" />, 
      content: "Manually add generations with ease. Our intuitive interface lets you map connections, add portraits, and link siblings across time.",
      stat: "Unlimited Nodes",
    },
    { 
      title: "Story Archive", 
      icon: <BookOpen className="w-5 h-5" />, 
      content: "Don't just record dates; record life. Attach voice notes, scanned letters, and detailed biographies to every family member.",
      stat: "Lossless Storage",
    },
    { 
      title: "Private Sharing", 
      icon: <Share2 className="w-5 h-5" />, 
      content: "Invite family members to contribute. Collaboratively build your history in a secure environment closed off from the public web.",
      stat: "Invite Only",
    }
  ];

   // <-- Updated navigation function
  const handleAuthRedirect = () => {
    navigate("/register"); // <-- this sends user to register.jsx route
  };

  return (
    <div className="bg-white font-sans selection:bg-[#FBBF24]/30">
      
      {/* Navigation */}
<header className="sticky top-0 z-50 bg-[#166534]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
  <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    
    {/* Logo */}
    <div className="flex items-center gap-2 group cursor-pointer">
      <div className="bg-[#FBBF24] p-1.5 rounded-lg shadow-inner">
        <TreePine className="w-6 h-6 text-[#064E3B]" />
      </div>
      <span className="text-xl font-extrabold text-white tracking-tight">
        HERITAGE <span className="text-[#A7F3D0]">ROOTS</span>
      </span>
    </div>

    {/* Right actions */}
    <div className="flex items-center gap-6">
      <button
        onClick={() => navigate('/gurantee')}
        className="hidden md:block text-[#A7F3D0] text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
      >
        Terms
      </button>

      <button 
        onClick={handleAuthRedirect}
        className="bg-[#FBBF24] text-[#064E3B] px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-lg hover:scale-105 active:scale-95"
      >
        Sign In
      </button>
    </div>

  </nav>
</header>


      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#166534]">
        <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full py-20">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#A7F3D0] text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              Digital Family Ledger
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
              Connect the <span className="text-[#FBBF24]">Generations</span>. <br />
              <span className="italic font-light">Uncover Your Story.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#A7F3D0] max-w-md mb-12 leading-relaxed font-medium">
              A dedicated space to manually curate your family's history. Add members, upload memories, and ensure your story is never forgotten.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleAuthRedirect}
                className="bg-[#FBBF24] text-[#064E3B] px-10 py-4 rounded-xl font-bold text-sm uppercase tracking-widest shadow-2xl hover:bg-yellow-300 transition-all hover:scale-105"
              >
                Build Your Tree
              </button>
             
            </div>
          </motion.div>

          {/* Visual Representative */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1 }} className="relative hidden lg:block">
            <div className="absolute inset-0 bg-[#FBBF24]/10 blur-[120px] rounded-full" />
            <div className="relative border border-white/20 p-4 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl shadow-2xl overflow-hidden group">
              <img 
                src="src/pages/NEWtree.png"
                alt="Your Family Tree Interface"
                className="w-full h-auto rounded-[1.5rem] shadow-2xl border border-white/10 transform transition-transform duration-700 group-hover:scale-[1.02]"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'https://placehold.co/800x600/166534/FBBF24?text=Family+Tree+Interface';
                }}
              />
              <div className="absolute top-8 right-8 bg-[#FBBF24] p-4 rounded-2xl shadow-2xl transform rotate-12 group-hover:rotate-6 transition-transform">
                <Users className="w-8 h-8 text-[#064E3B]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-[#166534] font-bold uppercase tracking-[0.3em] text-xs mb-4">The Power of Lineage</h2>
            <p className="text-4xl md:text-5xl font-extrabold text-[#064E3B] tracking-tight">Explore Key Discoveries</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-4 space-y-4">
              {featureTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full flex items-center justify-between p-6 rounded-2xl transition-all border-2 ${activeTab === idx ? 'bg-[#166534] border-[#166534] text-white shadow-xl' : 'bg-gray-50 border-gray-100 text-[#064E3B]/60 hover:border-[#166534]/30'}`}
                >
                  <div className="flex items-center gap-4 font-bold uppercase tracking-widest text-[11px]">
                    {tab.icon}
                    {tab.title}
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === idx ? 'rotate-90' : ''}`} />
                </button>
              ))}
            </div>
            
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-gray-50 border border-gray-100 rounded-[2.5rem] p-12 h-full flex flex-col justify-center shadow-inner"
                >
                  <div className="mb-6 p-4 bg-[#FBBF24]/20 rounded-2xl w-fit text-[#166534]">
                    {featureTabs[activeTab].icon}
                  </div>
                  <h3 className="text-3xl font-extrabold text-[#064E3B] mb-6 tracking-tight">{featureTabs[activeTab].title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-12">
                    {featureTabs[activeTab].content}
                  </p>
                  
                  <div className="flex gap-12 border-t border-gray-200 pt-8">
                    <div>
                      <p className="text-[10px] font-bold text-[#166534] uppercase tracking-widest mb-2">Capabilities</p>
                      <p className="text-2xl font-extrabold text-[#064E3B]">{featureTabs[activeTab].stat}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#166534] uppercase tracking-widest mb-2">Privacy</p>
                      <p className="text-2xl font-extrabold text-[#064E3B]">User-Owned</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page Block */}
      <section className="bg-[#A7F3D0] py-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="md:w-3/5 mb-12 md:mb-0">
            <h3 className="text-4xl md:text-5xl font-extrabold text-[#064E3B] mb-6 leading-tight">
              Don't Let the Stories Fade.
            </h3>
            <p className="text-xl text-[#166534] font-medium leading-relaxed max-w-xl">
              Our mission is to help you preserve the legacy of every person who contributed to your existence. A living document for your descendants.
            </p>
          </div>
          <div className="md:w-1/3">
             <div className="bg-[#064E3B] p-8 rounded-[2rem] shadow-2xl transform rotate-3">
                <Lock className="w-12 h-12 text-[#FBBF24] mb-6" />
                <h4 className="text-xl font-bold text-white mb-2">100% Encrypted</h4>
                <p className="text-[#A7F3D0]/70 text-sm">Your family records are never shared, sold, or indexed by search engines.</p>
             </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-[#166534]/5 -skew-x-12 transform translate-x-20" />
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-[#064E3B] text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-[#A7F3D0] mb-12 font-medium opacity-80">
            Join thousands of families who are connecting their past to their future.
          </p>
          <button 
            onClick={handleAuthRedirect}
            className="bg-[#FBBF24] text-[#064E3B] text-lg font-bold px-12 py-5 rounded-2xl shadow-2xl hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95"
          >
            Sign Up for Free
          </button>
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <TreePine className="absolute -left-20 -bottom-20 w-96 h-96" />
          <TreePine className="absolute -right-20 -top-20 w-96 h-96" />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070707] text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <TreePine className="text-[#FBBF24] w-8 h-8" />
              <span className="font-extrabold text-2xl tracking-tight uppercase">Heritage Roots</span>
            </div>
            <p className="text-white/40 max-w-sm mb-10 leading-relaxed text-sm italic">
              "The most powerful history is the one written by those who lived it."
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="p-3 rounded-full bg-white/5 text-white/40 hover:bg-[#FBBF24] hover:text-[#064E3B] transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FBBF24] mb-8">Resources</h5>
            <ul className="space-y-4 text-xs font-bold text-white/30 uppercase tracking-widest">
              <li className="hover:text-white cursor-pointer">Tree Builder</li>
              <li className="hover:text-white cursor-pointer">Document Vault</li>
              <li className="hover:text-white cursor-pointer">Research Tools</li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FBBF24] mb-8">Disclaimers</h5>
            <ul className="space-y-4 text-xs font-bold text-white/30 uppercase tracking-widest">
              <li className="hover:text-white cursor-pointer">Privacy Charter</li>
              <li className="hover:text-white cursor-pointer">Data Policy</li>
              <li className="hover:text-white cursor-pointer underline decoration-[#FBBF24]">Terms of Service</li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FBBF24] mb-8">Contact</h5>
            <ul className="space-y-4 text-xs font-bold text-white/30 uppercase tracking-widest">
              <li className="flex items-center gap-2"><Mail className="w-3 h-3" /> support@heritage.com</li>
              <li className="flex items-center gap-2"><Phone className="w-3 h-3" /> +254 711 345 897</li>
              <li className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Global HQ</li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">
          <span>&copy; 2026 NaNatec Ltd. All rights reserved.</span>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <ShieldCheck className="w-3 h-3 text-[#FBBF24]" />
            <span>Private & Encrypted Connection</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;