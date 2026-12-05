var image = document.querySelector("#welcomeImage");
var popup = document.querySelector("#popup");
var scheduleImage = document.querySelector("#scheduleImage");
var popupImage = document.querySelector("#popup img");

if (image) {
    image.addEventListener("click", showPopup, false);
}

if (scheduleImage) {
    scheduleImage.addEventListener("click", showPopup, false);
}

if (popup) {
    popup.addEventListener("click", hidePopup, false);
}

if (popupImage) {
    popupImage.addEventListener("click", hidePopup, false);
}



function showPopup() {
    popup.style.display = "block";
}

function hidePopup() {
    popup.style.display = "none";
}