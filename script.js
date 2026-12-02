function showYes() {
    document.getElementById("message").innerHTML =
        "Your the reason I smile every day.🥰 never forget how special you are in my life.❤️";
}

function showNo() {
    document.getElementById("message").innerHTML =
        "Thank you for being honest with me. I will always love you no matter what.❤️";
}

function startMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    music.volume = 0.5;

    music.play().then(() => {
        button.innerHTML = "🎵 Music Playing ❤️";
    }).catch(() => {
        button.innerHTML = "▶ Try Again 🎵";
    });
}