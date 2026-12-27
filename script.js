
const seal = document.getElementById("openSeal");
const envelope = document.getElementById("envelope");

seal.addEventListener("click", function () {
    envelope.classList.toggle("open");
});
