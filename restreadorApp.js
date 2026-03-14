import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, ref, onValue, query, limitToLast } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyAnllHMJrCX1sFnfZ06Mqkr9x-XUe9QYLw",
    authDomain: "rastreotiemporeal-cc15c.firebaseapp.com",
    databaseURL: "https://rastreotiemporeal-cc15c-default-rtdb.firebaseio.com",
    projectId: "rastreotiemporeal-cc15c",
    storageBucket: "rastreotiemporeal-cc15c.firebasestorage.app",
    messagingSenderId: "666299329902",
    appId: "1:666299329902:web:8c805f9c09873ab9ff257f"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let usuarioActivo = null;
let marcador = null;

mapboxgl.accessToken = "pk.eyJ1IjoicGVyZXppdDAiLCJhIjoiY21tODRkMTc1MGRzYjMxb3BuZGR6cmJycSJ9.XHFiYz34sJ7suLr6bD80EQ";

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: [-68.1500, -16.5000], // La Paz inicial
    zoom: 14
});

map.addControl(new mapboxgl.NavigationControl());

const usuariosRef = ref(db, "usuarios");

onValue(usuariosRef, (snapshot) => {

    const usuariosDiv = document.getElementById("usuarios");
    usuariosDiv.innerHTML = "";

    snapshot.forEach((child) => {

        const data = child.val();
        const uid = child.key;

        const item = document.createElement("div");
        item.className = "usuario";
        item.innerHTML = `${data.nombre || "Usuario"}`;

        item.onclick = () => {

            usuarioActivo = uid;

            document.querySelectorAll(".usuario")
                .forEach(u => u.classList.remove("activo"));

            item.classList.add("activo");

            seguirUsuario(uid);

        };

        usuariosDiv.appendChild(item);

    });

});

function seguirUsuario(uid) {

    const userRef = ref(db, "usuarios/" + uid);

    onValue(userRef, (snapshot) => {

        const data = snapshot.val();
        if (!data) return;

        const lat = parseFloat(data.latitud);
        const lng = parseFloat(data.longitud);

        map.flyTo({
            center: [lng, lat],
            zoom: 17,
            essential: true
        });

        if (marcador) {

            marcador.setLngLat([lng, lat]);

        } else {

            marcador = new mapboxgl.Marker({ color: "blue" })
                .setLngLat([lng, lat])
                .addTo(map);

        }

    });

}