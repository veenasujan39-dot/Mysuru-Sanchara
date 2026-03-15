import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
 apiKey: "AIzaSyDT51pUgrKjkwF9feVvE-thrnXSDSUAgEw",
  authDomain: "mysurusanchara.firebaseapp.com",
  projectId: "mysurusanchara",
  storageBucket: "mysurusanchara.firebasestorage.app",
  messagingSenderId: "377757577597",
  appId: "1:377757577597:web:4ea060a786f40c2fb61c14",
  measurementId: "G-BNS2FTQN3H"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)