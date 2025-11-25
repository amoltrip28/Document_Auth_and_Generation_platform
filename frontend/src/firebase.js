import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBJSdC-b2K3jhCbtKuDtPOE5HGOWD1H_rk",
    authDomain: "assignment3-6d4ae.firebaseapp.com",
    projectId: "assignment3-6d4ae",
    storageBucket: "assignment3-6d4ae.firebasestorage.app",
    messagingSenderId: "743286940190",
    appId: "1:743286940190:web:e9cebef8dfcee121bc040f",
    measurementId: "G-S15BVNZ9YF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
