import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Crown, Eye, EyeOff, Trees, ScrollText } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@example.com" && password === "password") {
      navigate("/FamilyTree");
    } else {
      setError("The ancestral records do not match this entry.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#050a09]">
      
      {/* IMAGINATIVE FAMILY TREE BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Deep Radiant Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a4d3a]/40 via-[#0a1a15] to-[#050a09]" />
        
        {/* Abstract Tree Illustration (SVG) */}
        <svg className="absolute w-full h-full opacity-30" viewBox="0 0 800 800">
          <defs>
            <linearGradient id="tree-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#1a4d3a" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>
          {/* Main Trunk and Branches */}
          <path d="M400 800 Q400 500 400 400 M400 450 Q200 350 150 200 M400 450 Q600 350 650 200" 
                stroke="url(#tree-grad)" strokeWidth="4" fill="none" className="animate-pulse" />
          {/* Glowing Ancestor Nodes */}
          <circle cx="150" cy="200" r="8" fill="#d4af37" className="animate-bounce" style={{ animationDuration: '3s' }} />
          <circle cx="650" cy="200" r="8" fill="#d4af37" className="animate-bounce" style={{ animationDuration: '4s' }} />
          <circle cx="400" cy="150" r="10" fill="#d4af37" className="animate-pulse" />
        </svg>

        {/* Ambient "Dust" or "Memories" */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-yellow-200/40 rounded-full blur-[2px] animate-float"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 1.5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* LOGIN CARD */}
      <div className="relative z-10 w-full max-w-md">
        {/* Subtle glow behind the card */}
        <div className="absolute inset-0 bg-yellow-500/10 blur-[100px] rounded-full" />
        
        <div className="relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 lg:p-14 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]">
          
          <div className="flex flex-col items-center mb-12">
            <div className="w-16 h-16 bg-[#1a4d3a] rounded-full flex items-center justify-center border border-yellow-500/30 shadow-[0_0_20px_rgba(212,175,55,0.2)] mb-6 transition-transform hover:scale-110">
              <Crown className="w-8 h-8 text-[#d4af37]" />
            </div>
            <h1 className="text-4xl font-serif text-white tracking-tight mb-2">Heritage Tree</h1>
            <p className="text-yellow-500/50 text-[10px] uppercase tracking-[0.4em] font-sans flex items-center gap-2">
              <ScrollText size={12} /> The Eternal Archive
            </p>
          </div>

          {error && (
            <div className="mb-8 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-[11px] text-center italic">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-7">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Member Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500/40 transition-all placeholder:text-gray-700"
                placeholder="name@lineage.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Password</label>
              <div className="relative">
                <input
                  type={isVisible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500/40 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setIsVisible(!isVisible)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  {isVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-[#d4af37] text-[#050a09] rounded-2xl py-4 mt-6 font-bold text-xs uppercase tracking-widest shadow-xl shadow-yellow-900/10 hover:shadow-yellow-500/20 transition-all transform hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Log In <Trees size={14} />
            </button>
          </form>

          <div className="mt-12 text-center">
            <a href="/register" className="text-[10px] text-gray-500 hover:text-yellow-500 transition-all uppercase tracking-widest border-b border-transparent hover:border-yellow-500 pb-1">
              Begin a New Branch-Register
            </a>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-100px) translateX(20px); opacity: 0; }
        }
        .animate-float { animation: float linear infinite; }
      `}} />
    </div>
  );
}