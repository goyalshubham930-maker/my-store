import { initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import type { Order, Product } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const watchProducts = (handler: (products: Product[]) => void) => {
  const q = query(collection(db, 'products'), orderBy('title'));
  return onSnapshot(q, (snapshot) => {
    const products = snapshot.docs.map((item) => item.data() as Product);
    handler(products);
  });
};

export const saveProduct = async (product: Product) => {
  await setDoc(doc(db, 'products', product.id), product);
};

export const removeProduct = async (productId: string) => {
  await deleteDoc(doc(db, 'products', productId));
};

export const placeOrder = async (order: Omit<Order, 'id'>) => {
  await addDoc(collection(db, 'orders'), order);
};
