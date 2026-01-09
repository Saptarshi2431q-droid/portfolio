"use client";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-[#0b0c10] text-white">
      
      {/* 1. Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />

      <div className="z-10 text-center px-4 max-w-5xl mx-auto">
        
        {/* 2. Top Tagline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 text-[#66FCF1] font-mono mb-6 tracking-widest text-sm md:text-base"
        >
          <Terminal size={18} />
          <span>HELLO, WORLD. I AM</span>
        </motion.div>

        {/* 3. Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold text-[#C5C6C7] mb-6 tracking-tighter"
        >
          SAPTARSHI DUTTA
        </motion.h1>

        {/* 4. Subheadline */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-3xl text-gray-400 font-light max-w-3xl mx-auto"
        >
          Merging <span className="text-[#45A29E] font-semibold">Data Science</span> with <span className="text-purple-400 font-semibold">Creative Design</span>
        </motion.div>
        
        {/* 5. Action Buttons (Now Functional Links) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a 
            href="#projects"
            className="px-8 py-4 border border-[#66FCF1] text-[#66FCF1] hover:bg-[#66FCF1]/10 transition-all rounded-md font-mono flex items-center gap-2 group cursor-pointer"
          >
            VIEW PROJECTS
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </a>
          
          <a 
            href="#contact"
            className="px-8 py-4 bg-[#C5C6C7] text-black hover:bg-white transition-all rounded-md font-bold shadow-[0_0_20px_rgba(197,198,199,0.3)] cursor-pointer"
          >
            CONTACT ME
          </a>
        </motion.div>
      </div>
    </section>
  );
}