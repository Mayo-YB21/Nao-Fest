export function LetterModal(letter) {

    if (letter === null) {
        return "";
    }

    return `
        <div class="letter-modal">

            <div class="letter-modal-content">

                <h2>💌 Una carta para ti</h2>

                <pre class="letter-modal-text">${letter}</pre>

                <button
                    class="letter-close"
                    type="button"
                >
                    Cerrar
                </button>

            </div>

        </div>
    `;

}