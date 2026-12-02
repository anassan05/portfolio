import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, BrainCircuit, PieChart, Terminal 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  "Artificial Intelligence": Sparkles,
  "Machine Learning": BrainCircuit,
  "Data Science & Analytics": PieChart,
  "Developer Tools": Terminal
};

export default function TechStack() {
  const { setCursorType } = useApp();
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-28 px-6 relative border-t border-border bg-secondary-bg/25 overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold bg-primary/5 border border-primary/20 px-3.5 py-1.5 rounded-none inline-block">
            Technological Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
            Core Tech Stack
          </h2>
          <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
            A comprehensive landscape of core tools, frameworks, and pipelines deployed across my AI/ML engineering workflows.
          </p>
        </div>

        {/* Visual Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, idx) => {
            const Icon = iconMap[category.category] || Terminal;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="glass-panel p-6 rounded-none border border-border/80 hover:border-primary/25 transition-colors duration-200 flex flex-col justify-between cursor-none relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.035] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                <div className="space-y-6 relative z-10">
                  {/* Category Header */}
                  <div className="flex items-center space-x-4">
                    <div className="w-11 h-11 rounded-none bg-card-bg border border-border flex items-center justify-center text-primary group-hover:border-primary/35 transition-colors duration-200">
                      <Icon className="w-5.5 h-5.5 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-white">
                      {category.category}
                    </h3>
                  </div>

                  {/* Skills tags list */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-mono text-secondary-text bg-dark-bg/60 border border-border/85 px-3 py-1.5 rounded-none hover:border-primary/30 hover:text-white transition-colors duration-200 cursor-none"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border/50 flex justify-between items-center text-[10px] font-mono text-muted-text relative z-10">
                  <span>SYS_DOMAIN_0{idx + 1}</span>
                  <span className="text-primary/70 font-semibold group-hover:text-primary transition-colors">READY</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
