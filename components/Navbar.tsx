
import React from 'react';
import { Sparkles, Youtube } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="w-full max-w-6xl glass-panel rounded-full px-8 py-3 flex items-center justify-between border border-white/5 shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">RUDRA PRATAP</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#hero" className="hover:text-white transition-colors">Home</a>
          <a href="#generator" className="hover:text-white transition-colors">Generator</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="https://www.youtube.com/@RudraPratap-l4o2e" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <Youtube className="w-5 h-5 text-gray-400 hover:text-red-500" />
          </a>
          <a 
            href="#generator"
            className="bg-white text-black text-sm px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-all shadow-lg hover:shadow-white/10"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
