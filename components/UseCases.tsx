
import React from 'react';
import { motion } from 'framer-motion';
import { 
  PenTool, Code, Image as ImageIcon, 
  TrendingUp, BookOpen, Layers
} from 'lucide-react';
import { UseCase } from '../types';

const cases: UseCase[] = [
  {
    title: "Content Creation",
    description: "Generate viral threads, scripts, and high-engagement social posts.",
    icon: "PenTool",
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    title: "Coding Assist",
    description: "Write cleaner code, debug logic, and architect robust systems.",
    icon: "Code",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Image Generation",
    description: "Master Midjourney and Stable Diffusion with photographic precision.",
    icon: "ImageIcon",
    gradient: "from-orange-500 to-red-500"
  },
  {
    title: "Marketing Copy",
    description: "Create persuasive ad copy, landing pages, and email sequences.",
    icon: "TrendingUp",
    gradient: "from-emerald-500 to-cyan-500"
  },
  {
    title: "Study & Research",
    description: "Summarize complex papers and build comprehensive study guides.",
    icon: "BookOpen",
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    title: "Business Logic",
    description: "Develop business plans, strategies, and executive summaries.",
    icon: "Layers",
    gradient: "from-indigo-500 to-purple-500"
  }
];

const iconMap: Record<string, any> = {
  PenTool, Code, ImageIcon, TrendingUp, BookOpen, Layers
};

const UseCases: React.FC = () => {
  return (
    <section id="use-cases" className="py-24 px-4 bg-[#030303]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Optimized for Every Industry</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Whether you are a developer, designer, or marketer, our prompt architecture delivers results.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-panel p-8 rounded-3xl border border-white/10 group cursor-default"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Learn More</span>
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
