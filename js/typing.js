// ===============================
// TYPING EFFECT
// ===============================

const typingElement = document.getElementById("typing");

const words = [
    "Full-Stack Developer",
    "JavaScript Developer",
    "React Developer",
    "Node.js Developer",
    "Problem Solver",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;
let typingSpeed = 120;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;
            typingSpeed = 1800; // Pause before deleting

        } else {

            typingSpeed = 120;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

            typingSpeed = 500;

        } else {

            typingSpeed = 60;

        }

    }

    setTimeout(typeEffect, typingSpeed);

}

typeEffect();


// ===============================
// CURSOR BLINK
// ===============================

const cursor = document.createElement("span");

cursor.innerHTML = "|";

cursor.style.marginLeft = "4px";

cursor.style.animation = "blink .8s infinite";

typingElement.after(cursor);


// Inject cursor animation

const style = document.createElement("style");

style.innerHTML = `

@keyframes blink{

0%{opacity:1;}

50%{opacity:0;}

100%{opacity:1;}

}

`;

document.head.appendChild(style);