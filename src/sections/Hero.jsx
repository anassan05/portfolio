import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ThreeCore from '../components/ThreeCore';
import { GithubIcon as Github } from '../components/BrandIcons';

const typingWords = [
  "Machine Learning",
  "Deep Learning",
  "Data Science",
  "Natural Language Processing",
  "Artificial Intelligence",
  "Data Analytics"
];

function Typewriter() {
  const [wordIdx, setWordIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    if (subIdx === typingWords[wordIdx].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIdx === 0 && reverse) {
      setReverse(false);
      setWordIdx((prev) => (prev + 1) % typingWords.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIdx((prev) => prev + (reverse ? -1 : 1));
      setText(typingWords[wordIdx].substring(0, subIdx));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIdx, reverse, wordIdx]);

  return (
    <span className="text-primary font-mono inline-block min-w-[200px]">
      {text}
      <span className="w-1.5 h-4 bg-primary inline-block ml-1 animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const { setCursorType } = useApp();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center pt-20 pb-14 sm:pt-24 sm:pb-16 overflow-hidden px-5 sm:px-6">
      
      {/* Background blobs — blue and purple */}
      <div className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Typography Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5 sm:space-y-6 max-w-2xl lg:max-w-none">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center space-x-2 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider text-primary shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>AVAILABLE FOR WORK</span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-2"
          >
            <h1 className="text-[2.15rem] sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-[1.05] sm:leading-[1.1] text-balance">
              Building Intelligent <br className="hidden sm:block" />
              <span className="text-gradient">Systems Together</span>
            </h1>
            <div className="text-base sm:text-xl md:text-2xl font-display font-medium text-secondary-text mt-2 leading-snug sm:leading-tight max-w-xl text-balance">
              AI&DS Developer and UI/UX Designer building practical intelligent systems.
            </div>
            <div className="text-[0.7rem] sm:text-sm md:text-base text-muted-text mt-1 font-mono uppercase tracking-[0.2em] sm:tracking-wide">
              Focusing on: <Typewriter />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[0.98rem] sm:text-lg text-secondary-text max-w-xl font-normal leading-7 sm:leading-relaxed"
          >
            I'm Mohammed Anas R, an Artificial Intelligence and Data Science student who enjoys building useful AI, computer vision, Java, IoT, and UI/UX projects for real-world workflows.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex w-full flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              onClick={() => scrollToSection('contact')}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="inline-flex w-full sm:w-auto justify-center items-center text-sm font-semibold text-white bg-primary hover:bg-blue-600 px-6 py-3.5 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-lg shadow-primary/25 cursor-none font-sans"
            >
              Contact Me
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>

            <a
              href="/Anas_Resume_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="inline-flex w-full sm:w-auto justify-center items-center text-sm font-semibold text-white border border-border bg-white/5 hover:bg-white/10 px-6 py-3.5 rounded-full transition-all duration-300 cursor-none"
            >
              Download Resume
              <Download className="w-4 h-4 ml-2 text-primary" />
            </a>

            <a
              href="https://github.com/anasan05"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="inline-flex w-full sm:w-auto justify-center items-center text-sm font-semibold text-white hover:text-primary transition-colors py-2 px-3 cursor-none"
            >
              <Github className="w-5 h-5 mr-1.5" />
              GitHub
            </a>
          </motion.div>
        </div>

        {/* Right 3D Visualizer Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="lg:col-span-5 w-full h-full relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-secondary/3 to-transparent blur-3xl rounded-full" />
          <ThreeCore />
        </motion.div>
        
      </div>

    </section>
  );
}
