import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/layout.css";
import "./styles/components.css";

import { songs } from "./data/songs.js";

import { Hero } from "./components/Hero.js";
import { Turntable } from "./components/Turntable.js";
import { SongInfo } from "./components/SongInfo.js";
import { DiskCollection } from "./components/DiskCollection.js";
import { PlayerControls } from "./components/PlayerControls.js";

import { audioManager } from "./managers/AudioManager.js";
import { PlayerController } from "./controllers/PlayerController.js";


/*==================================================
    PLAYER CONTROLLER
==================================================*/

const playerController =
    new PlayerController(audioManager);


/*==================================================
    AUDIO MANAGER
==================================================*/

audioManager.setSongs(songs);


/*==================================================
    FORMAT TIME
==================================================*/

function formatTime(seconds) {

    if (!seconds || isNaN(seconds)) {

        return "00:00";

    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

}


/*==================================================
    TIME UPDATE
==================================================*/

audioManager.setOnTimeUpdate(
    (currentTime, duration) => {

        const progressBar =
            document.querySelector(".progress-bar");

        const currentTimeElement =
            document.querySelector(".current-time");

        const totalTimeElement =
            document.querySelector(".total-time");


        if (!progressBar || !duration) {

            return;

        }


        const percent =
            (currentTime / duration) * 100;


        progressBar.value = percent;


        if (currentTimeElement) {

            currentTimeElement.textContent =
                formatTime(currentTime);

        }


        if (totalTimeElement) {

            totalTimeElement.textContent =
                formatTime(duration);

        }

    }
);


/*==================================================
    SELECT SONG
==================================================*/

function selectSong(id) {

    const song =
        songs.find(song => song.id === id);


    if (!song) {

        return;

    }


    /*----------------------------------
        QUITAR SELECCIÓN ANTERIOR
    ----------------------------------*/

    songs.forEach(song => {

        song.selected = false;

    });


    /*----------------------------------
        SELECCIONAR NUEVA CANCIÓN
    ----------------------------------*/

    song.selected = true;


    /*----------------------------------
        REPRODUCIR
    ----------------------------------*/

    audioManager.play(song);


    /*----------------------------------
        ACTUALIZAR INTERFAZ
    ----------------------------------*/

    render();

}


/*==================================================
    DISC EVENTS
==================================================*/

function bindDiscEvents() {

    const discs =
        document.querySelectorAll(".disc");


    discs.forEach(disc => {

        disc.addEventListener("click", () => {

            const id =
                Number(disc.dataset.id);

            selectSong(id);

        });

    });

}


/*==================================================
    PLAYER SONG CHANGE
==================================================*/

window.addEventListener(
    "player:songchange",
    () => {

        render();

    }
);


/*==================================================
    PLAYER UPDATE
==================================================*/

window.addEventListener(
    "player:update",
    () => {

        render();

    }
);


/*==================================================
    RENDER
==================================================*/

function render() {

    const currentSong =
        songs.find(song => song.selected);


    document.querySelector("#app").innerHTML = `

        ${Hero()}

        <main class="main-player">

            <div class="player-left">

                ${Turntable(
                    audioManager.isPlaying()
                )}

                ${PlayerControls(
                    audioManager.isPlaying()
                )}

            </div>


            <div class="player-right">

                ${SongInfo(currentSong)}

            </div>

        </main>


        ${DiskCollection()}

    `;


    /*----------------------------------
        EVENTOS
    ----------------------------------*/

    bindDiscEvents();

    playerController.bindEvents();

}


/*==================================================
    INIT
==================================================*/

function init() {

    /*
        La primera canción se muestra
        seleccionada al cargar la página.
    */

    const firstSong =
        songs.find(song => song.selected);


    if (!firstSong && songs.length > 0) {

        songs[0].selected = true;

    }


    render();

}


init();