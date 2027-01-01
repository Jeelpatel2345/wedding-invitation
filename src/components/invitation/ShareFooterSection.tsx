import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Share2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Language } from '../../types/wedding';
import { FloatingPetals, FloralDivider } from '../common/OrnamentalMotifs';
import { SectionHeader } from '../common/SectionHeader';

interface ShareFooterSectionProps {
  lang: Language;
  shareCopy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    copyBtn: string;
    copiedBtn: string;
    qrCaption: string;
    whatsappText: string;
  };
  footerCopy: {
    quote: string;
    couple: string;
    blessings: string;
  };
}

export const ShareFooterSection: React.FC<ShareFooterSectionProps> = ({
  lang,
  shareCopy,
  footerCopy,
}) => {
  const [copied, setCopied] = useState(false);

  const siteUrl =
    (import.meta.env.VITE_SITE_URL as string | undefined) ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://aman-mirali-vivah.vercel.app');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareCopy.whatsappText} ${siteUrl}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <section id="share" className="bg-champagne/30 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            eyebrow={shareCopy.eyebrow}
            heading={shareCopy.heading}
            subtitle={shareCopy.subtitle}
            lang={lang}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="royal-frame flex flex-col items-center justify-between gap-6 rounded-3xl bg-ivory-light p-5 sm:flex-row sm:p-8"
          >
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <p className="max-w-md whitespace-pre-line text-xs leading-relaxed text-brown/85 sm:text-sm">
                {shareCopy.whatsappText}
              </p>

              <div className="mt-5 flex w-full flex-col justify-center gap-2.5 sm:w-auto sm:flex-row sm:justify-start">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold tracking-wider text-white shadow-md transition hover:brightness-95"
                >
                  <Share2 className="h-4 w-4" />
                  <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                    {shareCopy.whatsappBtn}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-ivory px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon transition hover:bg-champagne/40"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-sage" />
                  ) : (
                    <Copy className="h-4 w-4 text-gold-dark" />
                  )}
                  <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                    {copied ? shareCopy.copiedBtn : shareCopy.copyBtn}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-gold/50 bg-ivory p-3.5 shadow-sm">
              <QRCodeSVG
                value={siteUrl}
                size={112}
                bgColor="#F7F0E3"
                fgColor="#743B36"
                level="M"
              />
              <span className={`mt-2 text-[11px] font-medium text-brown/75 ${lang === 'gu' ? 'gu-text' : ''}`}>
                {shareCopy.qrCaption}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-gold/40 bg-maroon px-4 pb-24 pt-10 text-center text-ivory sm:px-6 md:pb-12">
        <FloatingPetals count={5} />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <p className="gu-text text-xs tracking-widest text-gold-light">॥ શ્રી ગણેશાય નમઃ ॥</p>
          <p
            className={`mt-3 text-sm leading-relaxed text-ivory/95 sm:text-base ${
              lang === 'gu' ? 'gu-text' : 'font-serif italic text-lg'
            }`}
          >
            {footerCopy.quote}
          </p>

          <FloralDivider className="my-5 opacity-85" />

          <p
            className={`${
              lang === 'gu' ? 'gu-text text-2xl font-bold' : 'font-script text-4xl sm:text-5xl'
            } text-gold-light`}
          >
            {footerCopy.couple}
          </p>
          <p className={`mt-1.5 text-xs text-ivory/80 ${lang === 'gu' ? 'gu-text text-sm' : ''}`}>
            {footerCopy.blessings}
          </p>
        </motion.div>
      </footer>
    </>
  );
};
