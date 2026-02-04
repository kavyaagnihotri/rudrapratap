
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, Code, Palette } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden px-4">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[160px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/5 text-indigo-300 text-xs font-bold mb-6 tracking-widest uppercase">
          <Zap className="w-3 h-3 fill-indigo-300" />
          The Ultimate Prompt Engineering Engine
        </div>
        
        <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[1.1] mb-8 luxury-gradient-text tracking-tighter">
          Create Perfect AI <br /> Prompts — Instantly
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Turn your ideas into powerful prompts for ChatGPT, Gemini, Midjourney & more. 
          The only tool designed for creators who demand perfection.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#generator"
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold flex items-center justify-center gap-2 group transition-all shadow-xl shadow-indigo-600/20"
          >
            Generate Prompt
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#features"
            className="w-full sm:w-auto px-8 py-4 glass-panel hover:bg-white/5 rounded-xl font-bold transition-all"
          >
            Explore Features
          </a>
        </div>
      </motion.div>

      {/* Floating 3D-ish Elements */}
      <div className="relative mt-20 w-full max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 100, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl glow-indigo perspective-1000"
        >
          <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
              Prompt Architecture v3.1
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <Code className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="h-4 w-3/4 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: "70%" }} 
                  transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                  className="h-full bg-indigo-500" 
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Palette className="w-5 h-5 text-purple-400" />
              </div>
              <div className="h-4 w-1/2 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: "90%" }} 
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', delay: 0.5 }}
                  className="h-full bg-purple-500" 
                />
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-black/40 rounded-xl border border-white/5 font-mono text-sm text-indigo-200">
            <p className="mb-2 text-gray-500">// Optimized Logic Loaded</p>
            <p>"{`Act as a Senior UX Researcher... Generate a comprehensive analysis...`}"</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
