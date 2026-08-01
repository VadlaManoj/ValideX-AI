import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 border-b border-indigo-500 border-opacity-30">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-400">
          💼 ValideX AI
        </Link>
        <div className="flex gap-6 text-gray-300">
          <Link to="/" className="hover:text-indigo-400 transition">Home</Link>
          <Link to="/validate" className="hover:text-indigo-400 transition">Validate</Link>
          <Link to="/profile" className="hover:text-indigo-400 transition">Profile</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
