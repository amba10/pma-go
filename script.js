
/* =====================================
   PAPUA MONTESSORI ACADEMY
   GRAND OPENING 2026
   ===================================== */

// 1. COUNTDOWN TIMER

document.addEventListener("DOMContentLoaded", function () {

  // Target: 19 December 2026, 15:00 WIT
  const eventDate = new Date(
    "2026-12-19T15:00:00+09:00"
  ).getTime();

  // Ambil elemen countdown dari HTML
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  const messageElement = document.getElementById(
    "countdown-message"
  );

  // Fungsi memperbarui countdown
  function updateCountdown() {

    const now = new Date().getTime();
    const distance = eventDate - now;

    // Jika waktu acara sudah tiba
    if (distance <= 0) {

      if (daysElement) daysElement.textContent = "00";
      if (hoursElement) hoursElement.textContent = "00";
      if (minutesElement) minutesElement.textContent = "00";
      if (secondsElement) secondsElement.textContent = "00";

      if (messageElement) {
        messageElement.textContent =
          "Hari istimewa telah tiba!";
      }

      clearInterval(countdownInterval);
      return;
    }

    // Hitung hari, jam, menit, detik
    const days = Math.floor(
      distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (distance / 1000) % 60
    );

    // Tampilkan hasil
    if (daysElement) {
      daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
      hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
      minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }
  }

  // Jalankan langsung
  updateCountdown();

  // Perbarui setiap satu detik
  const countdownInterval = setInterval(
    updateCountdown,
    1000
  );

});


document.addEventListener("DOMContentLoaded", function () {
  // URL Google Apps Script
  const scriptURL = "https://script.google.com/macros/s/AKfycbyWNEiGgVQ2CARhHBWtoKBbNIj3gXSzFxrtA44-j64r_M5mfJwElS-Lvg779EUGD4ftgw/exec";

  // Elemen RSVP
  const form = document.getElementById("rsvpForm");
  const kehadiran = document.getElementById("kehadiran");
  const jumlahGroup = document.getElementById("jumlah-group");
  const jumlah = document.getElementById("jumlah");
  const submitBtn = document.getElementById("submit-btn");
  const formContainer = document.getElementById("rsvp-form-container");
  const successMessage = document.getElementById("rsvp-success");
   const successMain = document.getElementById("success-main");
   const successSignature = document.getElementById("success-signature");

  // Tampilkan/sembunyikan jumlah tamu
  function updateGuestField() {
    if (kehadiran.value === "Hadir") {
      jumlahGroup.hidden = false;
      jumlah.required = true;
    } else {
      jumlahGroup.hidden = true;
      jumlah.required = false;
      jumlah.value = "";
    }
  }

  updateGuestField();
  kehadiran.addEventListener("change", updateGuestField);

  // Kirim data RSVP
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "MENGIRIM...";

    const data = new URLSearchParams({
      nama: document.getElementById("nama").value.trim(),
      whatsapp: document.getElementById("whatsapp").value.trim(),
      kehadiran: kehadiran.value,
      jumlah: kehadiran.value === "Hadir" ? jumlah.value : "0"
    });

    try {
      await fetch(scriptURL, {
        method: "POST",
        body: data,
        mode: "no-cors"
      });

    
// CONDITIONAL SUCCESS MESSAGE

if (kehadiran.value === "Hadir") {

  successMain.textContent = "Sampai Jumpa di";

  successSignature.innerHTML =
    "Papua Montessori Academy<br>" +
    "Sabtu, 19 December 2026.";

} else {

  successMain.textContent = "Terima Kasih!";

  successSignature.textContent =
    "Konfirmasi Anda telah kami terima.";

}

// Tampilkan success message
successMessage.style.display = "flex";


    } catch (error) {
      alert("Konfirmasi gagal dikirim. Silakan periksa koneksi internet dan coba lagi.");
      submitBtn.disabled = false;
      submitBtn.textContent = "KIRIM KONFIRMASI";
    }
  });
});




/* ==============================
   OPENING INVITATION ANIMATION
   + BACKGROUND MUSIC
================================ */

document.addEventListener("DOMContentLoaded", function () {

  const introScreen = document.getElementById("introScreen");
  const openButton = document.getElementById("openInvitation");
  const backgroundMusic = document.getElementById("backgroundMusic");

  if (!introScreen || !openButton) return;

  let isOpened = false;

  openButton.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;
    openButton.disabled = true;

    // 1. Siapkan musik dalam keadaan MUTED
    // agar tidak terdengar saat pita disentuh.
    if (backgroundMusic) {
      backgroundMusic.muted = true;
      backgroundMusic.currentTime = 0;

      backgroundMusic.play().catch(function (error) {
        console.log("Musik belum dapat diputar:", error);
      });
    }

    // 2. Pita terlepas dan jatuh
    introScreen.classList.add("is-ribbon-falling");

    // 3. Tunggu pita jatuh, lalu buka amplop
    setTimeout(function () {

      introScreen.classList.add("is-envelope-opening");

    }, 1700);

   
// 4. Hilangkan opening dan tampilkan Hero
setTimeout(function () {

  introScreen.remove();
  document.body.classList.remove("intro-active");

  const heroSection = document.querySelector(".hero");

  if (heroSection) {
    requestAnimationFrame(function () {

      // Hero mulai muncul
      heroSection.classList.add("is-visible");

      // Musik mulai dari awal lagu
      if (backgroundMusic) {

        backgroundMusic.muted = true;

        const startMusic = function () {
          backgroundMusic.removeEventListener("seeked", startMusic);
          backgroundMusic.muted = false;
        };

        backgroundMusic.addEventListener("seeked", startMusic);

        backgroundMusic.currentTime = 0;

        // Jika posisi sudah di detik 0,
        // langsung buka suara.
        if (backgroundMusic.currentTime === 0 &&
            !backgroundMusic.seeking) {
          backgroundMusic.removeEventListener("seeked", startMusic);
          backgroundMusic.muted = false;
        }

      }

    });
  }

}, 3000);


});

   });


