// ==============================
// ELEMENTS
// ==============================

const audio = document.getElementById("bgMusic");
const openBtn = document.getElementById("openBtn");
const forgiveBtn = document.getElementById("forgiveBtn");
const finalMessage = document.getElementById("finalMessage");

// ==============================
// OPEN MY HEART BUTTON
// ==============================

openBtn.addEventListener("click", () => {

    if (audio) {
        audio.play().catch(() => {});
    }

    document.querySelector(".timeline").scrollIntoView({
        behavior: "smooth"
    });

});

// ==============================
// FORGIVE BUTTON
// ==============================

forgiveBtn.addEventListener("click", () => {

    finalMessage.style.display = "flex";

    finalMessage.scrollIntoView({
        behavior: "smooth"
    });

    createHeartBurst();

});

// ==============================
// SCROLL REVEAL
// ==============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// ==============================
// FLOATING HEARTS
// ==============================

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "💙";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 18 + 18 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 500);

// ==============================
// HEART BURST
// ==============================

function createHeartBurst() {

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("span");

        heart.innerHTML = "💙";

        heart.style.position = "fixed";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.fontSize =
            Math.random() * 20 + 20 + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        const x =
            (Math.random() - 0.5) * 700;

        const y =
            (Math.random() - 0.5) * 700;

        heart.animate([
            {
                transform: "translate(0,0) scale(1)",
                opacity: 1
            },
            {
                transform:
                    `translate(${x}px,${y}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1800,
            easing: "ease-out"
        });

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1800);

    }

}

// ==============================
// RAIN EFFECT
// ==============================

const rain = document.querySelector(".rain");

for (let i = 0; i < 150; i++) {

    const drop = document.createElement("span");

    drop.style.left = Math.random() * 100 + "vw";

    drop.style.animationDelay =
        Math.random() * 5 + "s";

    drop.style.animationDuration =
        Math.random() * 2 + 2 + "s";

    rain.appendChild(drop);

}

// ==============================
// PAGE LOAD
// ==============================

window.addEventListener("load", () => {

    window.scrollTo(0, 0);

});