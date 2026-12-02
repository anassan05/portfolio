import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Circle, Code2, Layers3, MousePointer2, ScanLine } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import portrait from '../assets/anas-portrait-bw.png';

const PortraitRelief = lazy(() => import('../components/PortraitRelief'));

const layerLinks = [
  { number: '01', label: 'Introduction', target: 'hero', icon: 'T' },
  { number: '02', label: 'Selected work', target: 'projects', icon: '▧' },
  { number: '03', label: 'About Anas', target: 'about', icon: '¶' },
  { number: '04', label: 'My journey', target: 'journey', icon: '⌁' },
  { number: '05', label: 'Capabilities', target: 'skills', icon: '◫' },
  { number: '06', label: 'Experience', target: 'experience', icon: '▤' },
];

export default function Hero() {
  const { setCursorType } = useApp();
  const { profile, projects, experience } = portfolioData;
  const [firstName, ...nameRest] = profile.name.split(' ');
  const [buildRun, setBuildRun] = useState(0);
  const [isBuilding, setIsBuilding] = useState(true);
  const [buildComplete, setBuildComplete] = useState(false);
  const artboardRef = useRef(null);

  useEffect(() => {
    const artboard = artboardRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsBuilding(false);
      setBuildComplete(true);
      return undefined;
    }

    let context;
    let cancelled = false;
    const startBuild = () => {
      if (cancelled || !artboard) return;

      context = gsap.context(() => {
        const targets = [...artboard.querySelectorAll('[data-build-target]')];
        const agents = [...artboard.querySelectorAll('.build-agent')];
        const overlay = artboard.querySelector('.build-skeleton-layer');
        const horizontalGuide = artboard.querySelector('.build-guide-horizontal');
        const verticalGuide = artboard.querySelector('.build-guide-vertical');
        const scanline = artboard.querySelector('.portrait-scanline');
        const status = artboard.querySelector('.build-status');
        const statusText = artboard.querySelector('.build-status-text');
        const progress = artboard.querySelector('.build-progress span');
        const boardRect = artboard.getBoundingClientRect();
        status.classList.remove('is-complete');
        statusText.textContent = 'Assembling portfolio…';
        const skeletons = targets.map((target) => {
          const rect = target.getBoundingClientRect();
          const skeleton = document.createElement('div');
          const label = document.createElement('span');
          skeleton.className = 'build-skeleton';
          label.textContent = `${target.dataset.buildTarget} · ${Math.round(rect.width)}×${Math.round(rect.height)}`;
          skeleton.appendChild(label);
          overlay.appendChild(skeleton);
          gsap.set(skeleton, {
            x: rect.left - boardRect.left,
            y: rect.top - boardRect.top,
            width: rect.width,
            height: rect.height,
            opacity: 0,
          });
          return skeleton;
        });

        gsap.set(targets, { opacity: 0, y: 8 });
        gsap.set([horizontalGuide, verticalGuide], { opacity: 1 });
        gsap.set(horizontalGuide, { scaleX: 0 });
        gsap.set(verticalGuide, { scaleY: 0 });
        gsap.set(agents, { opacity: 0 });
        gsap.set(status, { opacity: 0, y: 8 });
        gsap.set(progress, { scaleX: 0 });

        const timeline = gsap.timeline({
          onComplete: () => {
            statusText.textContent = `Portfolio assembled · ${targets.length} layers`;
            status.classList.add('is-complete');
            setIsBuilding(false);
            setBuildComplete(true);
          },
        });

        timeline.to(status, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0);
        timeline.to(horizontalGuide, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.2);
        timeline.to(verticalGuide, { scaleY: 1, duration: 1, ease: 'power2.inOut' }, 0.35);
        timeline.to(progress, { scaleX: 1, duration: 6.8, ease: 'power1.inOut' }, 0.25);

        targets.forEach((target, index) => {
          const rect = target.getBoundingClientRect();
          const agent = agents[index % agents.length];
          const ripple = agent.querySelector('.build-ripple');
          const startAt = 0.28 + index * 0.68;
          const centerX = rect.left - boardRect.left + rect.width * 0.5;
          const centerY = rect.top - boardRect.top + rect.height * 0.5;
          const startX = index % 2 === 0 ? -12 : boardRect.width + 12;
          const startY = boardRect.height * (0.18 + (index % 3) * 0.24);

          timeline.set(agent, { x: startX, y: startY, opacity: 1 }, startAt);
          timeline.to(agent, { x: centerX, y: centerY, duration: 1.05, ease: 'power3.inOut' }, startAt);
          timeline.to(skeletons[index], { opacity: 1, duration: 0.35 }, startAt + 0.6);

          if (target.classList.contains('hero-visual')) {
            timeline.fromTo(
              target,
              { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
              { opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.7, ease: 'power2.inOut' },
              startAt + 0.62,
            );
            timeline.set(scanline, { opacity: 1, y: 0 }, startAt + 0.62);
            timeline.to(scanline, { y: rect.height, duration: 1.7, ease: 'power2.inOut' }, startAt + 0.62);
            timeline.to(scanline, { opacity: 0, duration: 0.35 }, startAt + 1.8);
          } else {
            timeline.to(target, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, startAt + 0.62);
          }

          timeline.fromTo(
            ripple,
            { scale: 0.2, opacity: 0.7 },
            { scale: 1.7, opacity: 0, duration: 0.8, ease: 'power2.out' },
            startAt + 0.52,
          );
          timeline.to(skeletons[index], { opacity: 0, duration: 0.42 }, startAt + 1.48);
          timeline.to(agent, { opacity: 0, duration: 0.4 }, startAt + 1.72);
        });

        const finishAt = 0.28 + (targets.length - 1) * 0.68 + 2.25;
        timeline.to([horizontalGuide, verticalGuide], { opacity: 0, duration: 0.6 }, finishAt);
        timeline.to(status, { opacity: 1, duration: 0.45 }, finishAt);
      }, artboard);
    };

    setIsBuilding(true);
    setBuildComplete(false);
    const fontPromise = document.fonts?.ready || Promise.resolve();
    fontPromise.then(startBuild);

    return () => {
      cancelled = true;
      context?.revert();
      artboard.querySelectorAll('.build-skeleton').forEach((skeleton) => skeleton.remove());
    };
  }, [buildRun]);

  return (
    <section id="hero" className={`design-hero${isBuilding ? ' is-building' : ''}`} aria-busy={isBuilding}>
      <div className="hero-caption">
        <span><Circle className="availability-dot" /> Available for opportunities</span>
        <span className="hero-caption-file">PORTFOLIO / ANAS-R / 2026</span>
      </div>

      <div className="editor-shell">
        <aside className="editor-layers" aria-label="Portfolio sections">
          <div className="editor-panel-heading">
            <span>Explorer</span>
            <Layers3 size={14} aria-hidden="true" />
          </div>
          <div className="editor-project-name">
            <span className="editor-folder">⌄</span>
            <span>anas-portfolio</span>
            <span className="editor-count">06</span>
          </div>
          <ul className="editor-layer-list">
            {layerLinks.map((item) => (
              <li key={item.target} className={item.target === 'hero' ? 'is-selected' : ''}>
                <a
                  href={`#${item.target}`}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  <span className="layer-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  <span className="layer-number">{item.number}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="editor-layer-foot">
            <Code2 size={14} aria-hidden="true" />
            <span>Built with curiosity</span>
          </div>
        </aside>

        <div className="editor-stage">
          <div className="stage-toolbar">
            <div className="stage-breadcrumb">
              <span>anas-portfolio</span><span className="breadcrumb-slash">/</span><strong>intro</strong>
            </div>
            <span className="stage-zoom">100%</span>
          </div>

          <div className="stage-artboard" ref={artboardRef}>
            <div className="artboard-label">
              <span><ScanLine size={13} aria-hidden="true" /> ARTBOARD / 01</span>
              <span>AI &amp; DATA SCIENCE</span>
            </div>

            <div className="artboard-content">
              <div className="hero-copy">
                <p className="hero-greeting" data-build-target="Greeting">Hello, I’m</p>
                <h1 className="hero-name" data-build-target="Name">
                  <span>{firstName}</span>
                  <span>{nameRest.join(' ')}</span>
                </h1>
                <p className="hero-role" data-build-target="Role">{profile.title}</p>
                <p className="hero-intro" data-build-target="Introduction">{profile.bio}</p>

                <div className="hero-actions" data-build-target="Links">
                  <a
                    className="hero-primary-action"
                    href="#projects"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    Explore projects <ArrowDownRight size={16} aria-hidden="true" />
                  </a>
                  <a
                    className="hero-secondary-action"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    Resume <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="hero-visual" data-build-target="Portrait">
                <div className="visual-crosshair visual-crosshair-top" aria-hidden="true">+</div>
                <div className="visual-crosshair visual-crosshair-bottom" aria-hidden="true">+</div>
                <Suspense fallback={<img className="hero-portrait" src={portrait} alt="" />}>
                  <PortraitRelief image={portrait} alt={`${profile.name}, 3D portrait`} />
                </Suspense>
                <span className="visual-caption">FIG. 01 — MOHAMMED ANAS R.</span>
                <div className="visual-pointer" aria-hidden="true"><MousePointer2 size={13} /> ANAS</div>
              </div>
            </div>

            <div className="build-overlay" aria-hidden="true">
              <div className="build-guide build-guide-horizontal" />
              <div className="build-guide build-guide-vertical" />
              <div className="build-skeleton-layer" />
              <div className="build-agent-field">
                {Array.from({ length: 4 }, (_, index) => (
                  <div className={`build-agent${index % 3 === 2 ? ' is-inverted' : ''}`} key={index}>
                    <span className="build-ripple" />
                    <svg viewBox="0 0 24 24" width="17" height="17">
                      <path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z" />
                    </svg>
                    {index % 2 === 0 && <span className="build-agent-label">agent·{String(index + 1).padStart(2, '0')}</span>}
                  </div>
                ))}
              </div>
              <div className="portrait-scanline" />
            </div>

            <div className={`build-status${buildComplete ? ' is-complete' : ''}`} aria-live="polite">
              <i aria-hidden="true" />
              <span className="build-status-text">Assembling portfolio…</span>
              <span className="build-progress"><span /></span>
            </div>
          </div>

          <div className="stage-footer">
            <span>DESIGNED TO LEARN. BUILT TO BE USEFUL.</span>
            <a href="#about">Read my story <ArrowDownRight size={13} aria-hidden="true" /></a>
            <button
              type="button"
              className={`build-replay${buildComplete ? ' is-visible' : ''}`}
              onClick={() => {
                setBuildComplete(false);
                setBuildRun((run) => run + 1);
              }}
            >
              ↻ Replay build
            </button>
          </div>
        </div>

        <aside className="editor-inspector" aria-label="Profile details">
          <div className="editor-panel-heading">
            <span>Profile</span>
            <span className="inspector-dot" aria-hidden="true" />
          </div>

          <div className="inspector-section">
            <span className="inspector-label">Discipline</span>
            <strong>Artificial Intelligence<br />&amp; Data Science</strong>
          </div>
          <div className="inspector-section">
            <span className="inspector-label">Currently learning</span>
            <div className="inspector-tags">
              <span>Python</span><span>Java</span><span>Computer Vision</span>
            </div>
          </div>
          <div className="inspector-section inspector-stats">
            <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Projects</span></div>
            <div><strong>{String(experience.length).padStart(2, '0')}</strong><span>Experiences</span></div>
          </div>
          <a
            className="inspector-contact"
            href={`mailto:${profile.email}`}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            Start a conversation <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </aside>
      </div>

      <div className="hero-scroll-note">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-rule" aria-hidden="true" />
        <span>01 — 06</span>
      </div>
    </section>
  );
}
