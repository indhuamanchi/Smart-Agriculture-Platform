import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
        🌱 Smart Agriculture Platform
      </h1>
      <p className="text-lg text-gray-700 mb-8 max-w-2xl">
        Connecting Farmers and Agencies with AI-powered insights, smart supply chain, and real-time monitoring.
      </p>

      <div className="flex gap-6">
        <Link
          to="/farmer/login"
          className="px-6 py-3 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg transition-all transform hover:scale-105"
        >
          Farmer Login
        </Link>

        <Link
          to="/agency/login"
          className="px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg transition-all transform hover:scale-105"
        >
          Agency Login
        </Link>
      </div>
    </div>
  );
}
