import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAk9y7jfekywput_maB0vhpaNEwzQp0Rr8",
  authDomain: "campuslostandfound-977fe.firebaseapp.com",
  projectId: "campuslostandfound-977fe",
  storageBucket: "campuslostandfound-977fe.firebasestorage.app",
  messagingSenderId: "308520558844",
  appId: "1:308520558844:web:bc559a178490a226b13779",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);