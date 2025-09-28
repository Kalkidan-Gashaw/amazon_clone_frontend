// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA4oFBtWursGbsJKWzMbEqd7msAz3F81YY",
  authDomain: "clone-3cd6e.firebaseapp.com",
  projectId: "clone-3cd6e",
  storageBucket: "clone-3cd6e.appspot.com", // fixed .app → .appspot.com
  messagingSenderId: "667317844489",
  appId: "1:667317844489:web:6dfc1f612d15e1524b56d8",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

// Exports
export const auth = firebase.auth();
export const db = firebase.firestore();
