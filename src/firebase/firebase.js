import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import { getFirestore } from "firebase/firestore"; 
const firebaseConfig = {
  apiKey: "AIzaSyCYwqUSSL0wV3pLMFo6YQpRIVazC7UgT5I",
  authDomain: "fabel-9945a.firebaseapp.com",
  projectId: "fabel-9945a",
  storageBucket: "fabel-9945a.firebasestorage.app",
  messagingSenderId: "566084038600",
  appId: "1:566084038600:web:69d855fa7fd17bba5c1afd",
  measurementId: "G-34Z66XKYYR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)
