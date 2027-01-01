import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, ChevronDown, Heart, Sparkles } from 'lucide-react';
import { Language, WeddingSettings } from '../../types/wedding';
import {
  CornerFlourish,
  FloatingPetals,
  FloralDivider,
  KalashMotif,
  MandalaBackdrop,
  ToranGarland,
} from '../common/OrnamentalMotifs';

interface HeroSectionProps {
  lang: Language;
  settings: WeddingSettings;
  copy: {
    ganeshay: string;
    umiyamatay: string;
    shrinathji: string;
    togetherWith: string;
    inviteLine: string;
    dateDisplay: string;
    subDateNote: string;
    scrollHint: string;
    wishesCta: string;
    eventsCta: string;
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, settings, copy }) => {
  const groom = lang === 'gu' ? settings.groom_name_gu : settings.groom_name_en;
  const bride = lang === 'gu' ? settings.bride_name_gu : settings.bride_name_en;
  const { scrollY } = useScroll();
  const mandalaY = useTransform(scrollY, [0, 500], [0, 75]);
  const portraitY = useTransform(scrollY, [0, 500], [0, -24]);

  return (
    <section
      id="invitation"
      className="paper-texture relative overflow-hidden px-3 pb-14 pt-6 sm:px-6 sm:pb-24 sm:pt-12"
    >
      {/* Floating petals */}
      <FloatingPetals count={9} />

      {/* Parallax rotating Mandala watermark */}
      <motion.div
        style={{ y: mandalaY }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 95, ease: 'linear' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold opacity-20"
      >
        <MandalaBackdrop className="h-[540px] w-[540px] sm:h-[860px] sm:w-[860px]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="royal-frame relative mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-ivory-light/95 px-4 pb-10 pt-2 backdrop-blur-sm sm:rounded-[34px] sm:px-10 sm:pb-14 sm:pt-3"
      >
        {/* Festive Traditional Toran Garland along top */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-4"
        >
          <ToranGarland className="h-8 sm:h-11" />
        </motion.div>

        <CornerFlourish className="absolute left-2 top-10 sm:left-4 sm:top-12" />
        <CornerFlourish className="absolute right-2 top-10 rotate-90 sm:right-4 sm:top-12" />
        <CornerFlourish className="absolute bottom-2 left-2 -rotate-90 sm:bottom-4 sm:left-4" />
        <CornerFlourish className="absolute bottom-2 right-2 rotate-180 sm:bottom-4 sm:right-4" />

        {/* Religious Invocations */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-center text-xs font-medium text-maroon/90 sm:text-sm"
        >
          <span className="gu-text">{copy.umiyamatay}</span>
          <span className="gu-text rounded-full border border-gold/40 bg-ivory px-3 py-0.5 font-semibold text-maroon">
            {copy.ganeshay}
          </span>
          <span className="gu-text">{copy.shrinathji}</span>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left / Main Text */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gradient-to-r from-champagne/40 via-ivory to-champagne/40 px-4 py-1 text-xs font-medium tracking-[0.2em] text-gold-dark shadow-sm"
            >
              <KalashMotif className="h-5 w-5" />
              <span className={lang === 'gu' ? 'gu-text tracking-normal' : 'uppercase'}>
                {lang === 'gu' ? settings.project_name_gu : settings.project_name_en}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`mt-2 text-sm font-medium tracking-wider text-brown/80 sm:text-base ${
                lang === 'gu' ? 'gu-text' : 'font-serif italic text-lg'
              }`}
            >
              {copy.togetherWith}
            </motion.p>

            {/* Primary Focal Couple Names */}
            <motion.h1
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.28 }}
              className={`my-3 ${
                lang === 'gu'
                  ? 'gu-text text-4xl font-bold text-maroon sm:text-6xl'
                  : 'font-script text-5xl sm:text-7xl md:text-8xl gold-shimmer-text py-1'
              }`}
            >
              <span>{groom}</span>
              <span className="mx-2.5 inline-block text-gold sm:mx-4">&amp;</span>
              <span>{bride}</span>
            </motion.h1>

            <FloralDivider className="my-4 lg:justify-start" />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className={`text-xs font-semibold tracking-[0.2em] text-brown sm:text-sm ${
                lang === 'gu' ? 'gu-text text-base tracking-normal' : 'uppercase'
              }`}
            >
              {copy.inviteLine}
            </motion.p>

            {/* Date Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              whileHover={{ scale: 1.02 }}
              className="mt-5 inline-block w-full max-w-md rounded-2xl border border-gold/70 bg-gradient-to-r from-champagne/50 via-ivory to-champagne/50 px-5 py-4 shadow-sm sm:w-auto sm:px-7"
            >
              <p
                className={`text-2xl font-bold tracking-[0.16em] text-maroon sm:text-3xl ${
                  lang === 'gu' ? 'gu-text tracking-normal' : 'font-serif'
                }`}
              >
                {copy.dateDisplay}
              </p>
              <p
                className={`mt-1 text-xs text-brown/85 sm:text-sm ${
                  lang === 'gu' ? 'gu-text' : ''
                }`}
              >
                {copy.subDateNote}
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            >
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#events"
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3.5 text-xs font-semibold tracking-wider text-ivory shadow-lg transition hover:bg-maroon-dark ${
                  lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'
                }`}
              >
                <Calendar className="h-4 w-4 text-gold-light" />
                <span>{copy.eventsCta}</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#wishes"
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-ivory px-6 py-3.5 text-xs font-semibold tracking-wider text-maroon shadow-sm transition hover:bg-champagne/50 ${
                  lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'
                }`}
              >
                <Heart className="h-4 w-4 text-maroon" />
                <span>{copy.wishesCta}</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Palace-Arch Portrait */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="mx-auto w-full max-w-[290px] sm:max-w-sm lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-t-full rounded-b-3xl border-2 border-gold bg-gradient-to-b from-champagne/60 to-ivory p-2.5 shadow-2xl">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-gold/60">
                <img
                  src="/images/couple-heritage.jpg"
                  alt="Aman and Mirali standing together in traditional elegance"
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-2 text-center">
                <span className="h-px w-6 bg-gold" />
                <p className="font-script text-2xl text-maroon">Aman &amp; Mirali</p>
                <span className="h-px w-6 bg-gold" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#countdown"
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="mt-8 flex flex-col items-center gap-1 text-xs text-brown/75 transition hover:text-maroon"
        >
          <span className={lang === 'gu' ? 'gu-text' : ''}>{copy.scrollHint}</span>
          <ChevronDown className="h-4 w-4 text-gold-dark" />
        </motion.a>
      </motion.div>
    </section>
  );
};
