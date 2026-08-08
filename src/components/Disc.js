export function Disc(song) {

    return `
        <button
            class="disc"
            type="button"
            data-id="${song.id}"
            style="--disc-color: ${song.color};"
            aria-label="Seleccionar ${song.title}"
        >

            <span class="disc-vinyl">

                <span class="disc-grooves"></span>

                <span class="disc-label">

                    <span class="disc-center"></span>

                </span>

            </span>


            <span class="disc-info">

                <span class="disc-title">
                    ${song.title}
                </span>

                <span class="disc-artist">
                    ${song.artist}
                </span>

            </span>

        </button>
    `;
}