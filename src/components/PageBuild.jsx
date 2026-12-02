import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const sectionLabels = {
  projects: 'Selected projects',
  about: 'About Anas',
  journey: 'My journey',
  skills: 'Skills',
  experience: 'Experience',
  github: 'GitHub activity',
  contact: 'Contact',
};

export default function PageBuild() {
  const rootRef = useRef(null);
  const statusRef = useRef(null);
  const statusTextRef = useRef(null);
  const progressRef = useRef(null);
  const guideRef = useRef(null);
  const cursorRefs = useRef([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const root = rootRef.current;
    const status = statusRef.current;
    const guide = guideRef.current;
    const cursors = cursorRefs.current;
    const sections = [...document.querySelectorAll('main section[id]:not(#hero)')];
    const seenSections = new Set();
    const queuedSections = [];
    let activeTimeline;
    let isAnimating = false;

    const playNextSection = () => {
      if (isAnimating || queuedSections.length === 0) return;
      const section = queuedSections.shift();
      const heading = section.querySelector('h2, h3, h1') || section;
      const rect = heading.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        seenSections.delete(section.id);
        playNextSection();
        return;
      }

      isAnimating = true;
      const width = Math.max(48, Math.min(rect.width, window.innerWidth - 32));
      const x = Math.max(16, Math.min(rect.left, window.innerWidth - width - 16));
      const y = Math.max(76, Math.min(rect.bottom + 8, window.innerHeight - 80));
      const progress = progressRef.current;
      const visited = seenSections.size;
      const label = sectionLabels[section.id] || section.id;

      if (activeTimeline) activeTimeline.kill();
      gsap.killTweensOf([status, guide, ...cursors]);
      status.classList.remove('is-complete');
      statusTextRef.current.textContent = `Building ${label} · ${visited}/${sections.length} sections`;
      gsap.set(status, { opacity: 1, y: 0 });
      gsap.set(progress, { scaleX: visited / sections.length });
      gsap.set(guide, { x, y, width, scaleX: 0, opacity: 1 });
      cursors.forEach((cursor, index) => {
        const startX = index % 2 === 0 ? x - 12 : x + width + 12;
        const startY = y + (index % 2 === 0 ? -12 : 12);
        gsap.set(cursor, { x: startX, y: startY, opacity: 1 });
      });

      activeTimeline = gsap.timeline({
        onComplete: () => {
          statusTextRef.current.textContent = `Built ${label}`;
          status.classList.add('is-complete');
          gsap.to(status, {
            opacity: 0,
            y: 8,
            duration: 0.45,
            delay: 0.8,
            onComplete: () => {
              isAnimating = false;
              playNextSection();
            },
          });
        },
      });
      activeTimeline.to(guide, { scaleX: 1, duration: 1.45, ease: 'power2.inOut' }, 0.08);

      cursors.forEach((cursor, index) => {
        const ripple = cursor.querySelector('.page-build-ripple');
        const offset = width * (index / Math.max(cursors.length - 1, 1));
        const cursorY = y + (index % 2 === 0 ? -12 : 12);
        const stagger = index * 0.18;
        activeTimeline.to(cursor, {
          x: x + offset,
          y: cursorY,
          duration: 1.35,
          ease: 'power2.inOut',
        }, 0.08 + stagger);
        activeTimeline.fromTo(
          ripple,
          { scale: 0.2, opacity: 0.65 },
          { scale: 1.5, opacity: 0, duration: 0.85, ease: 'power2.out' },
          0.48 + stagger,
        );
        activeTimeline.to(cursor, { opacity: 0, duration: 0.4 }, 1.35 + stagger);
      });

      activeTimeline.to(guide, { opacity: 0, duration: 0.45 }, 2.05);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || seenSections.has(entry.target.id)) return;
        seenSections.add(entry.target.id);
        queuedSections.push(entry.target);
      });
      playNextSection();
    }, { threshold: 0.14, rootMargin: '0px 0px -12% 0px' });

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      activeTimeline?.kill();
      gsap.killTweensOf([root, status, guide, cursors]);
    };
  }, []);

  return (
    <>
      <div className="page-build-visuals" ref={rootRef} aria-hidden="true">
        <div className="page-build-guide" ref={guideRef} />
        {Array.from({ length: 4 }, (_, index) => (
          <div
            className={`page-build-cursor${index % 3 === 2 ? ' is-inverted' : ''}`}
            key={index}
            ref={(element) => { cursorRefs.current[index] = element; }}
          >
            <span className="page-build-ripple" />
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z" />
            </svg>
            {index % 2 === 0 && <span className="page-build-label">agent·0{index + 1}</span>}
          </div>
        ))}
      </div>
      <div className="page-build-status" ref={statusRef} aria-live="polite">
        <i aria-hidden="true" />
        <span ref={statusTextRef}>Building portfolio</span>
        <span className="page-build-progress"><span ref={progressRef} /></span>
      </div>
    </>
  );
}
