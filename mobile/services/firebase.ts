import { initializeApp } from 'firebase/app';
import { collection, doc, getFirestore, onSnapshot, orderBy, query, setDoc } from 'firebase/firestore';
import type { Product } from '../types';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const watchProducts = (handler: (products: Product[]) => void) => {
  const q = query(collection(db, 'products'), orderBy('title'));
  return onSnapshot(q, (snapshot) => handler(snapshot.docs.map((item) => item.data() as Product)));
};

export const saveProduct = async (product: Product) => {
  await setDoc(doc(db, 'products', product.id), product);
};
