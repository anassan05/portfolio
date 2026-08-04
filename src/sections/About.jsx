import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Code2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { setCursorType } = useApp();
  const { profile } = portfolioData;

  return (
    <section id="about" className="py-24 px-6 relative border-t border-border bg-secondary-bg/40 overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-64 h-64 rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative Text */}
          <div className="lg:col-span-7 text-left space-y-6">
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              AI/ML Enthusiast & Developer
            </h2>
            <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
              {profile.bio}
            </p>
            <p className="text-sm sm:text-base text-muted-text leading-relaxed">
              I am deeply interested in AI and machine learning, and I focus on turning that enthusiasm into practical projects. From intelligent systems and computer vision to UI/UX-driven products, I enjoy building software that feels useful, modern, and grounded in real-world problems.
            </p>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-card-bg/50 border border-border space-y-2">
                <Code2 className="w-5 h-5 text-primary" />
                <h4 className="text-xs font-mono font-bold text-white uppercase">Programming</h4>
                <p className="text-[11px] text-muted-text leading-snug">Building with Python, Java, and practical application logic.</p>
              </div>

              <div className="p-4 rounded-xl bg-card-bg/50 border border-border space-y-2">
                <Cpu className="w-5 h-5 text-secondary" />
                <h4 className="text-xs font-mono font-bold text-white uppercase">AI & ML</h4>
                <p className="text-[11px] text-muted-text leading-snug">Focused on AI/ML concepts, OpenCV, and intelligent project ideas.</p>
              </div>

              <div className="p-4 rounded-xl bg-card-bg/50 border border-border space-y-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <h4 className="text-xs font-mono font-bold text-white uppercase">UI/UX</h4>
                <p className="text-[11px] text-muted-text leading-snug">Designing clear user flows in Figma with a user-first mindset.</p>
              </div>
            </div>
          </div>

          {/* Right — Professional gradient card replacing sci-fi biometric scanner */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={() => setCursorType('default')}
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass-panel border border-border flex flex-col justify-center items-center p-8 cursor-none group shadow-2xl"
            >
              {/* Abstract gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent" />
              
              {/* Central Icon */}
              <div className="relative w-36 h-36 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5 transition-all duration-500 group-hover:scale-105 group-hover:bg-primary/10 z-10">
                <Cpu className="w-16 h-16 text-primary/80" />
                
                {/* Orbiting ring */}
                <div className="absolute inset-[-10px] rounded-full border border-dashed border-primary/15 animate-spin [animation-duration:15s]" />
              </div>

              {/* Info overlay */}
              <div className="mt-8 text-center font-mono space-y-1 z-10">
                <div className="text-xs text-white uppercase font-bold tracking-wider">
                  Mohammed Anas
                </div>
                <div className="text-[10px] text-primary/70">
                  AI&DS Developer
                </div>
                <div className="text-[9px] text-muted-text">
                  Open to opportunities
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
