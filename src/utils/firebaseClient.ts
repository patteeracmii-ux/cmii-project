import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { doc, getFirestore, writeBatch } from 'firebase/firestore';
import { FirebaseConfig, Transaction, UserProfile } from '../types';

function ensureFirebaseApp(cfg: FirebaseConfig): FirebaseApp {
  const existing = getApps();
  if (existing.length > 0) {
    return existing[0];
  }
  return initializeApp({
    apiKey: cfg.apiKey,
    authDomain: cfg.authDomain || 'cmii-project.firebaseapp.com',
    projectId: cfg.projectId || 'cmii-project',
    appId: cfg.appId || undefined,
  });
}

export async function signInWithGoogleFirebase(cfg: FirebaseConfig): Promise<UserProfile> {
  const app = ensureFirebaseApp(cfg);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return {
    uid: result.user.uid,
    name: result.user.displayName || 'ผู้ใช้งาน',
    email: result.user.email || 'siamfeedandfood@gmail.com',
    mode: 'firebase-gmail',
    projectId: cfg.projectId || 'cmii-project',
  };
}

export async function syncTransactionsToFirestore(
  cfg: FirebaseConfig,
  transactions: Transaction[]
): Promise<void> {
  const app = ensureFirebaseApp(cfg);
  const db = getFirestore(app);
  const batch = writeBatch(db);
  transactions.forEach((item) => {
    const ref = doc(db, 'siamfeed_transactions', item.id);
    batch.set(ref, item, { merge: true });
  });
  await batch.commit();
}
