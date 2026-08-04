class AudioManager {

    constructor() {

        this.audio = null;
        this.currentSong = null;
        this.onSongEnded = null;

    }

    play(song) {

        const audioPath = song.resources.audio;

        if (!audioPath) {
            return;
        }

        // Detener la canción anterior
        this.stop();

        // Crear nuevo reproductor
        this.audio = new Audio(audioPath);

        // Guardar canción actual
        this.currentSong = song;

        // Evento cuando termina la canción
        this.audio.addEventListener("ended", () => {

            if (typeof this.onSongEnded === "function") {
                this.onSongEnded(this.currentSong);
            }

        });

        // Reproducir
        this.audio.play().catch(error => {

            console.error("No se pudo reproducir el audio:", error);

        });

    }

    pause() {

        if (!this.audio) {
            return;
        }

        this.audio.pause();

    }

    resume() {

        if (!this.audio) {
            return;
        }

        this.audio.play().catch(error => {

            console.error("No se pudo reanudar el audio:", error);

        });

    }

    stop() {

        if (!this.audio) {
            return;
        }

        this.audio.pause();
        this.audio.currentTime = 0;

        this.audio = null;
        this.currentSong = null;

    }

    getCurrentSong() {

        return this.currentSong;

    }

    isPlaying() {

        if (!this.audio) {
            return false;
        }

        return !this.audio.paused;

    }

    setOnSongEnded(callback) {

        this.onSongEnded = callback;

    }

}

export const audioManager = new AudioManager();