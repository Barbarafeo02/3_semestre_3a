// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBj0sdO5dVlBHsExumrG7Ii1B5c8oOuTco",
  authDomain: "listacompras-299bd.firebaseapp.com",
  projectId: "listacompras-299bd",
  storageBucket: "listacompras-299bd.firebasestorage.app",
  messagingSenderId: "102403974117",
  appId: "1:102403974117:web:f4532587b307b41eab050c",
  measurementId: "G-ETK0WP9GPJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const firestore = getFirestore(app);