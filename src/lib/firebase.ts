import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const ADMIN_EMAIL = 'niloynandi1243@gmail.com';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
void setPersistence(auth, browserLocalPersistence).catch(() => {
  // fallback to default persistence if restricted by browser privacy mode
});
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function formatAuthErrorMessage(err: unknown, lang: 'en' | 'bn'): string {
  const raw = err instanceof Error ? err.message : String(err);
  const code = (err as { code?: string })?.code || raw;
  const inIframe = typeof window !== 'undefined' && window.self !== window.top;

  if (code.includes('auth/unauthorized-domain')) {
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    return lang === 'bn'
      ? `এই ডোমেইন (${host}) Firebase Authorized Domains-এ যুক্ত নেই। Firebase Console → Authentication → Settings → Authorized domains-এ "${host}" যোগ করুন।`
      : `This domain (${host}) is not listed in Firebase Authorized Domains. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (code.includes('auth/popup-blocked')) {
    return lang === 'bn'
      ? 'ব্রাউজার পপ-আপ ব্লক করেছে। নিচের বিকল্প সাইন-ইন বাটন ব্যবহার করুন অথবা পপ-আপ (Pop-ups) Allow করুন।'
      : 'Your browser blocked the sign-in popup. Use the full-page sign-in option below or allow pop-ups.';
  }
  if (code.includes('auth/popup-closed-by-user') || code.includes('auth/cancelled-popup-request')) {
    if (inIframe) {
      return lang === 'bn'
        ? 'প্রিভিউ ফ্রেমের ভেতরে সাইন-ইন পপ-আপ বন্ধ হয়ে গেছে। নিচের "নতুন ট্যাবে খুলে সাইন ইন করুন" বাটনে চাপ দিন।'
        : 'The sign-in popup closed inside the preview frame. Use "Open in New Tab to Sign In" below to complete login smoothly.';
    }
    return lang === 'bn'
      ? 'সাইন-ইন পপ-আপ সম্পন্ন হওয়ার আগেই বন্ধ হয়ে গেছে। আবার চেষ্টা করুন অথবা নিচের "পপ-আপ ছাড়াই সাইন ইন" বাটন ব্যবহার করুন।'
      : 'Sign-in popup was closed before completing. Try again or use "Sign in without Popup" below.';
  }
  if (code.includes('auth/network-request-failed')) {
    return lang === 'bn'
      ? 'ইন্টারনেট সংযোগের কারণে সাইন-ইন করা যায়নি। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।'
      : 'Network error during Google sign-in. Check your internet connection and try again.';
  }
  return raw;
}

export function formatFirestoreErrorMessage(err: unknown, lang: 'en' | 'bn'): string {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (lower.includes('permission-denied') || lower.includes('missing or insufficient permissions')) {
    return lang === 'bn'
      ? `অনুমতি পাওয়া যায়নি (Permission Denied)। আপনি সঠিক অ্যাকাউন্ট (${ADMIN_EMAIL}) দিয়ে সাইন ইন করেছেন কিনা যাচাই করুন।`
      : `Permission denied. Please verify you are signed in with ${ADMIN_EMAIL} (verified Google email).`;
  }
  if (lower.includes('quota exceeded') || lower.includes('resource-exhausted')) {
    return lang === 'bn'
      ? 'দৈনিক ফ্রি Firestore কোটা শেষ হয়েছে। আগামীকাল আবার চেষ্টা করুন বা Firebase Console-এ প্ল্যান দেখুন।'
      : 'Daily Firestore quota exceeded. Please try again tomorrow or review quota in Firebase Console.';
  }
  if (lower.includes('offline') || lower.includes('unavailable')) {
    return lang === 'bn'
      ? 'সার্ভারের সাথে সংযোগ পাওয়া যাচ্ছে না। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।'
      : 'Could not reach Firestore right now. Please check your internet connection.';
  }
  return raw;
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
