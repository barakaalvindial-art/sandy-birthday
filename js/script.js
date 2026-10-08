
// ========================================
// SANDRA'S BIRTHDAY COUNTDOWN
// Saturday, October 10, 2026
// ========================================

const birthday = new Date("2026-10-10T00:00:00+03:00").getTime();

function updateCountdown() {

    const now = Date.now();

    const difference = birthday - now;

    // If birthday has arrived
    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    // Calculate remaining time
    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Display countdown
    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


// Run immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);


// ========================================
// SURPRISE BUTTON
// ========================================

const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", function () {

    surprise.classList.add("show");

    surpriseBtn.style.display = "none";

});






const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const musicDisc = document.getElementById("musicDisc");

const songTitle = document.getElementById("songTitle");
const songDescription = document.getElementById("songDescription");
const songNumber = document.getElementById("songNumber");

const previousSong = document.getElementById("previousSong");
const nextSong = document.getElementById("nextSong");

const songs = [
    {
        title: "Birthday Song for Sandra 💖",
        description: "A special song just for you...",
        file: "./music/birthday-song.mp3"
    },
    {
        title: "Another Special Song ✨",
        description: "A beautiful soundtrack for your special day.",
        file: "./music/birthday-song-2.mp3"
    }
];

let currentSong = 0;

function loadSong(index) {
    currentSong = index;

    birthdayMusic.pause();
    birthdayMusic.src = songs[currentSong].file;
    birthdayMusic.load();

    songTitle.textContent = songs[currentSong].title;
    songDescription.textContent = songs[currentSong].description;
    songNumber.textContent = `Song ${currentSong + 1} of ${songs.length}`;

    musicButton.textContent = "▶ Play Music";
    musicDisc.classList.remove("playing");
}

musicButton.addEventListener("click", async function () {
    try {
        if (birthdayMusic.paused) {
            await birthdayMusic.play();

            musicButton.textContent = "⏸ Pause Music";
            musicDisc.classList.add("playing");
        } else {
            birthdayMusic.pause();

            musicButton.textContent = "▶ Play Music";
            musicDisc.classList.remove("playing");
        }
    } catch (error) {
        console.error("Music error:", error);

        musicButton.textContent = "⚠️ Music unavailable";

        alert(
            "The song could not be played. Please check that the MP3 file is available on GitHub Pages."
        );
    }
});

nextSong.addEventListener("click", function () {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
});

previousSong.addEventListener("click", function () {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
});

birthdayMusic.addEventListener("ended", function () {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    birthdayMusic.play()
        .then(() => {
            musicButton.textContent = "⏸ Pause Music";
            musicDisc.classList.add("playing");
        })
        .catch(error => {
            console.error("Auto-play error:", error);
        });
});

birthdayMusic.addEventListener("error", function () {
    console.error("Could not load:", songs[currentSong].file);
});

loadSong(0);
// ========================================
// BIRTHDAY GIFT SURPRISE
// ========================================

const gift = document.getElementById("gift");

const openGift = document.getElementById("openGift");

const birthdayMessage =
    document.getElementById("birthdayMessage");


openGift.addEventListener("click", function () {

    // Open the gift
    gift.classList.add("open");

    // Show message
    birthdayMessage.classList.add("show");

    // Hide button
    openGift.style.display = "none";

    // Create celebration
    createConfetti();

});


// ========================================
// CONFETTI
// ========================================

function createConfetti() {

    const symbols = ["🎉", "🎊", "💖", "✨", "💕", "🎂"];

    for (let i = 0; i < 40; i++) {

        const confetti =
            document.createElement("div");

        confetti.textContent =
            symbols[Math.floor(
                Math.random() * symbols.length
            )];

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-50px";

        confetti.style.fontSize =
            Math.random() * 20 + 15 + "px";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration =
            Math.random() * 3 + 2;

        confetti.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(110vh) rotate(720deg)`,
                    opacity: 0
                }
            ],
            {
                duration:
                    duration * 1000,

                easing: "ease-out"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}



// ========================================
// MEMORY SLIDESHOW
// ========================================

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const previousSlide =
    document.getElementById("previousSlide");

const nextSlide =
    document.getElementById("nextSlide");

let currentSlide = 0;

let slideshowTimer;


// Show selected slide

function showSlide(index) {

    if (index >= slides.length) {
        currentSlide = 0;
    }

    else if (index < 0) {
        currentSlide = slides.length - 1;
    }

    else {
        currentSlide = index;
    }


    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });


    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });


    slides[currentSlide].classList.add("active");

    dots[currentSlide].classList.add("active");
}


// Next

function nextMemory() {

    showSlide(currentSlide + 1);

    restartSlideshow();

}


// Previous

function previousMemory() {

    showSlide(currentSlide - 1);

    restartSlideshow();

}


// Button events

nextSlide.addEventListener(
    "click",
    nextMemory
);

previousSlide.addEventListener(
    "click",
    previousMemory
);


// Dot events

dots.forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        showSlide(index);

        restartSlideshow();

    });

});


// Automatic slideshow

function startSlideshow() {

    slideshowTimer = setInterval(
        function () {

            showSlide(currentSlide + 1);

        },
        5000
    );

}


// Restart timer after manual navigation

function restartSlideshow() {

    clearInterval(slideshowTimer);

    startSlideshow();

}


// Start

showSlide(0);

startSlideshow();

// ==============================
// LOVE OPENING SCREEN
// ==============================

const loveScreen = document.getElementById("loveScreen");
const yesLove = document.getElementById("yesLove");
const noLove = document.getElementById("noLove");
const cryingMessage = document.getElementById("cryingMessage");

yesLove.addEventListener("click", function () {
    loveScreen.classList.add("hide");
});

noLove.addEventListener("click", function () {
    cryingMessage.classList.add("show");

    setTimeout(function () {
        cryingMessage.classList.remove("show");
    }, 2500);
});