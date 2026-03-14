import { app } from "./firebaseConfig.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
}
    from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    get,
}
    from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const auth = getAuth(app);
const db = getDatabase(app);

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const error = document.getElementById("error");

const btnLogin = document.getElementById("login");

btnLogin.onclick = () => {
    error.innerHTML = "";
    const email = emailInput.value;
    const password = passwordInput.value;
    emailInput.disabled = true;
    passwordInput.disabled = true;
    btnLogin.disabled = true;

    signInWithEmailAndPassword(auth, email, password)

        .then(async (userCredential) => {

            emailInput.disabled = false;
            passwordInput.disabled = false;
            btnLogin.disabled = false;
            const user = userCredential.user;
            const uid = user.uid;

            const snapshot = await get(ref(db, "usuarios/" + uid + "/rol"));
            if (!snapshot.exists()) {
                error.innerText = "Usuario sin rol asignado o sin permisos de administrador";
                return;
            }
            console.log("Verificando el rol");

            const rol = snapshot.val();
            if (rol === "admin") {
                window.location = "./Layouts/rastreador.html";
            } else {
                await signOut(auth);
                error.innerHTML = "No tiene permisos de administrador";
            }
        })

        .catch((err) => {
            console.log(err.code);
            console.log(err.message);
            error.innerText = "Credenciales incorrectas";
            emailInput.disabled = false;
            passwordInput.disabled = false;
            btnLogin. disabled = false;

        });

};