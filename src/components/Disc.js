export function Disc(song) {

    const classes = [
        "disc",
        song.unlocked ? "unlocked" : "locked",
        song.selected ? "selected" : null
    ].filter(Boolean).join(" ");

    return `
        <article
            class="${classes}"
            data-id="${song.id}"
        >

            <div class="disc-vinyl">

                <div class="disc-label">

                    ${song.unlocked ? "" : "🔏"}  

                </div>

            </div>

            <h3>${song.title}</h3>

        </article>
    `;

}
