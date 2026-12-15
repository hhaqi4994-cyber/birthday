// Tombol buka pesan
const btnPesan = document.getElementById("btnPesan");
const pesan = document.getElementById("pesan");

btnPesan.addEventListener("click", function () {
    pesan.classList.toggle("hidden");

    if (pesan.classList.contains("hidden")) {
        btnPesan.innerHTML = "💌 Buka Pesan Spesial";
    } else {
        btnPesan.innerHTML = "💗 Tutup Pesan";
    }
});


// Upload foto adik
const uploadFoto = document.getElementById("uploadFoto");
const fotoAdik = document.getElementById("fotoAdik");

uploadFoto.addEventListener("change", function () {
    const file = this.files[0];

    if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();

        reader.onload = function (e) {
            fotoAdik.src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});


// Confetti ulang tahun
const btnConfetti = document.getElementById("btnConfetti");

btnConfetti.addEventListener("click", function () {
    const emoji = ["💗", "🎉", "🎂", "🎀", "✨", "💕", "🌸"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.innerHTML =
            emoji[Math.floor(Math.random() * emoji.length)];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confetti.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        document.body.appendChild(confetti);

        setTimeout(function () {
            confetti.remove();
        }, 5000);
    }
});


// Musik ulang tahun
const btnMusik = document.getElementById("btnMusik");

const musik = new Audio("lagu.mp4");

musik.loop = true;

btnMusik.addEventListener("click", function () {
    if (musik.paused) {
        musik.play()
            .then(function () {
                btnMusik.innerHTML = "⏸️ Pause Musik";
            })
            .catch(function () {
                alert("Tambahkan file lagu.mp4 ke folder project!");
            });
    } else {
        musik.pause();
        btnMusik.innerHTML = "🎵 Putar Musik";
    }
});