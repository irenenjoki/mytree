import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Crown, Eye, EyeOff } from "lucide-react"; // Ensure Eye and EyeOff are imported

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  // State for toggling password visibility
  const [isVisible, setIsVisible] = useState(false); 

  // Function to toggle visibility
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Define the Heritage theme colors for clarity
  const charcoal = '#2d3748';
  const forest = '#1a4d3a';
  const gold = '#d4af37';
  const sage = '#6b8e73'; 

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy login logic
    // NOTE: Changed button type back to 'submit' to run this handler
    if (email === "admin@example.com" && password === "password") {
      navigate("/FamilyTree"); // redirect to homepage or dashboard
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#fefef9' }}>
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        
        {/* Logo/Crown Header */}
        <div className="flex items-center justify-center mb-6">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center" 
            style={{ backgroundColor: forest }}
          >
            <Crown className="w-6 h-6" style={{ color: gold }} />
          </div>
        </div>
        
        <h2 className="text-center text-2xl font-bold mb-4" style={{ color: forest }}>
          Login to Heritage Tree
        </h2>
        
        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}
        
        <form onSubmit={handleLogin} className="space-y-6"> {/* Increased spacing for better look */}
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: charcoal }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ focusRingColor: sage }} // Using inline style as a reminder to set the focus ring color
            />
          </div>
          
          {/* Password Input with Toggle Eye */}
          <div className="relative">
            <label className="block text-sm font-medium mb-1" style={{ color: charcoal }}>
              Password
            </label>
            <input
              // Type changes based on visibility state
              type={isVisible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              // Added pr-12 for space and used dynamic focus ring style
              className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:border-transparent" 
              style={{ '--tw-ring-color': sage }} // Using CSS variable fallback for Tailwind focus ring color
            />

            {/* Toggle Button positioned absolutely */}
            <button
              type="button"
              onClick={toggleVisibility}
              className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer h-full"
              style={{
                top: '50%',
                transform: 'translateY(-50%)',
                // Ensure the button is vertically centered within the input field
                paddingTop: '1rem', 
                paddingBottom: '0.5rem',
              }}
              aria-label={isVisible ? "Hide password" : "Show password"}
            >
              {/* Conditional rendering of the icon */}
              {isVisible ? (
                <EyeOff className="w-5 h-5" style={{ color: charcoal }} />
              ) : (
                <Eye className="w-5 h-5" style={{ color: charcoal }} />
              )}
            </button>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit" // Changed back to submit to run handleLogin
            className="w-full rounded-lg py-2 font-semibold transition-colors duration-200"
            style={{ backgroundColor: forest, color: 'white', hoverBackgroundColor: '#165537' }}
          >
            Login
          </button>
        </form>
        
        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{" "}
          <a href="/register" className="font-medium hover:underline" style={{ color: forest }}>
            Register
          </a>
        </p>
      </div>
    </div>
  );
}