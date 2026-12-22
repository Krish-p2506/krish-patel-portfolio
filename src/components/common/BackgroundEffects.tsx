import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const BackgroundEffects: React.FC = () => {
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const smoothMouseX = useSpring(mouseX, { damping: 40, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 40, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Canvas floating interactive particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 55;

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      hue: number;
    }

    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.5 ? 240 : 190, // Indigo & Cyan
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (isDarkRef.current) {
          ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity * 0.6})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `hsla(${p.hue}, 90%, 60%, 0.4)`;
        } else {
          ctx.fillStyle = `hsla(${p.hue}, 70%, 48%, ${p.opacity * 0.42})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = `hsla(${p.hue}, 75%, 52%, 0.18)`;
        }
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle Grid */}
      <div className="absolute inset-0 grid-pattern opacity-40 mask-radial" />

      {/* Mouse Spotlight */}
      <motion.div
        className="hidden md:block absolute w-[700px] h-[700px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-30"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          background: isDark
            ? 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.11) 0%, rgba(6,182,212,0.05) 42%, transparent 70%)',
        }}
      />

      {/* Ambient Aurora Glowing Blobs */}
      <div className="absolute -top-[15%] -left-[10%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-brand-violet/10 blur-[130px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-[35%] -right-[15%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full bg-brand-cyan/10 blur-[140px] animate-float pointer-events-none" />
      <div className="absolute top-[70%] -left-[10%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-brand-fuchsia/8 blur-[150px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[0%] right-[10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-brand-violet/8 blur-[130px] animate-float-slow pointer-events-none" />

      {/* Floating Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
    </div>
  );
};
