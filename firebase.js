/**
 * firebase.js - The Data Backbone for Skill Hub AI
 * Handles real-time storage, history, and user progress.
 */

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs, 
    query, 
    orderBy, 
    limit, 
    serverTimestamp 
} from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyAVloisEDD14Q_9aOi6O05l6N81sf-SgHo",
  authDomain: "utilext.firebaseapp.com",
  projectId: "utilext",
  storageBucket: "utilext.firebasestorage.app",
  messagingSenderId: "998525703871",
  appId: "1:998525703871:web:9aeb62265970876767580a",
  measurementId: "G-TSDXD7VBT3"
};

// --- Initialization ---
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

// Sign in anonymously by default for seamless student experience
signInAnonymously(auth).catch((error) => {
    console.error("Auth Error:", error.message);
});

/**
 * 📜 SAVE STUDY HISTORY
 * Saves the topic searched by the user.
 */
export async function saveStudyHistory(data) {
    try {
        const docRef = await addDoc(collection(db, "history"), {
            topic: data.topic,
            timestamp: serverTimestamp(),
            uid: auth.currentUser ? auth.currentUser.uid : "anonymous"
        });
        console.log("History saved with ID: ", docRef.id);
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
    }
}

/**
 * 🧪 SAVE EXAM RESULTS
 * Saves scores and weak areas for progress tracking.
 */
export async function saveExamResult(score, total, topic) {
    try {
        await addDoc(collection(db, "results"), {
            topic: topic,
            score: score,
            total: total,
            percentage: (score / total) * 100,
            timestamp: serverTimestamp(),
            uid: auth.currentUser ? auth.currentUser.uid : "anonymous"
        });
    } catch (e) {
        console.error("Error saving exam: ", e);
    }
}

/**
 * 🔄 FETCH RECENT TOPICS
 * Retrieves the last 10 topics for the sidebar.
 */
export async function getRecentHistory() {
    const historyRef = collection(db, "history");
    const q = query(historyRef, orderBy("timestamp", "desc"), limit(10));
    
    try {
        const querySnapshot = await getDocs(q);
        let history = [];
        querySnapshot.forEach((doc) => {
            history.push(doc.data());
        });
        return history;
    } catch (e) {
        console.error("Error fetching history: ", e);
        return [];
    }
}

// Exporting instances for custom use in UI
export { db, auth };