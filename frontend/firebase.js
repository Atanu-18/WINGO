// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "wingo-food-delivery.firebaseapp.com",
  projectId: "wingo-food-delivery",
  storageBucket: "wingo-food-delivery.firebasestorage.app",
  messagingSenderId: "311179196259",
  appId: "1:311179196259:web:368658108e963a5bef4556"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
export {app, auth}