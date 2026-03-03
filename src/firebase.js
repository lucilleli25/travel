import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "[GCP_API_KEY]",
    authDomain: "project-1-8275.firebaseapp.com",
    projectId: "project-1-8275",
    storageBucket: "project-1-8275.firebasestorage.app",
    messagingSenderId: "58836585182",
    appId: "1:58836585182:web:5a1994332adc7d5e38504f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
