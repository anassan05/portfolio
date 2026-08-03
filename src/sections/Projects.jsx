import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { setCursorType } = useApp();
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map((project) => project.category))];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter) || activeFilter.includes(p.category));

  return (
    <section id="projects" className="py-28 px-6 relative border-t border-border bg-dark-bg overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-left mb-16 space-y-4">
          <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold bg-primary/5 border border-primary/20 px-3.5 py-1.5 rounded-full inline-block">
            Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
            Projects
          </h2>
          <p className="text-secondary-text text-sm sm:text-base leading-relaxed max-w-xl">
            Resume-backed projects across AI, computer vision, Java applications, IoT concepts, and UI/UX design.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-start items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 relative cursor-none border ${
                activeFilter === cat
                  ? 'bg-primary border-primary text-dark-bg font-bold shadow-lg shadow-primary/25'
                  : 'bg-card-bg/50 border-border text-secondary-text hover:text-white hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vertical List Layout */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="group p-6 rounded-2xl bg-card-bg/25 border border-border/80 hover:border-primary/25 hover:bg-card-bg/40 transition-all duration-300 flex flex-col sm:flex-row sm:items-start justify-between gap-6 cursor-none"
              >
                {/* Left side: Title and Uses */}
                <div className="space-y-3 text-left max-w-xl">
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs font-mono text-primary font-bold">
                      0{idx + 1}.
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  
                  {/* Uses Description */}
                  <p className="text-sm text-secondary-text leading-relaxed font-normal pl-6">
                    <span className="font-mono text-xs text-primary/70 uppercase tracking-wider block mb-1">Uses:</span>
                    {project.tagline}
                  </p>
                  
                  {/* Tech Used */}
                  <div className="pl-6 flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-[10px] font-mono text-secondary-text bg-dark-bg/60 border border-border px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right side: Action Link */}
                <div className="sm:self-center">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border text-secondary-text hover:text-primary hover:border-primary/45 bg-dark-bg/45 group-hover:bg-primary group-hover:text-dark-bg group-hover:scale-105 transition-all duration-300"
                      title="View Repository"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-text bg-dark-bg/45"
                      title="Repository link not published"
                    >
                      <Lock className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
