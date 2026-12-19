# Catatan: Integritas Data

## Penjelasan
Hollow-Notes menyimpan catatan musik dan jadwal latihan dalam berkas terstruktur. Integritas data berarti setiap entri harus valid, tidak terduplikasi, dan cocok dengan skema yang ditetapkan. Verifikasi berkala mencegah rusaknya berkas saat sinkronisasi antar perangkat.

## Tabel Verifikasi Integritas

| Verifikasi | Metode | Siklus | Status |
|---|---|---|---|
| Skema entri | Validasi JSON | Setiap import | Aktif |
| Duplikasi ID | Hash ulang | Mingguan | Aktif |
| Checksum berkas | SHA-256 | Harian | Aktif |

## Contoh Kode

```python
import hashlib

def verifikasi_checksum(path):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()

print(verifikasi_checksum("data/notes.json"))
```

## Checklist
- [ ] Semua entri memiliki ID unik
- [ ] Berkas utama memiliki checksum tercatat
- [ ] Validasi skema lolos tanpa error
