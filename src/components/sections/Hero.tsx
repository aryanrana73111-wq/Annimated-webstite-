import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Play, Clock, Globe } from 'lucide-react';
import { FadingVideo } from '../FadingVideo';
import { BlurText } from '../BlurText';

export const Hero = () => {
  const fadeIn = {
    initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
    animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: 'easeOut' as const }
  };

  const partners = ['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex flex-col justify-center items-center">
      {/* Background Video */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-24 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          {...fadeIn}
          transition={{ ...fadeIn.transition, delay: 0.4 }}
          className="liquid-glass rounded-full pr-3 flex items-center gap-3"
        >
          <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">New</span>
          <span className="text-sm text-white/90">Maiden Crewed Voyage to Mars Arrives 2026</span>
        </motion.div>

        {/* Headline */}
        <div className="mt-8 mb-4">
          <BlurText 
            text="Venture Past Our Sky Across the Universe"
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
            delay={0.1}
          />
        </div>

        {/* Subheading */}
        <motion.p
          {...fadeIn}
          transition={{ ...fadeIn.transition, delay: 0.8 }}
          className="text-sm md:text-base text-white/90 max-w-2xl font-body font-light leading-tight mt-4"
        >
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeIn}
          transition={{ ...fadeIn.transition, delay: 1.1 }}
          className="flex items-center gap-6 mt-10"
        >
          <button className="liquid-glass-strong rounded-full px-7 py-3 text-sm font-medium text-white flex items-center gap-2 hover:opacity-80 transition-opacity">
            Start Your Voyage
            <ArrowUpRight size={18} />
          </button>
          <button className="flex items-center gap-2 text-white/90 font-medium text-sm hover:text-white transition-colors">
            <div className="w-5 h-5 flex items-center justify-center">
              <Play size={16} fill="currentColor" />
            </div>
            View Liftoff
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeIn}
          transition={{ ...fadeIn.transition, delay: 1.3 }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          {[
            { icon: Clock, value: '34.5 Min', label: 'Average Videos Watch Time' },
            { icon: Globe, value: '2.8B+', label: 'Users Across the Globe' }
          ].map((stat, i) => (
            <div key={i} className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
              <stat.icon className="text-white mb-6" size={28} strokeWidth={1} />
              <div className="font-heading italic text-4xl text-white tracking-[-1px] leading-none">
                {stat.value}
              </div>
              <div className="text-xs text-white/60 font-body font-light mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Partners Row */}
      <motion.div
        {...fadeIn}
        transition={{ ...fadeIn.transition, delay: 1.4 }}
        className="absolute bottom-0 left-0 w-full flex flex-col items-center gap-6 pb-12 z-10"
      >
        <div className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-white/80">
          Collaborating with top aerospace pioneers globally
        </div>
        <div className="flex flex-wrap justify-center gap-12 md:gap-16 items-center">
          {partners.map(p => (
            <span key={p} className="font-heading italic text-2xl md:text-3xl text-white tracking-tight">
              {p}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
