// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB5It1KiPj14owQaP7qdgwo6AHYceVy9Z8",
  authDomain: "aws-team-dashboard.firebaseapp.com",
  projectId: "aws-team-dashboard",
  storageBucket: "aws-team-dashboard.firebasestorage.app",
  messagingSenderId: "453525262795",
  appId: "1:453525262795:web:c0e28cd099c17bafad664e",
  measurementId: "G-2ZWPTMW70S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider()

export { auth,googleProvider};