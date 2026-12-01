// Import the functions you need from the SDKs you need
import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';

import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1rDzudLERqO6YY9cqG_LjQLLIPlfCk94",
  authDomain: "ayurherbapp.firebaseapp.com",
  projectId: "ayurherbapp",
  storageBucket: "ayurherbapp.firebasestorage.app",
  messagingSenderId: "798086730236",
  appId: "1:798086730236:web:afbfd33d45466f00afa279"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = firebase.auth();
const firestore = firebase.firestore();

export { auth, firestore };



