
import React from 'react';
import { Sparkles, Youtube, Github, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-4 bg-[#030303] border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tighter">RUDRA PRATAP</span>
            </div>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Empowering creators and professionals with world-class prompt engineering tools. 
              Designed for those who settle for nothing but the best.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-gray-500">Navigation</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#generator" className="hover:text-white transition-colors">Generator</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-gray-500">Connect</h4>
            <div className="flex gap-4">
              <a href="https://www.youtube.com/@RudraPratap-l4o2e" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-xs text-gray-600 font-medium">
          <p>© 2024 Rudra Pratap Singh. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
