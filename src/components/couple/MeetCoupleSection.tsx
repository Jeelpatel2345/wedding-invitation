import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { CoupleProfile, Language } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface MeetCoupleSectionProps {
  lang: Language;
  profiles: CoupleProfile[];
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    groomTag: string;
    brideTag: string;
  };
}

export const MeetCoupleSection: React.FC<MeetCoupleSectionProps> = ({
  lang,
  profiles,
  copy,
}) => {
  const groom = profiles.find((p) => p.role === 'groom') ?? profiles[0];
  const bride = profiles.find((p) => p.role === 'bride') ?? profiles[1];

  const renderCard = (profile: CoupleProfile, index: number) => {
    const isGroom = profile.role === 'groom';
    const name = lang === 'gu' ? profile.name_gu : profile.name_en;
    const roleTag = isGroom ? copy.groomTag : copy.brideTag;
    const parents = lang === 'gu' ? profile.parents_gu : profile.parents_en;
    const hometown = lang === 'gu' ? profile.hometown_gu : profile.hometown_en;
    const bio = lang === 'gu' ? profile.bio_gu : profile.bio_en;

    return (
      <motion.article
        key={profile.id}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: index * 0.14 }}
        whileHover={{ y: -5 }}
        className="royal-frame group relative flex flex-col items-center overflow-hidden rounded-3xl bg-ivory-light p-6 text-center transition-shadow hover:shadow-2xl sm:p-8"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-champagne/45 to-transparent" />

        <div className="relative mb-5 w-52 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold bg-champagne/30 p-2 shadow-lg sm:w-64">
          <div className="overflow-hidden rounded-t-full rounded-b-xl">
            <img
              src={profile.image_url}
              alt={`${profile.name_en} — ${profile.title_en}`}
              loading="lazy"
              className={`aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                isGroom ? 'object-[68%_20%]' : 'object-[45%_18%]'
              }`}
            />
          </div>
        </div>

        <span
          className={`mb-2 inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-champagne/40 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark ${
            lang === 'gu' ? 'gu-text tracking-normal text-xs' : ''
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>{roleTag}</span>
        </span>

        <h3
          className={`mt-1 text-maroon ${
            lang === 'gu'
              ? 'gu-text text-3xl font-bold'
              : 'font-serif text-4xl font-semibold tracking-wide'
          }`}
        >
          {name}
        </h3>

        <p
          className={`mt-2 text-sm font-medium text-brown ${
            lang === 'gu' ? 'gu-text' : 'font-serif text-base'
          }`}
        >
          {parents}
        </p>

        <p
          className={`mt-2 inline-flex items-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 text-xs font-medium text-sage ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{hometown}</span>
        </p>

        <p
          className={`mt-4 max-w-sm text-sm leading-relaxed text-brown/85 ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {bio}
        </p>
      </motion.article>
    );
  };

  return (
    <section id="couple" className="paper-texture px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        <div className="relative grid items-stretch gap-6 md:grid-cols-11 md:gap-4">
          <div className="md:col-span-5">{groom && renderCard(groom, 0)}</div>

          {/* Center Floral Connector */}
          <div className="flex items-center justify-center md:col-span-1">
            <div className="flex flex-row items-center gap-3 md:flex-col">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold md:h-24 md:w-px md:bg-gradient-to-b" />
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-maroon font-script text-2xl text-ivory shadow-lg"
              >
                &amp;
              </motion.div>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold md:h-24 md:w-px md:bg-gradient-to-t" />
            </div>
          </div>

          <div className="md:col-span-5">{bride && renderCard(bride, 1)}</div>
        </div>
      </div>
    </section>
  );
};
