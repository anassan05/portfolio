import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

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
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { profile } = portfolioData;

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
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="site-nav"
      >
        <div className="site-nav-inner">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="nav-brand"
            aria-label="Mohammed Anas, home"
          >
            <span className="nav-brand-mark">A<span>.</span></span>
            <span className="nav-brand-name">MOHAMMED ANAS <i>R</i></span>
          </button>

          <div className="desktop-nav">
            <ul>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    className="nav-link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              {activeTab === 'lab' && (
                <li>
                  <button
                    onClick={() => navigateTo('home')}
                    className="nav-link"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    Back Home
                  </button>
                </li>
              )}
            </ul>
            
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="nav-resume"
            >
              Resume
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="mobile-nav-controls">
            {activeTab === 'lab' && (
              <button
                onClick={() => navigateTo('home')}
                className="nav-link"
              >
                Back Home
              </button>
            )}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-expanded={isMobileOpen}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="text-white hover:text-primary transition-colors"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mobile-drawer"
          >
            <div className="mobile-drawer-heading">
              <span>Navigate the portfolio</span>
              <button onClick={() => setIsMobileOpen(false)} aria-label="Close navigation menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <ul className="mobile-nav-list">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    className="mobile-nav-link"
                  >
                    <span>{link.label}</span>
                    <span>0{idx + 1}</span>
                  </button>
                </motion.li>
              ))}
            </ul>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-resume"
            >
              Download Resume
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
