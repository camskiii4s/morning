/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1800);

});

/* ==========================================
   START BUTTON
========================================== */

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {

    document.querySelector(".typing-section").scrollIntoView({

        behavior: "smooth"

    });

});

/* ==========================================
   TYPING EFFECT
========================================== */

const text = `

Selamat pagi sayang ❤️

Semoga kamu bangun dengan senyuman yang paling indah.

Semoga semua pekerjaanmu hari ini berjalan lancar.

Jangan lupa sarapan ya.

Jangan lupa minum air putih.

Jangan terlalu capek.

Kalau ada masalah...

Hadapi pelan-pelan.

Aku percaya kamu pasti bisa.

Aku selalu bangga sama kamu.

Terima kasih sudah menjadi alasan bahagiaku.

Semoga hari ini dipenuhi kebahagiaan.

Aku sayang kamu.

❤️

`;

let index = 0;

const typing = document.getElementById("typing");

function typeWriter(){

    if(index < text.length){

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

setTimeout(typeWriter,2000);

/* ==========================================
   QUOTES
========================================== */

const quotes = [

"Aku berharap hari ini seindah senyummu ❤️",

"Jangan lupa bahagia ya sayang 🌸",

"Kamu adalah alasan aku tersenyum setiap pagi ☀️",

"Aku selalu mendoakanmu setiap waktu ❤️",

"Semoga semua impianmu menjadi kenyataan 💕",

"Terima kasih sudah hadir di hidupku ❤️",

"Aku bangga memilikimu 🌷",

"Semangat menjalani hari ya cantik ❤️"

];

let quoteIndex = 0;

const quoteText = document.getElementById("quoteText");

setInterval(()=>{

    quoteIndex++;

    if(quoteIndex >= quotes.length){

        quoteIndex = 0;

    }

    quoteText.style.opacity = 0;

    setTimeout(()=>{

        quoteText.innerHTML = quotes[quoteIndex];

        quoteText.style.opacity = 1;

    },400);

},4000);

/* ==========================================
   LOVE LETTER
========================================== */

const envelope = document.getElementById("openLetter");

const letter = document.querySelector(".letter");

let opened = false;

envelope.addEventListener("click",()=>{

    if(!opened){

        letter.style.display = "block";

        opened = true;

    }else{

        letter.style.display = "none";

        opened = false;

    }

});

/* ==========================================
   LOVE COUNTER
========================================== */

/*
GANTI TANGGAL INI
dengan tanggal jadian kalian
*/

const startDate = new Date("2026-02-02 00:00:00");

function updateCounter(){

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / 86400000);

    const hours = now.getHours();

    const minutes = now.getMinutes();

    const seconds = now.getSeconds();

    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;

}

setInterval(updateCounter,1000);

updateCounter();

/* ==========================================
   MUSIC
========================================== */

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let play = false;

musicBtn.addEventListener("click",()=>{

    if(play){

        music.pause();

        play = false;

        musicBtn.innerHTML =
        '<i class="fa-solid fa-music"></i>';

    }else{

        music.play();

        play = true;

        musicBtn.innerHTML =
        '<i class="fa-solid fa-pause"></i>';

    }

});

/* ==========================================
   VIRTUAL HUG
========================================== */

const hugButton = document.getElementById("hugButton");
const hugMessage = document.getElementById("hugMessage");

hugButton.addEventListener("click", () => {

    hugMessage.style.display = "block";

    hugMessage.innerHTML = `
        ❤️🤗❤️
        <br><br>
        Peluk Jauh Untukmu Sayang...
        <br>
        Semoga Harimu Menyenangkan ❤️
    `;

});

/* ==========================================
   FLOATING HEARTS
========================================== */

const hearts = document.querySelector(".hearts");

function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize =
        (15 + Math.random()*30) + "px";

    heart.style.animationDuration =
        (5 + Math.random()*6) + "s";

    heart.style.opacity =
        Math.random();

    const colors = [

        "#ff6fa8",
        "#ff93c4",
        "#ffb6d9",
        "#ffffff",
        "#ff4f91"

    ];

    heart.style.color =
        colors[Math.floor(Math.random()*colors.length)];

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

}

setInterval(createHeart,350);

/* ==========================================
   SAKURA
========================================== */

const sakura = document.querySelector(".sakura");

function createPetal(){

    const petal = document.createElement("span");

    petal.innerHTML = "🌸";

    petal.style.left =
        Math.random()*100 + "%";

    petal.style.fontSize =
        (12 + Math.random()*18) + "px";

    petal.style.animationDuration =
        (8 + Math.random()*8) + "s";

    sakura.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },16000);

}

setInterval(createPetal,800);

/* ==========================================
   SPARKLES
========================================== */

const sparkle = document.querySelector(".sparkles");

function createSparkle(){

    const star = document.createElement("span");

    star.innerHTML = "✦";

    star.style.left =
        Math.random()*100 + "%";

    star.style.top =
        Math.random()*100 + "%";

    star.style.fontSize =
        (8 + Math.random()*12) + "px";

    sparkle.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(createSparkle,300);

/* ==========================================
   SCROLL REVEAL
========================================== */

const revealItems = document.querySelectorAll(
    "section,.photo,.reason-card,.timeline-item,.time-card"
);

revealItems.forEach(item=>{

    item.classList.add("fade-up");

});

function reveal(){

    revealItems.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < window.innerHeight-120){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();

/* ==========================================
   PHOTO HOVER SOUND (OPTIONAL)
========================================== */

const photos = document.querySelectorAll(".photo");

photos.forEach(photo=>{

    photo.addEventListener("mouseenter",()=>{

        photo.style.transform =
            "translateY(-10px) rotate(-2deg) scale(1.03)";

    });

    photo.addEventListener("mouseleave",()=>{

        photo.style.transform =
            "";

    });

});

/* ==========================================
   SMOOTH BUTTON ANIMATION
========================================== */

const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("mousedown",()=>{

        btn.style.transform="scale(.95)";

    });

    btn.addEventListener("mouseup",()=>{

        btn.style.transform="scale(1)";

    });

});

/* ==========================================
   HERO FLOAT
========================================== */

const heroContent =
document.querySelector(".hero-content");

let direction = 1;

setInterval(()=>{

    heroContent.style.transform =
        `translateY(${direction*8}px)`;

    direction *= -1;

},2500);

/* ==========================================
   GOOD MORNING MESSAGE
========================================== */

setTimeout(()=>{

    console.log("❤️ Selamat Pagi Sayang ❤️");

},1000);



/* ==========================================
   END
========================================== */
