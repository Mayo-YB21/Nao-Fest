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

import { audioManager } from "./managers/AudioManager.js";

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
    PLAYER EVENTS
==================================================*/

function bindPlayerEvents() {

    const playPauseButton = document.querySelector(".play-pause");

    const stopButton = document.querySelector(".stop");

    if (playPauseButton) {

        playPauseButton.addEventListener("click", () => {

            if (audioManager.isPlaying()) {

                audioManager.pause();

            } else {

                audioManager.resume();

            }

            render();

        });

    }

    if (stopButton) {

        stopButton.addEventListener("click", () => {

            audioManager.stop();

            render();

        });

    }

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