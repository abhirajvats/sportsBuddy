// js/modules/firebase.js

// Import named exports from Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  // apiKey: process.env.API_KEY,
  // authDomain: process.env.AUTH_DOMAIN,
  // projectId: process.env.PROJECT_ID,
  // storageBucket: process.env.STORAGE_BUCKET,
  // messagingSenderId: process.env.MESSAGING_SENDER_ID,
  // appId: process.env.APP_ID,
  apiKey: "AIzaSyCTcZxuD8VnMRaktsze5hMCboDpILB8tXw",
  authDomain: "sportsbuddy-b48a6.firebaseapp.com",
  projectId: "sportsbuddy-b48a6",
  storageBucket: "sportsbuddy-b48a6.firebasestorage.app",
  messagingSenderId: "842036110483",
  appId: "1:842036110483:web:3ed25d8ec16b5f762ed966",
  measurementId: "G-TD0ZK5T9QK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
