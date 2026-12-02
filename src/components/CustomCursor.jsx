import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function CustomCursor() {
  const { cursorType } = useApp();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const rafIdRef = useRef(null);
  const latestPointRef = useRef({ x: -100, y: -100 });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 700, mass: 0.2 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device is desktop
    const checkDevice = () => {
      const mobile = window.matchMedia('(max-width: 768px)').matches || 
                     ('ontouchstart' in window) || 
                     (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
      if (!mobile) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    const moveCursor = (e) => {
      latestPointRef.current = { x: e.clientX, y: e.clientY };

      if (rafIdRef.current !== null) return;

      rafIdRef.current = window.requestAnimationFrame(() => {
        cursorX.set(latestPointRef.current.x);
        cursorY.set(latestPointRef.current.y);
        rafIdRef.current = null;
      });

      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      document.body.classList.remove('custom-cursor-active');
    };
  }, [cursorX, cursorY, isVisible]);

  if (isMobile || !isVisible) return null;

  const getVariants = () => {
    switch (cursorType) {
      case 'hover':
        return {
          dot: { scale: 1.5, backgroundColor: '#F4F4F2' },
          ring: { scale: 2.2, borderColor: '#F4F4F2', backgroundColor: 'rgba(244, 244, 242, 0.08)' }
        };
      case 'drag':
        return {
          dot: { scale: 0.5, backgroundColor: '#F4F4F2' },
          ring: { scale: 2.8, borderColor: '#F4F4F2', borderStyle: 'dashed' }
        };
      case 'pointer':
        return {
          dot: { scale: 2.0, backgroundColor: '#FFFFFF' },
          ring: { scale: 1.5, borderColor: '#FFFFFF', backgroundColor: 'rgba(255, 255, 255, 0.1)' }
        };
      default:
        return {
          dot: { scale: 1, backgroundColor: '#F4F4F2' },
          ring: { scale: 1, borderColor: 'rgba(244, 244, 242, 0.35)', backgroundColor: 'transparent' }
        };
    }
  };

  const variants = getVariants();

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          willChange: 'transform',
        }}
        animate={variants.ring}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
      />
      {/* Central Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
          willChange: 'transform',
        }}
        animate={variants.dot}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
    </>
  );
}
