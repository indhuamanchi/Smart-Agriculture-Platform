import React from "react";
import { Link } from "react-router-dom";

export default function Headertemp() {
  return (
    <header className="bg-green-700 shadow-md mb-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/">
          <div className="flex items-center gap-3 cursor-pointer select-none">
            <span className="text-white text-3xl">🌱</span>
            <h1 className="text-white text-2xl font-extrabold tracking-wide">
              AgriChain
            </h1>
          </div>
        </Link>
        <nav className="space-x-8 text-white text-lg font-medium">
          <Link
            to="/farmer-login"
            className="hover:text-green-300 transition duration-200"
          >
            Farmer
          </Link>
          <Link
            to="/agency-login"
            className="hover:text-green-300 transition duration-200"
          >
            Agency
          </Link>
        </nav>
      </div>
    </header>
  );
}
