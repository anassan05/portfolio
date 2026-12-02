import React from 'react';

// Global context
import { useApp } from './context/AppContext';

// Core Components
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';

// Sections (Home Page)
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import About from './sections/About';
import Journey from './sections/Journey';
import TechStack from './sections/TechStack';
import Experience from './sections/Experience';
import GitHubDashboard from './sections/GitHubDashboard';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import PageBuild from './components/PageBuild';

// Pages (Hidden Lab Page)
import Lab from './pages/Lab';

export default function App() {
  const { activeTab } = useApp();

  return (
    <>
      {/* Custom trailing cursor */}
      <CustomCursor />

      {/* Main app body — no boot screen, renders immediately */}
      <div className="flex flex-col min-h-screen bg-dark-bg text-primary-text">
        {/* Float Navbar */}
        <Navbar />

        {/* View router switcher */}
        <main className="flex-grow">
          {activeTab === 'home' ? (
            <div className="w-full flex flex-col">
              <Hero />
              <Projects />
              <About />
              <Journey />
              <TechStack />
              <Experience />
              <GitHubDashboard />
              <Contact />
              <PageBuild />
            </div>
          ) : (
            <div className="w-full">
              <Lab />
            </div>
          )}
        </main>

        {/* Standard Footer */}
        <Footer />

      </div>
    </>
  );
}
