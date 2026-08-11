/* ==================================================
   LOADING
================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.getElementById("loader");

        loader.classList.add("hide");

    }, 1800);

});


/* ==================================================
   MUSIC
================================================== */

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");

const musicPlayer =
    document.getElementById("musicPlayer");

const musicStatus =
    document.getElementById("musicStatus");


function playMusic() {

    music.play()
        .then(() => {

            musicButton.innerHTML = "❚❚";

            musicStatus.innerHTML =
                "Sedang diputar";

            musicPlayer.classList.add(
                "playing"
            );

        })
        .catch(() => {

            musicStatus.innerHTML =
                "Tekan play";

        });

}


function pauseMusic() {

    music.pause();

    musicButton.innerHTML = "▶";

    musicStatus.innerHTML =
        "Dijeda";

    musicPlayer.classList.remove(
        "playing"
    );

}


function toggleMusic() {

    if (music.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

}


musicButton.addEventListener(
    "click",
    toggleMusic
);


/* ==================================================
   MULAI CERITA
================================================== */

const startButton =
    document.getElementById(
        "startButton"
    );


startButton.addEventListener(
    "click",
    () => {

        playMusic();

        document
            .getElementById("story")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* ==================================================
   STORY
================================================== */

const stories = [

    "Ada saat ketika dua orang bertemu tanpa tahu bahwa pertemuan kecil itu akan menjadi bagian penting dari hidup mereka.",

    "Kemudian waktu berjalan. Kita mulai berbagi cerita, tawa, dan hal-hal kecil yang akhirnya menjadi kenangan besar.",

    "Tanpa sadar, kehadiranmu mulai menjadi bagian dari hari-hariku.",

    "Aku mulai menyadari bahwa ada orang-orang yang datang bukan hanya untuk singgah.",

    "Mereka datang untuk membuat hidup terasa lebih indah. Dan bagiku, orang itu adalah kamu. ❤️"

];


let storyIndex = 0;


const storyText =
    document.getElementById(
        "storyText"
    );

const storyCounter =
    document.getElementById(
        "storyCounter"
    );

const storyButton =
    document.getElementById(
        "storyButton"
    );


storyButton.addEventListener(
    "click",
    () => {

        storyText.style.opacity = "0";


        setTimeout(() => {

            storyText.innerHTML =
                stories[storyIndex];


            storyCounter.innerHTML =
                `${storyIndex + 1} / ${stories.length}`;


            storyText.style.opacity =
                "1";


            storyIndex++;


            if (
                storyIndex >=
                stories.length
            ) {

                storyIndex = 0;

            }

        }, 400);

    }
);


/* ==================================================
   ALASAN
================================================== */

const reasons = [

    "Karena senyummu bisa membuat hari yang buruk terasa sedikit lebih baik. ❤️",

    "Karena bersamamu, aku tidak perlu menjadi orang lain.",

    "Karena kamu bisa membuat hal sederhana terasa sangat spesial.",

    "Karena setiap percakapan denganmu selalu punya tempat sendiri di ingatanku.",

    "Karena kamu selalu berhasil membuatku tersenyum tanpa perlu melakukan sesuatu yang besar.",

    "Dan alasan yang paling sederhana... karena kamu adalah kamu. 💕"

];


let reasonIndex = 0;


const reasonText =
    document.getElementById(
        "reasonText"
    );

const reasonButton =
    document.getElementById(
        "reasonButton"
    );


reasonButton.addEventListener(
    "click",
    () => {

        reasonText.style.opacity = "0";


        setTimeout(() => {

            reasonText.innerHTML =
                reasons[reasonIndex];


            reasonText.style.opacity =
                "1";


            reasonIndex++;


            if (
                reasonIndex >=
                reasons.length
            ) {

                reasonIndex = 0;

            }

        }, 300);

    }
);


/* ==================================================
   SURAT
================================================== */

const envelope =
    document.getElementById(
        "envelope"
    );

const letterHint =
    document.getElementById(
        "letterHint"
    );


envelope.addEventListener(
    "click",
    () => {

        envelope.classList.toggle(
            "open"
        );


        if (
            envelope.classList.contains(
                "open"
            )
        ) {

            letterHint.innerHTML =
                "Surat untukmu ❤️";

        } else {

            letterHint.innerHTML =
                "Klik amplop untuk membuka surat 💌";

        }

    }
);


/* ==================================================
   FINAL SURPRISE
================================================== */

const finalButton =
    document.getElementById(
        "finalButton"
    );

const finalSurprise =
    document.getElementById(
        "finalSurprise"
    );


finalButton.addEventListener(
    "click",
    () => {

        finalSurprise.style.display =
            "block";


        finalButton.style.display =
            "none";


        createHearts(40);

    }
);


/* ==================================================
   FLOATING HEARTS
================================================== */

const heartSymbols = [

    "❤️",
    "💕",
    "💗",
    "💖",
    "💓",
    "💘",
    "♡"

];


function createHeart() {

    const heart =
        document.createElement(
            "div"
        );


    heart.className =
        "heart";


    heart.innerHTML =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (12 + Math.random() * 20)
        + "px";


    heart.style.animationDuration =
        (5 + Math.random() * 5)
        + "s";


    document.body.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    }, 10000);

}


/* Hati muncul otomatis */

setInterval(
    createHeart,
    1800
);


/* ==================================================
   BANYAK HATI
================================================== */

function createHearts(amount) {

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        setTimeout(
            createHeart,
            i * 100
        );

    }

}