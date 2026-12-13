// ============================================================
// STRATEGI BIG COMBAT — data base war & kombo serangan.
// Tambah entri baru cukup edit file ini:
//   BASES  -> tab "Base War"   (gambar layout + link base + isi CC)
//   COMBOS -> tab "Kombo Serangan" (resep pasukan + link tutorial)
// ============================================================

// Format entri BASES (isiCC = rekomendasi isian Clan Castle buat bertahan):
// {
//   name: "Base War Anti Bintang 3",
//   th: 19,
//   tags: ["War / CWL", "Anti Darat"],
//   note: "Dipakai M R A — 2x war terakhir cuma kena 1 bintang.",
//   isiCC: "2× Ice Golem + 1× Baby Dragon",   // teks (cadangan)
//   isiCCTroops: [["Ice Golem", 2], ["Baby Dragon", 1]],  // tampil sbg tile ikon
//   img: "assets/base/nama-file.jpg",        // screenshot layout dari game
//   link: "https://link.clashofclans.com/…"  // link base dari dalam game
// },
const BASES = [
  {
    name: "Base War TH19 #1",
    th: 19,
    tags: ["War", "CWL"],
    note: "Base war TH19 dari link layout resmi.",
    isiCC: "2 Ice Golem + 5 Headhunter",
    isiCCTroops: [["Ice Golem", 2], ["Headhunter", 5]],
    img: "assets/bases/base-war-th19-1.jpg",
    link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH19%3AWB%3AAAAAPgAAAAJlheVuHj-gNRIHn2kHm2Cp"
  },
  {
    name: "Base War TH19 #2",
    th: 19,
    tags: ["War", "CWL"],
    note: "Base war TH19 dari link layout resmi.",
    isiCC: "4 Ice Golem",
    isiCCTroops: [["Ice Golem", 4]],
    img: "assets/bases/base-war-th19-2.jpg",
    link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH19%3AWB%3AAAAAMQAAAAKaTqi66Qcjx9__XCxO5Vzv"
  },
  {
    name: "Base TH18 #1",
    th: 18,
    tags: ["War", "CWL"],
    note: "Layout Home Village TH18 dari link resmi — bisa disalin ke slot base war di editor layout.",
    isiCC: "2 Ice Golem + 2 Witch",
    isiCCTroops: [["Ice Golem", 2], ["Witch", 2]],
    img: "assets/bases/base-th18-1.jpg",
    link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AHV%3AAAAAPAAAAAJo_Ccq4K5L2TnjpxU4fSZP"
  },
  {
    name: "Base War TH19 #3",
    th: 19,
    tags: ["War", "CWL"],
    note: "Base war TH19 dari link layout resmi.",
    isiCC: "1 Witch + 5 Headhunter + 1 Furnace",
    isiCCTroops: [["Witch", 1], ["Headhunter", 5], ["Furnace", 1]],
    img: "",
    link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH19%3AWB%3AAAAAUQAAAAIJtw0PKdTa9JyDh1YRX5y0"
  }
];

// Format entri COMBOS:
// {
//   name, th, diff ("Mudah"|"Sedang"|"Sulit"),
//   troops: [[nama, jumlah], ...], spells: [[nama, jumlah], ...],
//   cc: "CC: … · Mesin: …",                       // teks ringkas (cadangan)
//   ccTroops: [[nama, jumlah], ...],              // isi CC tampil sbg tile ikon
//   ccSpells: [[nama, jumlah], ...], ccSiege: "nama mesin",
//   note: "cara main singkat",
//   tutorial: "https://www.youtube.com/watch?v=…", tutorialTitle: "judul video",
//   link: ""   // link kombo (CopyArmy) dari game — kosongkan kalau belum ada
// }
const COMBOS = [
  {
    name: "DragLoon Spam", th: 19, diff: "Mudah",
    troops: [["Naga", 8], ["Dragon Rider", 5], ["Rocket Balloon", 5], ["Inferno Dragon", 1], ["Baby Dragon", 1], ["Archer", 2]],
    spells: [["Ice Block", 3], ["Revive", 2], ["Rage", 1], ["Overgrowth", 1]],
    cc: "CC: 1 Inferno Dragon + 1 Ice Hound · Spell: 2× Totem + 1 Freeze + 1 Poison · Mesin: Sky Wagon + Troop Launcher",
    ccTroops: [["Inferno Dragon", 1], ["Ice Hound", 1]], ccSpells: [["Totem", 2], ["Freeze", 1], ["Poison", 1]], ccSiege: "Sky Wagon + Troop Launcher",
    note: "Sebar Naga + Dragon Rider satu garis, Rocket Balloon ngikut di belakangnya. Ice Block buat ngelindungin rombongan pas masuk inti, Revive disimpen buat yang tumbang. Link-nya nyediain 3 pilihan mesin (Sky Wagon, Troop Launcher, Siege Barracks) — pilih pas mau nyerang.",
    tutorial: "https://www.youtube.com/watch?v=flo_bhhSNUY",
    tutorialTitle: "Th19 Dragon Attack Strategy — ASHGAMING COC",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_39-6p17e49_43-2m1p16e4_34-7p4e52_60i1x63-1x76-1x188-1x135d1x5-2x120-1x9u2x1-1x23-1x63-8x8-5x65-5x57-1x188-1x135-1x75s3x109-1x2-1x70-2x98"
  },
  {
    name: "Root Rider Smash", th: 19, diff: "Sedang",
    troops: [["Root Rider", 4], ["Healer", 5], ["Ruin Witch", 3], ["Ice Golem", 2], ["Apprentice Warden", 1], ["Super Barbarian", 5], ["Balon", 3], ["Wall Breaker", 2], ["Super Wall Breaker", 1], ["Headhunter", 2], ["Archer", 6], ["Minion", 2]],
    spells: [["Invisibility", 2], ["Earthquake", 3], ["Totem", 2], ["Rage", 1], ["Revive", 1]],
    cc: "CC: 1 Super Yeti + 1 Super Valkyrie · Spell: 1 Overgrowth + 1 Recall · Mesin: Sky Wagon",
    ccTroops: [["Super Yeti", 1], ["Super Valkyrie", 1]], ccSpells: [["Overgrowth", 1], ["Recall", 1]], ccSiege: "Sky Wagon",
    note: "Dibuka pakai Queen Charge + charge Dragon Duke (Rocket Backpack), lalu Root Rider masuk bareng Healer & Ruin Witch. Invisibility buat jaga rombongan pas dorong ke inti, Earthquake buat ngebuka tembok. Link-nya nyediain 3 pilihan mesin (Siege Barracks, Troop Launcher, Sky Wagon).",
    tutorial: "https://www.youtube.com/watch?v=Rg4CE6xAXIQ",
    tutorialTitle: "NEW TH19 Root Rider Army! Queen Charge Root Rider — Tanjeed Gaming",
    link: "https://link.clashofclans.com/en/?action=CopyArmy&army=h4p10e40_50-1p16e17_16-2p8e4_24-7p4e53_60i2x188-1x64-1x147d1x70-1x53u2x58-3x5-5x7-4x110-1x97-3x109-2x4-1x28-5x26-2x10-2x82-6x1-1x75-1x135-1x188s1x2-3x10-2x35-2x120-1x98"
  },
  {
    name: "Balloon Squad TH19", th: 19, diff: "Sulit",
    troops: [["Balloon Squad", 15], ["Ice Hound", 1], ["Inferno Dragon", 4], ["Minion Squad", 1]],
    spells: [["Haste", 4], ["Totem", 3], ["Earthquake", 3], ["Poison", 1]],
    cc: "CC: 1 Ice Hound + 1 Inferno Dragon + 1 Balon · Spell: 2× Freeze + 1 Overgrowth · Mesin: Sky Wagon",
    ccTroops: [["Ice Hound", 1], ["Inferno Dragon", 1], ["Balon", 1]], ccSpells: [["Freeze", 2], ["Overgrowth", 1]], ccSiege: "Sky Wagon",
    note: "Kombo udara Legend League dari Opi: inti serangannya 15 Balloon Squad (1 squad = 4 Balon) dikawal Ice Hound sebagai tank udara dan Inferno Dragon buat ngabisin pertahanan berat. Dibuka pakai charge hero — Dragon Duke pakai Rocket Backpack, Warden mode udara (Life Gem + Eternal Tome). Haste buat ngebut rombongan balon, Earthquake buat ngerusak tembok & bangunan kunci, Minion Squad buat bersih-bersih di akhir. Link-nya juga nyediain 3 pilihan mesin (Troop Launcher, Stone Slammer, Flame Flinger) — pilih pas mau nyerang. Tonton tutorialnya dulu, urutan charge hero-nya penentu.",
    tutorial: "https://www.youtube.com/watch?v=scduNstk6MA",
    tutorialTitle: "TH19 META IS BROKEN! Balloon Squad + Rocket Backpack — Opi",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2m1p16e5_4-6p17e35_43-1p9e48_17-7p4e53_59i2x188-1x76-1x63-1x5d2x5-1x70u15x199-1x76-4x63-1x198-1x135-1x62-1x91s4x11-3x120-3x10-1x9"
  },
  {
    name: "Root Rider Valkyrie", th: 18, diff: "Sedang",
    troops: [["Root Rider", 4], ["Valkyrie", 3], ["Healer", 5], ["Rocket Balloon", 8], ["Ice Golem", 2], ["Apprentice Warden", 1], ["Super Barbarian", 4], ["Headhunter", 3], ["Balon", 2], ["Baby Dragon", 1], ["Archer", 2], ["Minion", 2]],
    spells: [["Invisibility", 4], ["Earthquake", 3], ["Freeze", 1], ["Recall", 1], ["Poison", 1]],
    cc: "CC: 2 Ruin Witch + 1 Archer + 1 Minion · Spell: 2× Totem + 1 Overgrowth · Mesin: Sky Wagon + Troop Launcher",
    ccTroops: [["Ruin Witch", 2], ["Archer", 1], ["Minion", 1]], ccSpells: [["Totem", 2], ["Overgrowth", 1]], ccSiege: "Sky Wagon + Troop Launcher",
    note: "Root Rider buka jalan di depan, Valkyrie + Rocket Balloon sapu di belakangnya, Healer jaga rombongan tetap hidup. Invisibility ×4 buat ngamanin dorongan ke inti, Eternal Tome Warden aktif pas rombongan masuk tengah. Link-nya nyediain 3 pilihan mesin (Log Launcher, Troop Launcher, Siege Barracks).",
    tutorial: "https://www.youtube.com/watch?v=oJkMMkvVO5I",
    tutorialTitle: "This ROOT RIDER Army Just Won't Stop 3-Starring — TH18 Legend 1",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e52_53-1p9e17_48-2p8e24_4-4p10e40_13i1x1-1x10-2x109-1x188-1x135d1x70-2x120u2x58-4x110-3x12-2x5-1x97-5x7-8x57-4x26-1x23-3x82-2x1-2x10-1x87-1x135-1x75s4x35-1x9-1x53-1x5-3x10"
  },
  {
    name: "LaLo Fireball (LavaLoon)", th: 18, diff: "Sulit",
    troops: [["Ice Hound", 3], ["Balon", 33], ["Inferno Dragon", 3], ["Baby Dragon", 1], ["Valkyrie", 1], ["Archer", 4]],
    spells: [["Invisibility", 3], ["Freeze", 2], ["Earthquake", 2], ["Ice Block", 2], ["Totem", 1], ["Poison", 1]],
    cc: "CC: 1 Ice Hound + 1 Inferno Dragon · Spell: 1 Recall + 1 Revive · Mesin: Sky Wagon",
    ccTroops: [["Ice Hound", 1], ["Inferno Dragon", 1]], ccSpells: [["Recall", 1], ["Revive", 1]], ccSiege: "Sky Wagon",
    note: "Varian LaLo TH18 yang lagi meta: buka pakai Fireball Warden (di link-nya Warden memang bawa equipment Fireball) buat ngambil pertahanan kunci, baru Ice Hound nutupin 33 Balon masuk. Invisibility buat jaga rombongan balon pas nyapu inti. Timing Fireball-nya penentu — tonton tutorialnya dulu sebelum coba di war.",
    tutorial: "https://www.youtube.com/watch?v=ZAZIq1QpwqU",
    tutorialTitle: "Best TH18 Attack Strategy — Fireball Lavaloon — Blueprint CoC",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h6p17e43_49-4p4e6_13-2m1p16e5_22-7p11e60_52i1x63-1x76-2x188d1x53-1x98u3x76-33x5-3x63-1x23-1x12-4x1-1x188s3x35-2x10-1x120-2x5-2x109-1x9"
  },
  {
    name: "E-Drag Spam", th: 17, diff: "Mudah",
    troops: [["E-Drag", 9], ["Balon", 12], ["Baby Dragon", 1]],
    spells: [["Invisibility", 11]],
    cc: "CC: 4 Super Minion + 3 Minion + 1 Archer · Spell: 1 Revive + 1 Invisibility · Mesin: Siege Barracks",
    ccTroops: [["Super Minion", 4], ["Minion", 3], ["Archer", 1]], ccSpells: [["Revive", 1], ["Invisibility", 1]], ccSiege: "Siege Barracks",
    note: "Cari base rapat biar rantai listriknya nyambung. Spell-nya full Invisibility ×11 — dipakai bergantian buat ngelindungin E-Drag & hero selama dorongan masuk. Warden mode udara.",
    tutorial: "https://www.youtube.com/watch?v=londC8DSbV0",
    tutorialTitle: "Th17 Electro Dragon Attack Strategy — Clash With Akash",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h6p4e44_43-1p9e48_20-2m1p2e4_24-4p10e40_13i2x75-4x84-3x10-1x1d1x98-1x35u9x59-1x23-12x5s11x35"
  },
  {
    name: "Root Rider Valkyrie", th: 17, diff: "Sedang",
    troops: [["Root Rider", 5], ["Valkyrie", 6], ["Healer", 4], ["Witch", 2], ["Balon", 4], ["Super Barbarian", 5], ["Archer", 4], ["Headhunter", 2], ["Ice Golem", 1], ["Apprentice Warden", 1], ["Super Wall Breaker", 2]],
    spells: [["Invisibility", 5], ["Freeze", 1], ["Overgrowth", 1], ["Recall", 1], ["Skeleton", 1]],
    cc: "CC: 2 Yeti + 3 Balon + 2 Minion · Spell: 1 Rage + 1 Poison · Mesin: Troop Launcher + Log Launcher",
    ccTroops: [["Yeti", 2], ["Balon", 3], ["Minion", 2]], ccSpells: [["Rage", 1], ["Poison", 1]], ccSiege: "Troop Launcher + Log Launcher",
    note: "Tutorialnya ngebahas 4 varian (Fireball, Log Launcher, Double Overgrowth, RC Charge). Link yang nempel di sini varian Log Launcher: Root Rider + Valkyrie masuk bareng Healer, Invisibility ×5 buat jaga dorongan ke inti.",
    tutorial: "https://www.youtube.com/watch?v=LCRZzIAhoeY",
    tutorialTitle: "EVERY ROOT RIDER VALK Army in TH17 — Blueprint CoC",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h0p4e32_14-1p9e48_17-2p16e34_4-4p10e13_40i1x135-1x87-2x53-2x10-3x5d1x2-1x9u5x26-4x1-5x110-4x7-6x12-1x97-2x82-2x15-4x5-1x58-2x28-1x135-1x87-1x75s1x5-1x17-1x53-1x70-5x35"
  },
  {
    name: "Rank Naga TH15", th: 15, diff: "Sulit",
    troops: [["Root Rider", 4], ["Valkyrie", 4], ["Healer", 5], ["Ice Golem", 2], ["Apprentice Warden", 1], ["Rocket Balloon", 4], ["Balon", 3], ["Headhunter", 2], ["Super Barbarian", 5], ["Archer", 4]],
    spells: [["Invisibility", 4], ["Recall", 1], ["Overgrowth", 1], ["Revive", 1], ["Poison", 1]],
    cc: "CC: 2 Yeti + 1 Rocket Balloon + 1 Balon + 1 Archer · Spell: 3× Totem · Mesin: Troop Launcher",
    ccTroops: [["Yeti", 2], ["Rocket Balloon", 1], ["Balon", 1], ["Archer", 1]], ccSpells: [["Totem", 3]], ccSiege: "Troop Launcher",
    note: "Kombo push rank dari Bang Maul: Invisibility disiapin buat charge hero (RC/Dragon Duke), lalu Root Rider + Valkyrie masuk di belakang Warden & Healer. Overgrowth buat ngunci kompartemen inti, Revive disimpen buat hero yang tumbang. Link-nya juga nyediain Siege Barracks, Flame Flinger & Stone Slammer — pilih mesinnya pas mau nyerang. Tonton tutorialnya dulu, timing Invisibility-nya penentu.",
    tutorial: "https://www.youtube.com/watch?v=ceveOteECeQ",
    tutorialTitle: "Project Rank TH 15. Rank Naga 30. — Bang Maul",
    link: "https://link.clashofclans.com/id?action=CopyArmy&army=h1p9e17_48-2p8e24_4-4p3e40_13-7p4e52_53i1x1-1x5-1x57-2x53-1x135d3x120u2x58-4x110-4x12-3x5-5x7-1x97-2x82-4x57-5x26-4x1-1x75-1x91-1x62s4x35-1x53-1x9-1x70-1x98"
  },
  {
    name: "Mass Loons", th: 19, diff: "Meta", meta: true,
    troops: [["Ice Hound", 1], ["Balloon Squad", 16], ["Inferno Dragon", 3], ["Minion", 4], ["Archer", 3]],
    spells: [["Totem", 2], ["Earthquake", 3], ["Freeze", 3], ["Overgrowth", 1], ["Poison", 1]],
    ccTroops: [["Ice Hound", 1], ["Naga", 1]], ccSpells: [["Haste", 4]], ccSiege: "",
    note: "Army Meta Ranked Desember 2026 TH19 dari iTzu — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=5D5prsfmslY",
    tutorialTitle: "Mass Loons TH19 — iTzu",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e59_53-1p9e48_17-2m1p16e4_5-6p11e35_43i1x76-1x8d4x11u1x76-16x199-3x63-4x10-3x1-1x188s2x120-3x10-3x5-1x70-1x9"
  },
  {
    name: "QC Sb", th: 19, diff: "Meta", meta: true,
    troops: [["Healer Squad", 1], ["Balon", 4], ["Super Wall Breaker", 3], ["Baby Dragon", 1], ["Ice Golem", 2], ["Super Bowler", 5], ["Apprentice Warden", 1], ["Valkyrie", 1], ["Headhunter", 1], ["Wizard", 2], ["Minion", 1], ["Archer", 4]],
    spells: [["Rage", 3], ["Invisibility", 3], ["Freeze", 1], ["Poison", 1]],
    ccTroops: [["Super Yeti", 1], ["Balon", 1], ["Super Valkyrie", 1]], ccSpells: [["Recall", 1], ["Totem", 2]], ccSiege: "Siege Barracks + Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH19 dari iTzu — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=5D5prsfmslY",
    tutorialTitle: "QC Sb TH19 — iTzu",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e32_14-1p11e16_48-2p7e19_4-7p10e52_56i1x147-1x75-1x188-1x5-1x64d1x53-2x120u1x203-4x5-3x28-1x23-2x58-5x80-1x97-1x12-1x82-2x6-1x10-4x1-1x91-1x135-1x87s3x2-3x35-1x5-1x9"
  },
  {
    name: "DragLaLo", th: 19, diff: "Meta", meta: true,
    troops: [["Naga", 5], ["Balon", 3], ["Balloon Squad", 6], ["Ice Hound", 2], ["Rocket Balloon", 4], ["Baby Dragon", 2], ["Wizard", 1], ["Minion", 1], ["Archer", 3]],
    spells: [["Invisibility", 3], ["Earthquake", 2], ["Totem", 2], ["Freeze", 3], ["Poison", 1]],
    ccTroops: [["Inferno Dragon", 1], ["Ice Hound", 1], ["Balon", 1]], ccSpells: [["Overgrowth", 2]], ccSiege: "Sky Wagon + Stone Slammer",
    note: "Army Meta Ranked Desember 2026 TH19 dari iTzu — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=5D5prsfmslY",
    tutorialTitle: "DragLaLo TH19 — iTzu",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h4p4e6_13-2m1p16e22_5-6p17e49_61-7p2e59_56i1x62-1x63-1x76-1x188-1x5d2x70u5x8-3x5-6x199-2x76-4x57-2x23-1x6-1x10-3x1-1x188s3x35-2x10-2x120-3x5-1x9"
  },
  {
    name: "Dragon Riders", th: 18, diff: "Meta", meta: true,
    troops: [["Dragon Rider", 9], ["Inferno Dragon", 3], ["Rocket Balloon", 4], ["Lava", 1], ["Baby Dragon", 1], ["Barbarian", 2], ["Archer", 4], ["Minion", 2]],
    spells: [["Earthquake", 5], ["Revive", 1], ["Totem", 3], ["Poison", 1]],
    ccTroops: [["Dragon Rider", 2], ["Balon", 1]], ccSpells: [["Overgrowth", 1], ["Freeze", 2]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH18 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=8vQon_-c54U",
    tutorialTitle: "Dragon Riders TH18 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-7p11e52_53-6p4e49_43-2m1p16e4_34i2x188-2x65-1x5d1x70-2x5u9x65-3x63-4x57-1x17-1x23-2x0-4x1-2x10s5x10-1x98-3x120-1x9"
  },
  {
    name: "Super Yeti Spam", th: 18, diff: "Meta", meta: true,
    troops: [["Super Yeti", 5], ["Apprentice Warden", 1], ["Ice Golem", 2], ["Super Wall Breaker", 1], ["Ruin Witch", 2], ["Druid", 3], ["Archer", 5], ["Wizard", 1], ["Minion", 2], ["Headhunter", 1]],
    spells: [["Ice Block", 3], ["Revive", 2], ["Rage", 1], ["Freeze", 2]],
    ccTroops: [["Ice Golem", 2], ["P.E.K.K.A", 1]], ccSpells: [["Totem", 2], ["Poison", 1], ["Skeleton", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH18 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=8vQon_-c54U",
    tutorialTitle: "Super Yeti Spam TH18 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e60_59-2p7e24_19-1p9e17_48-0p8e8_14i2x188-2x58-1x9d2x120-1x9-1x17u5x147-1x97-2x58-1x28-2x109-3x123-5x1-1x6-2x10-1x82s3x109-2x98-1x2-2x5"
  },
  {
    name: "Super Bowler Torch", th: 18, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Ice Golem", 2], ["Apprentice Warden", 1], ["Super Bowler", 5], ["Super Wall Breaker", 3], ["Balon", 4], ["Baby Dragon", 1], ["Wizard", 2], ["Valkyrie", 1], ["Headhunter", 1], ["Archer", 4], ["Minion", 1]],
    spells: [["Rage", 3], ["Invisibility", 3], ["Freeze", 2]],
    ccTroops: [["Super Yeti", 1], ["Super Valkyrie", 1]], ccSpells: [["Recall", 1], ["Poison", 1], ["Totem", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH18 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=8vQon_-c54U",
    tutorialTitle: "Super Bowler Torch TH18 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p11e16_48-2p7e4_19-7p4e60_52-0p10e32_14i2x188-1x147-1x64d1x53-1x9-1x120u5x7-2x58-1x97-5x80-3x28-4x5-1x23-2x6-1x12-1x82-4x1-1x10s3x2-3x35-2x5"
  },
  {
    name: "Hydra Spam", th: 18, diff: "Meta", meta: true,
    troops: [["Naga", 8], ["Dragon Rider", 5], ["Ice Hound", 1], ["Rocket Balloon", 3], ["Archer", 3]],
    spells: [["Overgrowth", 2], ["Freeze", 3], ["Totem", 3], ["Poison", 1]],
    ccTroops: [["Ice Hound", 1], ["Inferno Dragon", 1]], ccSpells: [["Rage", 1], ["Revive", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH18 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=8vQon_-c54U",
    tutorialTitle: "Hydra Spam TH18 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-2m1p16e4_41-6p17e61_49-7p4e60_53i2x188-1x76-1x63d1x2-1x98u8x8-5x65-1x76-3x57-3x1s2x70-3x5-3x120-1x9"
  },
  {
    name: "Thrower Smash", th: 18, diff: "Meta", meta: true,
    troops: [["Archer", 1], ["Giant", 1], ["Balon", 2], ["Minion", 1], ["Ice Golem", 1], ["Ruin Witch", 2], ["Headhunter", 1], ["Healer", 5], ["Super Barbarian", 3], ["Super Wall Breaker", 2], ["Thrower", 10]],
    spells: [["Freeze", 1], ["Ice Block", 2], ["Revive", 2], ["Totem", 4]],
    ccTroops: [["Rocket Balloon", 1], ["Balon", 2], ["Root Rider", 1], ["Ice Golem", 1], ["Minion", 1]], ccSpells: [["Poison", 1], ["Invisibility", 1], ["Overgrowth", 1]], ccSiege: "Troop Launcher",
    note: "Army Meta Ranked Desember 2026 TH18 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=8vQon_-c54U",
    tutorialTitle: "Thrower Smash TH18 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e5_24-1p9e39_48-0p10e32_14-7p4e60_52i2x135-1x57-2x5-1x110-1x58-1x10d1x9-1x35-1x70u1x1-1x3-2x5-1x10-1x58-2x109-1x82-5x7-3x26-2x28-10x132s1x5-2x109-2x98-4x120"
  },
  {
    name: "Root Rider Smash", th: 17, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Root Rider", 5], ["Apprentice Warden", 1], ["Ice Golem", 2], ["Balon", 3], ["Headhunter", 2], ["Super Valkyrie", 4], ["Super Barbarian", 2], ["Minion", 1], ["Archer", 1]],
    spells: [["Invisibility", 5], ["Earthquake", 3], ["Recall", 1], ["Poison", 1]],
    ccTroops: [["Rocket Balloon", 1], ["Ice Golem", 2], ["Balon", 3], ["Minion", 1]], ccSpells: [["Overgrowth", 1], ["Totem", 1]], ccSiege: "Troop Launcher + Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH17 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=lgdAfhp1DHA",
    tutorialTitle: "Root Rider Smash TH17 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p8e4_24-4p10e13_40-7p4e52_53-1p9e17_48i1x135-1x188-1x57-2x58-3x5-1x10d1x70-1x120u5x7-5x110-1x97-2x58-3x5-2x82-4x64-2x26-1x10-1x1s5x35-3x10-1x53-1x9"
  },
  {
    name: "Icy Super Minions", th: 17, diff: "Meta", meta: true,
    troops: [["Ice Hound", 3], ["Super Minion", 16], ["Balon", 4], ["Minion", 2], ["Archer", 4]],
    spells: [["Recall", 1], ["Earthquake", 2], ["Invisibility", 3], ["Revive", 1], ["Totem", 1], ["Poison", 1]],
    ccTroops: [["Ice Hound", 1], ["Inferno Dragon", 1]], ccSpells: [["Ice Block", 2], ["Freeze", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH17 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=lgdAfhp1DHA",
    tutorialTitle: "Icy Super Minions TH17 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h6p2e49_43-2m1p16e5_22-7p11e60_52-4p4e6_13i2x188-1x76-1x63d2x109-1x5u3x76-16x84-4x5-2x10-4x1s1x53-2x10-3x35-1x98-1x120-1x9"
  },
  {
    name: "Mass Ruin Witch", th: 17, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Balon", 2], ["Furnace", 1], ["Ruin Witch", 4], ["Ice Golem", 2], ["Super Wall Breaker", 2], ["Apprentice Warden", 1], ["Druid", 2], ["Rocket Balloon", 4], ["Headhunter", 1], ["Minion", 1]],
    spells: [["Invisibility", 3], ["Earthquake", 2], ["Totem", 2], ["Freeze", 1], ["Ice Block", 1], ["Overgrowth", 1]],
    ccTroops: [["Ice Golem", 1], ["Rocket Balloon", 5]], ccSpells: [["Revive", 1], ["Poison", 1]], ccSiege: "Troop Launcher + Log Launcher",
    note: "Army Meta Ranked Desember 2026 TH17 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=lgdAfhp1DHA",
    tutorialTitle: "Mass Ruin Witch TH17 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e39_48-0p11e51_10-2p16e24_22-7p4e60_52i1x58-5x57-1x135-1x87d1x98-1x9u5x7-2x5-1x150-4x109-2x58-2x28-1x97-2x123-4x57-1x82-1x10s3x35-2x10-2x120-1x5-1x109-1x70"
  },
  {
    name: "Hydra Spam", th: 17, diff: "Meta", meta: true,
    troops: [["Ice Hound", 1], ["Naga", 8], ["Dragon Rider", 5], ["Baby Dragon", 1], ["Minion", 2], ["Archer", 1]],
    spells: [["Revive", 1], ["Freeze", 1], ["Totem", 2], ["Rage", 1], ["Overgrowth", 2]],
    ccTroops: [["Super Dragon", 1], ["Inferno Dragon", 1]], ccSpells: [["Freeze", 2], ["Totem", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH17 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=lgdAfhp1DHA",
    tutorialTitle: "Hydra Spam TH17 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e52_53-1p9e17_48-6p2e49_43-2m1p16e4_34i2x188-1x81-1x63d2x5-1x120u1x76-8x8-5x65-1x23-2x10-1x1s1x98-1x5-2x120-1x2-2x70"
  },
  {
    name: "Thrower Smash", th: 17, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Ruin Witch", 2], ["Thrower", 8], ["Druid", 1], ["Super Wall Breaker", 3], ["Super Barbarian", 4], ["Ice Golem", 1], ["Balon", 2], ["Minion", 2], ["Archer", 1]],
    spells: [["Revive", 2], ["Freeze", 2], ["Totem", 3], ["Overgrowth", 1]],
    ccTroops: [["Rocket Balloon", 2], ["Ice Golem", 2], ["Balon", 1], ["Minion", 2]], ccSpells: [["Poison", 1], ["Ice Block", 2]], ccSiege: "Troop Launcher + Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH17 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=lgdAfhp1DHA",
    tutorialTitle: "Thrower Smash TH17 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p16e5_24-1p9e39_48-7p4e60_52-0p10e32_14i2x57-2x58-1x5-2x10-1x135-1x188d1x9-2x109u5x7-2x109-8x132-1x123-3x28-4x26-1x58-2x5-2x10-1x1s2x98-2x5-3x120-1x70"
  },
  {
    name: "Fireball Barch", th: 16, diff: "Meta", meta: true,
    troops: [["Ice Golem", 3], ["Super Wall Breaker", 3], ["Apprentice Warden", 1], ["Barch Squad", 10], ["Ruin Witch", 1], ["Druid", 3], ["Minion", 3], ["Archer", 1]],
    spells: [["Invisibility", 3], ["Earthquake", 2], ["Recall", 1], ["Ice Block", 2], ["Zap", 2]],
    ccTroops: [["Super Yeti", 1], ["Ice Golem", 1]], ccSpells: [["Revive", 1], ["Earthquake", 1]], ccSiege: "Troop Launcher + Log Launcher",
    note: "Army Meta Ranked Desember 2026 TH16 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=6DGWA2kLbKY",
    tutorialTitle: "Fireball Barch TH16 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e24_22-1p9e16_48-7p11e52_60-4p4e6_13i1x135-1x87-1x147-1x58d1x98-1x10u3x58-3x28-1x97-10x195-1x109-3x123-3x10-1x1s3x35-2x10-1x53-2x109-2x0"
  },
  {
    name: "QC Hybrid", th: 16, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Balon", 1], ["Hog Rider", 10], ["Miner", 27], ["Barch Squad", 1], ["Super Wall Breaker", 2], ["Minion", 1]],
    spells: [["Recall", 1], ["Rage", 1], ["Heal", 2], ["Freeze", 1], ["Invisibility", 2]],
    ccTroops: [["Hog Rider", 10]], ccSpells: [["Overgrowth", 1], ["Poison", 1]], ccSiege: "Siege Barracks",
    note: "Army Meta Ranked Desember 2026 TH16 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=6DGWA2kLbKY",
    tutorialTitle: "QC Hybrid TH16 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p8e4_5-1p9e16_17-7p11e52_60-4p10e40_50i10x11-2x75d1x70-1x9u5x7-1x5-10x11-27x24-1x195-2x28-1x10s1x53-1x2-2x1-1x5-2x35"
  },
  {
    name: "Mass Ruin Witch", th: 16, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Balon", 1], ["Rocket Balloon", 4], ["Golem", 1], ["Witch", 4], ["Ruin Witch", 3], ["Apprentice Warden", 1], ["Super Wall Breaker", 2], ["Barch Squad", 1], ["Wizard", 1], ["Minion", 1]],
    spells: [["Invisibility", 3], ["Earthquake", 2], ["Totem", 2], ["Freeze", 1], ["Ice Block", 1], ["Overgrowth", 1]],
    ccTroops: [["Rocket Balloon", 4], ["Balon", 1], ["Baby Dragon", 1], ["Minion", 1], ["Archer", 1]], ccSpells: [["Revive", 1], ["Poison", 1]], ccSiege: "Troop Launcher + Log Launcher",
    note: "Army Meta Ranked Desember 2026 TH16 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=6DGWA2kLbKY",
    tutorialTitle: "Mass Ruin Witch TH16 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e22_24-1p9e39_48-7p4e52_60-0p11e10_51i1x87-1x135-4x57-1x5-1x23-1x10-1x1d1x98-1x9u5x7-1x5-4x57-1x13-4x15-3x109-1x97-2x28-1x195-1x6-1x10s3x35-2x10-2x120-1x5-1x109-1x70"
  },
  {
    name: "Super Bowler Smash", th: 16, diff: "Meta", meta: true,
    troops: [["Balon", 1], ["Healer", 5], ["Barch Squad", 2], ["Super Bowler", 4], ["Super Wall Breaker", 2], ["Ice Golem", 2], ["Apprentice Warden", 1], ["Ruin Witch", 1], ["Minion", 1], ["Archer", 1]],
    spells: [["Rage", 2], ["Invisibility", 3], ["Recall", 1], ["Totem", 2]],
    ccTroops: [["Super Yeti", 1], ["Ice Golem", 1]], ccSpells: [["Heroic", 1], ["Poison", 1]], ccSiege: "Sky Wagon + Troop Launcher",
    note: "Army Meta Ranked Desember 2026 TH16 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=6DGWA2kLbKY",
    tutorialTitle: "Super Bowler Smash TH16 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p7e4_19-1p3e16_48-7p4e52_60-0p9e14_32i1x188-1x135-1x147-1x58d1x153-1x9u1x5-5x7-2x195-4x80-2x28-2x58-1x97-1x109-1x10-1x1s2x2-3x35-1x53-2x120"
  },
  {
    name: "Hydra Spam", th: 16, diff: "Meta", meta: true,
    troops: [["Ice Hound", 1], ["Balon", 8], ["Naga", 7], ["Dragon Rider", 4]],
    spells: [["Rage", 1], ["Revive", 1], ["Freeze", 1], ["Totem", 2], ["Overgrowth", 2]],
    ccTroops: [["Super Dragon", 1], ["Rocket Balloon", 1], ["Minion", 1]], ccSpells: [["Freeze", 2], ["Poison", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH16 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=6DGWA2kLbKY",
    tutorialTitle: "Hydra Spam TH16 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-6p11e49_43-2m1p2e4_41-7p4e53_60i2x188-1x81-1x57-1x10d2x5-1x9u1x76-8x5-7x8-4x65s1x2-1x98-1x5-2x120-2x70"
  },
  {
    name: "Super Yeti Spam", th: 15, diff: "Meta", meta: true,
    troops: [["Golem Witch Squad", 2], ["Super Yeti", 4], ["Druid", 3], ["Super Wall Breaker", 2], ["Headhunter", 1]],
    spells: [["Ice Block", 3], ["Revive", 2], ["Rage", 1], ["Freeze", 2]],
    ccTroops: [["Ice Golem", 1], ["Baby Dragon", 1], ["P.E.K.K.A", 1]], ccSpells: [["Totem", 2], ["Poison", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH15 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=_R8F6SxR3C0",
    tutorialTitle: "Super Yeti Spam TH15 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-2p7e24_19-7p4e60_52-0p8e8_14i1x188-1x58-1x23-1x9d2x120-1x9u2x200-4x147-3x123-2x28-1x82s3x109-2x98-1x2-2x5"
  },
  {
    name: "QC Hybrid", th: 15, diff: "Meta", meta: true,
    troops: [["Miner Squad", 2], ["Hog Rider Squad", 1], ["Healer", 5], ["Balon", 2], ["Rocket Balloon", 4], ["Barch Squad", 2], ["Super Wall Breaker", 2], ["Ice Golem", 1], ["Archer", 1], ["Minion", 1]],
    spells: [["Rage", 1], ["Invisibility", 2], ["Heal", 2], ["Freeze", 2], ["Earthquake", 1]],
    ccTroops: [["Super Hog Rider", 4], ["Minion", 1]], ccSpells: [["Overgrowth", 1], ["Poison", 1]], ccSiege: "Siege Barracks",
    note: "Army Meta Ranked Desember 2026 TH15 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=_R8F6SxR3C0",
    tutorialTitle: "QC Hybrid TH15 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e16_48-2p7e24_4-4p8e50_40-7p4e53_57i1x75-4x98-1x10d1x70-1x9u2x202-1x201-5x7-2x5-4x57-2x195-2x28-1x58-1x1-1x10s1x2-2x35-2x1-2x5-1x10"
  },
  {
    name: "Root Riders", th: 15, diff: "Meta", meta: true,
    troops: [["Healer", 5], ["Root Rider", 4], ["Valkyrie", 4], ["Ice Golem", 1], ["Apprentice Warden", 1], ["Super Wall Breaker", 2], ["Barch Squad", 2], ["Headhunter", 2], ["Balon", 2], ["Rocket Balloon", 4], ["Archer", 3]],
    spells: [["Invisibility", 3], ["Freeze", 3], ["Overgrowth", 1], ["Recall", 1], ["Skeleton", 1]],
    ccTroops: [["Super Yeti", 1], ["Ice Golem", 1]], ccSpells: [["Totem", 1], ["Poison", 1], ["Earthquake", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH15 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=_R8F6SxR3C0",
    tutorialTitle: "Root Riders TH15 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e16_48-2p7e24_4-4p8e50_40-7p4e53_57i1x188-1x147-1x58d1x120-1x9-1x10u5x7-4x110-4x12-1x58-1x97-2x28-2x195-2x82-2x5-4x57-3x1s3x35-3x5-1x70-1x53-1x17"
  },
  {
    name: "Hydra Spam", th: 15, diff: "Meta", meta: true,
    troops: [["Naga", 6], ["Dragon Rider", 5], ["Ice Hound", 1], ["Minion Squad", 2], ["Baby Dragon", 1], ["Archer", 1]],
    spells: [["Overgrowth", 1], ["Rage", 1], ["Revive", 1], ["Ice Block", 2], ["Freeze", 3]],
    ccTroops: [["Super Dragon", 1], ["Balon", 2]], ccSpells: [["Overgrowth", 1], ["Poison", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH15 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=_R8F6SxR3C0",
    tutorialTitle: "Hydra Spam TH15 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e53_60-1p9e17_20-2m1e4_41-6p2e49_43i1x188-1x81-2x5d1x70-1x9u6x8-5x65-1x76-2x198-1x23-1x1s1x70-1x2-1x98-2x109-3x5"
  },
  {
    name: "Mass Balloon LaLo", th: 15, diff: "Meta", meta: true,
    troops: [["Balloon Squad", 16], ["Minion Squad", 5], ["Minion", 2]],
    spells: [["Earthquake", 2], ["Haste", 4], ["Freeze", 3], ["Revive", 1]],
    ccTroops: [["Ice Hound", 1], ["Rocket Balloon", 1], ["Minion", 1]], ccSpells: [["Overgrowth", 1], ["Totem", 1]], ccSiege: "Sky Wagon",
    note: "Army Meta Ranked Desember 2026 TH15 dari CorruptYT — link CopyArmy diambil dari deskripsi videonya, komposisi tile hasil decode link.",
    tutorial: "https://www.youtube.com/watch?v=_R8F6SxR3C0",
    tutorialTitle: "Mass Balloon LaLo TH15 — CorruptYT",
    link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2e41_5-6p2e35_43-1p9e17_48-7p4e53_52i1x188-1x76-1x57-1x10d1x70-1x120u16x199-5x198-2x10s2x10-4x11-3x5-1x98"
  }
];

// ---------------- render ----------------
const TILE_COLORS = {
  "Naga": "#2563eb", "Balon": "#7c3aed", "E-Drag": "#0ea5e9", "Root Rider": "#65a30d",
  "Valkyrie": "#dc2626", "Lava": "#991b1b", "Miner": "#b45309", "Hog": "#78350f",
  "Pekka": "#334155", "Golem": "#57534e", "Penyihir": "#6d28d9", "Healer": "#db2777",
  "Minion": "#0369a1", "Mesin": "#64748b",
  "Rage": "#e11d48", "Freeze": "#38bdf8", "Zap": "#facc15", "Heal": "#4ade80",
  "Poison": "#a3e635", "Haste": "#fb923c", "Recall": "#94a3b8", "Overgrowth": "#16a34a",
  "Ice Golem": "#7dd3fc", "Apprentice Warden": "#a78bfa", "Headhunter": "#f472b6", "Furnace": "#ea580c",
  "Rocket Balloon": "#c084fc", "Super Barbarian": "#f87171", "Archer": "#f9a8d4",
  "Invisibility": "#94a3b8", "Revive": "#fda4af",
  "Yeti": "#78716c", "P.E.K.K.A": "#334155", "Totem": "#b45309",
  "Balloon Squad": "#7c3aed", "Minion Squad": "#0369a1", "Barch Squad": "#b45309",
  "Healer Squad": "#db2777", "Golem Witch Squad": "#6d28d9", "Hog Rider Squad": "#78350f",
  "Miner Squad": "#92400e", "Super Valkyrie": "#f87171", "Super Hog Rider": "#a16207", "Giant": "#d97706", "Druid": "#65a30d", "Ice Hound": "#0ea5e9", "Inferno Dragon": "#b91c1c",
  "Ice Block": "#7dd3fc", "Ruin Witch": "#a78bfa", "Witch": "#c084fc", "Skeleton": "#e2e8f0",
  "Earthquake": "#d97706", "Super Valkyrie": "#f87171", "Super Yeti": "#a8a29e", "Super Minion": "#38bdf8",
  "Dragon Rider": "#0ea5e9", "Wall Breaker": "#f59e0b", "Super Wall Breaker": "#f59e0b",
  "Siege Barracks": "#64748b", "Troop Launcher": "#64748b", "Battle Blimp": "#64748b"
};
// Ikon asli CoC per nama tile -> file di assets/troops/ (PNG render resmi).
// Kalau file ikon belum ada/gagal dimuat, tile otomatis balik ke kotak nama berwarna.
const TILE_ICONS = {
  // Pasukan Elixir
  "Barbarian": "barbarian", "Archer": "archer", "Giant": "giant", "Goblin": "goblin",
  "Wall Breaker": "wall-breaker", "WB": "wall-breaker", "Balon": "balloon", "Balloon": "balloon",
  "Penyihir": "wizard", "Wizard": "wizard", "Healer": "healer", "Naga": "dragon", "Dragon": "dragon",
  "Pekka": "pekka", "P.E.K.K.A": "pekka", "Baby Dragon": "baby-dragon", "Miner": "miner",
  "E-Drag": "electro-dragon", "Electro Dragon": "electro-dragon", "Yeti": "yeti",
  "Dragon Rider": "dragon-rider", "Electro Titan": "electro-titan", "Root Rider": "root-rider",
  "Thrower": "thrower", "Meteor Golem": "meteor-golem",
  "Balloon Squad": "balloon-squad", "Minion Squad": "minion-squad",
  "Barch Squad": "barch-squad", "Healer Squad": "healer-squad", "Golem Witch Squad": "golem-witch-squad",
  "Hog Rider Squad": "hog-rider-squad", "Miner Squad": "miner-squad",
  // Pasukan Dark Elixir
  "Minion": "minion", "Hog": "hog-rider", "Hog Rider": "hog-rider", "Valkyrie": "valkyrie",
  "Golem": "golem", "Witch": "witch", "Lava": "lava-hound", "Lava Hound": "lava-hound",
  "Bowler": "bowler", "Ice Golem": "ice-golem", "Headhunter": "headhunter",
  "Apprentice Warden": "apprentice-warden", "Druid": "druid", "Furnace": "furnace",
  "Ruin Witch": "ruin-witch",
  // Super Troops
  "Super Barbarian": "super-barbarian", "Super Archer": "super-archer", "Super Giant": "super-giant",
  "Super Wall Breaker": "super-wall-breaker", "Sneaky Goblin": "sneaky-goblin",
  "Super Minion": "super-minion", "Super Valkyrie": "super-valkyrie", "Super Wizard": "super-wizard",
  "Super Witch": "super-witch", "Inferno Dragon": "inferno-dragon", "Super Dragon": "super-dragon",
  "Rocket Balloon": "rocket-balloon", "Super Bowler": "super-bowler", "Ice Hound": "ice-hound",
  "Super Hog Rider": "super-hog-rider", "Super Miner": "super-miner", "Super Yeti": "super-yeti",
  "Super Valkyrie": "super-valkyrie",
  // Mesin Pengepungan
  "Mesin": "mesin", "Wall Wrecker": "wall-wrecker", "Battle Blimp": "battle-blimp",
  "Stone Slammer": "stone-slammer", "Siege Barracks": "siege-barracks", "Log Launcher": "log-launcher",
  "Flame Flinger": "flame-flinger", "Battle Drill": "battle-drill", "Troop Launcher": "troop-launcher",
  "Sky Wagon": "sky-wagon",
  // Hero
  "King": "barbarian-king", "Barbarian King": "barbarian-king", "Queen": "archer-queen",
  "Archer Queen": "archer-queen", "Warden": "grand-warden", "Grand Warden": "grand-warden",
  "RC": "royal-champion", "Royal Champion": "royal-champion", "Minion Prince": "minion-prince",
  "Dragon Duke": "dragon-duke",
  // Spell Elixir
  "Zap": "lightning", "Lightning": "lightning", "Heal": "heal", "Rage": "rage", "Jump": "jump",
  "Freeze": "freeze", "Clone": "clone", "Invisibility": "invisibility", "Recall": "recall",
  "Revive": "revive", "Totem": "totem", "Heroic": "heroic",
  // Spell Dark Elixir
  "Poison": "poison", "Earthquake": "earthquake", "Haste": "haste", "Skeleton": "skeleton",
  "Bat": "bat", "Overgrowth": "overgrowth", "Ice Block": "ice-block", "Angry": "angry"
};
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(msg) {
  const t = $("stToast"); t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}
function copyLink(url) {
  const done = () => toast("Link tersalin ✅");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(() => fallbackCopy(url, done));
  } else fallbackCopy(url, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); done(); } catch (e) { toast("Gagal menyalin — tahan link-nya buat salin manual"); }
  ta.remove();
}

function tiles(list, mini) {
  return list.map(([n, c]) => {
    const slug = TILE_ICONS[n];
    const img = slug
      ? `<img class="st-tile-img" src="assets/troops/${slug}.png" alt="${esc(n)}" onload="this.classList.add('ok')" onerror="this.remove()">`
      : "";
    return `<div class="st-tile${mini ? " mini" : ""}"><div class="st-tile-box" style="background:${TILE_COLORS[n] || "#475569"}">${img}<span class="st-tile-fb">${esc(n)}</span></div><div class="st-tile-name">${esc(n)}</div><div class="st-tile-n">×${c}</div></div>`;
  }).join("");
}

function siegeChip(name) {
  const slug = TILE_ICONS[name];
  const img = slug
    ? `<img src="assets/troops/${slug}.png" alt="${esc(name)}" onerror="this.remove()">`
    : "";
  return `<span class="st-siege">${img}Mesin: ${esc(name)}</span>`;
}

// Kotak CC visual: tile mini buat isi CC + spell CC, chip buat mesin.
// Kalau entri belum punya data terstruktur, tampilkan teks cc lama.
function ccBox(c) {
  const list = [...(c.ccTroops || []), ...(c.ccSpells || [])];
  if (!list.length && !c.ccSiege) {
    return c.cc ? `<div><span class="st-cc">${esc(c.cc)}</span></div>` : "";
  }
  return `<div class="st-ccbox"><div class="st-cc-label">🏰 CC</div>`
    + (list.length ? `<div class="st-tiles mini">${tiles(list, true)}</div>` : "")
    + (c.ccSiege ? `<div>${siegeChip(c.ccSiege)}</div>` : "")
    + `</div>`;
}

function renderBases() {
  const box = $("baseList");
  $("baseEmpty").hidden = BASES.length > 0;
  box.innerHTML = BASES.map(b => `
    <article class="st-card">
      ${b.img ? `<img class="st-img" src="${esc(b.img)}" alt="Layout ${esc(b.name)}" loading="lazy">` : ""}
      <div class="st-card-top">
        <span class="st-name">${esc(b.name)}</span>
        <span class="st-badges"><span class="st-th">TH${b.th}</span></span>
      </div>
      <div class="st-tags">${(b.tags || []).map(t => `<span class="st-tag">${esc(t)}</span>`).join("")}</div>
      ${b.note ? `<div class="st-note">${esc(b.note)}</div>` : ""}
      ${(b.isiCCTroops && b.isiCCTroops.length)
        ? `<div class="st-ccbox"><div class="st-cc-label">🛡️ Isi CC</div><div class="st-tiles mini">${tiles(b.isiCCTroops, true)}</div></div>`
        : b.isiCC ? `<div><span class="st-cc">🛡️ Isi CC: <b>${esc(b.isiCC)}</b></span></div>` : ""}
      <div class="st-actions">
        ${b.link ? `<a class="st-btn gold" href="${esc(b.link)}" target="_blank" rel="noopener">⚔️ Buka di Game</a>
        <button type="button" class="st-btn" data-copy="${esc(b.link)}">Salin Link</button>` : ""}
      </div>
    </article>`).join("");
}

let thFilter = "Semua";
function renderChips() {
  $("thChips").innerHTML = ["Semua", "TH19", "TH18", "TH17", "TH16", "TH15"].map(f =>
    `<button type="button" class="st-chip" data-f="${f}" aria-pressed="${thFilter === f}">${f}</button>`).join("");
  document.querySelectorAll(".st-chip").forEach(ch => ch.addEventListener("click", () => {
    thFilter = ch.dataset.f; renderChips(); renderCombos();
  }));
}
function renderCombos() {
  const items = COMBOS.filter(c => thFilter === "Semua" || ("TH" + c.th) === thFilter);
  $("comboList").innerHTML = items.map(c => `
    <article class="st-card">
      <div class="st-card-top">
        <span class="st-name">${esc(c.name)}</span>
        <span class="st-badges"><span class="st-diff">${esc(c.diff)}</span><span class="st-th">TH${c.th}</span></span>
      </div>
      <div class="st-sec">Pasukan</div>
      <div class="st-tiles">${tiles(c.troops)}</div>
      <div class="st-sec">Spell</div>
      <div class="st-tiles">${tiles(c.spells)}</div>
      ${ccBox(c)}
      ${c.note ? `<div class="st-note">${esc(c.note)}</div>` : ""}
      <div class="st-actions">
        <a class="st-btn red" href="${esc(c.tutorial)}" target="_blank" rel="noopener">▶ Tonton Tutorial</a>
        ${c.link ? `<a class="st-btn gold" href="${esc(c.link)}" target="_blank" rel="noopener">⚔️ Pakai Kombo Ini</a>
        <button type="button" class="st-btn" data-copy="${esc(c.link)}">Salin Link</button>` : ""}
      </div>
      ${c.link ? "" : `<div class="st-soon">Link kombo menyusul — minta ke leader buat ditambahin.</div>`}
      ${c.tutorialTitle ? `<div class="st-tut-src">Tutorial: ${esc(c.tutorialTitle)}</div>` : ""}
    </article>`).join("");
}


// ---------------- Meta Ranked Desember 2026 ----------------
// Daftar army populer per TH dari ranking kreator (CorruptYT Nov 2026,
// iTzu untuk TH19 22 Nov 2026), dirangkum playtested.guide, dicek 8 Des 2026.
// BUKAN statistik win-rate. core = pasukan inti dari nama army-nya saja;
// komposisi lengkap + link pakai ada di tab Kombo Serangan untuk yang tersedia.
const META_UPDATED = "13 Desember 2026";
const META_SOURCE = "Ranking kreator CorruptYT (Nov 2026) & iTzu (TH19, 22 Nov 2026), dirangkum playtested.guide (dicek 8 Des 2026)";
const META = {
  19: [
    { name: "Mass Loons", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e59_53-1p9e48_17-2m1p16e4_5-6p11e35_43i1x76-1x8d4x11u1x76-16x199-3x63-4x10-3x1-1x188s2x120-3x10-3x5-1x70-1x9", core: ["Balon"], note: "Pilihan awal iTzu di TH19 — army balon massal, tanpa Squad." },
    { name: "QC Sb", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e32_14-1p11e16_48-2p7e19_4-7p10e52_56i1x147-1x75-1x188-1x5-1x64d1x53-2x120u1x203-4x5-3x28-1x23-2x58-5x80-1x97-1x12-1x82-2x6-1x10-4x1-1x91-1x135-1x87s3x2-3x35-1x5-1x9", core: ["Super Bowler"], note: "Queen Charge + Super Bowler, masuk 3 besar awal TH19 versi iTzu." },
    { name: "DragLaLo", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h4p4e6_13-2m1p16e22_5-6p17e49_61-7p2e59_56i1x62-1x63-1x76-1x188-1x5d2x70u5x8-3x5-6x199-2x76-4x57-2x23-1x6-1x10-3x1-1x188s3x35-2x10-2x120-3x5-1x9", core: ["Naga", "Lava", "Balon"], note: "Naga + LavaLoon, opsi udara TH19 versi iTzu. Di clan kita ada DragLoon Spam + Balloon Squad TH19 di tab Kombo." }
  ],
  18: [
    { name: "Dragon Riders", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-7p11e52_53-6p4e49_43-2m1p16e4_34i2x188-2x65-1x5d1x70-2x5u9x65-3x63-4x57-1x17-1x23-2x0-4x1-2x10s5x10-1x98-3x120-1x9", core: ["Dragon Rider", "Naga"], note: "#1 TH18 versi CorruptYT (4 Nov 2026). Army udara Dragon Duke juga army war terpopuler di data resmi Supercell." },
    { name: "Super Yeti Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e60_59-2p7e24_19-1p9e17_48-0p8e8_14i2x188-2x58-1x9d2x120-1x9-1x17u5x147-1x97-2x58-1x28-2x109-3x123-5x1-1x6-2x10-1x82s3x109-2x98-1x2-2x5", core: ["Super Yeti"], note: "#2 TH18 versi CorruptYT." },
    { name: "Super Bowler Torch", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p11e16_48-2p7e4_19-7p4e60_52-0p10e32_14i2x188-1x147-1x64d1x53-1x9-1x120u5x7-2x58-1x97-5x80-3x28-4x5-1x23-2x6-1x12-1x82-4x1-1x10s3x2-3x35-2x5", core: ["Super Bowler"], note: "#3 TH18 versi CorruptYT — varian Fireball/Torch." },
    { name: "Hydra Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-2m1p16e4_41-6p17e61_49-7p4e60_53i2x188-1x76-1x63d1x2-1x98u8x8-5x65-1x76-3x57-3x1s2x70-3x5-3x120-1x9", core: [], note: "#4 TH18 versi CorruptYT, army udara Hydra." },
    { name: "Thrower Smash", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e5_24-1p9e39_48-0p10e32_14-7p4e60_52i2x135-1x57-2x5-1x110-1x58-1x10d1x9-1x35-1x70u1x1-1x3-2x5-1x10-1x58-2x109-1x82-5x7-3x26-2x28-10x132s1x5-2x109-2x98-4x120", core: ["Thrower", "Healer"], note: "#5 TH18 versi CorruptYT; Thrower smash juga army terpopuler ke-2 di data war resmi Supercell dan tidak kena nerf Oktober 2026." }
  ],
  17: [
    { name: "Root Rider Smash", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p8e4_24-4p10e13_40-7p4e52_53-1p9e17_48i1x135-1x188-1x57-2x58-3x5-1x10d1x70-1x120u5x7-5x110-1x97-2x58-3x5-2x82-4x64-2x26-1x10-1x1s5x35-3x10-1x53-1x9", core: ["Root Rider", "Healer"], note: "#1 TH17 versi CorruptYT (28 Okt 2026). Versi clan: Root Rider Valkyrie TH17 di tab Kombo." },
    { name: "Icy Super Minions", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h6p2e49_43-2m1p16e5_22-7p11e60_52-4p4e6_13i2x188-1x76-1x63d2x109-1x5u3x76-16x84-4x5-2x10-4x1s1x53-2x10-3x35-1x98-1x120-1x9", core: ["Super Minion", "Freeze"], note: "#2 TH17 versi CorruptYT." },
    { name: "Mass Ruin Witch", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e39_48-0p11e51_10-2p16e24_22-7p4e60_52i1x58-5x57-1x135-1x87d1x98-1x9u5x7-2x5-1x150-4x109-2x58-2x28-1x97-2x123-4x57-1x82-1x10s3x35-2x10-2x120-1x5-1x109-1x70", core: ["Ruin Witch"], note: "#3 TH17 versi CorruptYT. Ruin Witch = troop 3-bintang tertinggi di data war resmi Supercell (Okt 2026), walau Ruin Knight-nya di-nerf." },
    { name: "Hydra Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e52_53-1p9e17_48-6p2e49_43-2m1p16e4_34i2x188-1x81-1x63d2x5-1x120u1x76-8x8-5x65-1x23-2x10-1x1s1x98-1x5-2x120-1x2-2x70", core: [], note: "#4 TH17 versi CorruptYT." },
    { name: "Thrower Smash", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p16e5_24-1p9e39_48-7p4e60_52-0p10e32_14i2x57-2x58-1x5-2x10-1x135-1x188d1x9-2x109u5x7-2x109-8x132-1x123-3x28-4x26-1x58-2x5-2x10-1x1s2x98-2x5-3x120-1x70", core: ["Thrower", "Healer"], note: "#5 TH17 versi CorruptYT." }
  ],
  16: [
    { name: "Fireball Barch", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e24_22-1p9e16_48-7p11e52_60-4p4e6_13i1x135-1x87-1x147-1x58d1x98-1x10u3x58-3x28-1x97-10x195-1x109-3x123-3x10-1x1s3x35-2x10-1x53-2x109-2x0", core: ["Barbarian", "Archer"], note: "#1 TH16 versi CorruptYT (18 Nov 2026) — Fireball Warden + Barbarian/Archer." },
    { name: "QC Hybrid", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p8e4_5-1p9e16_17-7p11e52_60-4p10e40_50i10x11-2x75d1x70-1x9u5x7-1x5-10x11-27x24-1x195-2x28-1x10s1x53-1x2-2x1-1x5-2x35", core: ["Hog Rider", "Miner", "Healer"], note: "#2 TH16 versi CorruptYT — Queen Charge + Hog/Miner." },
    { name: "Mass Ruin Witch", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p3e22_24-1p9e39_48-7p4e52_60-0p11e10_51i1x87-1x135-4x57-1x5-1x23-1x10-1x1d1x98-1x9u5x7-1x5-4x57-1x13-4x15-3x109-1x97-2x28-1x195-1x6-1x10s3x35-2x10-2x120-1x5-1x109-1x70", core: ["Ruin Witch"], note: "#3 TH16 versi CorruptYT." },
    { name: "Super Bowler Smash", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2p7e4_19-1p3e16_48-7p4e52_60-0p9e14_32i1x188-1x135-1x147-1x58d1x153-1x9u1x5-5x7-2x195-4x80-2x28-2x58-1x97-1x109-1x10-1x1s2x2-3x35-1x53-2x120", core: ["Super Bowler", "Healer"], note: "#4 TH16 versi CorruptYT." },
    { name: "Hydra Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-6p11e49_43-2m1p2e4_41-7p4e53_60i2x188-1x81-1x57-1x10d2x5-1x9u1x76-8x5-7x8-4x65s1x2-1x98-1x5-2x120-2x70", core: [], note: "#5 TH16 versi CorruptYT." }
  ],
  15: [
    { name: "Super Yeti Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e17_48-2p7e24_19-7p4e60_52-0p8e8_14i1x188-1x58-1x23-1x9d2x120-1x9u2x200-4x147-3x123-2x28-1x82s3x109-2x98-1x2-2x5", core: ["Super Yeti"], note: "#1 TH15 versi CorruptYT (23 Nov 2026)." },
    { name: "QC Hybrid", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e16_48-2p7e24_4-4p8e50_40-7p4e53_57i1x75-4x98-1x10d1x70-1x9u2x202-1x201-5x7-2x5-4x57-2x195-2x28-1x58-1x1-1x10s1x2-2x35-2x1-2x5-1x10", core: ["Hog Rider", "Miner", "Healer"], note: "#2 TH15 versi CorruptYT." },
    { name: "Root Riders", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h1p9e16_48-2p7e24_4-4p8e50_40-7p4e53_57i1x188-1x147-1x58d1x120-1x9-1x10u5x7-4x110-4x12-1x58-1x97-2x28-2x195-2x82-2x5-4x57-3x1s3x35-3x5-1x70-1x53-1x17", core: ["Root Rider", "Healer"], note: "#3 TH15 versi CorruptYT. Versi clan: Rank Naga TH15 di tab Kombo." },
    { name: "Hydra Spam", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h7p4e53_60-1p9e17_20-2m1e4_41-6p2e49_43i1x188-1x81-2x5d1x70-1x9u6x8-5x65-1x76-2x198-1x23-1x1s1x70-1x2-1x98-2x109-3x5", core: [], note: "#4 TH15 versi CorruptYT." },
    { name: "Mass Balloon LaLo", link: "https://link.clashofclans.com/en?action=CopyArmy&army=h2e41_5-6p2e35_43-1p9e17_48-7p4e53_52i1x188-1x76-1x57-1x10d1x70-1x120u16x199-5x198-2x10s2x10-4x11-3x5-1x98", core: ["Lava", "Balon"], note: "#5 TH15 versi CorruptYT." }
  ]
};

let metaTH = 19;
function renderMetaChips() {
  $("metaChips").innerHTML = [19, 18, 17, 16, 15].map(th =>
    `<button type="button" class="st-chip" data-th="${th}" aria-pressed="${metaTH === th}">TH${th}</button>`).join("");
  document.querySelectorAll("#metaChips .st-chip").forEach(ch => ch.addEventListener("click", () => {
    metaTH = +ch.dataset.th; renderMetaChips(); renderMeta();
  }));
}
function coreTiles(core) {
  if (!core || !core.length) return "";
  return `<div class="st-meta-core">${core.map(n => {
    const slug = TILE_ICONS[n];
    const img = slug ? `<img class="st-tile-img" src="assets/troops/${slug}.png" alt="${esc(n)}" onload="this.classList.add('ok')" onerror="this.remove()">` : "";
    return `<div class="st-tile mini"><div class="st-tile-box" style="background:${TILE_COLORS[n] || "#475569"}">${img}<span class="st-tile-fb">${esc(n)}</span></div><div class="st-tile-name">${esc(n)}</div></div>`;
  }).join("")}</div>`;
}
function renderMeta() {
  const items = META[metaTH] || [];
  $("metaList").innerHTML =
    `<div class="st-meta-head"><b>🔥 Meta Desember 2026</b> · diperbarui ${META_UPDATED}<br>
     Army populer ranked/war TH${metaTH} menurut ranking kreator — bukan statistik win-rate.
     Sumber: ${META_SOURCE}. Link CopyArmy dari deskripsi video kreatornya — kartu lengkapnya juga ada di tab Kombo Serangan (label Meta).</div>`
    + items.map((m, i) => `
    <article class="st-card">
      <div class="st-card-top">
        <span style="display:flex;align-items:center;gap:10px"><span class="st-meta-rank">${i + 1}</span><span class="st-name">${esc(m.name)}</span></span>
        <span class="st-badges"><span class="st-th">TH${metaTH}</span></span>
      </div>
      ${coreTiles(m.core)}
      ${m.note ? `<div class="st-note">${esc(m.note)}</div>` : ""}
      ${m.link ? `<div class="st-actions"><a class="st-btn gold" href="${esc(m.link)}" target="_blank" rel="noopener">⚔️ Pakai Kombo Ini</a><button type="button" class="st-btn" data-copy="${esc(m.link)}">Salin Link</button></div>` : ""}
    </article>`).join("");
}

function setTab(which) {
  $("tabBtnBase").setAttribute("aria-selected", which === "base");
  $("tabBtnKombo").setAttribute("aria-selected", which === "kombo");
  $("tabBtnMeta").setAttribute("aria-selected", which === "meta");
  $("panelBase").hidden = which !== "base";
  $("panelKombo").hidden = which !== "kombo";
  $("panelMeta").hidden = which !== "meta";
}
$("tabBtnBase").addEventListener("click", () => setTab("base"));
$("tabBtnKombo").addEventListener("click", () => setTab("kombo"));
$("tabBtnMeta").addEventListener("click", () => setTab("meta"));
document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]");
  if (b) copyLink(b.dataset.copy);
});

renderBases();
renderChips();
renderCombos();
renderMetaChips();
renderMeta();
