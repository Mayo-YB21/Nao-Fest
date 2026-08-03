import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/layout.css";
import "./styles/components.css";

import { songs } from "./data/songs.js";

import { Hero } from "./components/Hero.js";
import { Turntable } from "./components/Turntable.js";
import { SongInfo } from "./components/SongInfo.js";
import { DiskCollection } from "./components/DiskCollection.js";

/*==================================================
    SELECT SONG
==================================================*/

function selectSong(id) {

    // Buscar la canciÃ³n seleccionada
    const song = songs.find(song => song.id === id);

    // Si no existe o estÃ¡ bloqueada, salir
    if (!song || !song.unlocked) {
        return;
    }

    // Quitar la selecciÃ³n de todas las canciones
    songs.forEach(song => {
        song.selected = false;
    });

    // Seleccionar la canciÃ³n elegida
    song.selected = true;

    // Volver a dibujar la interfaz
    render();

}

/*==================================================
    RENDER
==================================================*/

function render() {

    // Obtener la canciÃ³n seleccionada
    const currentSong = songs.find(song => song.selected);

    document.querySelector("#app").innerHTML = `

        ${Hero()}

        ${Turntable()}

        ${SongInfo(currentSong)}

        ${DiskCollection()}

    `;

    // Buscar todos los discos
    const discs = document.querySelectorAll(".disc");

    // Agregar evento de clic
    discs.forEach((disc) => {

        disc.addEventListener("click", () => {

            selectSong(Number(disc.dataset.id));

        });

    });

}

render();