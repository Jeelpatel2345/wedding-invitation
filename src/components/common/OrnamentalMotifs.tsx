import React from 'react';
import { motion } from 'framer-motion';

export const MandalaBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 200"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.55">
      <circle cx="100" cy="100" r="94" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="82" />
      <circle cx="100" cy="100" r="64" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="44" />
      <circle cx="100" cy="100" r="20" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 20;
        const y1 = 100 + Math.sin(angle) * 20;
        const x2 = 100 + Math.cos(angle) * 92;
        const y2 = 100 + Math.sin(angle) * 92;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <path
            key={i}
            d="M100 18 C112 38, 112 56, 100 68 C88 56, 88 38, 100 18 Z"
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}
    </g>
  </svg>
);

export const ToranGarland: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 600 44"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none w-full ${className}`}
  >
    <g fill="none">
      {/* Swags */}
      {[0, 120, 240, 360, 480].map((x) => (
        <g key={x}>
          <path
            d={`M ${x} 4 Q ${x + 60} 34 ${x + 120} 4`}
            stroke="#52634C"
            strokeWidth="2"
          />
          <path
            d={`M ${x + 8} 6 Q ${x + 60} 30 ${x + 112} 6`}
            stroke="#C6A15B"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* Marigold drops */}
          <circle cx={x + 60} cy="24" r="5" fill="#E39D34" />
          <circle cx={x + 60} cy="24" r="2.2" fill="#743B36" />
          <circle cx={x + 32} cy="16" r="3.2" fill="#D9B8A7" />
          <circle cx={x + 88} cy="16" r="3.2" fill="#D9B8A7" />
          <path d={`M ${x + 60} 29 L ${x + 56} 38 L ${x + 64} 38 Z`} fill="#743B36" />
        </g>
      ))}
    </g>
  </svg>
);

export const FloralDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="h-px w-14 origin-right bg-gradient-to-r from-transparent to-gold sm:w-28"
    />
    <motion.svg
      initial={{ rotate: -15, scale: 0.85 }}
      whileInView={{ rotate: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      width="42"
      height="22"
      viewBox="0 0 42 22"
      className="shrink-0 text-gold"
    >
      <path
        d="M21 2 C24 8, 29 10, 38 11 C29 12, 24 14, 21 20 C18 14, 13 12, 4 11 C13 10, 18 8, 21 2 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="21" cy="11" r="3" fill="#743B36" />
      <circle cx="6" cy="11" r="1.8" fill="currentColor" />
      <circle cx="36" cy="11" r="1.8" fill="currentColor" />
    </motion.svg>
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="h-px w-14 origin-left bg-gradient-to-l from-transparent to-gold sm:w-28"
    />
  </div>
);

export const CornerFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 56 56"
    aria-hidden="true"
    className={`pointer-events-none text-gold/80 ${className}`}
  >
    <path
      d="M4 52 L4 16 C4 9 9 4 16 4 L52 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M10 46 L10 20 C10 14 14 10 20 10 L46 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="3 2"
    />
    <circle cx="14" cy="14" r="3.2" fill="#743B36" opacity="0.85" />
    <path d="M14 5 C17 9, 17 12, 14 14 C11 12, 11 9, 14 5 Z" fill="currentColor" />
    <path d="M5 14 C9 17, 12 17, 14 14 C12 11, 9 11, 5 14 Z" fill="currentColor" />
  </svg>
);

export const KalashMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true" className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 8 C20 13, 18 16, 24 19 C30 16, 28 13, 24 8 Z" fill="#743B36" stroke="#C6A15B" />
      <path d="M16 19 C13 15, 10 15, 9 18 C12 20, 15 21, 18 21" stroke="#52634C" />
      <path d="M32 19 C35 15, 38 15, 39 18 C36 20, 33 21, 30 21" stroke="#52634C" />
      <path
        d="M17 21 L31 21 L29 25 C34 28, 34 36, 29 40 L19 40 C14 36, 14 28, 19 25 Z"
        fill="#C6A15B"
        fillOpacity="0.22"
      />
      <line x1="17" y1="42" x2="31" y2="42" />
    </g>
  </svg>
);

export const FloatingPetals: React.FC<{ count?: number }> = ({ count = 8 }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: count }).map((_, idx) => {
      const left = `${(idx * 13 + 7) % 92}%`;
      const duration = 9 + (idx % 4) * 2.5;
      const delay = idx * 0.9;
      return (
        <motion.span
          key={idx}
          initial={{ y: -30, opacity: 0 }}
          animate={{
            y: ['0%', '115%'],
            x: [0, idx % 2 === 0 ? 22 : -22, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.55, 0.55, 0],
          }}
          transition={{
            repeat: Infinity,
            duration,
            delay,
            ease: 'linear',
          }}
          style={{ left }}
          className={`absolute top-0 h-3 w-3 rounded-tl-full rounded-br-full ${
            idx % 2 === 0
              ? 'bg-gradient-to-br from-amber-300/75 to-gold/70'
              : 'bg-gradient-to-br from-blush/80 to-maroon/40'
          }`}
        />
      );
    })}
  </div>
);
