import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyANTC08WfJ3DZSLG5iDWBdrrCdMK0nleb8",
  authDomain: "christmas-a08c1.firebaseapp.com",
  projectId: "christmas-a08c1",
  storageBucket: "christmas-a08c1.firebasestorage.app",
  messagingSenderId: "594746239876",
  appId: "1:594746239876:web:fc6ab8e33d46e2b5f2cbd1",
  measurementId: "G-N11WWK3NDC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };
