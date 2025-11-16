import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Crown } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy login logic
    if (email === "admin@example.com" && password === "password") {
      navigate("/"); // redirect to homepage or dashboard
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefef9]">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-[#1a4d3a]">
            <Crown className="w-6 h-6 text-[#d4af37]" />
          </div>
        </div>
        <h2 className="text-center text-2xl font-bold text-[#1a4d3a] mb-4">
          Login to Heritage Tree
        </h2>
        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#2d3748] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6b8e73] focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#2d3748] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6b8e73] focus:border-transparent"
            />
          </div>
          <button
  type="button"
  onClick={() => window.location.href = "/FamilyTree"}
  className="w-full bg-[#1a4d3a] text-white rounded-lg py-2 font-semibold hover:bg-[#165537] transition-colors duration-200"
>
  Login
</button>

          
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{" "}
          <a href="/register" className="text-[#1a4d3a] font-medium hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
