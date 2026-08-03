import { songs } from "../data/songs.js";
import { Disc } from "./Disc.js";

export function DiskCollection() {

    return `
        <section class="collection">

            ${songs.map(song => Disc(song)).join("")}

        </section>
    `;

}