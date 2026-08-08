export class PlayerController {

    constructor(audioManager) {

        this.audioManager = audioManager;

    }


    /*==================================================
        EVENTS
    ==================================================*/

    bindEvents() {

        const playPauseButton =
            document.querySelector(".play-pause");

        const stopButton =
            document.querySelector(".stop");

        const previousButton =
            document.querySelector(".previous");

        const nextButton =
            document.querySelector(".next");

        const progressBar =
            document.querySelector(".progress-bar");


        /*----------------------------------
            PLAY / PAUSE
        ----------------------------------*/

        if (playPauseButton) {

            playPauseButton.addEventListener(
                "click",
                () => {

                    if (this.audioManager.isPlaying()) {

                        this.audioManager.pause();

                    } else {

                        this.audioManager.resume();

                    }

                    window.dispatchEvent(
                        new CustomEvent("player:update")
                    );

                }
            );

        }


        /*----------------------------------
            STOP
        ----------------------------------*/

        if (stopButton) {

            stopButton.addEventListener(
                "click",
                () => {

                    this.audioManager.stop();

                    window.dispatchEvent(
                        new CustomEvent("player:update")
                    );

                }
            );

        }


        /*----------------------------------
            PREVIOUS
        ----------------------------------*/

        if (previousButton) {

            previousButton.addEventListener(
                "click",
                () => {

                    const song =
                        this.audioManager.previous();

                    if (song) {

                        this.updateSelectedSong(song);

                        window.dispatchEvent(
                            new CustomEvent("player:songchange")
                        );

                    }

                }
            );

        }


        /*----------------------------------
            NEXT
        ----------------------------------*/

        if (nextButton) {

            nextButton.addEventListener(
                "click",
                () => {

                    const song =
                        this.audioManager.next();

                    if (song) {

                        this.updateSelectedSong(song);

                        window.dispatchEvent(
                            new CustomEvent("player:songchange")
                        );

                    }

                }
            );

        }


        /*----------------------------------
            PROGRESS
        ----------------------------------*/

        if (progressBar) {

            progressBar.addEventListener(
                "input",
                () => {

                    const duration =
                        this.audioManager.getDuration();

                    if (!duration) {

                        return;

                    }


                    const percent =
                        Number(progressBar.value);


                    const time =
                        (percent / 100) * duration;


                    this.audioManager.seek(time);

                }
            );

        }

    }


    /*==================================================
        UPDATE SELECTED SONG
    ==================================================*/

    updateSelectedSong(song) {

        this.audioManager.songs.forEach(
            currentSong => {

                currentSong.selected =
                    currentSong.id === song.id;

            }
        );

    }

}