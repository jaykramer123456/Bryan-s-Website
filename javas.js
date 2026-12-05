var image = document.querySelector("#welcomeImage");
var popup = document.querySelector("#popup");
var scheduleImage = document.querySelector("#scheduleImage");

scheduleImage.addEventListener("click", showPopup, false);
image.addEventListener("click", showPopup, false);
popup.addEventListener("click", hidePopup, false);

function showPopup() {
    popup.style.display = "block";
}

function hidePopup() {
    popup.style.display = "none";
}