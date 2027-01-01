import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { GuestWish, Language } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface WishesSectionProps {
  lang: Language;
  wishes: GuestWish[];
  onSubmitWish: (payload: { guest_name: string; message: string }) => Promise<void>;
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    submittedNote: string;
    emptyWall: string;
    errorEmpty: string;
  };
}

export const WishesSection: React.FC<WishesSectionProps> = ({
  lang,
  wishes,
  onSubmitWish,
  copy,
}) => {
  const [guestName, setGuestName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const approvedWishes = wishes.filter((w) => w.approved);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    if (guestName.trim().length < 2 || message.trim().length < 3) {
      setError(copy.errorEmpty);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitWish({
        guest_name: guestName.trim(),
        message: message.trim(),
      });
      setGuestName('');
      setMessage('');
      setSubmitted(true);
    } catch {
      setError('Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wishes" className="bg-champagne/35 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Wish Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="royal-frame space-y-4 rounded-3xl bg-ivory-light p-6"
            >
              <div>
                <label
                  htmlFor="wish-name"
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider text-maroon ${
                    lang === 'gu' ? 'gu-text text-sm tracking-normal' : ''
                  }`}
                >
                  {copy.nameLabel}
                </label>
                <input
                  id="wish-name"
                  type="text"
                  maxLength={100}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2.5 text-sm text-brown placeholder:text-brown/45 focus:border-maroon focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-msg"
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider text-maroon ${
                    lang === 'gu' ? 'gu-text text-sm tracking-normal' : ''
                  }`}
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="wish-msg"
                  rows={4}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2.5 text-sm text-brown placeholder:text-brown/45 focus:border-maroon focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-700">{error}</p>}
              {submitted && (
                <p
                  className={`rounded-xl border border-sage/35 bg-sage/10 px-3 py-2 text-xs text-sage ${
                    lang === 'gu' ? 'gu-text' : ''
                  }`}
                >
                  {copy.submittedNote}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-xs font-semibold tracking-wider text-ivory shadow transition hover:bg-maroon-dark disabled:opacity-60"
              >
                <Heart className="h-4 w-4 text-gold-light" />
                <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                  {submitting ? copy.submitting : copy.submit}
                </span>
              </button>
            </form>
          </div>

          {/* Approved Blessing Cards Wall */}
          <div className="lg:col-span-7">
            {approvedWishes.length === 0 ? (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-gold/60 bg-ivory-light/70 p-8 text-center">
                <Sparkles className="mb-3 h-7 w-7 text-gold-dark" />
                <p className={`text-sm text-brown/75 ${lang === 'gu' ? 'gu-text' : ''}`}>
                  {copy.emptyWall}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {approvedWishes.map((wish, idx) => (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="rounded-2xl border border-gold/50 bg-ivory-light p-5 shadow-sm"
                  >
                    <p className="text-sm leading-relaxed text-brown/90">“{wish.message}”</p>
                    <div className="mt-3 flex items-center justify-between border-t border-gold/20 pt-2.5">
                      <span className="text-xs font-semibold text-maroon">{wish.guest_name}</span>
                      <Heart className="h-3.5 w-3.5 text-gold-dark" />
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
