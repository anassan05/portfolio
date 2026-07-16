import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitCommit, Clock, FolderOpen, Rocket } from 'lucide-react';

// Count-up animation triggered on scroll into view
function AnimatedNumber({ value, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const numericStr = String(value).replace(/[^0-9]/g, '');
    const target = parseInt(numericStr, 10);

    if (isNaN(target)) {
      setCount(value);
      return;
    }

    let start = 0;
    const stepTime = Math.max(Math.floor(duration / target), 12);
    
    const timer = setInterval(() => {
      start += Math.ceil(target / (duration / stepTime));
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isInView, duration]);

  return (
    <span ref={ref} className="font-display font-bold">
      {count}
    </span>
  );
}

const stats = [
  {
    id: 'commits',
    label: 'Commits This Year',
    value: 1248,
    suffix: '+',
    icon: GitCommit,
    description: 'Active contributions across repositories'
  },
  {
    id: 'years',
    label: 'Years of Coding',
    value: 5,
    suffix: '+',
    icon: Clock,
    description: 'Building software since 2021'
  },
  {
    id: 'open-source',
    label: 'Open-Source Projects',
    value: 7,
    suffix: '',
    icon: FolderOpen,
    description: 'Public repositories and tools'
  },
  {
    id: 'shipped',
    label: 'Projects Shipped',
    value: 10,
    suffix: '+',
    icon: Rocket,
    description: 'Production-ready applications'
  }
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 px-6 relative border-t border-border bg-dark-bg">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover p-6 rounded-2xl text-left group cursor-default"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="text-3xl sm:text-4xl text-white mb-1">
                  <AnimatedNumber value={stat.value} />
                  <span className="text-primary">{stat.suffix}</span>
                </div>

                <h3 className="text-sm font-display font-semibold text-white mb-1">
                  {stat.label}
                </h3>

                <p className="text-xs text-muted-text leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
