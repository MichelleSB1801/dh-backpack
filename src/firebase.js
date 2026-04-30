import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCf0x2xZXjOp6GozwlPR9X5Th1CPMcREr0",
  authDomain: "dh-backpack.firebaseapp.com",
  projectId: "dh-backpack",
  storageBucket: "dh-backpack.firebasestorage.app",
  messagingSenderId: "1006319678658",
  appId: "1:1006319678658:web:f56c6869cdcf918419f75b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);