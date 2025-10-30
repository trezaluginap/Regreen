import {initializeApp} from 'firebase/app';
import {initializeAuth, getReactNativePersistence} from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage'; // Impor AsyncStorage untuk penyimpanan persisten
import {getFirestore} from 'firebase/firestore';

// Firebase configuration (menggunakan API yang Anda berikan)
const firebaseConfig = {
  apiKey: 'AIzaSyAtINBfcLVY2vR5XDdY5DwzMTvItkYvUEQ',
  authDomain: 'regreen-40a32.firebaseapp.com',
  projectId: 'regreen-40a32',
  storageBucket: 'regreen-40a32.firebasestorage.app',
  messagingSenderId: '860290869138',
  appId: '1:860290869138:web:4977ddcf90e316d620034b',
  measurementId: 'G-Q93Q1J89YY', // Pastikan measurementId ini juga ada jika diperlukan
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firebase Auth dengan menggunakan AsyncStorage untuk penyimpanan persisten
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

// Inisialisasi Firestore
const firestore = getFirestore(app);

// Ekspor auth dan firestore agar bisa digunakan di bagian lain aplikasi
export {auth, firestore};
