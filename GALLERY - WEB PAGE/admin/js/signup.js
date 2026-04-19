import { auth, db } from "../firebase/config.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const msg = document.getElementById("msg");
const signupBtn = document.getElementById("signupBtn");

// attach event
signupBtn.addEventListener("click", signup);

async function signup() {

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // validation
    if (!username || !email || !password) {
        msg.innerText = "❌ Please fill all fields";
        msg.style.color = "red";
        return;
    }

    try {
        msg.innerText = "⏳ Creating account...";
        msg.style.color = "black";

        // 1. CREATE USER
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. SET DISPLAY NAME
        await updateProfile(user, {
            displayName: username
        });

        // 3. SAVE TO FIRESTORE
        await setDoc(doc(db, "admins", user.uid), {
            uid: user.uid,
            username: username,
            email: email,
            role: "admin",
            createdAt: new Date().toISOString()
        });

        // 4. SUCCESS
        msg.innerText = "✅ Admin created successfully!";
        msg.style.color = "green";

        // redirect
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {
        console.log(error);

        msg.style.color = "red";

        if (error.code === "auth/email-already-in-use") {
            msg.innerText = "❌ Email already exists";
        } else if (error.code === "auth/weak-password") {
            msg.innerText = "❌ Password must be at least 6 characters";
        } else {
            msg.innerText = error.message;
        }
    }
}