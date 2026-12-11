import { useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Check, CheckCircle2, Copy, GraduationCap, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { getStepLabelText, STEP_THEMES } from '../lib/stepTheme';
import { BirdRevealText } from './BirdRevealText';
import { SocialIcon } from './IconMapper';
import { PageBackHeader, PageChapterFooter } from './PageNavControls';

export function ContactPage() {
  const { content, pickText, t, lang } = useApp();
  const stepTheme = STEP_THEMES.contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const visibleSocials = content.socials.filter((s) => s.visible);

  const handleCopy = async (field: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMsg(t.contactPage.errorRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(t.contactPage.errorEmail);
      return;
    }

    if (trimmedMessage.length < 5 || trimmedName.length < 2 || trimmedSubject.length < 2) {
      setErrorMsg(t.contactPage.errorShort);
      return;
    }

    setSubmitting(true);
    const id = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const path = `contact_messages/${id}`;

    try {
      await setDoc(doc(db, 'contact_messages', id), {
        id,
        name: trimmedName.slice(0, 100),
        email: trimmedEmail.slice(0, 160),
        subject: trimmedSubject.slice(0, 160),
        message: trimmedMessage.slice(0, 3000),
        status: 'unread',
        lang,
        createdAt: serverTimestamp(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(t.contactPage.errorSubmit);
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // surfaced cleanly to user via errorMsg
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[75vh]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-24 w-80 h-80 rounded-full blur-3xl -z-10 ${stepTheme.haloBgClass}`}
      />
      <PageBackHeader currentLabel={t.nav.contactMe} />

      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border ${stepTheme.badgeClass}`}
        >
          {getStepLabelText('contact', lang)} · {t.nav.contactMe}
        </span>
        <BirdRevealText as="h1" delay={0.14}>
          <span className="font-serif-display block text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
            {pickText(content.contact.heading)}
          </span>
        </BirdRevealText>
        <p className="text-base text-[#4a5568] dark:text-slate-300">
          {pickText(content.contact.subtitle)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-bird-perch="contact-cards" data-bird-perch-primary="true" data-bird-perch-pos="card-top-right">
        {/* Left Details Column */}
        <div className="lg:col-span-5 rounded-[32px] pastel-indigo p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
              {t.contactPage.infoTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-200">
              {pickText(content.contact.availability)}
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="surface-recessed rounded-2xl p-3.5 bg-white/75 dark:bg-[#0b1424]/55 border border-[var(--border-hairline)] flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#cdd6f8] text-[#2e438a] dark:bg-indigo-400/20 dark:text-indigo-300 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#6e798c] dark:text-slate-400">
                    {t.contactPage.universityLabel}
                  </p>
                  <p className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed]">
                    {pickText(content.contact.university)}
                  </p>
                </div>
              </div>

              {content.contact.showPhone !== false && content.contact.phone && (
                <div className="surface-recessed rounded-2xl p-3.5 bg-white/75 dark:bg-[#0b1424]/55 border border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#c2e8d4] text-[#196640] dark:bg-emerald-400/20 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#6e798c] dark:text-slate-400">
                        {t.contactPage.phoneLabel}
                      </p>
                      <a
                        href={`tel:${content.contact.phone}`}
                        className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed] hover:underline tabular-nums break-all"
                      >
                        {content.contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', content.contact.phone ?? '')}
                    className={`btn-depth shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      copiedField === 'phone' ? 'btn-soft-emerald' : 'btn-depth-slate'
                    }`}
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.contactPage.copiedStatus}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contactPage.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {content.contact.showEmail && content.contact.email && (
                <div className="surface-recessed rounded-2xl p-3.5 bg-white/75 dark:bg-[#0b1424]/55 border border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#fde4d4] text-[#b84c1b] dark:bg-[#f3986c]/20 dark:text-[#f7ba8e] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#6e798c] dark:text-slate-400">
                        {t.contactPage.emailInfoLabel}
                      </p>
                      <a
                        href={`mailto:${content.contact.email}`}
                        className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed] hover:underline break-all"
                      >
                        {content.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', content.contact.email ?? '')}
                    className={`btn-depth shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      copiedField === 'email' ? 'btn-soft-emerald' : 'btn-depth-slate'
                    }`}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.contactPage.copiedStatus}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contactPage.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {content.contact.showLocation && pickText(content.contact.location) && (
                <div className="surface-recessed rounded-2xl p-3.5 bg-white/75 dark:bg-[#0b1424]/55 border border-[var(--border-hairline)] flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#c7e3f9] text-[#1d5e96] dark:bg-sky-400/20 dark:text-sky-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#6e798c] dark:text-slate-400">
                      {t.contactPage.locationLabel}
                    </p>
                    <p className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed]">
                      {pickText(content.contact.location)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {visibleSocials.length > 0 && (
            <div className="pt-4 border-t border-[var(--border-hairline)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6e798c] dark:text-slate-300 mb-3">
                {t.contactPage.socialLabel}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {visibleSocials.map((social) => {
                  const isHttp = social.url.startsWith('http');
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isHttp ? '_blank' : undefined}
                      rel={isHttp ? 'noopener noreferrer' : undefined}
                      className="btn-depth btn-depth-slate inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold"
                    >
                      <SocialIcon platform={social.platform} className="w-3.5 h-3.5" />
                      <span>{pickText(social.label)}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 card-depth-soft rounded-[32px] bg-white/95 dark:bg-[#121f36] p-6 sm:p-8">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#d4efe0] dark:bg-emerald-400/20 text-[#196640] dark:text-emerald-300 flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
                {t.contactPage.successTitle}
              </h2>
              <p className="text-sm text-[#4a5568] dark:text-slate-300 max-w-md">
                {t.contactPage.successDesc}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-depth btn-depth-emerald px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                {t.contactPage.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed] mb-2">
                {t.contactPage.formTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1.5">
                    {t.contactPage.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contactPage.namePlaceholder}
                    maxLength={100}
                    className="surface-recessed w-full h-11 px-4 rounded-2xl bg-[#f7f1e8] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#4b65b8]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1.5">
                    {t.contactPage.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contactPage.emailPlaceholder}
                    maxLength={160}
                    className="surface-recessed w-full h-11 px-4 rounded-2xl bg-[#f7f1e8] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#4b65b8]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1.5">
                  {t.contactPage.subjectLabel}
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contactPage.subjectPlaceholder}
                  maxLength={160}
                  className="surface-recessed w-full h-11 px-4 rounded-2xl bg-[#f7f1e8] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#4b65b8]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a5568] dark:text-slate-300 mb-1.5">
                  {t.contactPage.messageLabel}
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactPage.messagePlaceholder}
                  maxLength={3000}
                  className="surface-recessed w-full p-4 rounded-2xl bg-[#f7f1e8] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#4b65b8]/50 resize-y"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-4 py-2.5 rounded-xl">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-depth btn-depth-indigo inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? t.contactPage.sending : t.contactPage.sendButton}</span>
              </button>
            </form>
          )}
        </div>
      </div>
      <PageChapterFooter
        prev={{ route: 'gallery', label: t.nav.gallery }}
        next={{ route: 'home', label: t.nav.home }}
      />
    </main>
  );
}
