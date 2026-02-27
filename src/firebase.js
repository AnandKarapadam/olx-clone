import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyD7KFfsSd41L5EdFQZ_NstaoBU2mWH82Q4",
  authDomain: "olx-clone-d39da.firebaseapp.com",
  projectId: "olx-clone-d39da",
  storageBucket: "olx-clone-d39da.firebasestorage.app",
  messagingSenderId: "819678923253",
  appId: "1:819678923253:web:b4c54a56a42ec0020c78bc"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
