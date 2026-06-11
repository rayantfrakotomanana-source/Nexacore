// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAw8kNcL_zqX-w-3jWXFvZQ10mVDPQbO-0",
  authDomain: "nexacore-eb566.firebaseapp.com",
  projectId: "nexacore-eb566",
  storageBucket: "nexacore-eb566.firebasestorage.app",
  messagingSenderId: "261429500954",
  appId: "1:261429500954:web:1204cf79633156d5f3c5a3",
  measurementId: "G-3LL2XY1JJM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);