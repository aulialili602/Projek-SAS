document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let telp = document.getElementById("telp").value.trim();
    let layanan = document.querySelector("input[name='layanan']:checked");
    let tanggal = document.getElementById("tanggal").value;
    let jumlah = document.getElementById("jumlah").value;
    let metode = document.querySelectorAll("input[name='bayar']:checked");

    // Validasi Nama
    if (nama === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }

    // Validasi Nomor Telepon
    if (!/^[0-9]{10,}$/.test(telp)) {
        alert("Nomor telepon harus angka dan minimal 10 digit!");
        return;
    }

    // Validasi Jenis Layanan
    if (!layanan) {
        alert("Pilih salah satu jenis layanan!");
        return;
    }

    // Validasi Tanggal (tidak boleh masa lalu)
    let today = new Date().toISOString().split("T")[0];
    if (tanggal < today) {
        alert("Tanggal pemesanan tidak boleh di masa lalu!");
        return;
    }

    // Validasi Jumlah
    if (jumlah < 1 || jumlah > 10) {
        alert("Jumlah tiket harus antara 1 - 10!");
        return;
    }

    // Validasi Metode Pembayaran
    if (metode.length < 1) {
        alert("Pilih minimal 1 metode pembayaran!");
        return;
    }

    alert("Pemesanan berhasil dikirim!");
    this.reset();
});
