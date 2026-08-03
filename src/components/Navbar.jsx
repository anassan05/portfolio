import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', target: 'hero' },
  { label: 'Projects', target: 'projects' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Experience', target: 'experience' },
  { label: 'Contact', target: 'contact' }
];

export default function Navbar() {
  const { activeTab, navigateTo, setCursorType } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (targetId) => {
    setIsMobileOpen(false);
    if (activeTab !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`fixed top-0 left-0 w-full z-[99] transition-all duration-350 ${
          isScrolled 
            ? 'py-4 bg-dark-bg/80 backdrop-blur-md border-b border-border shadow-lg' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => navigateTo('home')}
            onMouseEnter={() => setCursorType('pointer')}
            onMouseLeave={() => setCursorType('default')}
            className="flex items-center space-x-2 font-display cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white text-base shadow-lg shadow-primary/20">
              A
            </div>
            <span className="font-semibold text-lg tracking-wider text-white">
              MOHAMMED ANAS
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    className="text-secondary-text hover:text-primary transition-colors py-1 relative group cursor-none"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary transition-all duration-300 group-hover:w-full" />
                  </button>
                </li>
              ))}
              {activeTab === 'lab' && (
                <li>
                  <button
                    onClick={() => navigateTo('home')}
                    className="text-primary font-mono text-xs border border-primary/20 rounded px-2 py-0.5 bg-primary/5 hover:bg-primary/10 transition-all cursor-none"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    Back Home
                  </button>
                </li>
              )}
            </ul>
            
            {/* Resume Button */}
            <a
              href="/Anas_Resume_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="hidden lg:inline-flex items-center text-xs font-semibold uppercase tracking-wider text-white bg-primary/10 hover:bg-primary/20 border border-primary/30 px-5 py-2.5 rounded-full transition-all duration-300 cursor-none hover:shadow-lg hover:shadow-primary/5"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-primary" />
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <div className="lg:hidden flex items-center space-x-3">
            {activeTab === 'lab' && (
              <button
                onClick={() => navigateTo('home')}
                className="text-primary font-mono text-xs border border-primary/20 rounded px-2 py-0.5 bg-primary/5"
              >
                Back Home
              </button>
            )}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-white hover:text-primary transition-colors"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-dark-bg pt-24 px-6 flex flex-col justify-start"
          >
            {/* Header copy for mobile drawer */}
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-border">
              <span className="font-display font-bold text-primary">NAVIGATION</span>
              <button onClick={() => setIsMobileOpen(false)} className="text-secondary-text">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <ul className="flex flex-col space-y-6 text-xl font-medium mb-12">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    className="text-secondary-text hover:text-primary transition-colors text-left w-full flex justify-between items-center"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-mono text-muted-text">0{idx + 1}</span>
                  </button>
                </motion.li>
              ))}
            </ul>

            <a
              href="/Anas_Resume_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center text-center text-sm font-semibold uppercase tracking-wider text-white bg-primary/10 border border-primary/30 py-4 rounded-full transition-all"
            >
              Download Resume
              <ArrowUpRight className="w-4 h-4 ml-2 text-primary" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
