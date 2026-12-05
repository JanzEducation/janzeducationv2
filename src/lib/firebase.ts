import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const ADMIN_EMAIL = 'mdayubjanz@gmail.com';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBj9hoeQ7H3HKsiDND4yW56x8hlwM1bsIw',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'janzeducation.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'janzeducation',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'janzeducation.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '546165849353',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:546165849353:web:5ec2ba9c3309b9680467d8',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
