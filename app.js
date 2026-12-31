// GANTI nomor di bawah dengan nomor WhatsApp admin JASTEM.
// Format: kode negara + nomor, tanpa tanda +, spasi, atau angka 0 di depan.
// Contoh format Indonesia: 62812xxxxxxx
const ADMIN_WHATSAPP = "GANTI_DENGAN_NOMOR_ADMIN";

document.getElementById("year").textContent = new Date().getFullYear();
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
dateInput.min = localToday;

document.getElementById("bookingForm").addEventListener("submit", function(event){
  event.preventDefault();
  if (ADMIN_WHATSAPP === "GANTI_DENGAN_NOMOR_ADMIN") {
    alert("Nomor WhatsApp admin belum diatur. Buka file app.js lalu ganti ADMIN_WHATSAPP.");
    return;
  }
  const val = id => document.getElementById(id).value.trim();
  const message = [
    "Halo Admin JASTEM, saya ingin memesan layanan.",
    "",
    "Nama: " + val("name"),
    "WhatsApp pemesan: " + val("phone"),
    "Layanan: " + val("service"),
    "Metode: " + val("mode"),
    "Tanggal: " + val("date"),
    "Jam: " + val("time"),
    "Lokasi: " + (val("location") || "-"),
    "Kebutuhan: " + val("details"),
    "",
    "Mohon konfirmasi harga dan ketersediaannya. Terima kasih."
  ].join("\\n");
  window.location.href = "https://wa.me/" + ADMIN_WHATSAPP + "?text=" + encodeURIComponent(message);
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));
}
