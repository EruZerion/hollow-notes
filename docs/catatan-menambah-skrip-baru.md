# Catatan: Menambah Skrip Baru di `scripts/`

Repo ini menyimpan skrip bantu kecil di folder `scripts/`. Saat ini hanya ada `scripts/disc_value.js`, tetapi pola di dalamnya layak diikuti agar skrip berikutnya konsisten dan mudah dipakai ulang.

Tidak ada `package.json` dan tidak ada dependensi eksternal - cukup Node.js yang terpasang.

## Struktur `scripts/disc_value.js`

| Bagian | Isi | Alasan |
|---|---|---|
| Baris 1 | `#!/usr/bin/env node` | Bisa dijalankan langsung di lingkungan Unix |
| Baris 2 | `'use strict';` | Menangkap kesalahan seperti variabel tanpa deklarasi |
| Komentar JSDoc | Tujuan skrip dan contoh pemakaian | Pengguna tahu cara menjalankannya tanpa membuka kode |
| Konstanta modul | `SUBSTAT_BOBOT` | Data konfigurasi dipisah dari logika |
| Fungsi murni | `nilaiEfektif`, `bandingkan` | Mudah diuji dan dipakai ulang |
| Data contoh + loop | `const contoh = [...]` dan `for` | Output langsung terlihat saat `node scripts/disc_value.js` |
| `module.exports` | `{ nilaiEfektif, bandingkan }` | Bisa diimpor sebagai modul lain |

## Kerangka skrip baru

```js
#!/usr/bin/env node
'use strict';

/**
 * Satu kalimat tujuan skrip.
 * Pemakaian: node scripts/nama_skrip.js
 */

const KONFIGURASI = {
  // data tetap di sini, bukan tersebar di dalam fungsi
};

function hitung(input) {
  return input;
}

function urutkan(daftar) {
  // comparator harus mengembalikan angka; jangan sampai NaN
  return [...daftar].sort((a, b) => hitung(b) - hitung(a));
}

const contoh = [{ nama: 'Contoh', nilai: 1 }];

for (const item of urutkan(contoh)) {
  console.log(`${item.nama.padEnd(8)} hasil = ${hitung(item)}`);
}

module.exports = { hitung, urutkan };
```

## Kebiasaan yang perlu dijaga

- **Fungsi tanpa efek samping.** Cetak hasil hanya di bagian contoh di bawah file, bukan di dalam fungsi yang diekspor.
- **Comparator harus mengembalikan angka.** Bila `hitung()` mengembalikan objek, `hitung(b) - hitung(a)` menjadi `NaN` dan urutan daftar tidak berubah sama sekali.
- **Salin daftar sebelum mengurutkan.** `[...daftar].sort(...)` tidak mengubah array pemanggil; `daftar.sort(...)` mengubahnya.
- **Nilai yang tidak dikenal tidak boleh membuat skrip crash.** `disc_value.js` memakai `SUBSTAT_BOBOT[nama] ?? 0`, sehingga substat asing dihitung nol.
- **Kunci data huruf kecil dengan `_`.** Lihat [catatan disc value](catatan-disc-value.md) untuk daftar bobot yang sudah ada.

`module.exports` di akhir file berarti meng-`require` skrip juga menjalankan loop contoh dan mencetak ke konsol. Bila skrip baru cukup rumit, bungkus loop contoh dengan pemeriksaan berikut - penjaga ini membuat loop hanya berjalan saat file dieksekusi langsung (`node scripts/<nama>.js`), bukan saat diimpor:

```js
if (require.main === module) {
  for (const item of urutkan(contoh)) {
    console.log(item.nama);
  }
}
```

## Checklist

- [ ] Nama file memakai huruf kecil dan `_`, misalnya `team_score.js`
- [ ] Ada komentar JSDoc berisi tujuan dan baris `Pemakaian: node scripts/<nama>.js`
- [ ] Data konfigurasi diletakkan di konstanta, bukan di dalam fungsi
- [ ] Fungsi yang diekspor tidak mencetak apa pun ke konsol
- [ ] `node scripts/<nama>.js` dijalankan dan outputnya diperiksa sebelum commit
- [ ] Tabel/konsep baru didokumentasikan di `docs/` (lihat standar [CONTRIBUTING.md](../CONTRIBUTING.md))
- [ ] Tidak ada token, `.env`, atau data pribadi yang ikut ter-commit
