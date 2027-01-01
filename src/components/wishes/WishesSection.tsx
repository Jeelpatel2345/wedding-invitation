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
    <section id="wishes" className="paper-texture px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="royal-frame space-y-3.5 rounded-3xl bg-ivory-light p-5 sm:p-6"
            >
              <div>
                <label
                  htmlFor="wish-name"
                  className={`mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon ${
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
                  className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2 text-sm text-brown placeholder:text-brown/45 focus:border-maroon focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-msg"
                  className={`mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon ${
                    lang === 'gu' ? 'gu-text text-sm tracking-normal' : ''
                  }`}
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="wish-msg"
                  rows={3}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="w-full rounded-xl border border-gold/60 bg-ivory px-3.5 py-2 text-sm text-brown placeholder:text-brown/45 focus:border-maroon focus:outline-none"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory shadow transition hover:bg-maroon-dark disabled:opacity-60"
              >
                <Heart className="h-4 w-4 text-gold-light" />
                <span className={lang === 'gu' ? 'gu-text text-sm tracking-normal' : 'uppercase'}>
                  {submitting ? copy.submitting : copy.submit}
                </span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7">
            {approvedWishes.length === 0 ? (
              <div className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-3xl border border-dashed border-gold/60 bg-ivory-light/70 p-6 text-center">
                <Sparkles className="mb-2 h-6 w-6 text-gold-dark" />
                <p className={`text-sm text-brown/75 ${lang === 'gu' ? 'gu-text' : ''}`}>
                  {copy.emptyWall}
                </p>
              </div>
            ) : (
              <div className="grid gap-3.5 sm:grid-cols-2">
                {approvedWishes.map((wish, idx) => (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    className="rounded-2xl border border-gold/50 bg-ivory-light p-4 shadow-sm"
                  >
                    <p className="text-xs leading-relaxed text-brown/90 sm:text-sm">
                      “{wish.message}”
                    </p>
                    <div className="mt-2.5 flex items-center justify-between border-t border-gold/20 pt-2">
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
