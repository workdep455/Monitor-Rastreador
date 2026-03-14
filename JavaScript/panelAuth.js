// import { app } from "./firebaseConfig";
import { app } from "./firebaseConfig.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
}
    from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    get
}
    from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const auth = getAuth(app);
const db = getDatabase(app);

onAuthStateChanged(auth, async (user) => {

    console.log("usuario:",user);
    if (!user) {

        alert("No iniciaste sesión");

        window.location = "../index.html";
        return;

    }

    const uid = user.uid;

    const snapshot = await get(ref(db, "usuarios/" + uid + "/rol"));

    if (!snapshot.exists()) {

        window.location = "../index.html";
        return;

    }

    const rol = snapshot.val();

    if (rol !== "admin") {

        alert("No tienes permisos de administrador");

        window.location = "../index.html";

    }

});