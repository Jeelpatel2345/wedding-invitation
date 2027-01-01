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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      <p
        className={`mb-2 text-xs font-medium uppercase tracking-[0.26em] text-gold-dark ${
          lang === 'gu' ? 'gu-text tracking-[0.12em]' : ''
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-semibold text-maroon sm:text-4xl md:text-5xl ${
          lang === 'gu' ? 'gu-text text-2xl sm:text-4xl' : 'font-serif'
        }`}
      >
        {heading}
      </h2>
      <FloralDivider className="my-4" />
      {subtitle && (
        <p
          className={`text-sm leading-relaxed text-brown/80 sm:text-base ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
