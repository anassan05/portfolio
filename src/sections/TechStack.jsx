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

const domainColors = {
  "Artificial Intelligence": "from-blue-500/20 to-purple-500/20 text-blue-400 border-blue-500/30",
  "Machine Learning": "from-indigo-500/20 to-blue-500/20 text-indigo-400 border-indigo-500/30",
  "Data Science & Analytics": "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
  "Developer Tools": "from-gray-500/20 to-slate-700/20 text-gray-300 border-gray-500/30"
};

export default function TechStack() {
  const { setCursorType } = useApp();
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-28 px-6 relative border-t border-border bg-secondary-bg/25 overflow-hidden">
      
      {/* Background ambient blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold bg-primary/5 border border-primary/20 px-3.5 py-1.5 rounded-full inline-block">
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
            const colorClasses = domainColors[category.category] || "from-primary/20 to-secondary/20 text-primary border-primary/30";
            
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="glass-panel p-6 rounded-2xl border border-border/80 hover:border-primary/25 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(59,130,246,0.04)] cursor-none relative group"
              >
                {/* Micro glow effect inside */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />

                <div className="space-y-6 relative z-10">
                  {/* Category Header */}
                  <div className="flex items-center space-x-4">
                    <div className="w-11 h-11 rounded-xl bg-card-bg border border-border flex items-center justify-center text-primary group-hover:scale-105 group-hover:border-primary/35 transition-all duration-300 shadow-md">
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
                        className="text-xs font-mono text-secondary-text bg-dark-bg/60 border border-border/85 px-3 py-1.5 rounded-xl hover:border-primary/30 hover:text-white transition-all duration-200 cursor-none"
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
