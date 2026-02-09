// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzBpPLD2qxHR86M7NokGh5Rhg3emMEXLE",
  authDomain: "fir-auth-78a80.firebaseapp.com",
  projectId: "fir-auth-78a80",
  storageBucket: "fir-auth-78a80.firebasestorage.app",
  messagingSenderId: "741090953107",
  appId: "1:741090953107:web:9d4df7d59f0fa672688a66"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);