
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
