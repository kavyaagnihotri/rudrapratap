
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Copy, RefreshCw, Check, 
  Terminal, Monitor, PenTool, Image as ImageIcon, 
  ChevronDown, AlertCircle, Loader2, Zap
} from 'lucide-react';
import { generateAIPrompt } from '../services/geminiService';
import { AITool, Tone, OutputType, SkillLevel, GeneratorParams } from '../types';

const tones: Tone[] = ['Professional', 'Creative', 'Friendly', 'Formal', 'Direct', 'Inspirational'];
const outputTypes: OutputType[] = ['Content', 'Code', 'Image Prompt', 'Marketing Copy', 'Email', 'Research'];
const skillLevels: SkillLevel[] = ['Beginner', 'Advanced', 'Expert'];

const Generator: React.FC = () => {
  const [params, setParams] = useState<GeneratorParams>({
    goal: '',
    aiTool: 'ChatGPT', // Defaulted and locked to ChatGPT
    tone: 'Professional',
    outputType: 'Content',
    skillLevel: 'Advanced'
  });
  
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!params.goal.trim()) {
      setError("Please describe your goal first.");
      return;
    }
    
    setError(null);
    setLoading(true);
    setResult('');
    
    try {
      const generated = await generateAIPrompt(params);
      setResult(generated);
    } catch (err) {
      setError("Failed to connect to AI engine. Please check your configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="generator" className="py-24 px-4 bg-[#050505] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Prompt Engine</h2>
          <p className="text-gray-400">Configure your needs and watch the magic happen powered by ChatGPT logic.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Controls */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-3xl border border-white/10"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-400" />
                  Your Goal / Task
                </label>
                <textarea 
                  value={params.goal}
                  onChange={(e) => setParams({ ...params, goal: e.target.value })}
                  placeholder="e.g., Create a 10-day itinerary for a trip to Japan focusing on food and culture..."
                  className="w-full h-32 bg-black/50 border border-white/10 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder:text-gray-600 resize-none"
                />
                {error && <p className="text-red-400 text-xs mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Target Skill Level</label>
                <div className="relative">
                  <select 
                    value={params.skillLevel}
                    onChange={(e) => setParams({ ...params, skillLevel: e.target.value as SkillLevel })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white cursor-pointer"
                  >
                    {skillLevels.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Tone</label>
                  <div className="relative">
                    <select 
                      value={params.tone}
                      onChange={(e) => setParams({ ...params, tone: e.target.value as Tone })}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white cursor-pointer"
                    >
                      {tones.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Output Type</label>
                  <div className="relative">
                    <select 
                      value={params.outputType}
                      onChange={(e) => setParams({ ...params, outputType: e.target.value as OutputType })}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white cursor-pointer"
                    >
                      {outputTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 group"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                {loading ? "Optimizing Architecture..." : "Engineer Powerful Prompt"}
              </button>
            </div>
          </motion.div>

          {/* Output Display */}
          <div className="h-full">
            <AnimatePresence mode="wait">
              {!result && !loading ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] rounded-3xl border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-center p-8"
                >
                  <div className="p-4 bg-white/5 rounded-full mb-4">
                    <Zap className="w-8 h-8 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Ready for Generation</h3>
                  <p className="text-gray-500 max-w-xs">Fill in the details to generate your world-class AI prompt.</p>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full glass-panel rounded-3xl border border-white/10 flex flex-col overflow-hidden relative"
                >
                  <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      Optimized Output
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={handleCopy}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                        title="Copy to clipboard"
                      >
                        {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                      </button>
                      <button 
                        onClick={handleGenerate}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                        title="Regenerate"
                      >
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 p-8 font-mono text-xl leading-relaxed text-indigo-100/90 whitespace-pre-wrap max-h-[500px] overflow-y-auto custom-scrollbar">
                    {loading ? (
                      <div className="space-y-4">
                        <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-1/2 animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-2/3 animate-pulse" />
                      </div>
                    ) : (
                      result
                    )}
                  </div>
                  {copied && (
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="absolute bottom-6 right-6 bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg"
                    >
                      Copied to clipboard!
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Generator;
