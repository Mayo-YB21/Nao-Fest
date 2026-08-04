export function PlayerControls(isPlaying) {

    return `
        <section class="player-controls">

            <div class="player-buttons">

                <button
                    class="player-button previous"
                    title="Anterior">

                    ⏮️

                </button>

                <button
                    class="player-button play-pause"
                    title="Reproducir">

                    ${isPlaying ? "⏸️" : "▶️"}

                </button>

                <button
                    class="player-button stop"
                    title="Detener">

                    ⏹️

                </button>

            </div>

        </section>
    `;

}