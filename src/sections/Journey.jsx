import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

export default function Journey() {
  const { setCursorType } = useApp();
  const { journey } = portfolioData;
  const containerRef = useRef(null);
  
  // Track scroll progress of this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth scroll height animation
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section 
      id="journey" 
      ref={containerRef}
      className="py-24 px-6 relative border-t border-border bg-dark-bg overflow-hidden"
    >
      
      {/* Decorative background grid elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-xl mx-auto">
          <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block mb-2">
            Timeline
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            My Journey
          </h2>
          <p className="text-secondary-text">
            Resume-backed milestones across education, UI/UX leadership, AI development, and department placement work.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative min-h-[600px] mt-12">
          
          {/* Main Central Path (Static Track) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 w-[2px] h-full bg-border rounded" />
          
          {/* Animated drawing line based on scroll */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-1/2 transform -translate-x-1/2 top-0 w-[2px] h-full timeline-line rounded"
          />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {journey.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row items-center justify-between w-full relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Central node glowing marker */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-dark-bg border-2 border-primary flex items-center justify-center z-20 shadow-[0_0_8px_rgba(59,130,246,0.6)]">
                    <motion.div 
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: [0.5, 1.2, 1] }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="w-2 h-2 rounded-full bg-primary" 
                    />
                  </div>

                  {/* Left / Right Card Wrap */}
                  <div className="w-full md:w-[45%] text-left mt-6 md:mt-0 px-4">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      onMouseEnter={() => setCursorType('hover')}
                      onMouseLeave={() => setCursorType('default')}
                      className="glass-panel p-6 rounded-2xl relative border border-border hover:border-primary/25 hover:shadow-[0_4px_20px_rgba(59,130,246,0.05)] cursor-none"
                    >
                      {/* Floating tag label */}
                      <span className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-0.5 border border-primary/25 rounded-md absolute top-4 right-4">
                        {item.tag}
                      </span>

                      <h3 className="text-lg font-display font-semibold text-white mb-2 pr-12">
                        {item.title}
                      </h3>
                      
                      <p className="text-sm text-secondary-text leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Small visual connection triangle indicator */}
                      <div className={`hidden md:block absolute top-[50%] -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent z-10 ${
                        isEven 
                          ? '-left-4 border-r-8 border-r-border' 
                          : '-right-4 border-l-8 border-l-border'
                      }`} />
                    </motion.div>
                  </div>

                  {/* Empty Spacer column on opposite side */}
                  <div className="hidden md:block w-[45%]" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
