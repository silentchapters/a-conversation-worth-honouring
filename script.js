
const seal = document.getElementById("openSeal");
const envelope = document.getElementById("envelope");

const continueButton = document.getElementById("continueButton");
const moonScene = document.getElementById("moonScene");
const enterJourney = document.getElementById("enterJourney");
const bookScene = document.getElementById("bookScene");
const bookCover = document.querySelector(".book-cover");

// Open the main book cover
bookCover.addEventListener("click", function () {
    bookCover.classList.add("opened");

    setTimeout(function () {
        document.querySelector(".book-page").classList.add("active");
    }, 700);
});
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

    // Reveal the book first
    bookScene.classList.add("active");

    // Keep the night sky visible while the book appears
    setTimeout(function () {
        moonScene.classList.remove("active");
    }, 1600);

});

// LOVE SONG PLAYER
const loveSong = document.getElementById("loveSong");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", () => {

    if (loveSong.paused) {
        loveSong.play()
            .then(() => {
                musicButton.textContent = "Ⅱ PAUSE MUSIC";
            })
            .catch(error => {
                console.error("Music playback failed:", error);
            });

    } else {
        loveSong.pause();
        musicButton.textContent = "♫ PLAY MUSIC";
    }

});

// NEXT PAGE TRANSITION
const nextPageButton = document.getElementById("nextPageButton");
const firstPage = document.querySelector(".book-page");
const secondPage = document.querySelector(".second-page");
const finalScene = document.getElementById("finalScene");

nextPageButton.addEventListener("click", function () {

    firstPage.classList.remove("active");

    setTimeout(function () {
        secondPage.classList.add("active");
    }, 500);

});

// FINAL UNIVERSE TRANSITION
const finishJourneyButton = document.getElementById("finishJourneyButton");

finishJourneyButton.addEventListener("click", function () {

    secondPage.classList.remove("active");

    setTimeout(function () {
        finalScene.classList.add("active");
    }, 700);

});
