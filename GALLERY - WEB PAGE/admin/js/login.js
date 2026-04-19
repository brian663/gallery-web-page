import { auth, db } from "../../firebase/config.js";
import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const msg = document.getElementById("msg");
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", login);

async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        msg.innerText = "❌ Please fill all fields";
        return;
    }

    try {

        // 1. Firebase Authentication login
        const userCredential = await signInWithEmailAndPassword(auth, email, password);

        const user = userCredential.user;

        // 2. Check if user exists in admins collection
        const adminRef = doc(db, "admins", user.uid);
        const adminSnap = await getDoc(adminRef);

        if (!adminSnap.exists()) {
            msg.innerText = "❌ You are not authorized as admin";
            return;
        }

        // 3. Success
        msg.innerText = "✅ Login successful";

        // redirect to dashboard
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 500);

    } catch (error) {
        console.log(error);

        // Friendly error messages
        if (error.code === "auth/wrong-password") {
            msg.innerText = "❌ Wrong password";
        } 
        else if (error.code === "auth/user-not-found") {
            msg.innerText = "❌ User not found";
        } 
        else {
            msg.innerText = error.message;
        }
    }
};