import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Crown, Eye, EyeOff, UserPlus } from "lucide-react";

/**
 * Component defined OUTSIDE the main page component 
 * to prevent re-mounting and losing focus on every keystroke.
 */
const PasswordToggleInput = ({ label, value, onChange, id, placeholder }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <div className="space-y-2">
      <label 
        htmlFor={id} 
        className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2 font-sans"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          value={value}
          onChange={onChange}
          required
          placeholder={placeholder}
          className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-3.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500/40 transition-all placeholder:text-gray-700"
        />
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-yellow-500 transition-colors focus:outline-none"
        >
          {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("The keys do not match. Please verify your password.");
      return;
    }
    setError(""); // Clear error if passwords match
    // Logic for registration (e.g., API call)
    console.log("Registering:", { fullName, email, password });
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#050a09]">
      
      {/* IMAGINATIVE FAMILY TREE BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a4d3a]/40 via-[#0a1a15] to-[#050a09]" />
        
        {/* Abstract Tree SVG */}
        <svg className="absolute w-full h-full opacity-20" viewBox="0 0 800 800">
          <path 
            d="M400 800 Q400 500 400 400 M400 450 Q200 350 150 200 M400 450 Q600 350 650 200" 
            stroke="#d4af37" 
            strokeWidth="2" 
            fill="none" 
            className="animate-pulse" 
          />
          <circle cx="150" cy="200" r="4" fill="#d4af37" className="animate-pulse" />
          <circle cx="650" cy="200" r="4" fill="#d4af37" className="animate-pulse" />
        </svg>

        {/* Ambient Particles */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-yellow-200/30 rounded-full blur-[2px] animate-float"
              style={{
                width: `${Math.random() * 3 + 2}px`,
                height: `${Math.random() * 3 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${12 + Math.random() * 8}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* REGISTRATION CARD */}
      <div className="relative z-10 w-full max-w-lg">
        <div className="absolute inset-0 bg-yellow-500/10 blur-[100px] rounded-full" />

        <div className="relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]">
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-[#1a4d3a] rounded-full flex items-center justify-center border border-yellow-500/30 mb-4 shadow-lg shadow-yellow-900/20">
              <Crown className="w-7 h-7 text-[#d4af37]" />
            </div>
            <h1 className="text-3xl font-serif text-white tracking-tight mb-1">Join the Lineage</h1>
            <p className="text-yellow-500/50 text-[10px] uppercase tracking-[0.4em] font-sans">Begin your family archive</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-[11px] text-center italic animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2 font-sans">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-3.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500/40 transition-all placeholder:text-gray-700"
                placeholder="Name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2 font-sans">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-3.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500/40 transition-all placeholder:text-gray-700"
                placeholder="archive@heritage.com"
              />
            </div>

            {/* Passwords */}
            <PasswordToggleInput 
              label="Password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <PasswordToggleInput 
              label="Confirm Password" 
              id="confirmPassword" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:col-span-2 bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-[#d4af37] text-[#050a09] rounded-2xl py-4 mt-4 font-bold text-xs uppercase tracking-widest shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Create Account <UserPlus size={16} />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              Already a member?{" "}
              <Link to="/login" className="text-yellow-500/80 hover:text-yellow-500 transition-all ml-1 font-bold">
                Return to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
      
      {/* Animation Styles */}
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