/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { Capabilities } from './components/sections/Capabilities';

export default function App() {
  return (
    <div className="relative w-screen min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
      </main>
      
      {/* Scroll Indicator */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-50">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white to-white/0 animate-pulse" />
      </div>
    </div>
  );
}
