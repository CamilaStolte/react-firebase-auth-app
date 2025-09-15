import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyALJCfb1Sf9TNUN0i0dTFpv6q02LFPZJLc",
  authDomain: "react-auth-app-bf6a3.firebaseapp.com",
  projectId: "react-auth-app-bf6a3",
  storageBucket: "react-auth-app-bf6a3.firebasestorage.app",
  messagingSenderId: "114661873620",
  appId: "1:114661873620:web:f93e8a27882a13a562e841"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firebase Authentication e obter referência do serviço
export const auth = getAuth(app);

// Inicializar Cloud Firestore e obter referência do serviço
export const db = getFirestore(app);

export default app;