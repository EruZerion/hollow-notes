#!/usr/bin/env node
'use strict';

/**
 * Hitung nilai efektif disc Zenless Zone Zero dari substat.
 * Pemakaian: node scripts/disc_value.js
 */

const SUBSTAT_BOBOT = {
  'crit_rate': 1.0,
  'crit_dmg': 0.6,
  'atk_pct': 1.0,
  'pen_ratio': 0.9,
  'anomaly_proficiency': 0.7,
  'energy_regen': 0.5,
};

function nilaiEfektif(substat) {
  return Object.entries(substat).reduce((total, [nama, angka]) => {
    const bobot = SUBSTAT_BOBOT[nama] ?? 0;
    return total + angka * bobot;
  }, 0);
}

function bandingkan(daftar) {
  return [...daftar].sort((a, b) => nilaiEfektif(b.substat) - nilaiEfektif(a.substat));
}

const contoh = [
  { nama: 'Disc A', substat: { crit_rate: 6, crit_dmg: 12, atk_pct: 6 } },
  { nama: 'Disc B', substat: { crit_dmg: 20, pen_ratio: 9 } },
  { nama: 'Disc C', substat: { anomaly_proficiency: 18, energy_regen: 6 } },
];

for (const disc of bandingkan(contoh)) {
  console.log(`${disc.nama.padEnd(8)} nilai = ${nilaiEfektif(disc.substat).toFixed(2)}`);
}

module.exports = { nilaiEfektif, bandingkan };
