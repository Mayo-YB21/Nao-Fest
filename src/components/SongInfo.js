export function SongInfo(song) {

    if (!song) {

        return `
            <section class="song-info">

                <div class="song-info-empty">

                    <p>
                        Selecciona una canción
                    </p>

                </div>

            </section>
        `;

    }

    return `
        <section
            class="song-info"
            style="--song-color: ${song.color};"
        >

            <div class="song-header">

                <img
                    class="song-cover"
                    src="${song.resources.photo}"
                    alt="Fotografía de ${song.title}"
                >

                <div class="song-details">

                    <p class="song-label">
                        CANCIÓN
                    </p>

                    <h2 class="song-title">
                        ${song.title}
                    </h2>

                    <p class="song-artist">
                        ${song.artist}
                    </p>

                    <p class="song-dedicated">
                        Dedicada por ${song.dedicatedBy}
                    </p>

                    <p class="song-message">
                        ${song.message}
                    </p>

                </div>

            </div>

            <div class="song-lyrics">

                <div class="lyrics-header">

                    <span>
                        LETRA
                    </span>

                </div>

                <div class="lyrics-content">

                    <p>
                        La letra de esta canción aparecerá aquí.
                    </p>

                </div>

            </div>

        </section>
    `;
}