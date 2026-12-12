function openMessage() {
    document.getElementById("myVoice").play();

    document.getElementById("message")
        .classList.remove("hidden");

    document.getElementById("openBtn")
        .style.display = "none";

    document.getElementById("envelope")
        .style.display = "none";

    createHearts();
}

function showSurprise() {

    document.getElementById("final")
        .classList.remove("hidden");

    createHearts();

    document.getElementById("final")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function forgive() {

    document.getElementById("result").innerHTML =
        "YAAAAY! ❤️🥹<br>Love you Sosooo!";

    createHearts();
}

function createHearts() {

    for (let i = 0; i < 15; i++) {

        let heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 7000);
    }
}

// Background hearts

setInterval(function() {

    let heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize = "18px";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 6000);

}, 900);