// SCREEN NAVIGATION

function showSection(id) {

    document.querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    document.getElementById(id)
        .classList.add("active");

    if (id === "story") {
        typeText("storyText", story);
    }

    if (id === "letter") {
        typeText("letterText", letter);
    }

    if (id === "final") {
        startFireworks();
    }
}


// INTRO

function enterUniverse() {

    const music = document.getElementById("music");

    music.play().catch(() => {
        console.log("Music will play after user interaction.");
    });

    showSection("main");
}


// STORY

const story =
`Amuu ordinary conversations become special.

I don't know exactly what the future holds.

But I'm really happy that our paths crossed.

And I'm glad that you became a beautiful part
of my little universe, Amuuu. ❤️`;


// LOVE LETTER

const letter =
`Dear Amuuu,

I don't know how to put every feeling into words.

But I want you to know something.

You're special to me.

Your smile, your conversations,
and even the smallest moments with you
make me genuinely happy.

I love the way you call me"charuuu"

I know you haven't decided yet,
and I respect that.

I don't want to rush your heart.

I just wanted to create something
that reminds you how much you mean to me.

Whatever your answer is,
I promise that,I will be there for you at any time.
I hope this little surprise makes you smile.

Happy New Year, Amuuu! ❤️

With lots of love.`;


// TYPING ANIMATION

let typingTimer;

function typeText(elementId, text) {

    clearInterval(typingTimer);

    const element = document.getElementById(elementId);

    element.textContent = "";

    let index = 0;

    typingTimer = setInterval(() => {

        element.textContent += text[index];

        index++;

        if (index >= text.length) {
            clearInterval(typingTimer);
        }

    }, 35);
}


// REASONS

const reasons = [

    "Your smile can make my worst day better. ❤️",

    "Your conversations are my favourite moments.",

    "You have a beautiful personality.",

    "You make ordinary moments feel special.",

    "I love the way you make me smile.",

    "Simply being you is enough to be special. 💗"

];

let reasonIndex = 0;

function nextReason() {

    document.getElementById("reasonText")
        .textContent = reasons[reasonIndex];

    reasonIndex++;

    if (reasonIndex >= reasons.length) {
        reasonIndex = 0;
    }
}


// FINAL ANSWER

function showAnswer(choice) {

    const answer = document.getElementById("answer");

    if (choice === "yes") {

        answer.textContent =
            "You just made me smile! Here's to beautiful memories together. ❤️";

    } else {

        answer.textContent =
            "Take all the time you need, Amuuu. Your feelings matter. 🌸";

    }

}


// STAR BACKGROUND

const canvas = document.getElementById("stars");

const ctx = canvas.getContext("2d");

let stars = [];

function resizeStars() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = Array.from({ length: 130 }, () => ({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height,

        radius: Math.random() * 1.8,

        alpha: Math.random()

    }));

}

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {

        star.alpha += (Math.random() - 0.5) * 0.08;

        star.alpha = Math.max(0.2, Math.min(1, star.alpha));

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(220,190,255,${star.alpha})`;

        ctx.fill();

    });

    requestAnimationFrame(drawStars);

}

resizeStars();
drawStars();

window.addEventListener("resize", resizeStars);


// FIREWORKS

const fireCanvas = document.getElementById("fireworks");

const fireCtx = fireCanvas.getContext("3d");

let particles = [];

let fireworkRunning = false;

function startFireworks() {

    if (fireworkRunning) return;

    fireworkRunning = true;

    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;

    let frame = 0;

    function animate() {

        fireCtx.clearRect(
            0, 0,
            fireCanvas.width,
            fireCanvas.height
        );

        if (frame % 35 === 0) {

            const x = Math.random() * fireCanvas.width;
            const y = Math.random() * fireCanvas.height * 0.6;

            for (let i = 0; i < 45; i++) {

                const angle = Math.random() * Math.PI * 2;

                const speed = Math.random() * 4 + 1;

                particles.push({

                    x,
                    y,

                    vx: Math.cos(angle) * speed,

                    vy: Math.sin(angle) * speed,

                    life: 60,

                    color: [
                        "#ff00cc",
                        "#a855f7",
                        "#ffffff",
                        "#00e5ff"
                    ][Math.floor(Math.random() * 4)]

                });

            }

        }

        particles = particles.filter(p => p.life > 0);

        particles.forEach(p => {

            p.x += p.vx;
            p.y += p.vy;

            p.vy += 0.025;

            p.life--;

            fireCtx.globalAlpha = p.life / 60;

            fireCtx.fillStyle = p.color;

            fireCtx.beginPath();

            fireCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);

            fireCtx.fill();

        });

        fireCtx.globalAlpha = 1;

        frame++;

        if (frame < 900) {

            requestAnimationFrame(animate);

        } else {

            fireworkRunning = false;

            particles = [];

        }

    }

    animate();

}