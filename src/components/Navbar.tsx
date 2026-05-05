import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Navbar = () => {
  const navLinks = ['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'];

  return (
    <nav className="fixed top-4 left-0 w-full px-8 lg:px-16 z-50 flex items-center justify-between">
      {/* Logo */}
      <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center">
        <span className="font-heading italic text-2xl text-white lowercase">a</span>
      </div>

      {/* Main Nav Pill */}
      <div className="hidden md:flex items-center gap-1.5 p-1.5 liquid-glass rounded-full">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
        <button className="ml-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-1 hover:bg-gray-100 transition-colors whitespace-nowrap">
          Claim a Spot
          <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Balance Spacer */}
      <div className="w-12" aria-hidden="true" />
    </nav>
  );
};
