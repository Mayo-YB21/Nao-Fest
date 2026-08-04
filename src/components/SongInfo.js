export function SongInfo(song) {

    if (!song) {
        return "";
    }

    return `
        <section class="song-info">

            <img
                class="cover"
                src="${song.resources.photo}"
                alt="${song.title}"
            />

            <div class="song-details">

                <h2>${song.title}</h2>

                <p>
                    <strong>Artista:</strong> ${song.artist}
                </p>

                <p>
                    <strong>De:</strong> ${song.dedicatedBy}
                </p>

                <p>${song.message}</p>

                <span>${song.duration}</span>

            </div>

        </section>
    `;

}