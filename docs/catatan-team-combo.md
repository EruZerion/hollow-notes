# Catatan: Kombinasi Tim & Sinergi (ZZZ)

## Tentang

Catatan untuk merakit tim Zenless Zone Zero yang saling melengkapi: kombinasi agent, sinergi antar anggota, dan alasan di balik setiap komposisi. Fokus pada **bagaimana anggota tim saling melengkapi**, bukan sekadar nama-nama karakter kuat.

## Skema Kombinasi Tim

Setiap entri tim terdiri dari:

| Komponen | Peran | Contoh |
|---|---|---|
| Main DPS | Penyerang utama, paling banyak damage | Ellen Joe |
| Sub DPS | Pendukung damage dari samping | Anton Ivanov |
| Support | Buffer/debuffer, heal, shield | Lucy Sun |

## Contoh Tim: Ice Penetrate (Polar Metal)

Elemen: Ice / Physical | SKIN: Ice

| Agent | Peran | Alasan |
|---|---|---|
| Ellen Joe | Main DPS | Ice + Physical penyerang cepat, disoni dengan Polar Metal 4-set |
| Lycaon | Sub DPS | Stun aplikasi + Ice RES shred |
| Soukaku | Support | Energy regeneration + stun batas cepat |

### Alasan Kombinasi

1. **Lycaon memberikan stun** → Ellen Joe bisa melakukan DMG bonus saat musuh stunned.
2. **Soukaku regenerasi energy** → Ellen Joe tidak menunggu ult terlalu lama.
3. **Polar Metal 4-set** → Ellen Joe mendapatkan bonus damage saat menindih status Ice.

## Contoh Kode: Struktur Data Tim

```json
{
  "nama": "Ice Penetrate",
  "elemen": ["Ice", "Physical"],
  "anggota": [
    { "nama": "Ellen Joe", "peran": "main_dps", "disc_set": "Polar Metal 4", "substat_prioritas": ["CRIT DMG", "CRIT Rate", "ATK%"] },
    { "nama": "Lycaon", "peran": "sub_dps", "disc_set": "Polar Metal 4", "substat_prioritas": ["PEN Ratio", "CRIT Rate", "ATK%"] },
    { "nama": "Soukaku", "peran": "support", "disc_set": "Polar Metal 4", "substat_prioritas": ["Energy Regen", "Anomaly Proficiency", "ATK%"] }
  ],
  "sinergi": ["Lycaon stun → Ellen DMG bonus", "Soukaku energi → Ellen ult lebih cepat"]
}
```

## Checklist Kombinasi Tim

- [ ] Setiap tim punya setidaknya satu Main DPS yang jelas
- [ ] Substat prioritas untuk setiap agent sesuai dengan perannya
- [ ] Sinergi antar anggota tercatat (stun, buff, energy, dsb.)
- [ ] Elemen tim tidak bentrok (contoh: tidak memaksa Ice agent memakai Physical disc)
- [ ] Catatan sudah diuji dalam setidaknya satu sesi bermain

## Topik Terkait

| Topik | Deskripsi | File |
|---|---|---|
| Agent Priority | Prioritas build per agent | docs/catatan-agent-priority.md |
| Anomaly vs Stun | Perbandingan anomali vs stun | docs/catatan-anomaly-vs-stun.md |
| Daze Impact | Dampak state daze | docs/catatan-daze-impact.md |
