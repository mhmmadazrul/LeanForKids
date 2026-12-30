/* =====================================================================
   ALL WORDS IN THE GAMES. Change wording here, nothing else needed.
   en = English, ms = Bahasa Malaysia. Lean terms stay in English.
   {n} and similar are filled in by the game.
   ===================================================================== */
const TEXT = {
  en: {
    title: 'Lean for Kids',
    pickGame: 'Pick a game',
    g1: '5S Rescue', g2: 'Load the Ship', g3: 'Mistake-Proof It', g4: 'Waste Hunter',
    g1s: 'Clean up the workshop', g2s: 'Find a better way to load', g3s: 'Stop the mistake for good', g4s: 'Spot the wasted work',
    play: 'Play', start: 'Start', back: 'Back', next: 'Next', nextTeam: 'Next team', leaderboard: 'Leaderboard',
    primary: 'Primary school', secondary: 'Secondary school', primaryS: 'Primary', secondaryS: 'Secondary',
    teamTitle: 'What is your team name?', teamHint: 'Tap the letters', space: 'Space', del: 'Delete',
    chooseLevel: 'Choose your school', renameTitle: 'Change team name', save: 'Save',
    howTo: 'How to play', time: 'Time', score: 'Score', go: 'Go!', timeUp: 'Time is up!', greatWork: 'Great work!',
    holdExit: 'Hold to exit',
    yourScore: 'Your score', rank: 'You are number {n} of {total}', noScores: 'No scores yet. Be the first team!',
    points: 'points', learned: 'What we learned',

    // 5S Rescue
    h1a: 'Work together. All 4 can touch at the same time.', h1b: 'Bin the junk. Put each tool on its shape.', h1c: 'Wipe the dirt. Then keep it clean!',
    s1: 'Sort', s2: 'Set in order', s3: 'Shine', s4: 'Standardize', s5: 'Sustain',
    s1d: 'Drag the junk into the bin. Keep the good tools!', s2d: 'Drag each tool onto its shape.', s3d: 'Wipe away the dirt with your hands.',
    s4d: 'Tap the picture that shows the right way.', s5d: 'Keep it clean! Tap every new mess.',
    keepTool: 'We need this tool!', notHere: 'Not this shape', lookAgain: 'Look again',
    l1: 'A tidy place makes work faster and safer. Everyone keeps it that way, every day.',
    r1: 'New mess cleaned: {n} of {total}',

    // Load the Ship
    h2a: 'Drag every container onto the ship.', h2b: 'Play 3 rounds. Each round works in a new way.', h2c: 'Watch what happens to your mistakes.',
    round: 'Round {n}', r2n1: 'No instructions', r2n2: 'With instructions', r2n3: 'Poka Yoke (Mistake Proof)',
    r2d1: 'Load the ship. Nobody told you how!', r2d2: 'Follow the steps on the right.', r2d3: 'Poka Yoke makes a mistake impossible. Each bay only takes the right container.',
    bay: 'Bay {n}', sop: 'Instructions', sopA: 'Each child takes one color.', sopA2: 'Read the city on the container.', sopB: 'Find its bay below.', sopC: 'Heavy goes in first. Light goes on top.', sopD: 'Drop it in the bay.',
    noSop: 'No instructions today. Good luck!', pokaInfo: 'Wrong container? The bay will not open.',
    wrongBay: 'It does not fit!', heavyFirst: 'Heavier one first!',
    right: 'Right', wrong: 'Wrong', notLoaded: 'Not loaded', nextRound: 'Next round', seeResult: 'See result',
    l2: 'Same team, better process. When mistakes happen, fix the process, not the people.',
    r2: 'Right containers in each round',

    // Mistake-Proof It
    h3a: 'Look at the problem.', h3b: 'Talk together. Pick 1 answer.', h3c: 'The best answer makes the mistake impossible.',
    caseN: 'Problem {n} of {total}', whichFix: 'What stops this mistake for good?',
    stillWrong: 'It can still happen. Try again!', fixed: 'Fixed for good!',
    l3: 'Signs and reminders help, but people still forget. Poka Yoke (Mistake Proof) makes the mistake impossible, or stops it right away.',
    r3: 'Right on the first try: {n} of {total}',

    // Waste Hunter
    h4a: 'Each child picks one picture and stands in front of it.', h4b: 'Tap the waste. Waste is work that helps nobody.', h4c: 'Do not tap good work!',
    lane1: 'Ship', lane2: 'Containers', lane3: 'Store room', lane4: 'Truck',
    goodWork: 'That is good work!', onlyNow: 'Now tap only: {w}', notThis: 'Not that one!',
    w_waiting: 'Waiting', w_defects: 'Defects', w_inventory: 'Too much stock', w_motion: 'Extra walking', w_transport: 'Extra moving',
    w_over: 'Making too much', w_extra: 'Extra steps', w_talent: 'Unused ideas',
    l4: 'Waste hides in everyday work. When you can see it, you can remove it.',
    r4: 'Waste found: {n}. Wrong taps: {bad}.',

    // Coordinator
    coach: 'Coordinator', enterPin: 'Enter the PIN', wrongPin: 'Wrong PIN. Try again.', tvGame: 'Game on this TV', allGames: 'All 4 games',
    language: 'Language', sound: 'Sound', on: 'On', off: 'Off', manage: 'Edit scores', tvTest: 'Test this TV', fullScreen: 'Full screen',
    clear: 'Clear scores for this game', clearAgain: 'Tap again to clear all', cleared: 'Scores cleared', remove: 'Remove', rename: 'Rename', sure: 'Sure?',
    syncOff: 'Supabase is not set. Scores are saved on this TV only.', syncOk: 'All scores are saved online.', syncWait: '{n} changes waiting to upload. They are safe on this TV.',
    testTouch: 'Put all your fingers on the screen', testNow: 'Touching now', testMax: 'Most at once', testSpeed: 'Speed (frames per second)', testGfx: 'Graphics',
    testOwn: 'Your own pictures in use: {n}', testGood: 'This screen is ready for 4 players.', testMore: 'We need at least 4 touches at once.', testSlow: 'This browser is slow. Try a laptop.', testCanvas: 'Basic graphics only. Try a laptop.'
  },

  ms: {
    title: 'Lean for Kids',
    pickGame: 'Pilih permainan',
    g1: 'Misi 5S', g2: 'Muatkan Kapal', g3: 'Kalis Silap', g4: 'Pemburu Waste',
    g1s: 'Kemaskan bengkel', g2s: 'Cari cara muat yang lebih baik', g3s: 'Hentikan kesilapan', g4s: 'Cari kerja yang sia-sia',
    play: 'Main', start: 'Mula', back: 'Kembali', next: 'Seterusnya', nextTeam: 'Pasukan seterusnya', leaderboard: 'Papan markah',
    primary: 'Sekolah rendah', secondary: 'Sekolah menengah', primaryS: 'Rendah', secondaryS: 'Menengah',
    teamTitle: 'Apakah nama pasukan anda?', teamHint: 'Sentuh huruf', space: 'Jarak', del: 'Padam',
    chooseLevel: 'Pilih sekolah anda', renameTitle: 'Tukar nama pasukan', save: 'Simpan',
    howTo: 'Cara bermain', time: 'Masa', score: 'Markah', go: 'Mula!', timeUp: 'Masa tamat!', greatWork: 'Syabas!',
    holdExit: 'Tekan lama untuk keluar',
    yourScore: 'Markah anda', rank: 'Anda nombor {n} daripada {total}', noScores: 'Belum ada markah. Jadilah pasukan pertama!',
    points: 'markah', learned: 'Apa yang kita belajar',

    h1a: 'Bekerjasama. Semua 4 pemain boleh sentuh serentak.', h1b: 'Buang sampah. Letak alat pada bentuknya.', h1c: 'Lap kotoran. Kemudian kekalkan bersih!',
    s1: 'Sort', s2: 'Set in order', s3: 'Shine', s4: 'Standardize', s5: 'Sustain',
    s1d: 'Heret sampah ke dalam tong. Simpan alat yang elok!', s2d: 'Heret setiap alat ke bentuknya.', s3d: 'Lap kotoran dengan tangan anda.',
    s4d: 'Sentuh gambar yang menunjukkan cara yang betul.', s5d: 'Kekalkan bersih! Sentuh setiap kotoran baharu.',
    keepTool: 'Kita perlukan alat ini!', notHere: 'Bukan bentuk ini', lookAgain: 'Lihat semula',
    l1: 'Tempat yang kemas menjadikan kerja lebih cepat dan selamat. Semua orang menjaganya setiap hari.',
    r1: 'Kotoran baharu dibersihkan: {n} daripada {total}',

    h2a: 'Heret semua kontena ke atas kapal.', h2b: 'Main 3 pusingan. Setiap pusingan ada cara baharu.', h2c: 'Lihat apa yang berlaku pada kesilapan anda.',
    round: 'Pusingan {n}', r2n1: 'Tiada arahan', r2n2: 'Dengan arahan', r2n3: 'Poka Yoke (Kalis Silap)',
    r2d1: 'Muatkan kapal. Tiada siapa beritahu caranya!', r2d2: 'Ikut langkah di sebelah kanan.', r2d3: 'Poka Yoke menjadikan kesilapan mustahil. Setiap petak hanya terima kontena yang betul.',
    bay: 'Petak {n}', sop: 'Arahan', sopA: 'Setiap pemain ambil satu warna.', sopA2: 'Baca nama bandar pada kontena.', sopB: 'Cari petaknya di bawah.', sopC: 'Yang berat masuk dahulu. Yang ringan di atas.', sopD: 'Letakkan di dalam petak.',
    noSop: 'Tiada arahan hari ini. Semoga berjaya!', pokaInfo: 'Salah kontena? Petak tidak akan terbuka.',
    wrongBay: 'Tidak muat!', heavyFirst: 'Yang lebih berat dahulu!',
    right: 'Betul', wrong: 'Salah', notLoaded: 'Belum dimuat', nextRound: 'Pusingan seterusnya', seeResult: 'Lihat keputusan',
    l2: 'Pasukan sama, proses lebih baik. Jika berlaku kesilapan, baiki proses, bukan salahkan orang.',
    r2: 'Kontena yang betul dalam setiap pusingan',

    h3a: 'Lihat masalahnya.', h3b: 'Bincang bersama. Pilih 1 jawapan.', h3c: 'Jawapan terbaik menjadikan kesilapan mustahil berlaku.',
    caseN: 'Masalah {n} daripada {total}', whichFix: 'Apa yang boleh menghentikan kesilapan ini?',
    stillWrong: 'Ia masih boleh berlaku. Cuba lagi!', fixed: 'Masalah selesai!',
    l3: 'Papan tanda dan peringatan membantu, tetapi orang masih boleh terlupa. Poka Yoke (Kalis Silap) menjadikan kesilapan mustahil, atau terus menghentikannya.',
    r3: 'Betul pada cubaan pertama: {n} daripada {total}',

    h4a: 'Setiap pemain pilih satu gambar dan berdiri di depannya.', h4b: 'Sentuh waste. Waste ialah kerja yang sia-sia.', h4c: 'Jangan sentuh kerja yang baik!',
    lane1: 'Kapal', lane2: 'Kontena', lane3: 'Bilik stor', lane4: 'Lori',
    goodWork: 'Itu kerja yang baik!', onlyNow: 'Sekarang sentuh ini sahaja: {w}', notThis: 'Bukan yang itu!',
    w_waiting: 'Menunggu', w_defects: 'Barang rosak', w_inventory: 'Stok berlebihan', w_motion: 'Terlalu banyak berjalan', w_transport: 'Terlalu banyak memindah',
    w_over: 'Terlebih buat', w_extra: 'Langkah berlebihan', w_talent: 'Idea tidak digunakan',
    l4: 'Waste tersembunyi dalam kerja harian. Apabila kita nampak, kita boleh hapuskannya.',
    r4: 'Waste dijumpai: {n}. Salah sentuh: {bad}.',

    coach: 'Penyelaras', enterPin: 'Masukkan PIN', wrongPin: 'PIN salah. Cuba lagi.', tvGame: 'Permainan di TV ini', allGames: 'Semua 4 permainan',
    language: 'Bahasa', sound: 'Bunyi', on: 'Buka', off: 'Tutup', manage: 'Ubah markah', tvTest: 'Uji TV ini', fullScreen: 'Skrin penuh',
    clear: 'Padam markah permainan ini', clearAgain: 'Sentuh sekali lagi untuk padam', cleared: 'Markah dipadam', remove: 'Buang', rename: 'Tukar nama', sure: 'Pasti?',
    syncOff: 'Supabase belum ditetapkan. Markah disimpan di TV ini sahaja.', syncOk: 'Semua markah telah disimpan dalam talian.', syncWait: '{n} perubahan menunggu dimuat naik. Ia selamat di TV ini.',
    testTouch: 'Letak semua jari anda pada skrin', testNow: 'Sentuhan sekarang', testMax: 'Paling banyak serentak', testSpeed: 'Kelajuan (bingkai sesaat)', testGfx: 'Grafik',
    testOwn: 'Gambar anda yang digunakan: {n}', testGood: 'Skrin ini sedia untuk 4 pemain.', testMore: 'Kita perlukan sekurang-kurangnya 4 sentuhan serentak.', testSlow: 'Pelayar ini perlahan. Cuba komputer riba.', testCanvas: 'Grafik asas sahaja. Cuba komputer riba.'
  }
};

/* Problems for Mistake-Proof It.
   fix = the right answer, alt = sounds useful but does not stop it, gen = common weak answers.
   Each answer is [picture name, English, Bahasa Malaysia]. */
const WEAK = {
  sign: ['i_sign', 'Put up a sign', 'Letak papan tanda'],
  mop: ['i_mop', 'Clean up after it', 'Bersihkan selepas itu'],
  remind: ['i_horn', 'Remind everyone', 'Ingatkan semua orang'],
  care: ['i_eye', 'Be more careful', 'Lebih berhati-hati']
};
const CASES = [
  { art: 'sink', en: 'Someone forgot to turn off the tap. The sink floods!', ms: 'Seseorang terlupa tutup paip. Sinki melimpah!',
    fix: ['i_hole', 'Add a hole near the top', 'Tambah lubang dekat atas'], alt: ['i_tap', 'Use a bigger tap', 'Guna paip lebih besar'], gen: ['mop', 'sign'],
    whyEn: 'Extra water drains out by itself.', whyMs: 'Air berlebihan keluar dengan sendiri.' },
  { art: 'plug', en: 'The plug goes in the wrong way. Zap!', ms: 'Plag dipasang terbalik. Zap!',
    fix: ['i_key', 'Shape it to fit one way', 'Bentuk yang muat satu arah'], alt: ['i_paint', 'Paint the plug red', 'Cat plag warna merah'], gen: ['care', 'sign'],
    whyEn: 'The wrong way simply does not fit.', whyMs: 'Arah yang salah memang tidak muat.' },
  { art: 'bag', en: 'Off to school, but the bag is still at home!', ms: 'Pergi sekolah, tetapi beg tertinggal di rumah!',
    fix: ['i_hook', 'Hang it on the door handle', 'Gantung pada tombol pintu'], alt: ['i_bigbag', 'Buy a bigger bag', 'Beli beg lebih besar'], gen: ['remind', 'care'],
    whyEn: 'You must touch the bag to open the door.', whyMs: 'Anda mesti pegang beg untuk buka pintu.' },
  { art: 'lift', en: 'The lift door closes on a person!', ms: 'Pintu lif tertutup pada orang!',
    fix: ['i_sensor', 'Add a sensor to the door', 'Pasang sensor pada pintu'], alt: ['i_slow', 'Close the door slowly', 'Tutup pintu perlahan-lahan'], gen: ['sign', 'remind'],
    whyEn: 'The sensor sees you and opens the door.', whyMs: 'Sensor nampak anda dan membuka pintu.' },
  { art: 'washer', en: 'The washer is opened while full of water!', ms: 'Mesin basuh dibuka semasa penuh air!',
    fix: ['i_lock', 'Lock the door while it runs', 'Kunci pintu semasa berjalan'], alt: ['i_bigdoor', 'Make the door bigger', 'Besarkan pintu'], gen: ['mop', 'care'],
    whyEn: 'The door cannot open until the water is gone.', whyMs: 'Pintu tidak boleh dibuka sehingga air habis.' },
  { art: 'form', secondaryOnly: true, en: 'A form is sent without a phone number.', ms: 'Borang dihantar tanpa nombor telefon.',
    fix: ['i_grey', 'Block Send until it is full', 'Sekat Hantar sehingga lengkap'], alt: ['i_bigtext', 'Make the words bigger', 'Besarkan tulisan'], gen: ['remind', 'care'],
    whyEn: 'You cannot send a form with a gap.', whyMs: 'Borang yang tidak lengkap tidak boleh dihantar.' },
  { art: 'crane', secondaryOnly: true, en: 'The crane lifts the box, and the truck goes up too!', ms: 'Kren angkat kontena, lori pun terangkat!',
    fix: ['i_sensor', 'Sensor blocks the lift if locked', 'Sensor sekat kren jika terkunci'], alt: ['i_rope', 'Use a stronger rope', 'Guna tali lebih kuat'], gen: ['care', 'sign'],
    whyEn: 'The crane cannot lift while the truck is still locked on.', whyMs: 'Kren tidak boleh angkat selagi lori masih terkunci.' }
];
