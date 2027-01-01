import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../../types/wedding';
import { FloralDivider } from './OrnamentalMotifs';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  lang: Language;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  subtitle,
  lang,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mx-auto mb-6 max-w-2xl text-center sm:mb-8"
    >
      <p
        className={`mb-1 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-dark ${
          lang === 'gu' ? 'gu-text tracking-[0.1em] text-xs' : ''
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-2xl font-semibold text-maroon sm:text-3xl md:text-4xl ${
          lang === 'gu' ? 'gu-text text-2xl sm:text-3xl' : 'font-serif'
        }`}
      >
        {heading}
      </h2>
      <FloralDivider className="my-2.5" />
      {subtitle && (
        <p
          className={`text-xs leading-relaxed text-brown/80 sm:text-sm ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
