import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyANKktiKfXt5fTXOfgpduOn7ksto-qjlCE",
  authDomain: "chat-app-b53f5.firebaseapp.com",
  projectId: "chat-app-b53f5",
  storageBucket: "chat-app-b53f5.firebasestorage.app",
  messagingSenderId: "209149880288",
  appId: "1:209149880288:web:70aec34e3cca7b389ded85",
  measurementId: "G-4TCJDRF8ZX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);