import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Users, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { setCursorType } = useApp();
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 px-6 relative border-t border-border bg-dark-bg overflow-hidden">
      
      {/* Glow effect in background */}
      <div className="absolute bottom-[20%] right-[5%] w-80 h-80 rounded-full bg-secondary/[0.03] blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block mb-2">
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-secondary-text max-w-xl">
            Hands-on history of leadership, interface design, and project delivery in engineering environments.
          </p>
        </div>

        {/* Vertical Experience Log */}
        <div className="relative border-l border-primary/15 pl-6 sm:pl-10 space-y-12 ml-4">
          
          {experience.map((item, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-dark-bg border border-primary flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.4)]">
                <Briefcase className="w-3.5 h-3.5 text-primary" />
              </div>

              {/* Experience Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-border hover:border-primary/25 cursor-none text-left"
              >
                {/* Meta Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-border pb-4">
                  <div>
                    <h3 className="text-xl font-display font-bold text-white">
                      {item.role}
                    </h3>
                    <div className="text-primary font-medium text-sm flex items-center mt-1">
                      <span className="mr-1.5">{item.company}</span>
                      <span className="text-[10px] text-muted-text font-mono uppercase bg-primary/5 px-2 py-0.5 border border-primary/10 rounded">
                        {item.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-xs text-muted-text font-mono bg-secondary-bg border border-border px-3 py-1 rounded-full h-fit w-fit">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-primary" />
                    {item.duration}
                  </div>
                </div>

                {/* Bullets List */}
                <ul className="space-y-3.5 text-sm sm:text-base text-secondary-text leading-relaxed">
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2.5 mr-3 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Team role highlight markers */}
                <div className="mt-8 pt-4 border-t border-border flex flex-wrap gap-4 text-xs font-mono text-muted-text/80">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1.5 text-primary" />
                    Resume Experience
                  </span>
                  <span className="flex items-center">
                    <Award className="w-4 h-4 mr-1.5 text-secondary" />
                    Practical Project Work
                  </span>
                </div>

              </motion.div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
