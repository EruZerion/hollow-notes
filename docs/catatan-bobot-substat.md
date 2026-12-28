# Catatan Bobot Substat (`scripts/disc_value.js`)

## Penjelasan

`scripts/disc_value.js` menghitung *nilai efektif* sebuah disc dengan mengalikan
tiap substat dengan bobotnya, lalu menjumlahkannya. Bobot disimpan di objek
`SUBSTAT_BOBOT` di dalam skrip, jadi tabel di bawah adalah salinan langsung dari
kode — bukan angka karangan.

Rumusnya sederhana:

```text
nilaiEfektif(disc) = Σ (angka substat × bobot substat)
```

Disc diurutkan menurun berdasarkan nilai tersebut (`bandingkan()`), sehingga
disc dengan nilai tertinggi muncul lebih dulu.

## Tabel Bobot

| Substat (`nama` di kode) | Bobot | Catatan |
|---|---:|---|
| `crit_rate` | 1.0 | Bobot tertinggi bersama `atk_pct` |
| `atk_pct` | 1.0 | |
| `pen_ratio` | 0.9 | |
| `anomaly_proficiency` | 0.7 | |
| `crit_dmg` | 0.6 | |
| `energy_regen` | 0.5 | Bobot terendah |
| *(nama lain)* | 0 | `?? 0` — substat tak dikenal tidak menambah nilai |

## Contoh Perhitungan

Data contoh bawaan skrip (`contoh` di akhir file):

| Disc | Substat | Perhitungan | Nilai |
|---|---|---|---:|
| Disc A | crit_rate 6, crit_dmg 12, atk_pct 6 | 6×1.0 + 12×0.6 + 6×1.0 | 19.20 |
| Disc B | crit_dmg 20, pen_ratio 9 | 20×0.6 + 9×0.9 | 20.10 |
| Disc C | anomaly_proficiency 18, energy_regen 6 | 18×0.7 + 6×0.5 | 15.60 |

Urutan keluaran (tertinggi ke terendah): **B → A → C**.

Menjalankan:

```bash
node scripts/disc_value.js
```

Output:

```text
Disc B   nilai = 20.10
Disc A   nilai = 19.20
Disc C   nilai = 15.60
```

Memakai fungsi dari skrip lain:

```js
const { nilaiEfektif, bandingkan } = require('./scripts/disc_value.js');

const disc = { nama: 'Disc X', substat: { crit_rate: 8, pen_ratio: 4 } };
console.log(nilaiEfektif(disc.substat)); // 8×1.0 + 4×0.9 = 11.6
console.log(bandingkan([disc])[0].nama); // Disc X
```

## Checklist

- [ ] Substat yang dipakai ada di `SUBSTAT_BOBOT` (kalau tidak, bobotnya 0)
- [ ] Nama substat ditulis persis seperti kunci di kode (`atk_pct`, bukan `ATK%`)
- [ ] Angka substat diisi sebagai angka, bukan string
- [ ] Hasil sudah dicek ulang: `node scripts/disc_value.js`
- [ ] Kalau bobot diubah di kode, tabel di catatan ini ikut diperbarui
