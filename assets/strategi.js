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
// Ikon Squad (Fankit resmi, 128px WebP) di-embed data URI: upload biner PNG
// via GitHub connector terbukti rusak (UTF-8 expansion), jadi 7 ikon ini tidak
// diambil dari assets/troops/. Tile lain tetap file PNG seperti biasa.
const SQUAD_ICON_DATA = {
  "balloon-squad": "data:image/webp;base64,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",
  "minion-squad": "data:image/webp;base64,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",
  "barch-squad": "data:image/webp;base64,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",
  "healer-squad": "data:image/webp;base64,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",
  "golem-witch-squad": "data:image/webp;base64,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",
  "hog-rider-squad": "data:image/webp;base64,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",
  "miner-squad": "data:image/webp;base64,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",
};
const iconSrc = slug => SQUAD_ICON_DATA[slug] || `assets/troops/${slug}.png`;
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
      ? `<img class="st-tile-img" src="${iconSrc(slug)}" alt="${esc(n)}" onload="this.classList.add('ok')" onerror="this.remove()">`
      : "";
    return `<div class="st-tile${mini ? " mini" : ""}"><div class="st-tile-box" style="background:${TILE_COLORS[n] || "#475569"}">${img}<span class="st-tile-fb">${esc(n)}</span></div><div class="st-tile-name">${esc(n)}</div><div class="st-tile-n">×${c}</div></div>`;
  }).join("");
}

function siegeChip(name) {
  const slug = TILE_ICONS[name];
  const img = slug
    ? `<img src="${iconSrc(slug)}" alt="${esc(name)}" onerror="this.remove()">`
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

let thFilter = "Semua", srcFilter = "Semua";   // sumber: Semua | Meta | Clan
function renderChips() {
  $("thChips").innerHTML = ["Semua", "TH19", "TH18", "TH17", "TH16", "TH15"].map(f =>
    `<button type="button" class="st-chip" data-f="${f}" aria-pressed="${thFilter === f}">${f}</button>`).join("")
    + '<span class="st-chip-sep" aria-hidden="true"></span>'
    + ["Semua", "Meta", "Clan"].map(f =>
    `<button type="button" class="st-chip" data-src="${f}" aria-pressed="${srcFilter === f}">${f === "Semua" ? "Semua sumber" : f + " saja"}</button>`).join("");
  document.querySelectorAll("#thChips .st-chip").forEach(ch => ch.addEventListener("click", () => {
    if (ch.dataset.src) srcFilter = ch.dataset.src; else thFilter = ch.dataset.f;
    renderChips(); renderCombos();
  }));
}
function renderCombos() {
  const items = COMBOS.filter(c => (thFilter === "Semua" || ("TH" + c.th) === thFilter)
    && (srcFilter === "Semua" || (srcFilter === "Meta") === !!c.meta))
    .slice().sort((a, b) => b.th - a.th);
  let lastTH = null;
  $("comboList").innerHTML = items.map(c => {
    const head = (thFilter === "Semua" && c.th !== lastTH) ? `<h2 class="st-th-head">Town Hall ${c.th}</h2>` : "";
    lastTH = c.th;
    return head + `
    <article class="st-card" id="kombo-${c.th}-${esc(c.name).replace(/[^A-Za-z0-9]+/g, "-")}">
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
    </article>`;
  }).join("") || '<div class="st-empty">Tidak ada kombo untuk filter ini.</div>';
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
    const img = slug ? `<img class="st-tile-img" src="${iconSrc(slug)}" alt="${esc(n)}" onload="this.classList.add('ok')" onerror="this.remove()">` : "";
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
      <div class="st-actions">${m.link ? `<a class="st-btn gold" href="${esc(m.link)}" target="_blank" rel="noopener">⚔️ Pakai Kombo Ini</a><button type="button" class="st-btn" data-copy="${esc(m.link)}">Salin Link</button>` : ""}<button type="button" class="st-btn" data-goto-kombo="${esc(m.name)}" data-goto-th="${metaTH}">Lihat kartu lengkap</button></div>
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
  const g = e.target.closest("[data-goto-kombo]");
  if (g) {
    thFilter = "TH" + g.dataset.gotoTh; srcFilter = "Meta";
    renderChips(); renderCombos(); setTab("kombo");
    const el = document.getElementById("kombo-" + g.dataset.gotoTh + "-" + g.dataset.gotoKombo.replace(/[^A-Za-z0-9]+/g, "-"));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }
});

renderBases();
renderChips();
renderCombos();
renderMetaChips();
renderMeta();
