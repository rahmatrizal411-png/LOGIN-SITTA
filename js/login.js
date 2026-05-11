// ── Referensi elemen ──
var form     = document.getElementById('loginForm');
var alertEl  = document.getElementById('alertLogin');

// ── Submit login ──
form.addEventListener('submit', function(e) {
  e.preventDefault();
  var email    = document.getElementById('email').value.trim();
  var password = document.getElementById('password').value;

  if (!email || !password) {
    tampilAlert('error', 'Email dan password wajib diisi.');
    return;
  }

  var user = dataPengguna.find(function(u) {
    return u.email === email && u.password === password;
  });

  if (user) {
    sessionStorage.setItem('userSitta', JSON.stringify(user));
    tampilAlert('success', 'Login berhasil! Mengalihkan ke dashboard...');
    setTimeout(function() { window.location.href = 'dashboard.html'; }, 900);
  } else {
    tampilAlert('error', 'Email atau password yang Anda masukkan salah.');
    document.getElementById('password').value = '';
  }
});

function tampilAlert(tipe, pesan) {
  alertEl.className = 'alert alert-' + tipe;
  alertEl.textContent = pesan;
  alertEl.style.display = 'block';
}

// ── Modal Lupa Password ──
function bukaLupa() {
  document.getElementById('alertModal').style.display = 'none';
  document.getElementById('emailReset').value = '';
  document.getElementById('modalLupa').classList.add('show');
}
function tutupLupa() { document.getElementById('modalLupa').classList.remove('show'); }

function kirimReset() {
  var email = document.getElementById('emailReset').value.trim();
  var alrt  = document.getElementById('alertModal');
  if (!email) {
    alrt.className = 'alert alert-error';
    alrt.textContent = 'Masukkan email terlebih dahulu.';
    alrt.style.display = 'block';
    return;
  }
  var ada = dataPengguna.find(function(u) { return u.email === email; });
  alrt.style.display = 'block';
  if (ada) {
    alrt.className = 'alert alert-success';
    alrt.textContent = 'Link reset dikirim ke ' + email + '.';
  } else {
    alrt.className = 'alert alert-error';
    alrt.textContent = 'Email tidak terdaftar dalam sistem.';
  }
}

// ── Modal Daftar ──
function bukaDaftar() {
  document.getElementById('alertDaftar').style.display = 'none';
  ['dNama','dEmail','dPass','dPass2','dRole'].forEach(function(id) {
    document.getElementById(id).value = '';
  });
  document.getElementById('modalDaftar').classList.add('show');
}
function tutupDaftar() { document.getElementById('modalDaftar').classList.remove('show'); }

function daftarAkun() {
  var nama  = document.getElementById('dNama').value.trim();
  var email = document.getElementById('dEmail').value.trim();
  var pass  = document.getElementById('dPass').value;
  var pass2 = document.getElementById('dPass2').value;
  var role  = document.getElementById('dRole').value;
  var alrt  = document.getElementById('alertDaftar');

  alrt.style.display = 'block';
  if (!nama || !email || !pass || !pass2 || !role) {
    alrt.className = 'alert alert-error'; alrt.textContent = 'Semua field wajib diisi.'; return;
  }
  if (pass.length < 6) {
    alrt.className = 'alert alert-error'; alrt.textContent = 'Password minimal 6 karakter.'; return;
  }
  if (pass !== pass2) {
    alrt.className = 'alert alert-error'; alrt.textContent = 'Konfirmasi password tidak cocok.'; return;
  }
  if (dataPengguna.find(function(u) { return u.email === email; })) {
    alrt.className = 'alert alert-error'; alrt.textContent = 'Email sudah terdaftar.'; return;
  }
  dataPengguna.push({ id: dataPengguna.length + 1, nama: nama, email: email, password: pass, role: role, lokasi: '-' });
  alrt.className = 'alert alert-success';
  alrt.textContent = 'Akun berhasil dibuat! Silakan login.';
  setTimeout(tutupDaftar, 1500);
}

// Tutup modal klik di luar
document.querySelectorAll('.modal-bg').forEach(function(el) {
  el.addEventListener('click', function(e) {
    if (e.target === el) el.classList.remove('show');
  });
});
