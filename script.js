function kirimWA() {
    // Ambil data dari input
    const nama = document.getElementById('nama').value;
    const kendaraan = document.getElementById('kendaraan').value;
    const plat = document.getElementById('plat').value;
    const keluhan = document.getElementById('keluhan').value;

    // Validasi sederhana
    if (nama === "" || kendaraan === "" || plat === "" || keluhan === "") {
        alert("Mohon lengkapi semua kolom!");
        return;
    }

    // Nomor WA (gunakan format internasional tanpa tanda + atau spasi)
    const nomorWA = "6283891897856";

    // Format pesan
    const pesan = `Halo Bengkel Sekawan Motor, saya ingin order perbaikan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Kendaraan:* ${kendaraan}%0A` +
                  `*Plat Nomor:* ${plat}%0A` +
                  `*Keluhan:* ${keluhan}`;

    // Link WhatsApp API
    const url = `https://wa.me/${nomorWA}?text=${pesan}`;

    // Buka di tab baru
    window.open(url, '_blank');
}

// Cek jika kita berada di halaman daftar.html
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah reload halaman

        const fullname = document.getElementById('fullname').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Ambil data user yang sudah ada atau buat array kosong
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // Cek apakah username sudah terpakai
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            alert("Username sudah terdaftar! Gunakan username lain.");
            return;
        }

        // Simpan user baru
        users.push({ fullname, username, password });
        localStorage.setItem('users', JSON.stringify(users));

        alert("Pendaftaran berhasil! Silakan login.");
        window.location.href = 'index.html'; // Pindah ke halaman login
    });
}

// Cek jika kita berada di halaman index.html (Login)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;

        // Ambil data users dari localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Cari user yang cocok
        const validUser = users.find(user => 
            user.username === usernameInput && user.password === passwordInput
        );

        if (validUser) {
            // Simpan status login sementara agar tahu siapa yang masuk
            localStorage.setItem('currentUser', JSON.stringify(validUser));
            
            alert("Login Berhasil! Selamat datang, " + validUser.fullname);
            window.location.href = 'home.html';
        } else {
            alert("Username atau Password salah!");
        }
    });
}

// Fungsi logout untuk navigasi
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}