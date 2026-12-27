
const seal = document.getElementById("openSeal");
const envelope = document.getElementById("envelope");

const continueButton = document.getElementById("continueButton");
const moonScene = document.getElementById("moonScene");
const enterJourney = document.getElementById("enterJourney");
const bookScene = document.getElementById("bookScene");
// Open the introductory envelope
seal.addEventListener("click", function () {
    envelope.classList.add("open");
});

// Close the letter and reveal the moon
continueButton.addEventListener("click", function () {

    // Close the envelope
    envelope.classList.remove("open");

    // Allow the closing animation to begin
    setTimeout(function () {
        moonScene.classList.add("active");
    }, 800);

});
// Open the main letter book when the moon is clicked
enterJourney.addEventListener("click", function () {

    // Fade away the night sky
    moonScene.classList.remove("active");

    // Reveal the book
    setTimeout(function () {
        bookScene.classList.add("active");
    }, 1000);

});
