"use client"; // Required for the toggle state

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Info', href: '/info' },
    { name: 'Suggestions', href: '/suggestions' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card rounded-2xl md:rounded-full px-6 py-4 flex justify-between items-center border border-white/30">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
              <span className="text-white font-black text-xl">C</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tighter">
              CULTURE<span className="text-yellow-400">HUB</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-white/80 hover:text-yellow-300 font-medium text-sm uppercase tracking-widest transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/login" 
              className="px-6 py-2 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all shadow-md active:scale-95"
            >
              LOGIN
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 focus:outline-none"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 w-full bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 w-full bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
          <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 border border-white/20">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-white font-semibold text-lg border-b border-white/10 pb-2"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/login"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 bg-yellow-400 text-slate-900 text-center rounded-xl font-bold"
            >
              LOGIN
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;