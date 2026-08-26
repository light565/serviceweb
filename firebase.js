import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


const firebaseConfig = {

    apiKey: "TON_API_KEY",

    authDomain: "TON_PROJET.firebaseapp.com",

    projectId: "TON_PROJECT_ID",

    storageBucket: "TON_PROJET.firebasestorage.app",

    messagingSenderId: "TON_SENDER_ID",

    appId: "TON_APP_ID"

};


// Initialisation de Firebase

const app = initializeApp(firebaseConfig);


// Connexion à Firestore

const db = getFirestore(app);


// Exporter la base de données

export { db };