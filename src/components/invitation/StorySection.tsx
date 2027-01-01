import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Sparkles } from 'lucide-react';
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
    <section id="story" className="bg-champagne/30 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        {/* Compact 2-Column Editorial Layout: Patrika on Left, Verses & Pillars on Right */}
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="royal-frame rounded-3xl bg-ivory-light px-5 py-6 sm:px-8 sm:py-8 lg:col-span-7"
          >
            <div className="mb-3 text-center">
              <p className="gu-text text-xs font-semibold text-maroon">{headingText}</p>
              <h3
                className={`mt-0.5 text-lg font-semibold text-brown sm:text-xl ${
                  lang === 'gu' ? 'gu-text' : 'font-serif'
                }`}
              >
                {copy.cardTitle}
              </h3>
              <FloralDivider className="mt-2" />
            </div>

            <p
              className={`mb-2.5 text-sm font-semibold text-maroon ${
                lang === 'gu' ? 'gu-text' : 'font-serif text-base'
              }`}
            >
              {salutation}
            </p>

            <div
              className={`space-y-3 whitespace-pre-line text-xs leading-relaxed text-brown/90 sm:text-sm ${
                lang === 'gu' ? 'gu-text' : ''
              }`}
            >
              {body}
            </div>
          </motion.div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Poetic Verses from Image 2 */}
            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-2xl border border-gold/50 bg-ivory-light p-4 text-center shadow-sm sm:p-5"
            >
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark">
                <Feather className="h-3.5 w-3.5" />
                <span className="gu-text text-sm">{copy.kalaravTitle}</span>
              </div>
              <p className="gu-text whitespace-pre-line text-xs leading-relaxed text-brown sm:text-sm">
                {lang === 'gu' ? settings.kalarav_verse_gu : settings.kalarav_verse_en}
              </p>
              <footer className="mt-2 text-xs font-semibold text-maroon">
                — {lang === 'gu' ? settings.kalarav_author_gu : settings.kalarav_author_en}
              </footer>
            </motion.blockquote>

            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-2xl border border-gold/50 bg-ivory-light p-4 text-center shadow-sm sm:p-5"
            >
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark">
                <Feather className="h-3.5 w-3.5" />
                <span className="gu-text text-sm">{copy.khushiTitle}</span>
              </div>
              <p className="gu-text whitespace-pre-line text-xs leading-relaxed text-brown sm:text-sm">
                {lang === 'gu' ? settings.khushi_verse_gu : settings.khushi_verse_en}
              </p>
              <footer className="mt-2 text-xs font-semibold text-maroon">
                — {lang === 'gu' ? settings.khushi_author_gu : settings.khushi_author_en}
              </footer>
            </motion.blockquote>

            {/* Compact Milestones */}
            <div className="grid gap-2.5">
              {copy.journeyMilestones.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-ivory-light px-4 py-3 shadow-sm"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <div>
                    <h4
                      className={`text-sm font-semibold text-maroon ${
                        lang === 'gu' ? 'gu-text' : 'font-serif text-base'
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-xs leading-snug text-brown/80 ${
                        lang === 'gu' ? 'gu-text' : ''
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
