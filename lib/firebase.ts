// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEZNZ21XCRbYXWG-rF9kXn5XkTs1p5VD8",
  authDomain: "first-aid-system-482dd.firebaseapp.com",
  projectId: "first-aid-system-482dd",
  storageBucket: "first-aid-system-482dd.firebasestorage.app",
  messagingSenderId: "989461110907",
  appId: "1:989461110907:web:40fce37527ddd0d6afc2de",
  measurementId: "G-6BZYE382KW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);