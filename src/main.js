import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/layout.css";
import "./styles/components.css";

import { songs } from "./data/songs.js";

import { Hero } from "./components/Hero.js";
import { Turntable } from "./components/Turntable.js";
import { SongInfo } from "./components/SongInfo.js";
import { DiskCollection } from "./components/DiskCollection.js";
import { LetterModal } from "./components/LetterModal.js";
import { PlayerControls } from "./components/PlayerControls.js";
import { FinalScreen } from "./components/FinalScreen.js";

import { audioManager } from "./managers/AudioManager.js";
import { PlayerController } from "./controllers/PlayerController.js";

const playerController = new PlayerController(audioManager);

// Indica si el recorrido ya terminó
let journeyCompleted = false;

/*==================================================
    LETTER
==================================================*/

async function showLetter(song) {

    try {

        // Leer la carta
        const response = await fetch(song.resources.letter);

        const letter = await response.text();

        // Mostrar modal
        document.body.insertAdjacentHTML(
            "beforeend",
            LetterModal(letter)
        );

        // Botón cerrar
        const closeButton = document.querySelector(".letter-close");

        closeButton.addEventListener("click", () => {

            // Cerrar modal
            document.querySelector(".letter-modal").remove();

            // ¿Es la última canción?
            if (song.id === songs.length) {

                journeyCompleted = true;

                render();

                return;

            }

            // Desbloquear siguiente canción
            unlockNextSong(song.id);

        });

    } catch (error) {

        console.error("No se pudo cargar la carta:", error);

    }

}

/*==================================================
    UNLOCK NEXT SONG
==================================================*/

function unlockNextSong(currentId) {

    const nextSong = songs.find(song => song.id === currentId + 1);

    if (nextSong) {

        nextSong.unlocked = true;

    }

    render();

}

/*==================================================
    RESTART JOURNEY
==================================================*/

function restartJourney() {

    // Salir de la pantalla final
    journeyCompleted = false;

    // Detener cualquier audio
    audioManager.stop();

    // Reiniciar todas las canciones
    songs.forEach((song, index) => {

        song.selected = false;
        song.unlocked = (index === 0);

    });

    // Volver a seleccionar la primera
    songs[0].selected = true;

    // Redibujar la interfaz
    render();

}

/*==================================================
    SELECT SONG
==================================================*/

function selectSong(id) {

    // Buscar la canción seleccionada
    const song = songs.find(song => song.id === id);

    // Si no existe o está bloqueada, salir
    if (!song || !song.unlocked) {
        return;
    }

    // Quitar selección anterior
    songs.forEach(song => {

        song.selected = false;

    });

    // Seleccionar canción
    song.selected = true;

    // Reproducir audio
    audioManager.play(song);

    // Actualizar interfaz
    render();

}

/*==================================================
    RENDER
==================================================*/

function render() {

    // ¿Terminó el recorrido?
    if (journeyCompleted) {

        document.querySelector("#app").innerHTML = FinalScreen();

        // Evento del botón de reinicio
        const restartButton = document.querySelector(".restart-button");

        if (restartButton) {

            restartButton.addEventListener("click", restartJourney);

        }

        return;

    }

    // Obtener la canción seleccionada
    const currentSong = songs.find(song => song.selected);

    document.querySelector("#app").innerHTML = `

        ${Hero()}

        ${Turntable(audioManager.isPlaying())}

        ${PlayerControls(audioManager.isPlaying())}

        ${SongInfo(currentSong)}

        ${DiskCollection()}

    `;

    // Asociar eventos
    bindDiscEvents();
    playerController.bindEvents();

}

/*==================================================
    DISC EVENTS
==================================================*/

function bindDiscEvents() {

    const discs = document.querySelectorAll(".disc");

    discs.forEach((disc) => {

        disc.addEventListener("click", () => {

            selectSong(Number(disc.dataset.id));

        });

    });

}

/*==================================================
    INIT
==================================================*/

function init() {

    audioManager.setOnSongEnded((song) => {

        showLetter(song);

    });

    render();

}

init();