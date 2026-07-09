// ===============================
// LOLA VERSION 3
// ===============================

const loading = document.getElementById("loading");
const welcome = document.getElementById("welcome");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const niceTry = document.getElementById("niceTry");

let tries = 0;

// Loading

window.addEventListener("load", () => {

    setTimeout(() => {

        loading.style.display = "none";

        welcome.style.display = "flex";

    }, 2200);

});

// No Button

function moveButton() {

    tries++;

    const x = Math.random() * 260 - 130;
    const y = Math.random() * 120 - 60;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    if (tries >= 2) {

        niceTry.style.display = "block";

    }

}

noBtn.addEventListener("mouseenter", moveButton);

noBtn.addEventListener("click", moveButton);

// Yes Button
// ===============================
// PHOTO GALLERY
// ===============================

const gallery = document.getElementById("gallery");
const galleryImage = document.getElementById("galleryImage");
const currentPhoto = document.getElementById("currentPhoto");
const photoCaption = document.getElementById("photoCaption");
const finalPage = document.getElementById("finalPage");
const typingTitle = document.getElementById("typingTitle");
const typingText = document.getElementById("typingText");
const continueFinal = document.getElementById("continueFinal");
const timer = document.getElementById("timer");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const continueBtn = document.getElementById("continueBtn");

const photos = [
    {
        image: "images/1.JPG",
        text: "cute since you were little❤️ "
    },
    {
        image: "images/2.JPG",
        text: "✨"
    },
    {
        image: "images/3.JPG",
        text: "🌸"
    },
    {
        image: "images/4.JPG",
        text: " I thought starting  with a quick reminder of how adorable you are 😍"
    }
];

let current = 0;

function updateGallery() {

    galleryImage.src = photos[current].image;
    photoCaption.innerHTML = photos[current].text;
    currentPhoto.innerHTML = current + 1;

    if (current === photos.length - 1) {
        continueBtn.style.display = "inline-block";
    } else {
        continueBtn.style.display = "none";
    }

}

yesBtn.addEventListener("click", () => {

    welcome.style.display = "none";
    gallery.style.display = "flex";

    updateGallery();

});

nextPhoto.addEventListener("click", () => {

    if (current < photos.length - 1) {
        current++;
        updateGallery();
    }

});

prevPhoto.addEventListener("click", () => {

    if (current > 0) {
        current--;
        updateGallery();
    }

});

;continueBtn.addEventListener("click", () => {

    gallery.style.display = "none";
    questions.style.display = "flex";

});

;// ===============================
// QUESTIONS
// ===============================

const questions = document.getElementById("questions");

const hintBtn1 = document.getElementById("hintBtn1");
const hintBtn2 = document.getElementById("hintBtn2");

const hint1 = document.getElementById("hint1");
const hint2 = document.getElementById("hint2");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");


hintBtn1.addEventListener("click", () => {

    hint1.innerHTML =
    "💡 We'll leave with something we made together.";

    hint1.style.display = "block";

});

hintBtn2.addEventListener("click", () => {

    hint2.innerHTML =
    "💡 We might not be experts... but we'll definitely have fun.";

    hint2.style.display = "block";

});
let firstAnswer = "";

option1.addEventListener("click", () => {

    console.log("Option 1 clicked");

    firstAnswer = "Painting";

    option1.classList.add("selected");
    continueQuestion.style.display = "block";
    option2.classList.remove("selected");

    continueBtn.style.display = "block";
});

option2.addEventListener("click", () => {

    console.log("Option 2 clicked");

    firstAnswer = "Cooking";

    option2.classList.add("selected");
    continueQuestion.style.display = "block";
    option1.classList.remove("selected");
 continueBtn.style.display = "block";
});
continueQuestion.addEventListener("click", () => {

    questions.style.display = "none";
    game.style.display = "flex";

});
const gameArea = document.getElementById("gameArea");
const score = document.getElementById("score");

let hearts = 0;
let timeLeft = 45;
console.log(timeLeft);
let timerInterval;
let heartsInterval;
let gameStarted = false;
function createHeart() {

    const heart = document.createElement("div");

    const isBroken = Math.random() < 0.25;

if (isBroken) {
    heart.innerHTML = "💔";
    heart.dataset.type = "broken";
} else {
    heart.innerHTML = "❤️";
    heart.dataset.type = "good";
}
    heart.className = "heart";

    heart.style.position = "absolute";
    heart.style.left = Math.random() * (gameArea.offsetWidth - 40) + "px";
    heart.style.top = "-40px";
    heart.style.fontSize = "35px";

    gameArea.appendChild(heart);

    let y = -40;
    const speed = 2 + Math.random() * 3;
const giftBox = document.getElementById("giftBox");
   const fall = setInterval(() => {

    y += speed;
    heart.style.top = y + "px";

    const heartRect = heart.getBoundingClientRect();
    const giftRect = giftBox.getBoundingClientRect();

    if (
        heartRect.bottom >= giftRect.top &&
        heartRect.left < giftRect.right &&
        heartRect.right > giftRect.left
    ) {

        if (heart.dataset.type === "good") {

            hearts++;

        } else {

            hearts--;

            if (hearts < 0) hearts = 0;

        }

        score.innerHTML = `❤️ ${hearts} / 15`;

        if (hearts >= 15) {

            gameStarted = false;

            clearInterval(timerInterval);
            clearInterval(heartsInterval);

            winPopup.style.display = "flex";

        }

        console.log("WIN!");

        clearInterval(fall);
        heart.remove();

    }

    if (y > gameArea.offsetHeight) {

        clearInterval(fall);
        heart.remove();

    }

}, 16);
}
const startGame = document.getElementById("startGame");

startGame.addEventListener("click", () => {
gameStarted = true;
    startGame.style.display = "none";
timerInterval = setInterval(() => {

    timeLeft--;

    timer.innerHTML = timeLeft;

 if (timeLeft <= 0) {

    clearInterval(timerInterval);

    clearInterval(heartsInterval);

    gameStarted = false;

    losePopup.style.display = "flex";
console.log("TIME UP");
}

}, 1000);
   heartsInterval = setInterval(createHeart, 700);

});
gameArea.addEventListener("mousemove", (e) => {
if (!gameStarted) return;
    const rect = gameArea.getBoundingClientRect();

    let x = e.clientX - rect.left;

    if (x < 45) x = 45;

    if (x > rect.width - 45)
        x = rect.width - 45;

    giftBox.style.left = x + "px";

});
const winPopup = document.getElementById("winPopup");
const losePopup = document.getElementById("losePopup");
function typeWriter(element, text, speed = 100, callback) {

    let i = 0;

    const typing = setInterval(() => {

        element.innerHTML =
            text.substring(0, i + 1) +
            '<span class="cursor"></span>';

        i++;

        if (i === text.length) {

            clearInterval(typing);

            element.innerHTML = text;

            if (callback) callback();

        }

    }, speed);

}
typeWriter(
    typingTitle,
    "Happy Birthday ❤️"
);
const message = [

    "I just wanted to make something special for you.",

    "I hope this little website made you smile,",

    "even for a few minutes.",

    "You deserve happiness today and every day.",

    "Keep smiling,",

    "because it looks good on you. ✨",

    "Happy Birthday again. ❤️"

];
function showFinalPage() {

    game.style.display = "none";

    finalPage.style.display = "flex";

    typingText.innerHTML = "";
    signature.innerHTML = "";

    typeWriter(
        typingTitle,
        "Happy Birthday ❤️",
        100,
        () => {

            setTimeout(() => {

                startMessage();

            }, 600);

        }

    );

}
function startMessage(index = 0) {

    if (index >= message.length) {

        signature.innerHTML = "With Love,<br>Marwan ❤️";

        return;

    }

    const line = document.createElement("p");

    line.style.marginBottom = "20px";

    typingText.appendChild(line);

    typeWriter(line, message[index], 100, () => {

        setTimeout(() => {

            startMessage(index + 1);

        }, 700);

    });

}
continueFinal.addEventListener("click", () => {

    winPopup.style.display = "none";

    showFinalPage();

});