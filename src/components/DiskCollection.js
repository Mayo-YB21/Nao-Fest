import { songs } from "../data/songs.js";
import { Disc } from "./Disc.js";

export function DiskCollection() {

    return `
        <section class="collection-section">

            <div class="collection-header">

                <div class="collection-heading">

                    <p class="collection-label">
                        COLECCIÓN
                    </p>

                    <h2 class="collection-title">
                        Elige una canción
                    </h2>

                </div>


                <div class="collection-navigation">

                    <button
                        class="carousel-button carousel-prev"
                        type="button"
                        aria-label="Canciones anteriores"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M15 5l-7 7 7 7"/>
                        </svg>

                    </button>


                    <button
                        class="carousel-button carousel-next"
                        type="button"
                        aria-label="Siguientes canciones"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M9 5l7 7-7 7"/>
                        </svg>

                    </button>

                </div>

            </div>


            <div class="collection-divider"></div>


            <div
                class="disc-carousel"
                aria-label="Carrusel de canciones"
            >

                <div class="disc-track">

                    ${songs.map(song => Disc(song)).join("")}

                </div>

            </div>

        </section>
    `;
}