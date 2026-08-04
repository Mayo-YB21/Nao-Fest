export function Turntable(isPlaying = false) {

    return `
        <section class="turntable">

            <div class="platter">

                <div class="vinyl ${isPlaying ? "spinning" : ""}">

                    <div class="label">

                        <div class="spindle"></div>

                    </div>

                </div>

            </div>

            <div class="tonearm">

                <div class="counterweight"></div>

                <div class="tonearm-base"></div>

                <div class="tonearm-arm ${isPlaying ? "playing" : ""}">

                    <div class="tonearm-joint"></div>

                    <div class="tonearm-head">

                        <div class="needle"></div>

                    </div>

                </div>

            </div>

        </section>
    `;

}