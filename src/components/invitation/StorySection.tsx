import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Feather } from 'lucide-react';
import { Language, WeddingSettings } from '../../types/wedding';
import { FloralDivider } from '../common/OrnamentalMotifs';
import { SectionHeader } from '../common/SectionHeader';

interface StorySectionProps {
  lang: Language;
  settings: WeddingSettings;
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cardTitle: string;
    kalaravTitle: string;
    khushiTitle: string;
    journeyMilestones: Array<{ title: string; desc: string }>;
  };
}

export const StorySection: React.FC<StorySectionProps> = ({ lang, settings, copy }) => {
  const headingText =
    lang === 'gu' ? settings.invitation_heading_gu : settings.invitation_heading_en;
  const salutation =
    lang === 'gu' ? settings.invitation_salutation_gu : settings.invitation_salutation_en;
  const body = lang === 'gu' ? settings.invitation_body_gu : settings.invitation_body_en;

  return (
    <section id="story" className="bg-champagne/30 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        {/* Authentic Invitation Letter Card (Image 1) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="royal-frame mb-12 rounded-3xl bg-ivory-light px-6 py-8 sm:px-12 sm:py-12"
        >
          <div className="mb-4 text-center">
            <p className="gu-text text-sm font-semibold text-maroon">{headingText}</p>
            <h3
              className={`mt-1 text-xl font-semibold text-brown sm:text-2xl ${
                lang === 'gu' ? 'gu-text' : 'font-serif'
              }`}
            >
              {copy.cardTitle}
            </h3>
            <FloralDivider className="mt-3" />
          </div>

          <p
            className={`mb-4 text-base font-semibold text-maroon ${
              lang === 'gu' ? 'gu-text' : 'font-serif text-lg'
            }`}
          >
            {salutation}
          </p>

          <div
            className={`space-y-4 whitespace-pre-line text-sm leading-relaxed text-brown/90 sm:text-base ${
              lang === 'gu' ? 'gu-text' : ''
            }`}
          >
            {body}
          </div>
        </motion.div>

        {/* Family Journey Pillars */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {copy.journeyMilestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="rounded-2xl border border-gold/45 bg-ivory-light p-6 shadow-sm"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-maroon/10 text-maroon">
                <Sparkles className="h-4 w-4 text-gold-dark" />
              </div>
              <h4
                className={`mb-2 text-lg font-semibold text-maroon ${
                  lang === 'gu' ? 'gu-text' : 'font-serif text-xl'
                }`}
              >
                {item.title}
              </h4>
              <p className={`text-sm leading-relaxed text-brown/80 ${lang === 'gu' ? 'gu-text' : ''}`}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Poetic Verses from Image 2 (Kalarav & Khushi Ni Laher) */}
        <div className="grid gap-6 md:grid-cols-2">
          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-gold/50 bg-ivory-light p-6 text-center shadow-sm"
          >
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-gold-dark">
              <Feather className="h-3.5 w-3.5" />
              <span className="gu-text text-sm">{copy.kalaravTitle}</span>
            </div>
            <p className="gu-text whitespace-pre-line text-sm leading-relaxed text-brown sm:text-base">
              {lang === 'gu' ? settings.kalarav_verse_gu : settings.kalarav_verse_en}
            </p>
            <footer className="mt-3 text-xs font-semibold text-maroon">
              — {lang === 'gu' ? settings.kalarav_author_gu : settings.kalarav_author_en}
            </footer>
          </motion.blockquote>

          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="rounded-2xl border border-gold/50 bg-ivory-light p-6 text-center shadow-sm"
          >
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-gold-dark">
              <Feather className="h-3.5 w-3.5" />
              <span className="gu-text text-sm">{copy.khushiTitle}</span>
            </div>
            <p className="gu-text whitespace-pre-line text-sm leading-relaxed text-brown sm:text-base">
              {lang === 'gu' ? settings.khushi_verse_gu : settings.khushi_verse_en}
            </p>
            <footer className="mt-3 text-xs font-semibold text-maroon">
              — {lang === 'gu' ? settings.khushi_author_gu : settings.khushi_author_en}
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
};
