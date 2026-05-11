// ── Auth Guard ──
var userStr = sessionStorage.getItem('userSitta');
if (!userStr) { window.location.href = 'index.html'; }
var user = JSON.parse(userStr);

// ── Greeting berdasarkan jam ──
var jam = new Date().getHours();
var sapaan = jam < 11 ? 'Selamat Pagi' : jam < 15 ? 'Selamat Siang' : jam < 18 ? 'Selamat Sore' : 'Selamat Malam';
document.getElementById('greeting').textContent = sapaan + ', ' + user.nama + '!';

// ── Info user di sidebar ──
var infoEl = document.getElementById('userInfo');
if (infoEl) {
  infoEl.innerHTML = '<strong>' + user.nama + '</strong>' + user.role + ' – ' + user.lokasi;
}

// ── Logout ──
function logout() {
  if (confirm('Yakin ingin keluar?')) {
    sessionStorage.removeItem('userSitta');
    window.location.href = 'index.html';
  }
}

// ── Tracking Pengiriman ──
function cariTracking() {
  var no    = document.getElementById('nomorDO').value.trim();
  var kotak = document.getElementById('hasilTracking');

  if (!no) {
    kotak.innerHTML = '<div class="alert alert-error" style="display:block;">Masukkan nomor DO terlebih dahulu.</div>';
    return;
  }

  var data = dataTracking[no];
  if (!data) {
    kotak.innerHTML = '<div class="alert alert-error" style="display:block;">Nomor DO <strong>' + no + '</strong> tidak ditemukan.</div>';
    return;
  }

  // Status badge
  var badgeCls = data.status === 'Terkirim' ? 'badge-success' : 'badge-warning';

  // Meta info
  var metaHtml = '<div class="tracking-meta">' +
    buatMeta('Nama',       data.nama) +
    buatMeta('Ekspedisi',  data.ekspedisi) +
    buatMeta('Tgl Kirim',  data.tanggalKirim) +
    buatMeta('Paket',      data.paket) +
    buatMeta('Total',      data.total) +
    '</div>';

  // Timeline (urutan terbalik = terbaru dulu)
  var tlHtml = '<div class="timeline"><h4>Perjalanan Paket</h4>';
  var balik  = data.perjalanan.slice().reverse();
  balik.forEach(function(p) {
    tlHtml +=
      '<div class="tl-item">' +
        '<div class="tl-dot"></div>' +
        '<div><div class="tl-time">' + p.waktu + '</div>' +
        '<div class="tl-desc">' + p.keterangan + '</div></div>' +
      '</div>';
  });
  tlHtml += '</div>';

  kotak.innerHTML =
    '<div class="tracking-result">' +
      '<div class="tracking-header">' +
        '<h3>' + data.nama + ' &nbsp;<span class="badge ' + badgeCls + '">' + data.status + '</span></h3>' +
        '<p>DO #' + data.nomorDO + '</p>' +
      '</div>' +
      metaHtml + tlHtml +
    '</div>';
}

function buatMeta(label, nilai) {
  return '<div class="meta-item"><div class="lbl">' + label + '</div><div class="val">' + nilai + '</div></div>';
}

// Enter key di input DO
var inputDO = document.getElementById('nomorDO');
if (inputDO) {
  inputDO.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') cariTracking();
  });
}
