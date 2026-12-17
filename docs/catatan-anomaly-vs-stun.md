# Catatan Anomaly vs Stun (ZZZ)

## Ringkasan

Di Zenless Zone Zero, **Anomaly** dan **Stun** adalah dua mekanik *crowd control* yang berbeda:

- **Anomaly**: efek status (Burn, Shock, Corruption, Assault, Ice/Freeze) yang menumpuk dan memicu *Disorder* saat threshold tercapai. Damage burst dari Disorder.
- **Stun**: langsung *hentikan* aksi musuh, buka window DPS. Dibangun dari *Daze* (accumulation dari serangan).

## Perbandingan Cepat

| Aspek | Anomaly (Disorder) | Stun (Daze) |
|-------|---------------------|-------------|
| Sumber | Elemen agent (Fire/Electric/Physical/Ice/Ether) | Semua serangan (khususnya Impact/Attack) |
| Akumulasi | Anomaly Buildup per elemen | Daze meter (putih di HP bar) |
| Trigger | Threshold Anomaly → Disorder | Daze penuh → Stun |
| Efek utama | Burst damage elemen + debuff | Hentikan gerakan musuh sepenuhnya |
| Window DPS | Saat Disorder trigger (singkat) | Selama Stun aktif (lebih lama) |
| Team archetype | Anomaly team (Ellen, Grace, Zhu Yuan, Qingyi) | Stun team (Lycaon, Koleda, Anton, Soldier 11) |

## Contoh Build Anomaly (Ellen - Ice)

```text
Agent: Ellen Joe
Role: Main DPS Anomaly (Ice)
W-Engine: Deep Sea Visitor (S) / The Rift (A)
Disc 4-set: Polar Metal 4 (Ice DMG + Anomaly Proficiency)
Disc 2-set: Hormone Punk 2 (Anomaly Mastery)
Substat prioritas: Anomaly Mastery > CRIT Rate/DMG > ATK% > Energy Regen
Rotation: Special → Dodge → EX Special → Chain Attack (Disorder)
```

## Contoh Build Stun (Lycaon - Ice Support)

```text
Agent: Lycaon
Role: Sub DPS / Stun Enabler (Ice)
W-Engine: Weeping Bedford (S) / Rainforest Gourmet (A)
Disc 4-set: Woodpecker Electro 4 (ATK% + Daze bonus) atau Swing Jazz 4
Substat prioritas: Daze > CRIT Rate > ATK% > Energy Regen
Kunci: Skill → Hold Basic → Ultimate (Daze besar) → Switch ke Main DPS saat Stun
```

## Checklist Pilih Arkejen Tim

- [ ] Tentukan win condition: **burst Disorder** (Anomaly) atau **window Stun lama** (Daze)
- [ ] Pilih Main DPS yang mendukung win condition (Anomaly: Ellen/Grace/Zhu Yuan/Qingyi; Stun: Soldier 11/Koleda/Anton)
- [ ] Pilih Support yang mempercepat buildup (Anomaly: Lucy/Soukaku; Stun: Lycaon/Rina)
- [ ] Pilih third slot untuk utility/sustain (Shield/Heal/Defense Down)
- [ ] Uji di *Hollow Zero* / *Shiyu Defense* catat waktu kill dan konsistensi
