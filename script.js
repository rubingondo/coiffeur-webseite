
// Begrüssung in der Konsole
console.log("Willkommen auf unserer Coiffeur-Webseite!");

// Nachricht beim Klick auf den Termin-Button
const terminButton = document.querySelector(".termin-button");

if (terminButton) {
    terminButton.addEventListener("click", function() {
        console.log("Ein Besucher möchte einen Termin anfragen.");
    });
}

// Aktuelles Jahr automatisch anzeigen
const jahr = document.querySelector("#jahr");

if (jahr) {
    jahr.textContent = new Date().getFullYear();
}

const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const telefon = document.querySelector("#telefon").value;
        const service = document.querySelector("#service").value;
        const datum = document.querySelector("#datum").value;

        const betreff = encodeURIComponent("Terminanfrage");
        const nachricht = encodeURIComponent(
            "Name: " + name +
            "\nE-Mail: " + email +
            "\nTelefon: " + telefon +
            "\nDienstleistung: " + service +
            "\nWunschdatum: " + datum
        );

        document.querySelector("#formularNachricht").textContent =
            "Dein E-Mail-Programm wird geöffnet.";

        window.location.href =
            "mailto:info@coiffeur.ch?subject=" +
            betreff + "&body=" + nachricht;
    });
}
