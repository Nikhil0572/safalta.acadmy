// Firebase setup — Phase 2 (exams) aur Phase 3 (admin panel) me use hoga.
//
// SETUP:
// 1. https://console.firebase.google.com par jaake naya project banao ("Safalta Academy")
// 2. Project Settings > General > "Add app" > Web app choose karo
// 3. Jo config object milega, usse .env file me daalo (README dekho)
// 4. Firestore Database aur Cloud Messaging enable karo console se

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Messaging sirf browser me supported hai jahan service worker chal sake
export const getMessagingIfSupported = async () => {
  const supported = await isSupported();
  return supported ? getMessaging(app) : null;
};
