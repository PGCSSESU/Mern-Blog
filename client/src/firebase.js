// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBbs_FOqCX8ksXL-4xPG6JIQ1fmBD4sgjU",
  authDomain: "blog-9d383.firebaseapp.com",
  projectId: "blog-9d383",
  storageBucket: "blog-9d383.firebasestorage.app",
  messagingSenderId: "727681988682",
  appId: "1:727681988682:web:bd470040efe2c15050ceb3",
  measurementId: "G-M2TPVBZGLM"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);