import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Optional Firebase configuration
// Replace with your actual Firebase project credentials if using live Firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyForSvceOutpass1234567",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "svce-outpass-demo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "svce-outpass-demo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "svce-outpass-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:demo1234567890"
};

let app = null;
let auth = null;
let db = null;
let isFirebaseConnected = false;

try {
  // Try initializing Firebase
  if (import.meta.env.VITE_FIREBASE_API_KEY) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    isFirebaseConnected = true;
    console.log("Firebase initialized successfully");
  } else {
    console.log("Using built-in LocalStorage state manager (Set VITE_FIREBASE_API_KEY to enable live Firebase)");
  }
} catch (error) {
  console.warn("Firebase initialization skipped or failed, using local offline store:", error);
}

export { app, auth, db, isFirebaseConnected };
