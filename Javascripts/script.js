const birthdayMusic = new Audio("Assets/Music/happy-birthday.mp3");
birthdayMusic.volume = 0.7;
alert("Javascript is connected!");

document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript is connected!");

    const blowButton = document.getElementById("blow-button");
    const flame = document.getElementById("flame");
    const surpriseMessage = document.getElementById("surprise-message");

    // Check if the elements exist
    console.log("Button:", blowButton);
    console.log("Flame:", flame);
    console.log("Message:", surpriseMessage);

    if (!blowButton || !flame || !surpriseMessage) {
        console.error("One or more HTML elements are missing!");
        return;
    }

    blowButton.addEventListener("click", function () {

        flame.style.display = "none";
        birthdayMusic.play().catch(error => {
    console.log("Music playback error:", error);
});

        blowButton.textContent = "💗";

        createConfetti();

    });

});

function createConfetti() {

    const colors = [
        "#ff8fab",
        "#ffc2d1",
        "#ffffff",
        "#ffb347",
        "#d8a7e8"
    ];

    for (let i = 0; i < 50; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(function () {
            confetti.remove();
        }, 6000);

    }
}