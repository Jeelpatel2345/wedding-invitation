import React, { useState } from 'react';
import { Calendar, Heart, Home, MapPin, Menu, Music, Share2, ShieldCheck, Users, VolumeX, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Language } from '../../types/wedding';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  labels: {
    coupleTitle: string;
    invitation: string;
    couple: string;
    events: string;
    family: string;
    venue: string;
    gallery: string;
    wishes: string;
    share: string;
    admin: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLanguage,
  musicPlaying,
  onToggleMusic,
  labels,
}) => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#invitation', label: labels.invitation },
    { href: '#couple', label: labels.couple },
    { href: '#events', label: labels.events },
    { href: '#family', label: labels.family },
    { href: '#venue', label: labels.venue },
    { href: '#gallery', label: labels.gallery },
    { href: '#wishes', label: labels.wishes },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold/35 bg-ivory/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3">
          <a
            href="#invitation"
            className="flex items-center gap-2 text-maroon transition-opacity hover:opacity-85"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-maroon font-serif text-xs font-semibold tracking-wider text-ivory shadow-sm">
              A&amp;M
            </span>
            <span
              className={`text-base font-semibold tracking-wide text-maroon sm:text-lg ${
                lang === 'gu' ? 'gu-text' : 'font-serif'
              }`}
            >
              {labels.coupleTitle}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs font-medium tracking-wider text-brown/85 transition-colors hover:text-maroon ${
                  lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="flex items-center rounded-full border border-gold/70 bg-ivory-light px-2.5 py-1.5 text-[11px] font-medium text-maroon shadow-sm transition hover:border-maroon hover:bg-champagne/40 sm:px-3 sm:text-xs"
              aria-label="Switch language between Gujarati and English"
            >
              <span className={lang === 'gu' ? 'font-bold text-maroon' : 'text-brown/60'}>
                ગુજરાતી
              </span>
              <span className="mx-1 text-gold">|</span>
              <span className={lang === 'en' ? 'font-bold text-maroon' : 'text-brown/60'}>
                English
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              title={musicPlaying ? 'Pause Music' : 'Play Wedding Music'}
              aria-label={musicPlaying ? 'Pause Music' : 'Play Wedding Music'}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                musicPlaying
                  ? 'border-maroon bg-maroon text-ivory shadow-sm'
                  : 'border-gold/60 bg-ivory-light text-maroon hover:bg-champagne/40'
              }`}
            >
              {musicPlaying ? <Music className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <Link
              to="/admin"
              title={labels.admin}
              className="hidden h-9 items-center gap-1 rounded-full border border-gold/45 px-3 text-xs text-brown/80 transition hover:border-maroon hover:text-maroon sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{labels.admin}</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/55 bg-ivory-light text-maroon lg:hidden"
              aria-label="Toggle Menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="border-t border-gold/25 bg-ivory-light px-4 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2.5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl border border-gold/30 bg-ivory px-3 py-2.5 text-center text-sm font-medium text-maroon transition active:scale-95 ${
                    lang === 'gu' ? 'gu-text' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border border-gold/35 bg-champagne/35 px-3 py-2.5 text-xs font-medium text-brown"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{labels.admin}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Thumb-Friendly Quick Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 left-1/2 z-30 flex w-[92%] max-w-md -translate-x-1/2 items-center justify-around rounded-full border border-gold/70 bg-ivory-light/95 px-2 py-1.5 shadow-xl backdrop-blur-md md:hidden"
      >
        <a
          href="#invitation"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-medium text-maroon"
        >
          <Home className="h-4 w-4" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.invitation}</span>
        </a>
        <a
          href="#events"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-medium text-maroon"
        >
          <Calendar className="h-4 w-4" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.events}</span>
        </a>
        <a
          href="#family"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-medium text-maroon"
        >
          <Users className="h-4 w-4" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.family}</span>
        </a>
        <a
          href="#venue"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-medium text-maroon"
        >
          <MapPin className="h-4 w-4" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.venue}</span>
        </a>
        <a
          href="#wishes"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[10px] font-medium text-maroon"
        >
          <Heart className="h-4 w-4" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.wishes}</span>
        </a>
        <a
          href="#share"
          className="flex flex-col items-center gap-0.5 rounded-full bg-maroon px-3 py-1 text-[10px] font-semibold text-ivory"
        >
          <Share2 className="h-3.5 w-3.5 text-gold-light" />
          <span className={lang === 'gu' ? 'gu-text' : ''}>{labels.share}</span>
        </a>
      </nav>
    </>
  );
};
