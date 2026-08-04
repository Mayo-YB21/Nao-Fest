export class PlayerController {

    constructor(audioManager) {

        this.audioManager = audioManager;

    }

    bindEvents() {

        this.bindPlayPause();
        this.bindStop();

    }

    /*==================================================
        PLAY / PAUSE
    ==================================================*/

    bindPlayPause() {

        const playPauseButton = document.querySelector(".play-pause");

        if (!playPauseButton) {
            return;
        }

        playPauseButton.onclick = () => {

            if (this.audioManager.isPlaying()) {

                this.audioManager.pause();

            } else {

                this.audioManager.resume();

            }

        };

    }

    /*==================================================
        STOP
    ==================================================*/

    bindStop() {

        const stopButton = document.querySelector(".stop");

        if (!stopButton) {
            return;
        }

        stopButton.onclick = () => {

            this.audioManager.stop();

        };

    }

}