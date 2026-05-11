function renderTabel() {
  var container = document.getElementById('containerBahanAjar');
  container.innerHTML = '';

  var html = '<table>' +
    '<thead><tr>' +
      '<th>#</th><th>Foto</th><th>Kode Lokasi</th><th>Kode Barang</th>' +
      '<th>Nama Bahan Ajar</th><th>Jenis</th><th>Edisi</th>' +
      '<th>Stok</th><th>Status</th>' +
    '</tr></thead><tbody>';

  dataBahanAjar.forEach(function(b, i) {
    var cls  = b.stok > 300 ? 'badge-success' : b.stok > 150 ? 'badge-warning' : 'badge-danger';
    var teks = b.stok > 300 ? 'Aman'          : b.stok > 150 ? 'Terbatas'      : 'Kritis';

    // Jika tidak ada foto (misal data baru yang ditambah manual), tampilkan placeholder
    var fotoHtml = b.foto
      ? '<img src="' + b.foto + '" alt="' + b.namaBarang + '" style="width:55px;height:70px;object-fit:cover;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.2);">'
      : '<span style="font-size:11px;color:#aaa;">Tidak ada</span>';

    html +=
      '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td style="text-align:center;">' + fotoHtml + '</td>' +
        '<td>' + b.kodeLokasi  + '</td>' +
        '<td>' + b.kodeBarang  + '</td>' +
        '<td>' + b.namaBarang  + '</td>' +
        '<td>' + b.jenisBarang + '</td>' +
        '<td>' + b.edisi       + '</td>' +
        '<td>' + b.stok        + '</td>' +
        '<td><span class="badge ' + cls + '">' + teks + '</span></td>' +
      '</tr>';
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

// ── Tambah data baru (DOM Manipulation) ──
function tambahData() {
  var kode  = document.getElementById('kodeBarang').value.trim();
  var nama  = document.getElementById('namaBarang').value.trim();
  var stok  = parseInt(document.getElementById('stokBarang').value);
  var alrt  = document.getElementById('alertTambah');

  alrt.style.display = 'block';

  if (!kode || !nama || isNaN(stok)) {
    alrt.className = 'alert alert-error';
    alrt.textContent = 'Kode, nama, dan stok wajib diisi.';
    return;
  }
  if (stok < 0) {
    alrt.className = 'alert alert-error';
    alrt.textContent = 'Stok tidak boleh negatif.';
    return;
  }

  dataBahanAjar.push({
    kodeLokasi: '-', kodeBarang: kode, namaBarang: nama,
    jenisBarang: 'BMP', edisi: '-', stok: stok
  });

  // Reset input
  document.getElementById('kodeBarang').value = '';
  document.getElementById('namaBarang').value = '';
  document.getElementById('stokBarang').value = '';

  alrt.className = 'alert alert-success';
  alrt.textContent = 'Bahan ajar "' + nama + '" berhasil ditambahkan!';

  renderTabel(); // DOM diperbarui tanpa reload
  setTimeout(function() { alrt.style.display = 'none'; }, 2000);
}

// Jalankan saat halaman dibuka
renderTabel();

// ── Info user sidebar ──
var infoEl = document.getElementById('userInfo');
if (infoEl && userStr) {
  var u = JSON.parse(userStr);
  infoEl.innerHTML = '<strong>' + u.nama + '</strong>' + u.role + ' – ' + u.lokasi;
}
function logout() {
  if (confirm('Yakin keluar?')) { sessionStorage.removeItem('userSitta'); window.location.href = 'index.html'; }
}
