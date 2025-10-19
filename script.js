document.addEventListener("DOMContentLoaded", function() {

    // --- Bagian Logika Form ---
    const nameForm = document.getElementById("name-form");
    const nameInput = document.getElementById("name-input");
    const nameInputScreen = document.getElementById("name-input-screen");
    const messageScreen = document.getElementById("message-screen");
    const personalizedGreeting = document.getElementById("personalized-greeting");

    nameForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const userName = nameInput.value.trim();

        if (userName === "") {
            nameInput.style.animation = "shake 0.3s";
            setTimeout(() => {
                nameInput.style.animation = "";
            }, 300);
        } else {
            // --- INI SAPAAN BARUNYA ---
            personalizedGreeting.textContent = `haii ${userName} <3`;

            // Proses transisi layar
            nameInputScreen.classList.add("exiting");
            nameInputScreen.classList.remove("active");

            setTimeout(() => {
                messageScreen.classList.add("active");
            }, 800); 
        }
    });

    // Kode untuk animasi "shake"
    const styleSheet = document.createElement("style");
    styleSheet.innerHTML = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(styleSheet);


    // --- Bagian Animasi Hati (Tidak berubah) ---
    const heartContainer = document.getElementById('heart-container');

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';

        // Atur properti acak
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; // Durasi 5-10 detik
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px'; // Ukuran 10-25px
        heart.style.opacity = Math.random() * 0.5 + 0.3; // Transparansi 0.3-0.8
        heart.style.animationDelay = (Math.random() * 2) + 's'; // Delay acak

        heartContainer.appendChild(heart);

        // Hapus hati setelah selesai animasi (10 detik)
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Buat hati baru setiap 500ms (setengah detik)
    setInterval(createHeart, 500);
});