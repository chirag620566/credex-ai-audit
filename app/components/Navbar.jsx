"use client";

import { useState } from "react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-md z-50">

      <h1 className="text-3xl font-bold text-cyan-400">
        Credex AI Audit
      </h1>

      {/* Desktop Menu */}

      <div className="hidden md:flex gap-6 text-gray-300">

        <a href="#home" className="hover:text-cyan-400 transition">
          Home
        </a>

        <a href="#features" className="hover:text-cyan-400 transition">
          Features
        </a>

        <a href="#pricing" className="hover:text-cyan-400 transition">
          Pricing
        </a>

        <a href="#contact" className="hover:text-cyan-400 transition">
          Contact
        </a>

      </div>

      {/* Mobile Button */}

      <button
        className="md:hidden text-3xl text-cyan-400"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="absolute top-20 left-0 w-full bg-black border-t border-gray-800 flex flex-col items-center gap-6 py-8 md:hidden">

          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Features
          </a>

          <a
            href="#pricing"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Pricing
          </a>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Contact
          </a>

        </div>

      )}

    </nav>
  );
}