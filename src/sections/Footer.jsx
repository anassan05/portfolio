import React from 'react';
import { Mail, ArrowUp, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';

export default function Footer() {
  const { navigateTo, setCursorType } = useApp();
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 border-t border-border bg-dark-bg text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand copyright info */}
        <div className="space-y-1">
          <div className="font-display font-bold text-white text-sm">
            MOHAMMED ANAS R
          </div>
          <p className="text-xs text-muted-text flex items-center gap-1">
            &copy; {new Date().getFullYear()} &middot; Built with <Heart className="w-3 h-3 text-red-400 inline" /> and React
          </p>
        </div>

        {/* Center: Social Nodes */}
        <div className="flex items-center space-x-6 text-muted-text">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="hover:text-primary transition-colors cursor-none"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="hover:text-primary transition-colors cursor-none"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="hover:text-primary transition-colors cursor-none"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-6">
          {/* Secret Lab Mode link — subtle */}
          <button
            onClick={() => navigateTo('lab')}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="text-[9px] font-mono text-muted-text/30 hover:text-primary/70 transition-colors uppercase tracking-widest cursor-none"
            title="Experimental Projects Lab"
          >
            Lab
          </button>

          <button
            onClick={scrollToTop}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="w-10 h-10 rounded-full bg-card-bg border border-border text-secondary-text hover:text-primary hover:border-primary/30 flex items-center justify-center transition-colors cursor-none"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
