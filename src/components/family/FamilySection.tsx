import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Heart, Home, Users } from 'lucide-react';
import { FAMILY_GROUPS } from '../../data/family';
import { FamilyGroupKey, FamilyMember, Language, WeddingSettings } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface FamilySectionProps {
  lang: Language;
  members: FamilyMember[];
  settings: WeddingSettings;
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    firmsHeading: string;
    hostHeading: string;
  };
}

type FamilyFilter = 'all' | 'parents' | 'snehadhin' | 'relatives';

export const FamilySection: React.FC<FamilySectionProps> = ({
  lang,
  members,
  settings,
  copy,
}) => {
  const [filter, setFilter] = useState<FamilyFilter>('all');

  const byGroup = (key: FamilyGroupKey) =>
    members.filter((m) => m.group_key === key).sort((a, b) => a.sort_order - b.sort_order);

  const renderGroupCard = (groupKey: FamilyGroupKey, twoColList = false) => {
    const meta = FAMILY_GROUPS.find((g) => g.key === groupKey);
    const list = byGroup(groupKey);
    if (!meta || list.length === 0) return null;

    return (
      <motion.div
        key={groupKey}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="royal-card-glow rounded-2xl bg-ivory-light p-4 sm:p-5"
      >
        <div className="mb-3 border-b border-gold/25 pb-2 text-center">
          <h3
            className={`text-base font-semibold text-maroon sm:text-lg ${
              lang === 'gu' ? 'gu-text' : 'font-serif text-xl'
            }`}
          >
            {lang === 'gu' ? meta.title_gu : meta.title_en}
          </h3>
          <p className="text-[11px] text-brown/75">
            {lang === 'gu' ? meta.subtitle_gu : meta.subtitle_en}
          </p>
        </div>

        <ul className={`grid gap-1.5 ${twoColList ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          {list.map((person) => (
            <li
              key={person.id}
              className="rounded-xl border border-gold/20 bg-ivory/80 px-3 py-2 transition hover:border-gold/55"
            >
              <p className="gu-text text-xs font-semibold text-brown sm:text-sm">
                {person.name_gu}
              </p>
              <p className="text-[11px] text-brown/70">{person.name_en}</p>
              {person.spouse_gu && (
                <div className="mt-1 border-t border-gold/15 pt-1">
                  <p className="gu-text text-xs font-medium text-maroon/90 sm:text-sm">
                    {person.spouse_gu}
                  </p>
                  <p className="text-[11px] text-brown/70">{person.spouse_en}</p>
                </div>
              )}
              {(person.relation_gu || person.relation_en) && (
                <p className="mt-0.5 text-[10px] font-medium text-gold-dark">
                  {lang === 'gu' ? person.relation_gu : person.relation_en}
                </p>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    );
  };

  const tabs: Array<{ key: FamilyFilter; labelEn: string; labelGu: string }> = [
    { key: 'all', labelEn: 'All Family', labelGu: 'સમગ્ર પરિવાર' },
    { key: 'parents', labelEn: 'Parents & Hosts', labelGu: 'માતા-પિતા અને નિમંત્રક' },
    { key: 'snehadhin', labelEn: 'Snehadhin', labelGu: 'સ્નેહાધીન' },
    { key: 'relatives', labelEn: 'Relatives & Young', labelGu: 'જમાઈ, ફુઈ, મોસાળ અને બાળકો' },
  ];

  return (
    <section id="family" className="bg-champagne/30 px-3.5 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        {/* Compact Filter Pills */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === t.key
                  ? 'bg-maroon text-ivory shadow-sm'
                  : 'border border-gold/55 bg-ivory-light text-maroon hover:border-maroon'
              } ${lang === 'gu' ? 'gu-text text-xs sm:text-sm' : ''}`}
            >
              {lang === 'gu' ? t.labelGu : t.labelEn}
            </button>
          ))}
        </div>

        {(filter === 'all' || filter === 'parents') && (
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            {renderGroupCard('bride_parents')}
            {renderGroupCard('groom_parents')}
          </div>
        )}

        {(filter === 'all' || filter === 'snehadhin') && (
          <div className="mb-4 grid gap-4 lg:grid-cols-2">
            {renderGroupCard('snehadhin_elders')}
            {renderGroupCard('snehadhin_members', true)}
          </div>
        )}

        {(filter === 'all' || filter === 'relatives') && (
          <div className="mb-4 grid gap-4 md:grid-cols-3">
            {renderGroupCard('jamai_paksh')}
            {renderGroupCard('fui_paksh')}
            {renderGroupCard('mosal_paksh')}
          </div>
        )}

        {(filter === 'all' || filter === 'parents' || filter === 'relatives') && (
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            {renderGroupCard('darshanabhilashi', true)}
            {renderGroupCard('avsar_angnu')}
          </div>
        )}

        {/* Host Residence & Firms Footer Box */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-gold/50 bg-ivory-light p-4 sm:p-5">
            <div className="mb-2 flex items-center gap-2 text-maroon">
              <Home className="h-4 w-4 text-gold-dark" />
              <h4
                className={`text-sm font-semibold sm:text-base ${
                  lang === 'gu' ? 'gu-text' : 'font-serif text-lg'
                }`}
              >
                {copy.hostHeading}
              </h4>
            </div>
            <p className="gu-text text-xs font-medium text-brown sm:text-sm">
              {settings.host_address_gu}
            </p>
            <p className="mt-0.5 text-xs text-brown/75">{settings.host_address_en}</p>
          </div>

          <div className="rounded-2xl border border-gold/50 bg-ivory-light p-4 sm:p-5">
            <div className="mb-2 flex items-center gap-2 text-maroon">
              <Building2 className="h-4 w-4 text-gold-dark" />
              <h4
                className={`text-sm font-semibold sm:text-base ${
                  lang === 'gu' ? 'gu-text' : 'font-serif text-lg'
                }`}
              >
                {copy.firmsHeading}
              </h4>
            </div>
            <ul className="space-y-1 text-xs text-brown sm:text-sm">
              {settings.firms.map((firm) => (
                <li key={firm.name_en} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="gu-text font-medium">
                    {lang === 'gu' ? firm.name_gu : firm.name_en}
                  </span>
                  <span className="text-xs text-brown/70">
                    {lang === 'gu' ? firm.location_gu : firm.location_en}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-brown/70">
          <Users className="h-3.5 w-3.5 text-gold-dark" />
          <Heart className="h-3.5 w-3.5 text-maroon" />
          <span>Depani &amp; Banugariya Parivar</span>
        </div>
      </div>
    </section>
  );
};
