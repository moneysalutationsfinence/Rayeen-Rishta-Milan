// Firebase web configuration for Rayeen Rishta Milan.
// Firebase web config is public; never put service-account keys or passwords here.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBItUOk3Gqgi-Vrdz7MIh6f4-QaG4ufQM0",
  authDomain: "rayeen-rishta-milan.firebaseapp.com",
  projectId: "rayeen-rishta-milan",
  storageBucket: "rayeen-rishta-milan.firebasestorage.app",
  messagingSenderId: "700374942871",
  appId: "1:700374942871:web:de47406488ce0c4116d5d2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { app, auth, db };
