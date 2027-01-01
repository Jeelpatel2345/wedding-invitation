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
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.12 }}
        whileHover={{ y: -4 }}
        className="royal-frame group relative flex flex-col items-center overflow-hidden rounded-3xl bg-ivory-light p-5 text-center transition-shadow hover:shadow-xl sm:p-6"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-champagne/40 to-transparent" />

        <div className="relative mb-4 w-40 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold bg-champagne/30 p-1.5 shadow-md sm:w-48">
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
          className={`mb-1.5 inline-flex items-center gap-1 rounded-full border border-gold/70 bg-champagne/40 px-3.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark ${
            lang === 'gu' ? 'gu-text tracking-normal text-xs' : ''
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>{roleTag}</span>
        </span>

        <h3
          className={`text-maroon ${
            lang === 'gu'
              ? 'gu-text text-2xl font-bold'
              : 'font-serif text-3xl font-semibold tracking-wide'
          }`}
        >
          {name}
        </h3>

        <p
          className={`mt-1 text-xs font-medium text-brown sm:text-sm ${
            lang === 'gu' ? 'gu-text' : 'font-serif text-base'
          }`}
        >
          {parents}
        </p>

        <p
          className={`mt-1.5 inline-flex items-center gap-1 rounded-full bg-sage/10 px-2.5 py-0.5 text-[11px] font-medium text-sage ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          <MapPin className="h-3 w-3" />
          <span>{hometown}</span>
        </p>

        <p
          className={`mt-2.5 max-w-sm text-xs leading-relaxed text-brown/85 sm:text-sm ${
            lang === 'gu' ? 'gu-text' : ''
          }`}
        >
          {bio}
        </p>
      </motion.article>
    );
  };

  return (
    <section id="couple" className="paper-texture px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        <div className="relative grid items-stretch gap-5 md:grid-cols-11 md:gap-4">
          <div className="md:col-span-5">{groom && renderCard(groom, 0)}</div>

          <div className="flex items-center justify-center md:col-span-1">
            <div className="flex flex-row items-center gap-2.5 md:flex-col">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold md:h-16 md:w-px md:bg-gradient-to-b" />
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-maroon font-script text-xl text-ivory shadow-md"
              >
                &amp;
              </motion.div>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold md:h-16 md:w-px md:bg-gradient-to-t" />
            </div>
          </div>

          <div className="md:col-span-5">{bride && renderCard(bride, 1)}</div>
        </div>
      </div>
    </section>
  );
};
