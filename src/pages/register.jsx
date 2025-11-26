import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Crown, Eye, EyeOff } from "lucide-react"; // Import Eye and EyeOff

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Define the Heritage theme colors for clarity
  const charcoal = '#2d3748';
  const forest = '#1a4d3a';
  const gold = '#d4af37';
  const sage = '#6b8e73'; 

  const handleRegister = (e) => {
    e.preventDefault();

    // Basic validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Dummy registration logic
    console.log("User Registered:", { fullName, email, password });
    navigate("/login"); // redirect to login after registration
  };

  /**
   * Helper Component for Password Input with Toggle Eye.
   * Manages its own visibility state.
   */
  const PasswordToggleInput = ({ label, value, onChange, id }) => {
    const [isVisible, setIsVisible] = useState(false);
    
    const toggleVisibility = () => {
      setIsVisible(!isVisible);
    };

    return (
      <div className="relative">
        <label htmlFor={id} className="block text-sm font-medium mb-1" style={{ color: charcoal }}>
          {label}
        </label>
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          value={value}
          onChange={onChange}
          required
          // Added pr-12 for space for the icon
          className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:border-transparent" 
          style={{ '--tw-ring-color': sage }}
        />

        {/* Toggle Button positioned absolutely */}
        <button
          type="button"
          onClick={toggleVisibility}
          className="absolute right-0 flex items-center pr-3 cursor-pointer h-full"
          style={{
            top: '50%',
            transform: 'translateY(-50%)',
            paddingTop: '1rem', 
            paddingBottom: '0.5rem',
          }}
          aria-label={isVisible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          {/* Conditional rendering of the icon */}
          {isVisible ? (
            <EyeOff className="w-5 h-5" style={{ color: charcoal }} />
          ) : (
            <Eye className="w-5 h-5" style={{ color: charcoal }} />
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#fefef9' }}>
      <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-8 transition-shadow duration-300 hover:shadow-2xl">
        
        {/* Logo/Crown Header */}
        <div className="flex items-center justify-center mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg" // Changed to rounded-full for more regal look
            style={{ backgroundColor: forest }}
          >
            <Crown className="w-6 h-6" style={{ color: gold }} />
          </div>
        </div>
        
        <h2 className="text-center text-2xl font-bold mb-6" style={{ color: forest }}>
          Create an Account
        </h2>
        
        {error && (
          <p className="text-red-600 text-sm mb-4 text-center border border-red-300 bg-red-50 p-2 rounded-lg">{error}</p>
        )}
        
        <form onSubmit={handleRegister} className="space-y-5"> {/* Increased vertical spacing */}
          
          {/* Full Name Input */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium mb-1" style={{ color: charcoal }}>
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': sage }}
            />
          </div>
          
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1" style={{ color: charcoal }}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': sage }}
            />
          </div>
          
          {/* Password Input (using the helper component) */}
          <PasswordToggleInput 
            label="Password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {/* Confirm Password Input (using the helper component) */}
          <PasswordToggleInput 
            label="Confirm Password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full text-white rounded-lg py-2 font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            style={{ backgroundColor: forest, hoverBackgroundColor: '#165537' }}
          >
            Register
          </button>
        </form>
        
        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="font-medium hover:underline" style={{ color: forest }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}