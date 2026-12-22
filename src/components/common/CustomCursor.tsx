import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const CustomCursor: React.FC = () => {
  const { isDark } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for cursor follower
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect touch / mobile device
    const checkTouch = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
      );
    };

    if (checkTouch()) {
      setIsTouchDevice(true);
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const isTargetInModal = (target: HTMLElement | null) => {
      return (
        document.body.classList.contains('modal-open') ||
        Boolean(target?.closest('.resume-modal-overlay, [role="dialog"], .resume-btn'))
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (isTargetInModal(target)) {
        setIsVisible(false);
      } else if (!isVisible) {
        setIsVisible(true);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      if (!document.body.classList.contains('modal-open')) {
        setIsVisible(true);
      }
    };

    // Check hovered elements for interaction state
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (isTargetInModal(target)) {
        setIsVisible(false);
        setIsHovered(false);
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, .interactive-hover, .tilt-card');
      if (interactiveEl) {
        setIsHovered(true);
        const customText = interactiveEl.getAttribute('data-cursor-text');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    // Observe body class changes to instantly hide custom cursor when a modal opens
    const observer = new MutationObserver(() => {
      if (document.body.classList.contains('modal-open')) {
        setIsVisible(false);
        setIsHovered(false);
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleElementHover);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      observer.disconnect();
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer Follower Glow / Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center pointer-events-none"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? (cursorText ? 80 : 54) : 32,
          height: isHovered ? (cursorText ? 80 : 54) : 32,
          backgroundColor: isHovered
            ? isDark
              ? 'rgba(99, 102, 241, 0.18)'
              : 'rgba(79, 70, 229, 0.12)'
            : isDark
              ? 'rgba(6, 182, 212, 0.08)'
              : 'rgba(2, 132, 199, 0.08)',
          borderColor: isHovered
            ? isDark
              ? 'rgba(129, 140, 248, 0.7)'
              : 'rgba(79, 70, 229, 0.65)'
            : isDark
              ? 'rgba(6, 182, 212, 0.4)'
              : 'rgba(2, 132, 199, 0.45)',
          borderWidth: '1.5px',
          boxShadow: isHovered
            ? isDark
              ? '0 0 25px rgba(99, 102, 241, 0.4)'
              : '0 0 20px rgba(79, 70, 229, 0.25)'
            : isDark
              ? '0 0 10px rgba(6, 182, 212, 0.2)'
              : '0 0 10px rgba(2, 132, 199, 0.16)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {cursorText && (
          <span className={`text-[10px] uppercase font-bold tracking-widest ${isDark ? 'text-brand-cyan' : 'text-indigo-700'}`}>
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Inner Pinpoint Dot */}
      <motion.div
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none ${
          isDark
            ? 'bg-brand-cyan shadow-[0_0_8px_#00f2fe]'
            : 'bg-sky-600 shadow-[0_0_6px_rgba(2,132,199,0.5)]'
        }`}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
};
