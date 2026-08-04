import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

// Global context
import { useApp } from './context/AppContext';

// Core Components
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';

// Sections (Home Page)
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Projects from './sections/Projects';
import About from './sections/About';
import Journey from './sections/Journey';
import TechStack from './sections/TechStack';
import Experience from './sections/Experience';
import GitHubDashboard from './sections/GitHubDashboard';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Pages (Hidden Lab Page)
import Lab from './pages/Lab';

export default function App() {
  const { activeTab } = useApp();

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Disable smooth scroll on mobile devices for performance
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      lenis.destroy();
    }

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Custom trailing cursor */}
      <CustomCursor />

      {/* Global Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Main app body — no boot screen, renders immediately */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col min-h-screen bg-dark-bg text-primary-text"
      >
        {/* Float Navbar */}
        <Navbar />

        {/* View router switcher */}
        <main className="flex-grow">
          {activeTab === 'home' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col"
            >
              <Hero />
              <Stats />
              <Projects />
              <About />
              <Journey />
              <TechStack />
              <Experience />
              <GitHubDashboard />
              <Contact />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Lab />
            </motion.div>
          )}
        </main>

        {/* Standard Footer */}
        <Footer />

        {/* Floating AI Conversational widget */}
        <Chatbot />

      </motion.div>
    </>
  );
}
