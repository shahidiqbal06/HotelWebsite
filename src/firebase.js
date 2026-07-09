import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"

const firebaseConfig = {
  apiKey: "AIzaSyA1QJVd7-dq3CaWduDeXzBALdABh_hKh90",
  authDomain: "hotel-booking-13f76.firebaseapp.com",
  projectId: "hotel-booking-13f76",
  storageBucket: "hotel-booking-13f76.firebasestorage.app",
  messagingSenderId: "326156149613",
  appId: "1:326156149613:web:4342bc7f25853e708c7064",
  measurementId: "G-0NDWBCJQRM"
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);