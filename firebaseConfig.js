// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// ADD THIS LINE TO IMPORT FIRESTORE
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhhQ__VRhLctlu2HDS9P5E32KhVZ5wKtI",
  authDomain: "foodappproject-6c80f.firebaseapp.com",
  projectId: "foodappproject-6c80f",
  storageBucket: "foodappproject-6c80f.appspot.com", // Corrected this line from your screenshot to remove .firebase
  messagingSenderId: "251040675921",
  appId: "1:251040675921:web:de241c66e7e37c4b1fa070",
  measurementId: "G-2XFG3XYYQD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ADD THIS LINE TO INITIALIZE THE DATABASE
const db = getFirestore(app);

// ADD THIS LINE TO EXPORT THE DATABASE FOR OTHER FILES TO USE
export { db };

