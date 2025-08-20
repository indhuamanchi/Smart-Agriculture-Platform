import React, { useState } from "react";

export default function AgencyDashboard() {
  const agency = localStorage.getItem("agencyName") || "Agency";

  const [requests, setRequests] = useState(
    JSON.parse(localStorage.getItem("agencyRequests") || "[]")
  );

  const [remarks, setRemarks] = useState({});

  function updateRequestStatus(id, status) {
    const updatedRequests = requests.map((req) =>
      req.id === id ? { ...req, status, remark: remarks[id] || "" } : req
    );
    setRequests(updatedRequests);
    localStorage.setItem("agencyRequests", JSON.stringify(updatedRequests));

    // Sync with farmer submissions
    const submissions = JSON.parse(localStorage.getItem("farmerSubmissions") || "[]");
    const updatedSubmissions = submissions.map((sub) =>
      sub.id === id ? { ...sub, status, remark: remarks[id] || "" } : sub
    );
    localStorage.setItem("farmerSubmissions", JSON.stringify(updatedSubmissions));
  }

  function handleRemarkChange(id, value) {
    setRemarks({ ...remarks, [id]: value });
  }

  return (
    <main className="max-w-6xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-extrabold text-blue-800 mb-10">
        Welcome, {agency}
      </h1>
      <section className="bg-white rounded-3xl shadow-xl p-8 overflow-x-auto">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">
          Incoming Crop Requests
        </h2>
        <table className="w-full min-w-max border border-gray-300 rounded-lg">
          <thead className="bg-blue-100 text-blue-800">
            <tr>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Crop
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Qty (kg)
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Location
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Expected Price
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Status
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Remark
              </th>
              <th className="py-3 px-6 border-b border-blue-300 text-left font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="py-8 text-center text-gray-400 font-medium"
                >
                  No crop requests yet.
                </td>
              </tr>
            ) : (
              requests.map((req, idx) => (
                <tr
                  key={req.id}
                  className={idx % 2 === 0 ? "bg-blue-50" : "bg-white"}
                >
                  <td className="py-3 px-6 border-b border-gray-200">{req.cropName}</td>
                  <td className="py-3 px-6 border-b border-gray-200">{req.quantity}</td>
                  <td className="py-3 px-6 border-b border-gray-200">{req.location}</td>
                  <td className="py-3 px-6 border-b border-gray-200">₹{req.expectedPrice}</td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {req.status === "Pending" ? (
                      <span className="text-gray-500 font-semibold">{req.status}</span>
                    ) : req.status === "Accepted" ? (
                      <span className="text-green-700 font-bold">{req.status}</span>
                    ) : req.status === "Rejected" ? (
                      <span className="text-red-600 font-bold">{req.status}</span>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {req.status === "Pending" ? (
                      <input
                        type="text"
                        placeholder="Optional remark"
                        value={remarks[req.id] || ""}
                        onChange={(e) => handleRemarkChange(req.id, e.target.value)}
                        className="border border-gray-300 rounded-xl p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    ) : (
                      req.remark || "-"
                    )}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {req.status === "Pending" ? (
                      <div className="flex gap-3">
                        <button
                          onClick={() => updateRequestStatus(req.id, "Accepted")}
                          className="flex-1 py-2 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 shadow transition"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateRequestStatus(req.id, "Rejected")}
                          className="flex-1 py-2 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 shadow transition"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}
