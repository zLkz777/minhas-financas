import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAb4IwCK29GMUwCe1tGsxhmkxPu-0jTVs8",
  authDomain: "minhas-contas-a09d8.firebaseapp.com",
  projectId: "minhas-contas-a09d8",
  storageBucket: "minhas-contas-a09d8.firebasestorage.app",
  messagingSenderId: "258056724983",
  appId: "1:258056724983:web:52b7d475b32e3f64ce0ef2",
  measurementId: "G-JCFVB7FWK9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
