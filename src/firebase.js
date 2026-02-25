import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// This config is used to create a firebase app.
const firebaseConfig = {
  apiKey: "AIzaSyB9AUf8CvW0nb5g4Y4isjZpUPPK6FLE1To",
  authDomain: "dentfo-dev.firebaseapp.com",
  projectId: "dentfo-dev",
  storageBucket: "dentfo-dev.firebasestorage.app",
  messagingSenderId: "1095731939861",
  appId: "1:1095731939861:web:fac02c24f657bcb0039c1c",
  measurementId: "G-B173D2JMWF",
};

// this app here is the firebase app
const app = initializeApp(firebaseConfig);
// we want to use the authentication feature from firebase app
// get the authentication feature from firebase app
export const auth = getAuth(app);
// get the storage feature from firebase app
export const storage = getStorage(app);
