import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Language } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface CountdownSectionProps {
  lang: Language;
  targetIso: string;
  copy: {
    eyebrow: string;
    heading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    timezoneNote: string;
    celebrationActive: string;
  };
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, completed: false };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  lang,
  targetIso,
  copy,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeRemaining(targetIso));

  useEffect(() => {
    setTimeLeft(getTimeRemaining(targetIso));
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  const blocks = [
    { label: copy.days, value: timeLeft.days },
    { label: copy.hours, value: timeLeft.hours },
    { label: copy.minutes, value: timeLeft.minutes },
    { label: copy.seconds, value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="bandhani-dots relative border-y border-gold/25 bg-champagne/40 px-4 py-9 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.timezoneNote}
          lang={lang}
        />

        {timeLeft.completed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="royal-frame rounded-2xl bg-ivory-light px-6 py-6 text-center"
          >
            <p
              className={`text-base font-semibold text-maroon sm:text-lg ${
                lang === 'gu' ? 'gu-text' : 'font-serif'
              }`}
            >
              {copy.celebrationActive}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-5">
            {blocks.map((item, idx) => {
              const formatted = String(item.value).padStart(2, '0');
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="royal-frame relative flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-ivory-light to-champagne/35 px-2 py-4 text-center sm:px-4 sm:py-5"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold/20 via-gold to-gold/20" />
                  <div className="relative h-9 overflow-hidden sm:h-12">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={formatted}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="block font-serif text-2xl font-bold text-maroon sm:text-4xl"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span
                    className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-dark sm:text-xs sm:tracking-[0.2em] ${
                      lang === 'gu' ? 'gu-text text-xs tracking-normal' : ''
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
