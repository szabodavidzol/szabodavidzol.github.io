const audio = document.getElementById("myaudio");
const muteButton = document.getElementById("mute-img");
const unmuteButton = document.getElementById("unmute-img");

function enableMute() {
    if (!audio) return;
    audio.muted = true;
    muteButton.style.display = "none";
    unmuteButton.style.display = "inline-block";
}

function disableMute() {    
    if (!audio) return;
    audio.muted = false;
    audio.play().catch(() => {
        alert("A lejátszás sikertelen. Kérlek, próbáld újra egy felhasználói interakció után.");
    });
   muteButton.style.display = "inline-block";
   unmuteButton.style.display = "none";
}