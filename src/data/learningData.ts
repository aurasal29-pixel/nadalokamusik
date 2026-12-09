import type {
  DrillQuestion,
  MatchingPairItem,
  TutorialSection,
} from '../types/music';

export const LEARNING_OBJECTIVES: string[] = [
  'Mengidentifikasi perbedaan fungsi enam unsur pokok musik (Irama, Melodi, Harmoni, Tempo, Dinamika, Timbre) secara visual dan auditori.',
  'Membedakan konsep yang sering tertukar, seperti rangkaian nada mendatar (melodi) dengan paduan nada serentak (harmoni), serta pola ketukan (irama) dengan kecepatan lagu (tempo).',
  'Mengeksplorasi tangga nada diatonis, interval nada, variasi tempo (BPM), tingkat dinamika, dan warna bunyi instrumen melalui alat musik virtual sebelum praktik langsung di kelas.',
];

export const TUTORIAL_SECTIONS: TutorialSection[] = [
  {
    id: 'irama',
    order: 1,
    title: 'Irama / Ritme',
    subtitle: 'Pola panjang-pendek bunyi dan ketukan yang teratur',
    coreDefinition:
      'Irama (ritme) adalah rangkaian gerak bunyi yang teratur menurut pola ketukan dan nilai panjang-pendek nada dalam suatu birama (seperti 2/4, 3/4, atau 4/4).',
    keyPoints: [
      'Birama menentukan jumlah ketukan dalam satu ruas (contoh: 4/4 berarti 4 ketukan per birama).',
      'Aksen (tekanan kuat) umumnya jatuh pada ketukan pertama di setiap birama.',
      'Irama tetap ada meski tanpa perubahan tinggi-rendah nada (misalnya tepuk tangan atau permainan drum).',
    ],
    contrastBox: {
      title: 'Meluruskan Miskonsepsi: Irama vs Tempo',
      comparisonLeft: {
        label: 'Irama / Ritme',
        detail: 'Pola panjang-pendek bunyi dan diamnya (contoh: pola ketukan mars vs pola ketukan waltz 3/4).',
      },
      comparisonRight: {
        label: 'Tempo',
        detail: 'Ukuran cepat atau lambatnya ketukan dasar berjalan (diukur dalam BPM).',
      },
    },
    notationNote: 'Notasi nilai ketukan: Not penuh (4 ketuk), setengah (2 ketuk), seperempat (1 ketuk), seperdelapan (1/2 ketuk).',
    demos: [
      {
        id: 'irama-reguler',
        label: 'Dengarkan Pola Birama 4/4 (Mars)',
        description: 'Ketukan kuat di hitungan 1, diikuti ketukan stabil 2-3-4.',
        actionType: 'rhythm_regular',
      },
      {
        id: 'irama-sinkop',
        label: 'Dengarkan Pola Birama 3/4 (Waltz)',
        description: 'Pola tiga ketukan berulang: KUAT - ringan - ringan.',
        actionType: 'rhythm_syncopated',
      },
    ],
  },
  {
    id: 'melodi',
    order: 2,
    title: 'Melodi',
    subtitle: 'Rangkaian nada naik-turun yang dibunyikan berurutan',
    coreDefinition:
      'Melodi adalah susunan rangkaian nada (tinggi-rendah bunyi) yang bergerak secara horizontal atau berurutan dari waktu ke waktu sehingga membentuk lagu yang mudah diingat.',
    keyPoints: [
      'Tangga nada diatonis mayor (1-2-3-4-5-6-7-1̇) tersusun atas jarak interval 1 - 1 - 1/2 - 1 - 1 - 1 - 1/2.',
      'Interval adalah jarak tinggi-rendah antara dua nada (misalnya C ke E disebut terts, C ke G disebut kuint, C ke C atas disebut oktaf).',
      'Notasi dasar dapat ditulis menggunakan not angka (1–7), not huruf (C–B), maupun not balok di garis paranada.',
    ],
    contrastBox: {
      title: 'Meluruskan Miskonsepsi: Melodi vs Irama',
      comparisonLeft: {
        label: 'Melodi (Horizontal)',
        detail: 'Memiliki variasi tinggi-rendah nada (Do–Re–Mi) yang dinyanyikan satu per satu.',
      },
      comparisonRight: {
        label: 'Irama (Waktu)',
        detail: 'Mengatur kapan nada tersebut dibunyikan dan berapa lama durasinya.',
      },
    },
    notationNote: 'Contoh not angka C Mayor: 1 (C/Do) · 2 (D/Re) · 3 (E/Mi) · 4 (F/Fa) · 5 (G/Sol) · 6 (A/La) · 7 (B/Si) · 1̇ (C\'/Do tinggi).',
    demos: [
      {
        id: 'melodi-tangga',
        label: 'Putar Tangga Nada C Mayor',
        description: 'Urutan nada naik 1-2-3-4-5-6-7-1̇ yang membentuk fondasi melodi.',
        actionType: 'melody_scale',
      },
      {
        id: 'melodi-interval',
        label: 'Bandingkan Interval Kuint & Oktaf',
        description: 'Melompat dari C ke G (Kuint) lalu C ke C\' (Oktaf).',
        actionType: 'melody_interval',
      },
    ],
  },
  {
    id: 'harmoni',
    order: 3,
    title: 'Harmoni',
    subtitle: 'Paduan dua nada atau lebih yang dibunyikan serentak',
    coreDefinition:
      'Harmoni adalah keselarasan bunyi yang tercipta ketika dua nada atau lebih (umumnya tiga nada atau akor/triad) dibunyikan secara bersamaan (vertikal) untuk mengiringi melodi.',
    keyPoints: [
      'Akor triad dasar terdiri atas nada ke-1, ke-3, dan ke-5 (misalnya Akor C = C - E - G).',
      'Akor Mayor terdengar cerah dan mantap, sedangkan Akor Minor terdengar sendu atau lembut.',
      'Progresi akor (perpindahan akor seperti C → F → G → C) memberi arah dan nuansa emosional pada lagu.',
    ],
    contrastBox: {
      title: 'Meluruskan Miskonsepsi: Melodi vs Harmoni',
      comparisonLeft: {
        label: 'Melodi (Garis Tunggal)',
        detail: 'Nada dibunyikan bergantian satu demi satu membentuk alur nyanyian utama.',
      },
      comparisonRight: {
        label: 'Harmoni (Lapisan Vertikal)',
        detail: 'Beberapa nada dibunyikan serentak (akor) sebagai pengiring atau paduan suara.',
      },
    },
    notationNote: 'Susunan akor di tangga nada C Mayor: C (Mayor), Dm (Minor), Em (Minor), F (Mayor), G (Mayor), Am (Minor).',
    demos: [
      {
        id: 'harmoni-mayor-minor',
        label: 'Bandingkan Akor C Mayor vs A Minor',
        description: 'Dengarkan perubahan karakter cerah (Mayor) dan sendu (Minor).',
        actionType: 'harmony_major_minor',
      },
      {
        id: 'harmoni-progresi',
        label: 'Putar Progresi Akor C – F – G – C',
        description: 'Rangkaian akor pengiring populer dalam musik vokal maupun instrumen.',
        actionType: 'harmony_progression',
      },
    ],
  },
  {
    id: 'tempo',
    order: 4,
    title: 'Tempo',
    subtitle: 'Tingkat kecepatan jalannya ketukan dalam lagu',
    coreDefinition:
      'Tempo adalah ukuran cepat atau lambatnya kecepatan sebuah karya musik dimainkan, yang diukur secara objektif dengan satuan ketukan per menit atau BPM (Beats Per Minute).',
    keyPoints: [
      'Tempo lambat: Largo (40–59 BPM) dan Adagio (60–75 BPM), cocok untuk lagu khidmat.',
      'Tempo sedang: Andante (76–107 BPM) dan Moderato (108–119 BPM), seirama langkah berjalan.',
      'Tempo cepat: Allegro (120–155 BPM) hingga Presto (176–208 BPM), memberi kesan riang atau bersemangat.',
    ],
    contrastBox: {
      title: 'Pengaruh Tempo terhadap Karakter Lagu',
      comparisonLeft: {
        label: 'Largo / Adagio (< 76 BPM)',
        detail: 'Memberi ruang napas panjang, cocok untuk suasana haru, tenang, atau megah.',
      },
      comparisonRight: {
        label: 'Allegro / Presto (> 120 BPM)',
        detail: 'Meningkatkan energi, memicu rasa gembira, gagah, atau penuh ketegangan.',
      },
    },
    notationNote: 'Alat pengukur kecepatan ketukan yang digunakan musisi saat berlatih disebut Metronom.',
    demos: [
      {
        id: 'tempo-banding',
        label: 'Bandingkan Tempo Lambat (60 BPM) vs Cepat (144 BPM)',
        description: 'Melodi yang sama dimainkan dalam dua kecepatan berbeda.',
        actionType: 'tempo_slow_fast',
      },
    ],
  },
  {
    id: 'dinamika',
    order: 5,
    title: 'Dinamika',
    subtitle: 'Tinggi-rendahnya volume atau keras-lembutnya bunyi',
    coreDefinition:
      'Dinamika adalah perubahan tingkat kekerasan dan kelembutan bunyi dalam penyajian musik untuk menyampaikan ekspresi dan emosi tertentu.',
    keyPoints: [
      'Simbol bunyi lembut: pp (pianissimo / sangat lembut), p (piano / lembut), mp (mezzo piano / agak lembut).',
      'Simbol bunyi keras: mf (mezzo forte / agak keras), f (forte / keras), ff (fortissimo / sangat keras).',
      'Crescendo (<) berarti makin lama makin keras, sedangkan Decrescendo (>) berarti makin lama makin lembut.',
    ],
    contrastBox: {
      title: 'Meluruskan Miskonsepsi: Tinggi Nada vs Dinamika',
      comparisonLeft: {
        label: 'Tinggi Nada (Pitch)',
        detail: 'Frekuensi nada rendah (bass) atau nada tinggi (sopran), bukan soal volume.',
      },
      comparisonRight: {
        label: 'Dinamika (Volume)',
        detail: 'Besar-kecilnya intensitas tenaga/amplitudo bunyi: lembut (p) atau keras (f).',
      },
    },
    notationNote: 'Catatan: Dalam istilah musik, "Piano" (p) berarti lembut, berbeda dari nama alat musik piano.',
    demos: [
      {
        id: 'dinamika-banding',
        label: 'Dengarkan Kontras Dinamika (pp → f)',
        description: 'Nada C4–E4–G4 dimainkan sangat lembut lalu meningkat menjadi keras.',
        actionType: 'dynamic_soft_loud',
      },
    ],
  },
  {
    id: 'timbre',
    order: 6,
    title: 'Timbre (Warna Bunyi)',
    subtitle: 'Karakter khas suara yang membedakan sumber bunyi',
    coreDefinition:
      'Timbre adalah warna atau kualitas khas suatu bunyi yang memungkinkan telinga kita membedakan suara dua instrumen atau dua penyanyi meski keduanya membunyikan nada dan volume yang persis sama.',
    keyPoints: [
      'Dipengaruhi oleh bahan alat musik, bentuk ruang resonansi, cara memainkan (dipetik, ditiup, ditekan, dipukul), dan spektrum harmonik.',
      'Nada A4 (440 Hz) pada gitar terdengar berbeda dengan nada A4 (440 Hz) pada pianika atau piano.',
      'Pengaturan timbre (orkestrasi/aransemen) membuat komposisi musik terasa kaya dan tidak monoton.',
    ],
    contrastBox: {
      title: 'Contoh Sumber Bunyi Berdasarkan Cara Main',
      comparisonLeft: {
        label: 'Dipetik & Ditiup',
        detail: 'Gitar (kordofon, hangat & berdenting) vs Pianika/Flute (aerofon, jernih & menyambung).',
      },
      comparisonRight: {
        label: 'Ditekan & Dipukul',
        detail: 'Piano (tuts & palu senar, jernih bertenaga) vs Perkusi (membranofon/idiofon, ritmis tajam).',
      },
    },
    notationNote: 'Pada modul Simulasi berikutnya, kamu dapat mengganti keempat timbre ini secara langsung pada tuts virtual.',
    demos: [
      {
        id: 'timbre-banding',
        label: 'Bandingkan Nada Sama (C5) di 3 Instrumen',
        description: 'Urutan bunyi nada C5: Piano → Gitar → Pianika.',
        actionType: 'timbre_compare',
      },
    ],
  },
];

export const MATCHING_PAIRS_DECK: MatchingPairItem[] = [
  {
    id: 'm1',
    elementId: 'irama',
    term: 'Birama 3/4',
    definition: 'Pola tiga ketukan berulang tiap ruas (contohnya musik waltz)',
  },
  {
    id: 'm2',
    elementId: 'melodi',
    term: 'Interval Oktaf',
    definition: 'Jarak dua nada dengan nama sama tetapi tinggi berbeda satu tingkat (1 ke 1̇)',
  },
  {
    id: 'm3',
    elementId: 'harmoni',
    term: 'Akor Triad Mayor',
    definition: 'Tiga nada (1-3-5) dibunyikan serentak sehingga berkarakter cerah',
  },
  {
    id: 'm4',
    elementId: 'tempo',
    term: 'Allegro',
    definition: 'Istilah kecepatan lagu bertempo cepat dan riang (120–155 BPM)',
  },
  {
    id: 'm5',
    elementId: 'dinamika',
    term: 'Crescendo (<)',
    definition: 'Perubahan volume bunyi yang berangsur-angsur semakin keras',
  },
  {
    id: 'm6',
    elementId: 'timbre',
    term: 'Warna Bunyi (Timbre)',
    definition: 'Ciri khas suara yang membedakan gitar dan pianika pada nada yang sama',
  },
  {
    id: 'm7',
    elementId: 'tempo',
    term: 'Largo',
    definition: 'Tanda kecepatan sangat lambat dan khidmat (40–59 BPM)',
  },
  {
    id: 'm8',
    elementId: 'dinamika',
    term: 'Pianissimo (pp)',
    definition: 'Tanda dinamika yang meminta bunyi dimainkan sangat lembut',
  },
];

export const DRILL_QUESTIONS: DrillQuestion[] = [
  {
    id: 'd1',
    elementId: 'irama',
    elementLabel: 'Irama / Ritme',
    type: 'konsep',
    prompt: 'Apa yang membedakan antara unsur Irama (Ritme) dengan Tempo dalam sebuah pertunjukan musik?',
    options: [
      'Irama mengatur pola panjang-pendek ketukan bunyi, sedangkan Tempo mengatur kecepatan jalannya ketukan (BPM).',
      'Irama mengatur tinggi-rendah nada lagu, sedangkan Tempo mengatur keras-lembutnya suara.',
      'Irama hanya dimiliki oleh alat musik melodis, sedangkan Tempo hanya untuk drum.',
      'Irama dan Tempo adalah istilah yang sama untuk menyebut kecepatan sebuah lagu.',
    ],
    correctIndex: 0,
    explanation:
      'Benar! Irama adalah pola panjang-pendek bunyi serta letak aksen dalam birama, sedangkan Tempo adalah seberapa cepat atau lambat ketukan dasar itu berjalan.',
  },
  {
    id: 'd2',
    elementId: 'irama',
    elementLabel: 'Irama / Ritme',
    type: 'studi-kasus-bunyi',
    prompt: 'Putar contoh ketukan di atas. Berdasarkan aksen ketukan kuat dan jumlah hitungannya, pola birama apakah yang terdengar?',
    audioDemo: { label: 'Putar Pola Ketukan', kind: 'rhythm_waltz' },
    options: [
      'Birama 3/4 (pola tiga ketuk: kuat - ringan - ringan)',
      'Birama 2/4 (pola dua ketuk: kuat - ringan)',
      'Birama 4/4 (pola empat ketuk: kuat - ringan - agak kuat - ringan)',
      'Ketukan bebas tanpa birama',
    ],
    correctIndex: 0,
    explanation:
      'Tepat! Pada rekaman sintetis tersebut terdengar pola berulang 1-2-3 dengan aksen kuat di ketukan pertama (1), yang merupakan ciri khas birama 3/4 (waltz).',
  },
  {
    id: 'd3',
    elementId: 'irama',
    elementLabel: 'Irama / Ritme',
    type: 'konsep',
    prompt: 'Dalam penulisan notasi musik dasar, jika satu ketuk diwakili oleh not seperempat, berapakah nilai ketukan dari satu buah not setengah?',
    options: ['1 ketuk', '2 ketuk', '4 ketuk', '1/2 ketuk'],
    correctIndex: 1,
    explanation:
      'Not setengah bernilai dua kali not seperempat. Jika birama berpenyebut 4 (misal 4/4), not seperempat bernilai 1 ketuk dan not setengah bernilai 2 ketuk.',
  },
  {
    id: 'd4',
    elementId: 'melodi',
    elementLabel: 'Melodi',
    type: 'konsep',
    prompt: 'Bagaimana urutan jarak interval nada pada tangga nada diatonis Mayor (seperti C Mayor: C-D-E-F-G-A-B-C\')?',
    options: [
      '1 - 1/2 - 1 - 1 - 1/2 - 1 - 1',
      '1 - 1 - 1/2 - 1 - 1 - 1 - 1/2',
      '1 - 1 - 1 - 1/2 - 1 - 1 - 1/2',
      '1/2 - 1 - 1 - 1 - 1/2 - 1 - 1',
    ],
    correctIndex: 1,
    explanation:
      'Tangga nada diatonis Mayor selalu memiliki pola jarak 1 - 1 - 1/2 - 1 - 1 - 1 - 1/2. Jarak setengah (1/2) berada di antara E–F (Mi–Fa) dan B–C\' (Si–Do tinggi).',
  },
  {
    id: 'd5',
    elementId: 'melodi',
    elementLabel: 'Melodi',
    type: 'studi-kasus-bunyi',
    prompt: 'Dengarkan dua nada yang dimainkan berurutan berikut (C4 lalu G4, atau 1 ke 5). Disebut interval apakah jarak antara kedua nada tersebut?',
    audioDemo: { label: 'Putar Interval Nada', kind: 'interval_kuint' },
    options: [
      'Terts Besar (jarak 3 langkah nada)',
      'Kuart Murni (jarak 4 langkah nada)',
      'Kuint Murni (jarak 5 langkah nada)',
      'Oktaf Murni (jarak 8 langkah nada)',
    ],
    correctIndex: 2,
    explanation:
      'Dari C ke G melewati 5 nama nada (C-D-E-F-G), yaitu nada ke-1 hingga ke-5 (7 semitone). Jarak ini disebut Kuint Murni (Perfect Fifth).',
  },
  {
    id: 'd6',
    elementId: 'melodi',
    elementLabel: 'Melodi',
    type: 'konsep',
    prompt: 'Dalam not angka, angka 5 (Sol) yang diikuti tanda garis miring atau titik tanda naik setengah nada (#/kres) menjadi "5/" dibaca sebagai...',
    options: ['Sa', 'Sel', 'Fi', 'Ri'],
    correctIndex: 1,
    explanation:
      'Dalam solmisasi kromatis naik: Do(1)-Di(1/), Re(2)-Ri(2/), Fa(4)-Fi(4/), Sol(5)-Sel(5/), La(6)-Li(6/). Jadi G# (5/) dibaca Sel.',
  },
  {
    id: 'd7',
    elementId: 'harmoni',
    elementLabel: 'Harmoni',
    type: 'konsep',
    prompt: 'Sebuah kelompok paduan suara menyanyikan lagu "Indonesia Raya" dengan pembagian suara Sopran, Alto, Tenor, dan Bas secara bersamaan. Unsur musik apakah yang paling menonjol dari perpaduan suara serentak tersebut?',
    options: ['Tempo', 'Harmoni', 'Timbre tunggal', 'Irama perkusi'],
    correctIndex: 1,
    explanation:
      'Harmoni muncul ketika dua nada atau lebih dibunyikan serentak secara selaras, seperti pembagian suara Sopran-Alto-Tenor-Bas atau permainan akor pengiring.',
  },
  {
    id: 'd8',
    elementId: 'harmoni',
    elementLabel: 'Harmoni',
    type: 'studi-kasus-bunyi',
    prompt: 'Dengarkan bunyi akor yang diputar di atas. Berdasarkan nuansa karakternya yang sendu dan melankolis, jenis akor apakah itu?',
    audioDemo: { label: 'Putar Contoh Akor', kind: 'harmony_minor' },
    options: [
      'Akor Mayor (cerah dan mantap)',
      'Akor Minor (sendu dan lembut)',
      'Melodi tunggal tanpa iringan',
      'Pola irama mars',
    ],
    correctIndex: 1,
    explanation:
      'Bunyi yang diputar adalah Akor A Minor (A-C-E). Interval terts kecil di bagian bawahnya menghasilkan nuansa emosional yang lebih lembut dan sendu dibanding Akor Mayor.',
  },
  {
    id: 'd9',
    elementId: 'harmoni',
    elementLabel: 'Harmoni',
    type: 'konsep',
    prompt: 'Nada apa sajakah yang menyusun Akor F Mayor pada tangga nada C Mayor?',
    options: [
      'C - E - G (1 - 3 - 5)',
      'D - F - A (2 - 4 - 6)',
      'F - A - C\' (4 - 6 - 1̇)',
      'G - B - D\' (5 - 7 - 2̇)',
    ],
    correctIndex: 2,
    explanation:
      'Akor F Mayor dibangun dari nada dasar F (4), nada ketiga di atasnya yaitu A (6), dan nada kelima yaitu C\' (1̇).',
  },
  {
    id: 'd10',
    elementId: 'tempo',
    elementLabel: 'Tempo',
    type: 'konsep',
    prompt: 'Seorang konduktor mengarahkan orkestra memainkan lagu perjuangan bertempo 132 BPM dengan semangat riang dan energik. Istilah tempo apakah yang sesuai untuk 132 BPM?',
    options: ['Largo', 'Adagio', 'Andante', 'Allegro'],
    correctIndex: 3,
    explanation:
      'Allegro mencakup rentang 120–155 BPM yang berkarakter cepat, riang, dan bersemangat. Largo (<60 BPM) dan Adagio (60–75 BPM) adalah tempo lambat.',
  },
  {
    id: 'd11',
    elementId: 'tempo',
    elementLabel: 'Tempo',
    type: 'studi-kasus-bunyi',
    prompt: 'Putar potongan melodi di atas. Kecepatan ketukan yang terdengar sekitar 52 BPM (sangat lambat dan khidmat). Termasuk golongan tempo apakah itu?',
    audioDemo: { label: 'Putar Contoh Tempo', kind: 'tempo_largo' },
    options: ['Presto', 'Allegro', 'Largo', 'Vivace'],
    correctIndex: 2,
    explanation:
      'Pada 52 BPM, jarak antarketukan terasa sangat panjang dan khidmat, sesuai dengan kategori Largo (40–59 BPM).',
  },
  {
    id: 'd12',
    elementId: 'tempo',
    elementLabel: 'Tempo',
    type: 'konsep',
    prompt: 'Istilah tempo "Andante" memiliki arti harfiah yang berkaitan dengan gerakan manusia, yaitu...',
    options: [
      'Berlari sekencang-kencangnya',
      'Berjalan santai dengan langkah teratur',
      'Berhenti mendadak',
      'Melompat dengan sangat cepat',
    ],
    correctIndex: 1,
    explanation:
      'Andante berasal dari bahasa Italia yang berarti "berjalan" (76–107 BPM), menggambarkan kecepatan sedang yang nyaman dan mengalir alami.',
  },
  {
    id: 'd13',
    elementId: 'dinamika',
    elementLabel: 'Dinamika',
    type: 'konsep',
    prompt: 'Pada partitur musik tertera simbol dinamika "ff" (fortissimo) lalu berubah menjadi tanda ">". Instruksi apa yang harus dilakukan pemain musik?',
    options: [
      'Memainkan nada setinggi mungkin lalu berhenti',
      'Memainkan bunyi sangat keras lalu berangsur melembut (decrescendo)',
      'Memainkan sangat lembut lalu makin cepat',
      'Mengulang bagian lagu dari awal',
    ],
    correctIndex: 1,
    explanation:
      'Simbol "ff" (fortissimo) berarti sangat keras, sedangkan tanda ">" (decrescendo / diminuendo) berarti volume bunyi diturunkan secara bertahap menjadi semakin lembut.',
  },
  {
    id: 'd14',
    elementId: 'dinamika',
    elementLabel: 'Dinamika',
    type: 'studi-kasus-bunyi',
    prompt: 'Dengarkan potongan nada berikut. Perubahan apakah yang paling jelas terjadi pada bunyi tersebut?',
    audioDemo: { label: 'Putar Contoh Dinamika', kind: 'dynamic_ff' },
    options: [
      'Dimainkan dengan dinamika keras dan bertenaga (forte / fortissimo)',
      'Dimainkan dengan dinamika sangat lembut seperti berbisik (pianissimo)',
      'Berubah jenis instrumen dari drum ke flute',
      'Berubah tempo menjadi sangat lambat',
    ],
    correctIndex: 0,
    explanation:
      'Amplitudo bunyi yang terdengar kuat dan penuh menandakan penggunaan dinamika keras (f / ff), bukan kelembutan pp.',
  },
  {
    id: 'd15',
    elementId: 'dinamika',
    elementLabel: 'Dinamika',
    type: 'konsep',
    prompt: 'Mengapa pemahaman tentang dinamika sangat penting saat siswa kelas X berlatih ansambel gabungan (vokal, gitar, dan pianika)?',
    options: [
      'Agar semua pemain meniup dan memetik sekuat tenaga setiap saat',
      'Agar volume pengiring dapat ditahan lebih lembut (p/mp) sehingga melodi utama atau vokal terdengar seimbang',
      'Agar tempo lagu tidak berubah-ubah',
      'Agar gitar berbunyi persis sama seperti pianika',
    ],
    correctIndex: 1,
    explanation:
      'Pengaturan dinamika menjaga keseimbangan (balance) dalam ansambel: instrumen pengiring menyesuaikan volume (misal mp/mf) agar melodi utama tetap menonjol.',
  },
  {
    id: 'd16',
    elementId: 'timbre',
    elementLabel: 'Timbre',
    type: 'konsep',
    prompt: 'Dua siswa membunyikan nada G4 (392 Hz) dengan volume yang sama keras (mf), tetapi satu memakai gitar dan satu lagi memakai pianika. Mengapa telinga kita tetap bisa membedakan kedua suara tersebut?',
    options: [
      'Karena keduanya memiliki perbedaan Tempo',
      'Karena keduanya memiliki perbedaan Timbre (warna bunyi)',
      'Karena gitar selalu bernada lebih tinggi daripada pianika',
      'Karena pianika tidak memiliki frekuensi nada',
    ],
    correctIndex: 1,
    explanation:
      'Timbre (warna bunyi) ditentukan oleh bahan instrumen, ruang resonansi, dan cara membunyikannya (petik vs tiup), sehingga nada dan volume yang sama tetap terdengar berbeda khasnya.',
  },
  {
    id: 'd17',
    elementId: 'timbre',
    elementLabel: 'Timbre',
    type: 'studi-kasus-bunyi',
    prompt: 'Dengarkan warna suara instrumen yang memainkan melodi pendek ini. Karakter suara instrumen manakah yang terdengar?',
    audioDemo: { label: 'Putar Warna Suara Instrumen', kind: 'timbre_pianika' },
    options: [
      'Pianika / Alat tiup reed (bunyi jernih, rata, dan bersambung)',
      'Gitar akustik petik (dentingan cepat yang meluruh)',
      'Drum perkusi (hentakan pendek tanpa tinggi nada diatonis)',
      'Gong besar (gemuruh rendah panjang)',
    ],
    correctIndex: 0,
    explanation:
      'Karakter serangannya halus dan nadanya bertahan rata selama ditiup/ditekan, khas suara alat musik tiup seperti pianika atau recorder.',
  },
  {
    id: 'd18',
    elementId: 'timbre',
    elementLabel: 'Timbre',
    type: 'konsep',
    prompt: 'Manakah di antara faktor berikut yang TIDAK secara langsung memengaruhi pembentukan timbre sebuah alat musik akustik?',
    options: [
      'Material pembuat instrumen (kayu, logam, membran)',
      'Cara membunyikan (dipetik, digesek, ditiup, atau dipukul)',
      'Bentuk ruang resonansi instrumen',
      'Kecepatan metronom (BPM) pada partitur lagu',
    ],
    correctIndex: 3,
    explanation:
      'Kecepatan metronom (BPM) memengaruhi Tempo, bukan warna bunyi (Timbre). Material, cara main, dan ruang resonansi-lah yang membentuk karakter timbre instrumen.',
  },
];
