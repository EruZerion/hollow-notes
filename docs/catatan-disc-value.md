# Catatan: Cara Kerja `scripts/disc_value.js`

## Penjelasan

`scripts/disc_value.js` menghitung **nilai efektif** sebuah disc Zenless Zone Zero dari substat-nya, lalu mengurutkan daftar disc dari nilai tertinggi. Tujuannya membandingkan dua disc secara cepat tanpa menghitung manual.

Rumusnya sederhana: setiap substat dikalikan bobotnya, lalu dijumlahkan.

```text
nilai = Σ (angka substat × bobot substat)
```

Substat yang tidak dikenal bobotnya otomatis bernilai **0** (`?? 0`), jadi tidak error tetapi juga tidak menambah nilai.

## Tabel Bobot

| Substat | Kunci di kode | Bobot |
|---|---|---|
| CRIT Rate | `crit_rate` | 1.0 |
| CRIT DMG | `crit_dmg` | 0.6 |
| ATK% | `atk_pct` | 1.0 |
| PEN Ratio | `pen_ratio` | 0.9 |
| Anomaly Proficiency | `anomaly_proficiency` | 0.7 |
| Energy Regen | `energy_regen` | 0.5 |

Bobot mencerminkan seberapa besar satu poin substat itu dihargai dibanding yang lain. CRIT Rate dan ATK% diberi bobot penuh, sedangkan Energy Regen paling kecil.

## Contoh Perhitungan

Disc A memiliki `crit_rate: 6`, `crit_dmg: 12`, `atk_pct: 6`:

```text
6 × 1.0 + 12 × 0.6 + 6 × 1.0 = 19.20
```

## Contoh Output

Menjalankan `node scripts/disc_value.js` dengan data contoh di dalam file:

```text
Disc B   nilai = 20.10
Disc A   nilai = 19.20
Disc C   nilai = 15.60
```

Disc B menang walau hanya punya dua substat, karena CRIT DMG 20 dan PEN Ratio 9 dikombinasikan bobotnya.

## Pakai di Kode Lain

File ini mengekspor dua fungsi:

```js
const { nilaiEfektif, bandingkan } = require('./scripts/disc_value.js');

const disc = [{ nama: 'Disc X', substat: { crit_rate: 4, atk_pct: 8 } }];
console.log(nilaiEfektif(disc[0].substat)); // 12
console.log(bandingkan(disc).map(d => d.nama));
```

> Catatan: saat di-`require`, file ini juga menjalankan loop contoh di bagian bawah dan mencetak tiga baris `Disc ... nilai = ...`. Itu tidak memengaruhi fungsi yang dipanggil, tetapi perlu diketahui bila output program diparse.

## Menambah Substat Baru

1. Buka `scripts/disc_value.js`.
2. Tambahkan entri ke objek `SUBSTAT_BOBOT`, misalnya `'impact': 0.8`.
3. Substat baru langsung ikut dihitung tanpa mengubah fungsi lain.

## Checklist

- [ ] Nama kunci substat sama persis dengan di `SUBSTAT_BOBOT` (huruf kecil, pakai `_`)
- [ ] Bobot baru dicatat juga di tabel dokumen ini
- [ ] Jalankan `node scripts/disc_value.js` dan cek urutan hasilnya masuk akal
- [ ] Bandingkan nilai satu disc secara manual sebelum commit
