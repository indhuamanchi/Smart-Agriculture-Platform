import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FarmerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    navigate("/farmer/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50 px-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl border border-green-100 p-8 animate-fadeIn">
        
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo192.png"
            alt="AgriConnect"
            className="h-16 w-16 rounded-full border-2 border-green-400 shadow-lg"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          🌾 Farmer Login
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-green-800">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="farmer@example.com"
            className="mt-1 w-full px-4 py-2 rounded-lg border border-green-200 focus:ring-2 focus:ring-green-400 focus:outline-none"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-green-800">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1 w-full px-4 py-2 rounded-lg border border-green-200 focus:ring-2 focus:ring-green-400 focus:outline-none"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
        >
          Login
        </button>

        {/* Footer */}
        <p className="text-xs text-center text-green-600 mt-6">
          Empowering farmers with technology 🌱
        </p>
      </div>
    </div>
  );
}
