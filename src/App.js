import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Headertemp';  // use Headertemp here

import Home from './pages/Home';
import FarmerLogin from './pages/FarmerLogin';
import AgencyLogin from './pages/AgencyLogin';
import FarmerDashboard from './pages/FarmerDashboard';
import AgencyDashboard from './pages/AgencyDashboard';

function App() {
  return (
    <Router>
      <div className="bg-green-50 min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/farmer-login" element={<FarmerLogin />} />
          <Route path="/agency-login" element={<AgencyLogin />} />
          <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
          <Route path="/agency-dashboard" element={<AgencyDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
