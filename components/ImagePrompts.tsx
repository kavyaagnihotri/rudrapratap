
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ImageIcon, Sparkles } from 'lucide-react';

interface PromptSuggestion {
  id: number;
  title: string;
  prompt: string;
  imageUrl: string;
  category: string;
}

const suggestions: PromptSuggestion[] = [
  {
    id: 1,
    title: "Cyberpunk Samurai",
    category: "Character",
    prompt: "Cyberpunk samurai standing in a rain-slicked Neo-Tokyo street, glowing neon indigo and crimson lights reflecting on obsidian armor, hyper-realistic, 8k resolution, cinematic lighting, volumetric fog, intricate details, masterwork, subtle background blur for subject isolation.",
    imageUrl: "https://images.unsplash.com/photo-1614728263952-84ea206f25b2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Ethereal Forest",
    category: "Environment",
    prompt: "A mystical ethereal forest with glowing bioluminescent flora, giant floating mushrooms, soft moonlight filtering through ancient trees, dreamy atmosphere, digital art, Studio Ghibli inspired, high detail, enchanting color palette.",
    imageUrl: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Isometric Future City",
    category: "3D Design",
    prompt: "3D isometric view of a sustainable futuristic city, hanging gardens on skyscrapers, flying clean-energy vehicles, soft clay-style render, pastel colors, Octane render, high quality, minimalist architecture.",
    imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Hyper-realistic Portrait",
    category: "Portrait",
    prompt: "Close-up portrait of an elderly traveler with weathered skin and kind eyes, dramatic chiaroscuro lighting, every wrinkle visible, cinematic photography, shot on 85mm lens, f/1.8, National Geographic style, profound depth.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Ancient Sanctuary",
    category: "Fantasy",
    prompt: "A cinematic wide shot of an ancient dragon sanctuary hidden within a colossal cavern, glowing dragon eggs resting on crystal clusters, a massive sleeping dragon in the background, ethereal golden particles, photorealistic, Unreal Engine 5 render, 8k.",
    imageUrl: "https://images.unsplash.com/photo-1577493322601-3ae7ee4103e6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    title: "Galactic Library",
    category: "Sci-Fi",
    prompt: "Interior of a zero-gravity galactic library, holographic books floating in circular patterns, starlight visible through a massive glass dome, sleek white and blue interior design, cinematic lighting, hyper-detailed, futuristic aesthetic.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    title: "Liquid Chromatic Flow",
    category: "Abstract",
    prompt: "Abstract 3D render of liquid chromatic metal flowing in mid-air, iridescent colors shifting between violet and teal, macro photography, high gloss finish, ray-tracing, soft studio lighting, minimalist composition, 8k.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    title: "Cinematic Depth Blur",
    category: "Editing",
    prompt: "Professional portrait of a subject with deep cream bokeh background, sharp focus on eyes, buttery smooth motion blur in the distance, soft golden hour sunlight, f/1.2 lens aesthetic, high-end commercial photography, cinematic color grading.",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 9,
    title: "Nebula Background",
    category: "Background",
    prompt: "Professional studio portrait of a person integrated into a cosmic nebula background, swirling galactic dust and stars, harmonious lighting between subject and space, vibrant deep purple and cyan hues, hyper-realistic, 8k resolution.",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 10,
    title: "The Perfect Duo",
    category: "Character",
    prompt: "A high-fashion futuristic duo standing in a symmetrical composition, matching avant-garde techwear, cold industrial background with soft rim lighting, expressive posing, harmonious character design, cinematic depth of field, 8k.",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 11,
    title: "Alpine Vista Shift",
    category: "Background",
    prompt: "A hiker standing on a rock overlooking a massive snow-capped mountain range at sunrise, cinematic wide angle, breathtaking background replacement, photorealistic clouds, epic atmosphere, sharp details, National Geographic quality.",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 12,
    title: "Dreamscape Arches",
    category: "Surrealism",
    prompt: "A surreal architectural masterpiece with floating white marble arches and staircases leading into a vibrant sunset sky, giant golden fish swimming through the air, dreamlike lighting, Salvador Dali influence, hyper-detailed, 8k render.",
    imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 13,
    title: "Neon Light Couture",
    category: "Fashion",
    prompt: "A model wearing high-tech futuristic fashion constructed from liquid neon light and fiber optics, glowing patterns on skin, minimalist dark background, Vogue editorial aesthetic, sharp focus, cinematic volumetric lighting, 8k.",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 14,
    title: "Organic Bio-Cell",
    category: "Abstract",
    prompt: "Macro abstract render of complex organic biological structures, translucent membranes with internal bioluminescent glow, intricate networks of pulses and light, alien cellular biology, hyper-realistic textures, Octane render, 8k resolution.",
    imageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800"
  }
];

// Explicitly use React.FC to allow the 'key' prop to be handled correctly in list mapping
const PromptCard: React.FC<{ item: PromptSuggestion }> = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-panel group rounded-[32px] overflow-hidden border border-white/5 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
            {item.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors flex items-center gap-2">
          <span className="p-1 bg-white/5 rounded-md"><Sparkles className="w-4 h-4" /></span>
          {item.title}
        </h3>
        <p className="text-gray-300 text-lg leading-relaxed mb-6 line-clamp-3 font-mono bg-black/20 p-3 rounded-xl border border-white/5">
          "{item.prompt}"
        </p>
        
        <div className="mt-auto">
          <button 
            onClick={handleCopy}
            className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-2 transition-all group/btn active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm font-bold text-green-500">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-gray-400 group-hover/btn:text-white transition-colors" />
                <span className="text-sm font-bold text-gray-300 group-hover/btn:text-white transition-colors">Copy Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ImagePrompts: React.FC = () => {
  return (
    <section id="image-prompts" className="py-24 px-4 bg-[#030303] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 border border-indigo-500/20">
              <ImageIcon className="w-3 h-3" />
              Visual Excellence
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Popular Visual Prompts</h2>
            <p className="text-gray-400 text-lg">
              Explore our curated library of high-performance visual architectures. 
              Tap to copy and deploy instantly to Midjourney or DALL-E.
            </p>
          </div>
          
          <div className="hidden md:block">
            <div className="h-[1px] w-24 bg-gradient-to-r from-indigo-500 to-transparent mb-4" />
            <span className="text-gray-500 text-xs font-mono">Curated by Rudra Pratap Singh</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {suggestions.map((item) => (
            <PromptCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImagePrompts;
