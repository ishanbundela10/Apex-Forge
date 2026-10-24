import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, Heart, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#080a0f] text-slate-300 border-t border-slate-800/80 font-['Rajdhani'] py-8 relative overflow-hidden">
      
      {/* AMBIENT TOP BORDER GLOW */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-amber-500/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MAIN COMPACT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 border-b border-slate-800/60 items-start">
          
          {/* COL 1: BRAND & SIGNATURE (4 COLS) */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-500/20 text-black">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <span className="text-lg font-black font-['Orbitron'] tracking-wider text-white">
                  APEX <span className="text-amber-400">FORGE</span>
                </span>
                <p className="text-xs text-slate-400">Drive Your Imagination</p>
              </div>
            </div>

            {/* ZENITSU SIGNATURE BADGE */}
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-xs">
              {/* <Code2 className="w-3.5 h-3.5 text-amber-400" /> */}
              <span className="text-slate-300">Crafted with <Heart className="w-3 h-3 text-red-500 inline fill-red-500" /> by</span>
              <span className="font-bold text-amber-400 font-['Orbitron']">Zenitsu Agatsuma</span>
            </div>
          </div>

          {/* COL 2: QUICK LINKS (4 COLS) */}
          <div className="md:col-span-4">
            <h5 className="text-xs font-bold text-amber-400 font-['Orbitron'] tracking-widest uppercase mb-3">
              NAVIGATION
            </h5>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              <Link to="/" className="hover:text-amber-400 transition-colors">Home / Garage</Link>
              <Link to="/about" className="hover:text-amber-400 transition-colors">About Us</Link>
              <Link to="/builder" className="hover:text-amber-400 transition-colors">Dream Builder</Link>
              <Link to="/contact" className="hover:text-amber-400 transition-colors">Contact Crew</Link>
              <Link to="/category/hypercars" className="hover:text-amber-400 transition-colors">Hypercars</Link>
              <Link to="/safety" className="hover:text-amber-400 transition-colors">Safety Tips</Link>
            </div>
          </div>

          {/* COL 3: CONTACT & SOCIALS (4 COLS) */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-xs font-bold text-amber-400 font-['Orbitron'] tracking-widest uppercase mb-3">
              CONNECT
            </h5>

            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">zenistuagatsuma03092007@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>+81 90-1234-5678 (Tokyo, Japan)</span>
              </div>
            </div>

            {/* INLINE SOCIAL SVGs */}
            <div className="flex items-center gap-2 pt-1">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-pink-500 hover:bg-pink-500/10 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500 hover:bg-violet-500/10 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400 hover:bg-cyan-400/10 transition-all">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM LEGAL ROW */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>&copy; {new Date().getFullYear()} Apex Forge. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <Link to="/terms" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link to="/safety" className="hover:text-amber-400 transition-colors">Safety Tips</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;