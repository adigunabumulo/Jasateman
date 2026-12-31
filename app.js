// Nomor WhatsApp Admin JASTEM (format internasional tanpa tanda +).
const ADMIN_WHATSAPP = "6287844543353";

document.getElementById("year").textContent = new Date().getFullYear();

const dateInput = document.getElementById("date");
if (dateInput) {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateInput.min = localDate;
}

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const value = (id) => {
      const field = document.getElementById(id);
      return field ? field.value.trim() : "";
    };

    // Gunakan newline asli agar WhatsApp menampilkan setiap data di baris terpisah.
    const message = [
      "Halo Admin JASTEM, saya ingin memesan layanan.",
      "",
      "Nama: " + value("name"),
      "WhatsApp pemesan: " + value("phone"),
      "Layanan: " + value("service"),
      "Metode: " + value("mode"),
      "Tanggal: " + value("date"),
      "Jam: " + value("time"),
      "Lokasi: " + (value("location") || "-"),
      "Kebutuhan: " + value("details"),
      "",
      "Mohon konfirmasi harga dan ketersediaannya. Terima kasih."
    ].join("\n");

    const whatsappUrl =
      "https://wa.me/" + ADMIN_WHATSAPP + "?text=" + encodeURIComponent(message);

    // Buka WhatsApp di tab/jendela baru agar halaman pemesanan tidak tertutup.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// Daftarkan service worker dengan versi terbaru.
if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch((error) => console.error("Pendaftaran service worker gagal:", error));
  });
}
