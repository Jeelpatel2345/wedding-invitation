import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Language } from '../../types/wedding';
import { royalAudio } from '../../utils/audio';
import { CornerFlourish, MandalaBackdrop } from '../common/OrnamentalMotifs';

interface EnvelopeIntroProps {
  lang: Language;
  onToggleLanguage: () => void;
  onComplete: (withMusic: boolean) => void;
  copy: {
    preTitle: string;
    headline: string;
    subtext: string;
    openBtn: string;
    skipBtn: string;
  };
}

const PETALS = [
  { id: 1, x: '12%', delay: 0, duration: 7 },
  { id: 2, x: '26%', delay: 1.2, duration: 8 },
  { id: 3, x: '44%', delay: 0.6, duration: 6.5 },
  { id: 4, x: '68%', delay: 1.8, duration: 7.5 },
  { id: 5, x: '84%', delay: 0.4, duration: 8.5 },
];

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  lang,
  onToggleLanguage,
  onComplete,
  copy,
}) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    // Start Aaj Sajeya synchronously inside click gesture for iOS Safari / mobile compatibility
    void royalAudio.start();
    setOpening(true);
    window.setTimeout(() => {
      onComplete(true);
    }, 1350);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-ivory-light via-ivory to-champagne px-4 py-6"
    >
      {/* Subtle rotating mandala */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 80, ease: 'linear' }}
        className="pointer-events-none absolute opacity-20 text-gold"
      >
        <MandalaBackdrop className="h-[520px] w-[520px] sm:h-[680px] sm:w-[680px]" />
      </motion.div>

      {/* Gentle floating petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PETALS.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: ['0vh', '105vh'], opacity: [0, 0.75, 0.75, 0], rotate: [0, 180, 360] }}
            transition={{
              repeat: Infinity,
              delay: p.delay,
              duration: p.duration,
              ease: 'linear',
            }}
            style={{ left: p.x }}
            className="absolute top-0 h-3.5 w-3.5 rounded-tl-full rounded-br-full bg-gradient-to-br from-blush to-gold/70"
          />
        ))}
      </div>

      {/* Ornamental outer frame */}
      <div className="pointer-events-none absolute inset-3 border border-gold/40 sm:inset-6">
        <CornerFlourish className="absolute left-0 top-0" />
        <CornerFlourish className="absolute right-0 top-0 rotate-90" />
        <CornerFlourish className="absolute bottom-0 left-0 -rotate-90" />
        <CornerFlourish className="absolute bottom-0 right-0 rotate-180" />
      </div>

      {/* Top controls */}
      <div className="relative z-10 mb-5 flex w-full max-w-xl items-center justify-between">
        <button
          type="button"
          onClick={onToggleLanguage}
          className="rounded-full border border-gold/60 bg-ivory-light/90 px-3 py-1 text-xs font-medium text-maroon shadow-sm transition hover:bg-champagne/50"
        >
          ગુજરાતી | English
        </button>
        <button
          type="button"
          onClick={() => onComplete(false)}
          className={`text-xs font-medium text-brown/75 underline underline-offset-4 transition hover:text-maroon ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {copy.skipBtn}
        </button>
      </div>

      {/* Center Envelope Stage */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-xs font-medium uppercase tracking-[0.26em] text-gold-dark"
        >
          ॥ શ્રી ગણેશાય નમઃ ॥
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`mb-6 text-2xl font-semibold text-maroon sm:text-3xl ${
            lang === 'gu' ? 'gu-text' : 'font-serif'
          }`}
        >
          {copy.headline}
        </motion.h1>

        {/* Interactive Royal Envelope */}
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen();
          }}
          aria-label={copy.openBtn}
          className="relative mx-auto mb-7 h-56 w-80 cursor-pointer select-none sm:h-64 sm:w-96"
        >
          {/* Card sliding out on open */}
          <motion.div
            initial={{ y: 10, opacity: 0.9 }}
            animate={opening ? { y: -76, opacity: 1, scale: 1.03 } : { y: 10, opacity: 0.9 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 top-4 z-10 flex h-44 flex-col items-center justify-center rounded-lg border border-gold bg-ivory-light px-4 py-3 shadow-lg"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-dark">Shubh Vivah</p>
            <p className="mt-1 font-script text-4xl text-maroon">Aman &amp; Mirali</p>
            <p className="mt-1 text-xs font-medium tracking-widest text-brown/80">
              28 JANUARY 2027
            </p>
          </motion.div>

          {/* Envelope base */}
          <div className="absolute inset-0 z-20 overflow-hidden rounded-xl border border-gold/80 bg-gradient-to-br from-champagne via-ivory to-champagne shadow-2xl">
            {/* Envelope side/bottom folds */}
            <svg viewBox="0 0 384 256" className="h-full w-full" preserveAspectRatio="none">
              <polygon points="0,0 192,138 0,256" fill="#E8D8BD" opacity="0.65" />
              <polygon points="384,0 192,138 384,256" fill="#DFCAA8" opacity="0.65" />
              <polygon points="0,256 192,126 384,256" fill="#EFE2CB" stroke="#C6A15B" strokeWidth="1" />
            </svg>
          </div>

          {/* Animated top flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
            className="absolute inset-x-0 top-0 z-30 h-36"
          >
            <svg viewBox="0 0 384 144" className="h-full w-full drop-shadow-md" preserveAspectRatio="none">
              <polygon
                points="0,0 384,0 192,136"
                fill="#E8D8BD"
                stroke="#C6A15B"
                strokeWidth="1.4"
              />
            </svg>
          </motion.div>

          {/* Royal Maroon Wax Seal */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={
              opening
                ? { scale: 0.6, opacity: 0, y: -15 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.55 }}
            className="absolute left-1/2 top-[48%] z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-maroon shadow-xl ring-4 ring-maroon/20"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 font-serif text-sm font-semibold tracking-wider text-ivory">
              A&amp;M
            </div>
          </motion.div>

          {/* Burst sparkles when opening */}
          <AnimatePresence>
            {opening && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.5, opacity: [0, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 text-gold"
              >
                <Sparkles className="h-20 w-20" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p
          className={`mb-5 max-w-sm text-xs leading-relaxed text-brown/80 sm:text-sm ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {copy.subtext}
        </p>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`inline-flex items-center gap-2 rounded-full border border-gold bg-maroon px-8 py-3 text-xs font-semibold tracking-[0.2em] text-ivory shadow-lg transition hover:bg-maroon-dark ${
            lang === 'gu' ? 'gu-text text-sm tracking-normal' : ''
          }`}
        >
          <Sparkles className="h-4 w-4 text-gold-light" />
          <span>{copy.openBtn}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
