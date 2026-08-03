export function SongInfo(song) {

    return `
        <section class="song-info">

            <div class="cover"></div>

            <div class="song-details">

                <h2>${song.title}</h2>

                <p>
                    <strong>De:</strong> ${song.dedicatedBy}
                </p>

                <p>${song.message}</p>

                <span>${song.duration}</span>

            </div>

        </section>
    `;

}