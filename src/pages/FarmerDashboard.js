import React from "react";

export default function FarmerDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-4">🌾 Farmer Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weather Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-green-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-green-700 mb-2">Weather Updates</h2>
          <p className="text-gray-600">Sunny, 28°C</p>
        </div>

        {/* Crop Health */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-green-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-green-700 mb-2">Crop Health</h2>
          <p className="text-gray-600">Good - No anomalies detected ✅</p>
        </div>

        {/* Predictions */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-green-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-green-700 mb-2">Yield Prediction</h2>
          <p className="text-gray-600">Estimated: 1200 kg (Wheat)</p>
        </div>
      </div>
    </div>
  );
}
