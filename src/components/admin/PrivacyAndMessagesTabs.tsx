import { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { Check, Eye, EyeOff, Lock, MailOpen, MailWarning, Save, Trash2 } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { EMPTY_PRIVATE_PROFILE } from '../../data/defaultContent';
import {
  buildFirestoreErrorInfo,
  db,
  formatFirestoreErrorMessage,
  OperationType,
} from '../../lib/firebase';
import type { ContactMessage, PrivateProfile, PublishedPersonal, SiteContent } from '../../types/portfolio';
import { BiInput } from './AdminFormControls';

export function PrivacyTab({
  draftContent,
  onSaveSiteContent,
}: {
  draftContent: SiteContent;
  onSaveSiteContent: (next: SiteContent) => Promise<void>;
}) {
  const { t, isAdmin, lang } = useApp();
  const [profile, setProfile] = useState<PrivateProfile>(EMPTY_PRIVATE_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isAdmin) return;
    const path = 'private_profile/details';
    getDoc(doc(db, 'private_profile', 'details'))
      .then((snap) => {
        if (snap.exists()) {
          const d = snap.data() as Partial<PrivateProfile>;
          setProfile({
            dob: d.dob ?? { en: '', bn: '' },
            village: d.village ?? { en: '', bn: '' },
            fatherName: d.fatherName ?? { en: '', bn: '' },
            motherName: d.motherName ?? { en: '', bn: '' },
            publishDob: Boolean(d.publishDob),
            publishVillage: Boolean(d.publishVillage),
            publishParents: Boolean(d.publishParents),
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        console.error(
          'Firestore Error: ',
          JSON.stringify(buildFirestoreErrorInfo(err, OperationType.GET, path))
        );
        setErrorMsg(formatFirestoreErrorMessage(err, lang));
      });
  }, [isAdmin, lang]);

  const handleSavePrivacy = async () => {
    setSaving(true);
    setSavedNotice(false);
    setErrorMsg('');
    const path = 'private_profile/details';
    try {
      await setDoc(doc(db, 'private_profile', 'details'), {
        dob: { en: profile.dob.en.slice(0, 120), bn: profile.dob.bn.slice(0, 120) },
        village: { en: profile.village.en.slice(0, 300), bn: profile.village.bn.slice(0, 300) },
        fatherName: { en: profile.fatherName.en.slice(0, 160), bn: profile.fatherName.bn.slice(0, 160) },
        motherName: { en: profile.motherName.en.slice(0, 160), bn: profile.motherName.bn.slice(0, 160) },
        publishDob: profile.publishDob,
        publishVillage: profile.publishVillage,
        publishParents: profile.publishParents,
        updatedAt: serverTimestamp(),
      });

      const publishedPersonal: PublishedPersonal = {};
      if (profile.publishDob && (profile.dob.en || profile.dob.bn)) {
        publishedPersonal.dob = { en: profile.dob.en.slice(0, 120), bn: profile.dob.bn.slice(0, 120) };
      }
      if (profile.publishVillage && (profile.village.en || profile.village.bn)) {
        publishedPersonal.village = {
          en: profile.village.en.slice(0, 300),
          bn: profile.village.bn.slice(0, 300),
        };
      }
      if (profile.publishParents) {
        if (profile.fatherName.en || profile.fatherName.bn) {
          publishedPersonal.fatherName = {
            en: profile.fatherName.en.slice(0, 160),
            bn: profile.fatherName.bn.slice(0, 160),
          };
        }
        if (profile.motherName.en || profile.motherName.bn) {
          publishedPersonal.motherName = {
            en: profile.motherName.en.slice(0, 160),
            bn: profile.motherName.bn.slice(0, 160),
          };
        }
      }

      await onSaveSiteContent({
        ...draftContent,
        publishedPersonal,
      });

      setSavedNotice(true);
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, path))
      );
      setErrorMsg(formatFirestoreErrorMessage(err, lang));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-[#6e798c] dark:text-slate-400 py-8">{t.auth.checkingAuth}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl p-4 bg-[#fdece2]/65 dark:bg-[#f3c26b]/10 border border-[var(--border-hairline)]">
        <Lock className="w-5 h-5 text-[#e7763e] dark:text-[#f3c26b] shrink-0 mt-0.5" />
        <div>
          <h2 className="font-serif-display text-xl font-bold text-[#152238] dark:text-[#f6f3ed]">
            {t.admin.privacySection.title}
          </h2>
          <p className="text-sm text-[#4a5568] dark:text-slate-300 mt-0.5">
            {t.admin.privacySection.subtitle}
          </p>
        </div>
      </div>

      {/* DOB */}
      <div className="rounded-2xl p-5 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-sm text-[#152238] dark:text-[#f6f3ed]">
            {t.admin.privacySection.dobLabel}
          </span>
          <button
            type="button"
            onClick={() => setProfile((p) => ({ ...p, publishDob: !p.publishDob }))}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              profile.publishDob
                ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {profile.publishDob ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>
              {profile.publishDob
                ? t.admin.privacySection.publishedStatus
                : t.admin.privacySection.privateOnlyStatus}
            </span>
          </button>
        </div>
        <BiInput
          label={t.admin.privacySection.dobLabel}
          value={profile.dob}
          maxLength={120}
          onChange={(dob) => setProfile((p) => ({ ...p, dob }))}
        />
      </div>

      {/* Village Address */}
      <div className="rounded-2xl p-5 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-sm text-[#152238] dark:text-[#f6f3ed]">
            {t.admin.privacySection.villageLabel}
          </span>
          <button
            type="button"
            onClick={() => setProfile((p) => ({ ...p, publishVillage: !p.publishVillage }))}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              profile.publishVillage
                ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {profile.publishVillage ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>
              {profile.publishVillage
                ? t.admin.privacySection.publishedStatus
                : t.admin.privacySection.privateOnlyStatus}
            </span>
          </button>
        </div>
        <BiInput
          label={t.admin.privacySection.villageLabel}
          value={profile.village}
          maxLength={300}
          onChange={(village) => setProfile((p) => ({ ...p, village }))}
        />
      </div>

      {/* Parents' Names */}
      <div className="rounded-2xl p-5 bg-[#fbf7f2] dark:bg-[#162540] border border-[var(--border-hairline)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-sm text-[#152238] dark:text-[#f6f3ed]">
            {t.admin.privacySection.fatherLabel}
            {lang === 'bn' ? ' ও ' : ' & '}
            {t.admin.privacySection.motherLabel}
          </span>
          <button
            type="button"
            onClick={() => setProfile((p) => ({ ...p, publishParents: !p.publishParents }))}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              profile.publishParents
                ? 'bg-[#e5f3eb] text-[#1f5c3d] dark:bg-emerald-400/15 dark:text-emerald-300'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {profile.publishParents ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>
              {profile.publishParents
                ? t.admin.privacySection.publishedStatus
                : t.admin.privacySection.privateOnlyStatus}
            </span>
          </button>
        </div>
        <BiInput
          label={t.admin.privacySection.fatherLabel}
          value={profile.fatherName}
          maxLength={160}
          onChange={(fatherName) => setProfile((p) => ({ ...p, fatherName }))}
        />
        <BiInput
          label={t.admin.privacySection.motherLabel}
          value={profile.motherName}
          maxLength={160}
          onChange={(motherName) => setProfile((p) => ({ ...p, motherName }))}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSavePrivacy()}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-semibold bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? t.admin.saving : t.admin.privacySection.savePrivacy}</span>
        </button>

        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#26734d] dark:text-emerald-300">
            <Check className="w-4 h-4" />
            <span>{t.admin.privacySection.privacySaved}</span>
          </span>
        )}
      </div>

      {errorMsg && (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-4 py-2.5 rounded-xl">
          {errorMsg}
        </p>
      )}
    </div>
  );
}

export function MessagesTab() {
  const { t, isAdmin, lang } = useApp();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isAdmin) return;
    const path = 'contact_messages';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ ...(d.data() as ContactMessage), id: d.id }));
        setMessages(list);
        setLoading(false);
        setErrorMsg('');
      },
      (err) => {
        setLoading(false);
        console.error(
          'Firestore Error: ',
          JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, path))
        );
        setErrorMsg(formatFirestoreErrorMessage(err, lang));
      }
    );
    return unsubscribe;
  }, [isAdmin, lang]);

  const toggleStatus = async (msg: ContactMessage) => {
    const path = `contact_messages/${msg.id}`;
    setErrorMsg('');
    try {
      await updateDoc(doc(db, 'contact_messages', msg.id), {
        status: msg.status === 'unread' ? 'read' : 'unread',
      });
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.UPDATE, path))
      );
      setErrorMsg(formatFirestoreErrorMessage(err, lang));
    }
  };

  const removeMessage = async (msg: ContactMessage) => {
    const path = `contact_messages/${msg.id}`;
    setErrorMsg('');
    try {
      await deleteDoc(doc(db, 'contact_messages', msg.id));
    } catch (err) {
      console.error(
        'Firestore Error: ',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.DELETE, path))
      );
      setErrorMsg(formatFirestoreErrorMessage(err, lang));
    }
  };

  const formatDate = (ts: unknown): string => {
    if (!ts || typeof ts !== 'object') return '';
    const maybe = ts as { toDate?: () => Date };
    if (typeof maybe.toDate === 'function') {
      return maybe.toDate().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    }
    return '';
  };

  return (
    <div className="space-y-5">
      <h2 className="font-serif-display text-2xl font-bold text-[#152238] dark:text-[#f6f3ed]">
        {t.admin.messagesSection.title}
      </h2>

      {errorMsg && (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-4 py-2.5 rounded-xl">
          {errorMsg}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-[#6e798c] dark:text-slate-400">{t.auth.checkingAuth}</p>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl p-8 text-center border border-[var(--border-hairline)] text-sm text-[#6e798c] dark:text-slate-400">
          {t.admin.messagesSection.empty}
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl p-5 border border-[var(--border-hairline)] space-y-3 ${
                msg.status === 'unread'
                  ? 'bg-[#fdece2]/45 dark:bg-[#f3c26b]/10'
                  : 'bg-[#fbf7f2] dark:bg-[#162540]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-base text-[#152238] dark:text-[#f6f3ed]">
                      {msg.subject}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        msg.status === 'unread'
                          ? 'bg-[#e7763e] text-white dark:bg-[#f3c26b] dark:text-[#0b1424]'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {msg.status === 'unread'
                        ? t.admin.messagesSection.unread
                        : t.admin.messagesSection.read}
                    </span>
                  </div>
                  <p className="text-xs text-[#6e798c] dark:text-slate-400 mt-1">
                    {t.admin.messagesSection.from}: <strong>{msg.name}</strong> ({msg.email})
                    {formatDate(msg.createdAt) ? ` · ${formatDate(msg.createdAt)}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleStatus(msg)}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium bg-white dark:bg-[#121f36] border border-[var(--border-hairline)] cursor-pointer"
                  >
                    {msg.status === 'unread' ? (
                      <>
                        <MailOpen className="w-3.5 h-3.5" />
                        <span>{t.admin.messagesSection.markRead}</span>
                      </>
                    ) : (
                      <>
                        <MailWarning className="w-3.5 h-3.5" />
                        <span>{t.admin.messagesSection.markUnread}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void removeMessage(msg)}
                    title={t.admin.messagesSection.deleteMessage}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#152238] dark:text-slate-200 whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
