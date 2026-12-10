import { useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CheckCircle2, GraduationCap, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SocialIcon } from './IconMapper';

export function ContactPage() {
  const { content, pickText, t, lang } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);

  const visibleSocials = content.socials.filter((s) => s.visible);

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
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 min-h-[72vh]">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#152238] dark:text-[#f6f3ed] text-balance">
          {pickText(content.contact.heading)}
        </h1>
        <p className="text-base text-[#4a5568] dark:text-slate-300">
          {pickText(content.contact.subtitle)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Details Column */}
        <div className="lg:col-span-5 rounded-[32px] pastel-peach p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[var(--shadow-card)]">
          <div className="space-y-5">
            <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
              {t.contactPage.infoTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#4a5568] dark:text-slate-300">
              {pickText(content.contact.availability)}
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/85 dark:bg-[#0b1424]/50 text-[#e7763e] dark:text-[#f3c26b] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400">
                    {t.contactPage.universityLabel}
                  </p>
                  <p className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed]">
                    {pickText(content.contact.university)}
                  </p>
                </div>
              </div>

              {content.contact.showPhone !== false && content.contact.phone && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/85 dark:bg-[#0b1424]/50 text-[#e7763e] dark:text-[#f3c26b] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400">
                      {t.contactPage.phoneLabel}
                    </p>
                    <a
                      href={`tel:${content.contact.phone}`}
                      className="text-sm font-medium text-[#152238] dark:text-[#f6f3ed] hover:underline tabular-nums"
                    >
                      {content.contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {content.contact.showEmail && content.contact.email && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/85 dark:bg-[#0b1424]/50 text-[#e7763e] dark:text-[#f3c26b] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400">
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
              )}

              {content.contact.showLocation && pickText(content.contact.location) && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/85 dark:bg-[#0b1424]/50 text-[#e7763e] dark:text-[#f3c26b] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400">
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
              <p className="text-xs font-semibold text-[#6e798c] dark:text-slate-400 mb-3">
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
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white/90 dark:bg-[#0b1424]/60 text-[#152238] dark:text-[#f6f3ed] border border-[var(--border-hairline)] hover:border-[#e7763e]"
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
        <div className="lg:col-span-7 rounded-[32px] bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] p-6 sm:p-8">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#e5f3eb] dark:bg-emerald-400/15 text-[#26734d] dark:text-emerald-300 flex items-center justify-center">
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
                className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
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
                    className="w-full h-11 px-4 rounded-2xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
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
                    className="w-full h-11 px-4 rounded-2xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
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
                  className="w-full h-11 px-4 rounded-2xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50"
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
                  className="w-full p-4 rounded-2xl bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] text-sm text-[#152238] dark:text-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#e7763e]/50 resize-y"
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
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-sm font-semibold bg-[#152238] text-white hover:bg-[#1f3152] dark:bg-[#f3c26b] dark:text-[#0b1424] dark:hover:bg-[#f7cf86] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? t.contactPage.sending : t.contactPage.sendButton}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
