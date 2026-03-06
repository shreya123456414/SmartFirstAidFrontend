// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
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
const auth = getAuth(app);

// Auth functions using Firebase Authentication
export async function loginUser(email: string, password: string): Promise<boolean> {
  try {
    await signInWithEmailAndPassword(auth, email, password)
    return true
  } catch (error) {
    console.error("Login error:", error)
    return false
  }
}

export async function loginByMobile(mobile: string): Promise<boolean> {
  try {
    // For mobile login, we'll use a format like mobile@firstaid.app
    const email = `+91${mobile}@firstaid.app`
    // Mobile login needs a default PIN - in real app, you'd have OTP
    await signInWithEmailAndPassword(auth, email, "123456")
    return true
  } catch (error) {
    console.error("Mobile login error:", error)
    return false
  }
}

export async function registerUser(email: string, password: string, mobile?: string): Promise<boolean> {
  try {
    await createUserWithEmailAndPassword(auth, email, password)
    return true
  } catch (error) {
    console.error("Registration error:", error)
    return false
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await signOut(auth)
  } catch (error) {
    console.error("Logout error:", error)
  }
}

export function onAuthChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback)
}

export function getCurrentUser(): User | null {
  return auth.currentUser
}
