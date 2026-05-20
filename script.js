document.getElementById('form-les').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah halaman web refresh saat form dikirim

    // 1. Ambil data yang diisi oleh pengguna di website
    const namaOrtu = document.getElementById('namaOrangTua').value;
    const namaAnak = document.getElementById('namaAnak').value;
    const kelas = document.getElementById('kelasAnak').value;
    const catatan = document.getElementById('pesanTambahan').value;

    // 2. ATUR NOMOR WHATSAPP ISTRI KAMU DI SINI (Ganti angka di bawah)
    const nomorWA = "6281374728699"; 

    // 3. Susun teks pesan otomatisnya
    let teksPesan = `Halo Kak, saya ingin mendaftarkan anak saya untuk les privat.%0A%0A`;
    teksPesan += `*Nama Orang Tua:* ${namaOrtu}%0A`;
    teksPesan += `*Nama Anak:* ${namaAnak}%0A`;
    teksPesan += `*Kelas:* ${kelas}%0A`;
    if(catatan) {
        teksPesan += `*Catatan:* ${catatan}%0A`;
    }

    // 4. Buka tab baru langsung ke WhatsApp dengan teks yang sudah jadi
    const urlWhatsApp = `https://wa.me/${nomorWA}?text=${teksPesan}`;
    window.open(urlWhatsApp, '_blank');
});