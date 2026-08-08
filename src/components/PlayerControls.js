export function PlayerControls(isPlaying = false) {

    return `
        <section class="player-controls">

            <div class="progress-container">

                <div class="time-display">

                    <span class="current-time">
                        00:00
                    </span>

                    <span class="duration">
                        00:00
                    </span>

                </div>

                <input
                    class="progress-bar"
                    type="range"
                    min="0"
                    max="100"
                    value="0"
                    step="0.1"
                    aria-label="Progreso de la canción"
                >

            </div>


            <div class="control-buttons">

                <button
                    class="control-button previous"
                    type="button"
                    aria-label="Canción anterior"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path d="M6 5v14M18 5l-8 7 8 7V5z"/>
                    </svg>
                </button>


                <button
                    class="control-button play-pause"
                    type="button"
                    aria-label="${isPlaying ? "Pausar" : "Reproducir"}"
                >

                    ${
                        isPlaying
                            ? `
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M8 5v14M16 5v14"/>
                                </svg>
                            `
                            : `
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M8 5l11 7-11 7V5z"/>
                                </svg>
                            `
                    }

                </button>


                <button
                    class="control-button stop"
                    type="button"
                    aria-label="Detener"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path d="M6 6h12v12H6z"/>
                    </svg>
                </button>


                <button
                    class="control-button next"
                    type="button"
                    aria-label="Siguiente canción"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path d="M18 5v14M6 6l8 6-8 6V6z"/>
                    </svg>
                </button>

            </div>

        </section>
    `;
}