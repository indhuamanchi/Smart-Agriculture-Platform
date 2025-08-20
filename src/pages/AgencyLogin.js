import React from "react";

export default function AgencyDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <h1 className="text-3xl font-bold text-blue-800 mb-4">🏢 Agency Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Supply Chain */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">Supply Chain Status</h2>
          <p className="text-gray-600">4 Trucks Scheduled 🚚</p>
        </div>

        {/* Anomaly Reports */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">Anomaly Reports</h2>
          <p className="text-gray-600">1 Critical Alert - Region 5</p>
        </div>

        {/* Forecast */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-all">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">Demand Forecast</h2>
          <p className="text-gray-600">High demand expected in 2 weeks 📈</p>
        </div>
      </div>
    </div>
  );
}
