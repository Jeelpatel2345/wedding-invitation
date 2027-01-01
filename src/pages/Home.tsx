import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MeetCoupleSection } from '../components/couple/MeetCoupleSection';
import { EventsSection } from '../components/events/EventsSection';
import { FamilySection } from '../components/family/FamilySection';
import { GallerySection } from '../components/gallery/GallerySection';
import { CountdownSection } from '../components/invitation/CountdownSection';
import { EnvelopeIntro } from '../components/invitation/EnvelopeIntro';
import { HeroSection } from '../components/invitation/HeroSection';
import { ShareFooterSection } from '../components/invitation/ShareFooterSection';
import { StorySection } from '../components/invitation/StorySection';
import { Navbar } from '../components/layout/Navbar';
import { VenueSection } from '../components/venue/VenueSection';
import { WishesSection } from '../components/wishes/WishesSection';
import { useLanguage } from '../hooks/useLanguage';
import { useWeddingData } from '../hooks/useWeddingData';
import { royalAudio } from '../utils/audio';

export const Home: React.FC = () => {
  const { lang, toggleLanguage, t } = useLanguage();
  const { settings, couple, events, venue, family, gallery, wishes, submitWish } =
    useWeddingData();

  const [introDone, setIntroDone] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleIntroComplete = async (withMusic: boolean) => {
    setIntroDone(true);
    if (withMusic) {
      if (royalAudio.isPlaying()) {
        setMusicPlaying(true);
      } else {
        const started = await royalAudio.start();
        setMusicPlaying(started);
      }
    }
  };

  const handleToggleMusic = async () => {
    if (musicPlaying) {
      royalAudio.stop();
      setMusicPlaying(false);
    } else {
      const started = await royalAudio.start();
      setMusicPlaying(started);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-brown">
      <AnimatePresence>
        {!introDone && (
          <EnvelopeIntro
            lang={lang}
            onToggleLanguage={toggleLanguage}
            onComplete={handleIntroComplete}
            copy={t.envelope}
          />
        )}
      </AnimatePresence>

      <Navbar
        lang={lang}
        onToggleLanguage={toggleLanguage}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        labels={{
          coupleTitle: t.brand.coupleTitle,
          ...t.nav,
        }}
      />

      <main>
        <HeroSection
          lang={lang}
          settings={settings}
          copy={{
            ganeshay: t.brand.ganeshay,
            umiyamatay: t.brand.umiyamatay,
            shrinathji: t.brand.shrinathji,
            ...t.hero,
          }}
        />

        <CountdownSection
          lang={lang}
          targetIso={settings.main_date_iso}
          copy={t.countdown}
        />

        <MeetCoupleSection lang={lang} profiles={couple} copy={t.couple} />

        <StorySection lang={lang} settings={settings} copy={t.story} />

        <EventsSection lang={lang} events={events} venue={venue} copy={t.events} />

        <FamilySection lang={lang} members={family} settings={settings} copy={t.family} />

        <VenueSection lang={lang} venue={venue} copy={t.venue} />

        <GallerySection lang={lang} images={gallery} copy={t.gallery} />

        <WishesSection lang={lang} wishes={wishes} onSubmitWish={submitWish} copy={t.wishes} />

        <ShareFooterSection lang={lang} shareCopy={t.share} footerCopy={t.footer} />
      </main>
    </div>
  );
};
