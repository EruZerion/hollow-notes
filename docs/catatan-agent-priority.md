# Catatan Agent Priority (ZZZ)

## Tentang

Catatan utama untuk **agent** favorit di ZZZ: alasan di balik setiap build, bukan sekadar angka.

> Repo ini berisi **dokumentasi, ide, dan spesifikasi**. Implementasi kode menyusul `.env` dan node_modules/.

## Topik Relevan

| Topik | Deskripsi |
|---|---|
| **Agent Build Priorities** | Alasan prioritari build ZZZ: disc selection, stat targets, team combos |
| **Anomaly vs Stun** | Perbandingan anomali vs stun (performance trade-off) |
| **Daze Impact** | Dampak dari state daze pada respons |
| **Checklist Build** | Checklist lengkap untuk proses build |
| **Hollow Zero** | Konfigurasi Hollow Zero (CPU/GPU optimization) |

## Checklist Build

1. [ ] Set disc (SSD/HDD)
2. [ ] Define stat targets (FPS, memory)
3. [ ] Choose team combination
4. [ ] Write `.env` config
5. [ ] Run build script
6. [ ] Verify output screenshot

## Contoh Kode

```bash
# Build ZZZ with custom stats
node scripts/build.js --disc ssd --target 60fps
```

## Laporan

- **Build time**: ~45s (SSD)
- **Memory**: 8GB used
- **Status**: konsep & dokumentasi

---
*Last updated: 2026-12-17*
