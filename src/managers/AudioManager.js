class AudioManager {

    constructor() {

        this.audio = null;

        this.currentSong = null;

        this.songs = [];

        this.onSongEnded = null;

        this.onTimeUpdate = null;

    }


    /*==================================================
        SONGS
    ==================================================*/

    setSongs(songs) {

        this.songs = songs;

    }


    /*==================================================
        PLAY
    ==================================================*/

    play(song) {

        if (!song) {

            return;

        }


        const audioPath =
            song.resources.audio;


        if (!audioPath) {

            console.error(
                "La canción no tiene archivo de audio:",
                song.title
            );

            return;

        }


        /*----------------------------------
            DETENER AUDIO ANTERIOR
        ----------------------------------*/

        this.stop();


        /*----------------------------------
            CREAR REPRODUCTOR
        ----------------------------------*/

        this.audio =
            new Audio(audioPath);


        this.currentSong =
            song;


        /*----------------------------------
            SONG ENDED
        ----------------------------------*/

        this.audio.addEventListener(
            "ended",
            () => {

                if (
                    typeof this.onSongEnded ===
                    "function"
                ) {

                    this.onSongEnded(
                        this.currentSong
                    );

                }

            }
        );


        /*----------------------------------
            TIME UPDATE
        ----------------------------------*/

        this.audio.addEventListener(
            "timeupdate",
            () => {

                if (
                    typeof this.onTimeUpdate ===
                    "function"
                ) {

                    this.onTimeUpdate(
                        this.audio.currentTime,
                        this.audio.duration
                    );

                }

            }
        );


        /*----------------------------------
            PLAY
        ----------------------------------*/

        this.audio
            .play()
            .catch(error => {

                console.error(
                    "No se pudo reproducir el audio:",
                    error
                );

            });

    }


    /*==================================================
        PAUSE
    ==================================================*/

    pause() {

        if (!this.audio) {

            return;

        }


        this.audio.pause();

    }


    /*==================================================
        RESUME
    ==================================================*/

    resume() {

        if (!this.audio) {

            return;

        }


        this.audio
            .play()
            .catch(error => {

                console.error(
                    "No se pudo reanudar el audio:",
                    error
                );

            });

    }


    /*==================================================
        STOP
    ==================================================*/

    stop() {

        if (!this.audio) {

            return;

        }


        this.audio.pause();

        this.audio.currentTime = 0;

        this.audio = null;

    }


    /*==================================================
        NEXT
    ==================================================*/

    next() {

        if (!this.currentSong || !this.songs.length) {

            return null;

        }


        const currentIndex =
            this.songs.findIndex(
                song =>
                    song.id ===
                    this.currentSong.id
            );


        if (currentIndex === -1) {

            return null;

        }


        const nextIndex =
            currentIndex + 1;


        if (
            nextIndex >=
            this.songs.length
        ) {

            return null;

        }


        const nextSong =
            this.songs[nextIndex];


        this.play(nextSong);


        return nextSong;

    }


    /*==================================================
        PREVIOUS
    ==================================================*/

    previous() {

        if (!this.currentSong || !this.songs.length) {

            return null;

        }


        const currentIndex =
            this.songs.findIndex(
                song =>
                    song.id ===
                    this.currentSong.id
            );


        if (currentIndex === -1) {

            return null;

        }


        const previousIndex =
            currentIndex - 1;


        if (previousIndex < 0) {

            return null;

        }


        const previousSong =
            this.songs[previousIndex];


        this.play(previousSong);


        return previousSong;

    }


    /*==================================================
        SEEK
    ==================================================*/

    seek(time) {

        if (!this.audio) {

            return;

        }


        if (!this.audio.duration) {

            return;

        }


        this.audio.currentTime =
            Math.max(
                0,
                Math.min(
                    time,
                    this.audio.duration
                )
            );

    }


    /*==================================================
        CURRENT TIME
    ==================================================*/

    getCurrentTime() {

        if (!this.audio) {

            return 0;

        }


        return this.audio.currentTime;

    }


    /*==================================================
        DURATION
    ==================================================*/

    getDuration() {

        if (!this.audio) {

            return 0;

        }


        return this.audio.duration || 0;

    }


    /*==================================================
        CURRENT SONG
    ==================================================*/

    getCurrentSong() {

        return this.currentSong;

    }


    /*==================================================
        PLAYING
    ==================================================*/

    isPlaying() {

        if (!this.audio) {

            return false;

        }


        return !this.audio.paused;

    }


    /*==================================================
        SONG ENDED CALLBACK
    ==================================================*/

    setOnSongEnded(callback) {

        this.onSongEnded =
            callback;

    }


    /*==================================================
        TIME UPDATE CALLBACK
    ==================================================*/

    setOnTimeUpdate(callback) {

        this.onTimeUpdate =
            callback;

    }

}


/*==================================================
    INSTANCE
==================================================*/

export const audioManager =
    new AudioManager();