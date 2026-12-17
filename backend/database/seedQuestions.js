require("dotenv").config();
const pool = require("../src/config/db");

// Helper pembangun bank soal terstruktur (9 level x 10 soal = 90 soal)
function build90MathQuestions() {
  const dataset = [];

  // ==========================================================
  // KELAS 4 - LEVEL 1: Penjumlahan & Pengurangan Dasar (10 Soal)
  // ==========================================================
  const k4l1 = [
    {
      n1: "Rani",
      n2: "Sinta",
      item: "kelereng",
      a: 14,
      b: 9,
      op: "+",
      dist: "Rani meminjam 4 pensil warna dari Budi.",
    },
    {
      n1: "Budi",
      n2: "Dito",
      item: "buku cerita",
      a: 23,
      b: 12,
      op: "+",
      dist: "Ibu membeli 5 kilogram beras di pasar.",
    },
    {
      n1: "Lina",
      n2: "Ayu",
      item: "stiker lucu",
      a: 35,
      b: 17,
      op: "+",
      dist: "Di kelas ada 20 meja belajar.",
    },
    {
      n1: "Fajar",
      n2: "Raka",
      item: "kartu gambar",
      a: 28,
      b: 15,
      op: "+",
      dist: "Fajar bangun tidur pukul 6 pagi.",
    },
    {
      n1: "Tono",
      n2: "Adi",
      item: "buah mangga",
      a: 19,
      b: 16,
      op: "+",
      dist: "Ayah mencuci 2 sepeda motor.",
    },
    {
      n1: "Sari",
      item: "permen",
      a: 30,
      b: 12,
      op: "-",
      act: "diberikan kepada adiknya",
      dist: "Sari membeli 7 penghapus baru.",
    },
    {
      n1: "Edo",
      item: "pensil",
      a: 25,
      b: 8,
      op: "-",
      act: "dibagikan ke teman sekelasnya",
      dist: "Edo punya 3 kotak makan berwarna biru.",
    },
    {
      n1: "Mila",
      item: "balon",
      a: 40,
      b: 14,
      op: "-",
      act: "meletus saat pesta ulang tahun",
      dist: "Kue ulang tahun Mila berjumlah 2 buah.",
    },
    {
      n1: "Bayu",
      item: "kue donat",
      a: 32,
      b: 11,
      op: "-",
      act: "dimakan bersama keluarganya",
      dist: "Ibu menanam 6 pot bunga di teras.",
    },
    {
      n1: "Nadia",
      item: "kertas lipat",
      a: 50,
      b: 18,
      op: "-",
      act: "dipakai untuk membuat prakarya",
      dist: "Nadia membaca buku selama 15 menit.",
    },
  ];

  k4l1.forEach((d) => {
    if (d.op === "+") {
      const hasil = d.a + d.b;
      dataset.push({
        grade: 4,
        level: 1,
        instruction: `Susun 3 kartu kalimat berikut menjadi soal cerita penjumlahan untuk kalimat matematika ${d.a} + ${d.b} = ${hasil}.`,
        hint: "Pilih dua kalimat yang menyebutkan jumlah benda milik masing-masing anak, lalu akhiri dengan kalimat tanya tentang jumlah seluruhnya.",
        explanation: `Karena soal menanyakan gabungan ${d.item} milik ${d.n1} (${d.a}) dan ${d.n2} (${d.b}), operasinya adalah ${d.a} + ${d.b} = ${hasil}. Urutan dua kalimat awal boleh ditukar.`,
        cards: [
          {
            card_text: `${d.n1} memiliki ${d.a} buah ${d.item}.`,
            is_distractor: false,
          },
          {
            card_text: `${d.n2} memiliki ${d.b} buah ${d.item}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa jumlah seluruh ${d.item} mereka berdua?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Tepat! Kalimat cerita sudah sesuai dengan penjumlahan.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Pada penjumlahan gabungan, urutan dua premis awal boleh ditukar.",
          },
        ],
      });
    } else {
      const hasil = d.a - d.b;
      dataset.push({
        grade: 4,
        level: 1,
        instruction: `Susun 3 kartu kalimat berikut menjadi soal cerita pengurangan untuk kalimat matematika ${d.a} - ${d.b} = ${hasil}.`,
        hint: "Mulai dari jumlah awal, lanjutkan dengan kejadian yang mengurangi jumlahnya, lalu tutup dengan pertanyaan sisa.",
        explanation: `Jumlah awal ${d.a}, berkurang sebanyak ${d.b}, sehingga sisanya adalah ${d.a} - ${d.b} = ${hasil}.`,
        cards: [
          {
            card_text: `${d.n1} mula-mula memiliki ${d.a} buah ${d.item}.`,
            is_distractor: false,
          },
          {
            card_text: `Sebanyak ${d.b} buah ${d.item} ${d.act}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa sisa ${d.item} milik ${d.n1} sekarang?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Mantap! Alur cerita pengurangan sudah runtut dari awal hingga sisa.",
          },
        ],
      });
    }
  });

  // ==========================================================
  // KELAS 4 - LEVEL 2: Perkalian & Pembagian (10 Soal)
  // ==========================================================
  const k4l2 = [
    {
      wadah: "kotak",
      item: "pensil",
      a: 6,
      b: 8,
      op: "*",
      dist: "Harga satu penggaris adalah Rp2.000.",
    },
    {
      wadah: "keranjang",
      item: "jeruk",
      a: 5,
      b: 12,
      op: "*",
      dist: "Ibu memetik 3 tangkai bunga melati.",
    },
    {
      wadah: "rak",
      item: "buku pelajaran",
      a: 4,
      b: 15,
      op: "*",
      dist: "Perpustakaan buka selama 6 jam.",
    },
    {
      wadah: "kantong",
      item: "kelereng",
      a: 7,
      b: 9,
      op: "*",
      dist: "Andi kehilangan 2 penghapus di sekolah.",
    },
    {
      wadah: "piring",
      item: "kue lemper",
      a: 8,
      b: 6,
      op: "*",
      dist: "Ayah menyeduh 4 gelas teh hangat.",
    },
    {
      n: "Ibu",
      item: "apel",
      total: 36,
      bagi: 4,
      penerima: "piring",
      op: "/",
      dist: "Ibu membeli 2 sisir pisang di warung.",
    },
    {
      n: "Pak Guru",
      item: "buku tulis",
      total: 45,
      bagi: 5,
      penerima: "kelompok siswa",
      op: "/",
      dist: "Di papan tulis ada 3 spidol warna hitam.",
    },
    {
      n: "Dina",
      item: "permen cokelat",
      total: 48,
      bagi: 6,
      penerima: "temannya",
      op: "/",
      dist: "Dina memiliki 5 pita rambut.",
    },
    {
      n: "Paman",
      item: "bibit cabai",
      total: 56,
      bagi: 7,
      penerima: "barisan kebun",
      op: "/",
      dist: "Luas kebun paman sangat sejuk.",
    },
    {
      n: "Riko",
      item: "stiker robot",
      total: 72,
      bagi: 8,
      penerima: "halaman album",
      op: "/",
      dist: "Riko bersepeda sejauh 2 kilometer.",
    },
  ];

  k4l2.forEach((d) => {
    if (d.op === "*") {
      const hasil = d.a * d.b;
      dataset.push({
        grade: 4,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita perkalian untuk ${d.a} × ${d.b} = ${hasil}.`,
        hint: "Gabungkan informasi jumlah wadah dan isi tiap wadah, lalu akhiri dengan pertanyaan total benda.",
        explanation: `Ada ${d.a} ${d.wadah} dengan isi masing-masing ${d.b} ${d.item}. Totalnya adalah ${d.a} × ${d.b} = ${hasil}.`,
        cards: [
          {
            card_text: `Tersedia ${d.a} ${d.wadah} di atas meja.`,
            is_distractor: false,
          },
          {
            card_text: `Setiap ${d.wadah} berisi ${d.b} buah ${d.item}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa jumlah seluruh ${d.item} semuanya?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Bagus sekali! Susunan soal cerita perkalianmu sudah tepat.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Menyebutkan isi tiap wadah lebih dulu tetap logis.",
          },
        ],
      });
    } else {
      const hasil = d.total / d.bagi;
      dataset.push({
        grade: 4,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita pembagian untuk ${d.total} : ${d.bagi} = ${hasil}.`,
        hint: "Awali dengan total benda yang ada, lanjutkan pembagian sama rata, lalu akhiri dengan pertanyaan isi tiap bagian.",
        explanation: `Sebanyak ${d.total} ${d.item} dibagi sama rata ke ${d.bagi} ${d.penerima}, sehingga masing-masing mendapat ${d.total} : ${d.bagi} = ${hasil}.`,
        cards: [
          {
            card_text: `${d.n} menyiapkan ${d.total} buah ${d.item}.`,
            is_distractor: false,
          },
          {
            card_text: `Semua ${d.item} tersebut dibagikan sama rata ke ${d.bagi} ${d.penerima}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa banyak ${d.item} yang diterima setiap bagian?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Tepat! Cerita pembagian sudah tersusun dengan sangat jelas.",
          },
        ],
      });
    }
  });

  // ==========================================================
  // KELAS 4 - LEVEL 3: Operasi Hitung Campuran (10 Soal)
  // ==========================================================
  const k4l3 = [
    {
      n: "Ibu",
      item: "kue bolu",
      a: 4,
      b: 6,
      c: 5,
      sign: "-",
      act: "dimakan tamu",
      dist: "Ayah membaca 2 koran pagi ini.",
    },
    {
      n: "Andi",
      item: "kelereng",
      a: 3,
      b: 10,
      c: 7,
      sign: "+",
      act: "diberi oleh kakaknya",
      dist: "Andi memakai sepatu ukuran 35.",
    },
    {
      n: "Toko Jaya",
      item: "botol susu",
      a: 5,
      b: 8,
      c: 12,
      sign: "-",
      act: "terjual pada pagi hari",
      dist: "Toko buka dari hari Senin sampai Sabtu.",
    },
    {
      n: "Siti",
      item: "buku tulis",
      a: 4,
      b: 9,
      c: 6,
      sign: "+",
      act: "dibeli lagi dari koperasi",
      dist: "Siti membawa 1 botol air minum.",
    },
    {
      n: "Pak Tani",
      item: "buah jeruk",
      a: 6,
      b: 7,
      c: 10,
      sign: "-",
      act: "diberikan kepada tetangga",
      dist: "Pak Tani memiliki 2 ekor kambing.",
    },
    {
      n: "Bela",
      item: "manik-manik",
      a: 3,
      b: 12,
      c: 9,
      sign: "+",
      act: "ditemukan di kotak jahit",
      dist: "Bela menanam 4 bunga mawar.",
    },
    {
      n: "Kantin SD",
      item: "roti cokelat",
      a: 5,
      b: 6,
      c: 8,
      sign: "-",
      act: "dibeli siswa saat istirahat",
      dist: "Bel istirahat berbunyi pukul 10.00.",
    },
    {
      n: "Reno",
      item: "kartu mainan",
      a: 4,
      b: 7,
      c: 5,
      sign: "+",
      act: "dimenangkan saat lomba",
      dist: "Reno pulang sekolah naik sepeda.",
    },
    {
      n: "Bu Rina",
      item: "pensil warna",
      a: 3,
      b: 8,
      c: 6,
      sign: "-",
      act: "dipinjam oleh muridnya",
      dist: "Kelas 4 memiliki 1 jam dinding.",
    },
    {
      n: "Damar",
      item: "telur ayam",
      a: 5,
      b: 10,
      c: 14,
      sign: "-",
      act: "dimasak untuk sarapan",
      dist: "Ibu memotong 3 buah wortel.",
    },
  ];

  k4l3.forEach((d) => {
    const hasil = d.sign === "+" ? d.a * d.b + d.c : d.a * d.b - d.c;
    const simbol = d.sign === "+" ? "+" : "-";
    dataset.push({
      grade: 4,
      level: 3,
      instruction: `Susun 3 kartu kalimat menjadi soal cerita operasi hitung campuran untuk (${d.a} × ${d.b}) ${simbol} ${d.c} = ${hasil}.`,
      hint: "Mulai dengan jumlah paket beserta isinya (perkalian), lanjutkan perubahan bertambah/berkurang, lalu pertanyaan akhir.",
      explanation: `Mula-mula terdapat ${d.a} × ${d.b} = ${d.a * d.b} ${d.item}, lalu ${d.sign === "+" ? "bertambah" : "berkurang"} ${d.c}, sehingga hasilnya ${hasil}.`,
      cards: [
        {
          card_text: `${d.n} memiliki ${d.a} kotak yang masing-masing berisi ${d.b} buah ${d.item}.`,
          is_distractor: false,
        },
        {
          card_text: `Kemudian sebanyak ${d.c} buah ${d.item} ${d.act}.`,
          is_distractor: false,
        },
        {
          card_text: `Berapa banyak ${d.item} milik ${d.n} sekarang?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ],
      combinations: [
        {
          card_indices: [0, 1, 2],
          feedback_message:
            "Keren! Alur dua langkah hitung campuran sudah benar.",
        },
      ],
    });
  });

  // ==========================================================
  // KELAS 5 - LEVEL 1: Pecahan & Desimal (10 Soal)
  // ==========================================================
  const k5l1 = [
    {
      n: "Ibu",
      item: "tepung terigu",
      u: "kg",
      a: "1/2",
      b: "1/4",
      res: "3/4",
      op: "+",
      dist: "Ibu memasak sup selama 25 menit.",
    },
    {
      n: "Sinta",
      item: "pita merah",
      u: "meter",
      a: "3/4",
      b: "1/4",
      res: "1/2",
      op: "-",
      dist: "Sinta membeli 2 gunting kertas.",
    },
    {
      n: "Ayah",
      item: "tali tambang",
      u: "meter",
      a: "1,5",
      b: "2,25",
      res: "3,75",
      op: "+",
      dist: "Ayah mengecat 3 kursi kayu.",
    },
    {
      n: "Rina",
      item: "jus mangga",
      u: "liter",
      a: "1,5",
      b: "0,6",
      res: "0,9",
      op: "-",
      dist: "Di kulkas ada 4 butir telur.",
    },
    {
      n: "Budi",
      item: "kain batik",
      u: "meter",
      a: "2/5",
      b: "1/5",
      res: "3/5",
      op: "+",
      dist: "Budi memakai seragam putih merah.",
    },
    {
      n: "Tia",
      item: "gula pasir",
      u: "kg",
      a: "2,5",
      b: "0,75",
      res: "1,75",
      op: "-",
      dist: "Harga satu sendok adalah Rp5.000.",
    },
    {
      n: "Koki",
      item: "minyak goreng",
      u: "liter",
      a: "0,8",
      b: "1,4",
      res: "2,2",
      op: "+",
      dist: "Dapur restoran memiliki 6 kompor.",
    },
    {
      n: "Dodi",
      item: "air mineral",
      u: "liter",
      a: "7/8",
      b: "3/8",
      res: "4/8 (1/2)",
      op: "-",
      dist: "Dodi berlari mengelilingi lapangan 2 kali.",
    },
    {
      n: "Laila",
      item: "mentega",
      u: "kg",
      a: "0,45",
      b: "0,35",
      res: "0,8",
      op: "+",
      dist: "Laila memanggang 12 loyang kue.",
    },
    {
      n: "Pak Hasan",
      item: "cat tembok",
      u: "liter",
      a: "3,6",
      b: "1,2",
      res: "2,4",
      op: "-",
      dist: "Rumah Pak Hasan memiliki 4 jendela.",
    },
  ];

  k5l1.forEach((d) => {
    const isPlus = d.op === "+";
    dataset.push({
      grade: 5,
      level: 1,
      instruction: `Susun 3 kartu kalimat menjadi soal cerita pecahan/desimal untuk ${d.a} ${d.op} ${d.b} = ${d.res}.`,
      hint: isPlus
        ? "Gabungkan persediaan awal dengan tambahan yang dibeli/diterima, lalu tanyakan totalnya."
        : "Awali dari persediaan mula-mula, lanjutkan bagian yang dipakai, lalu tanyakan sisanya.",
      explanation: `Operasi pecahan/desimal yang sesuai adalah ${d.a} ${d.op} ${d.b} = ${d.res} ${d.u}.`,
      cards: [
        {
          card_text: `${d.n} mempunyai persediaan ${d.a} ${d.u} ${d.item}.`,
          is_distractor: false,
        },
        {
          card_text: isPlus
            ? `${d.n} membeli lagi ${d.b} ${d.u} ${d.item}.`
            : `Sebanyak ${d.b} ${d.u} ${d.item} telah digunakan.`,
          is_distractor: false,
        },
        {
          card_text: isPlus
            ? `Berapa ${d.u} total ${d.item} milik ${d.n} sekarang?`
            : `Berapa ${d.u} sisa ${d.item} milik ${d.n} sekarang?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ],
      combinations: isPlus
        ? [
            {
              card_indices: [0, 1, 2],
              feedback_message:
                "Tepat! Soal cerita penjumlahan pecahan/desimal sudah benar.",
            },
            {
              card_indices: [1, 0, 2],
              feedback_message:
                "Benar! Kedua kalimat informasi pada penjumlahan dapat dibolak-balik.",
            },
          ]
        : [
            {
              card_indices: [0, 1, 2],
              feedback_message:
                "Mantap! Alur pengurangan pecahan/desimal sudah logis.",
            },
          ],
    });
  });

  // ==========================================================
  // KELAS 5 - LEVEL 2: Kecepatan, Jarak, dan Waktu (10 Soal)
  // ==========================================================
  const k5l2 = [
    {
      sub: "Mobil ayah",
      k: 60,
      w: 2,
      j: 120,
      tanya: "jarak",
      dist: "Mobil tersebut berwarna perak.",
    },
    {
      sub: "Bus kota",
      k: 50,
      w: 3,
      j: 150,
      tanya: "jarak",
      dist: "Di dalam bus terdapat 30 penumpang.",
    },
    {
      sub: "Sepeda motor Paman",
      k: 45,
      w: 2,
      j: 90,
      tanya: "jarak",
      dist: "Paman membawa 2 helm standar.",
    },
    {
      sub: "Kereta api",
      k: 80,
      w: 3,
      j: 240,
      tanya: "jarak",
      dist: "Kereta terdiri dari 8 gerbong.",
    },
    {
      sub: "Andi bersepeda",
      k: 15,
      w: 2,
      j: 30,
      tanya: "kecepatan",
      dist: "Andi berangkat bersama 3 temannya.",
    },
    {
      sub: "Truk logistik",
      k: 40,
      w: 4,
      j: 160,
      tanya: "kecepatan",
      dist: "Truk membawa 50 karung beras.",
    },
    {
      sub: "Mobil keluarga",
      k: 70,
      w: 3,
      j: 210,
      tanya: "kecepatan",
      dist: "Mereka berhenti sekali untuk makan siang.",
    },
    {
      sub: "Perahu motor",
      k: 25,
      w: 4,
      j: 100,
      tanya: "waktu",
      dist: "Cuaca di danau hari ini sangat cerah.",
    },
    {
      sub: "Bus pariwisata",
      k: 60,
      w: 4,
      j: 240,
      tanya: "waktu",
      dist: "Siswa membawa bekal roti dan susu.",
    },
    {
      sub: "Sepeda Dito",
      k: 12,
      w: 3,
      j: 36,
      tanya: "waktu",
      dist: "Ban sepeda Dito baru saja dipompa.",
    },
  ];

  k5l2.forEach((d) => {
    let cards, instruction, explanation;
    if (d.tanya === "jarak") {
      instruction = `Susun 3 kartu kalimat menjadi soal cerita untuk mencari jarak: ${d.k} km/jam × ${d.w} jam = ${d.j} km.`;
      explanation = `Jarak = Kecepatan × Waktu = ${d.k} × ${d.w} = ${d.j} km.`;
      cards = [
        {
          card_text: `${d.sub} melaju dengan kecepatan rata-rata ${d.k} km/jam.`,
          is_distractor: false,
        },
        {
          card_text: `Perjalanan ditempuh selama ${d.w} jam.`,
          is_distractor: false,
        },
        {
          card_text: `Berapa kilometer jarak yang ditempuh oleh ${d.sub.toLowerCase()}?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ];
    } else if (d.tanya === "kecepatan") {
      instruction = `Susun 3 kartu kalimat menjadi soal cerita untuk mencari kecepatan: ${d.j} km : ${d.w} jam = ${d.k} km/jam.`;
      explanation = `Kecepatan = Jarak : Waktu = ${d.j} : ${d.w} = ${d.k} km/jam.`;
      cards = [
        {
          card_text: `${d.sub} menempuh jarak sejauh ${d.j} km.`,
          is_distractor: false,
        },
        {
          card_text: `Waktu tempuh perjalanan tersebut adalah ${d.w} jam.`,
          is_distractor: false,
        },
        {
          card_text: `Berapa km/jam kecepatan rata-ratanya?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ];
    } else {
      instruction = `Susun 3 kartu kalimat menjadi soal cerita untuk mencari waktu: ${d.j} km : ${d.k} km/jam = ${d.w} jam.`;
      explanation = `Waktu = Jarak : Kecepatan = ${d.j} : ${d.k} = ${d.w} jam.`;
      cards = [
        {
          card_text: `${d.sub} harus menempuh jarak ${d.j} km.`,
          is_distractor: false,
        },
        {
          card_text: `Kecepatan rata-rata kendaraan adalah ${d.k} km/jam.`,
          is_distractor: false,
        },
        {
          card_text: `Berapa jam waktu yang diperlukan untuk sampai tujuan?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ];
    }

    dataset.push({
      grade: 5,
      level: 2,
      instruction,
      hint: "Ingat rumus segitiga JKW (Jarak, Kecepatan, Waktu). Pilih 2 data yang diketahui lalu akhiri dengan yang ditanyakan.",
      explanation,
      cards,
      combinations: [
        {
          card_indices: [0, 1, 2],
          feedback_message:
            "Hebat! Hubungan jarak, kecepatan, dan waktu tersusun benar.",
        },
        {
          card_indices: [1, 0, 2],
          feedback_message:
            "Benar! Urutan dua informasi yang diketahui boleh saling tukar.",
        },
      ],
    });
  });

  // ==========================================================
  // KELAS 5 - LEVEL 3: Skala & Perbandingan (10 Soal)
  // ==========================================================
  const k5l3 = [
    {
      jenis: "skala",
      jp: 4,
      skala: "1 : 100.000",
      js: 4,
      dist: "Peta dicetak di atas kertas berwarna putih.",
    },
    {
      jenis: "skala",
      jp: 5,
      skala: "1 : 200.000",
      js: 10,
      dist: "Kota A terkenal dengan makanan tradisionalnya.",
    },
    {
      jenis: "skala",
      jp: 3,
      skala: "1 : 500.000",
      js: 15,
      dist: "Penggaris yang dipakai panjangnya 30 cm.",
    },
    {
      jenis: "skala",
      jp: 6,
      skala: "1 : 100.000",
      js: 6,
      dist: "Ada 2 gunung digambar pada peta tersebut.",
    },
    {
      jenis: "skala",
      jp: 8,
      skala: "1 : 250.000",
      js: 20,
      dist: "Peta digantung di dinding ruang kelas.",
    },
    {
      jenis: "rasio",
      a: "kelereng Ali",
      b: "kelereng Bima",
      r1: 2,
      r2: 3,
      val1: 12,
      val2: 18,
      dist: "Mereka bermain di halaman rumah.",
    },
    {
      jenis: "rasio",
      a: "umur Adik",
      b: "umur Kakak",
      r1: 3,
      r2: 5,
      val1: 9,
      val2: 15,
      dist: "Kakak sekarang duduk di bangku SMP.",
    },
    {
      jenis: "rasio",
      a: "siswa laki-laki",
      b: "siswa perempuan",
      r1: 3,
      r2: 4,
      val1: 15,
      val2: 20,
      dist: "Wali kelas bernama Ibu Ratna.",
    },
    {
      jenis: "rasio",
      a: "ikan mas",
      b: "ikan koi",
      r1: 2,
      r2: 5,
      val1: 10,
      val2: 25,
      dist: "Kolam ikan dibersihkan setiap hari Minggu.",
    },
    {
      jenis: "rasio",
      a: "buku komik",
      b: "buku sains",
      r1: 4,
      r2: 5,
      val1: 16,
      val2: 20,
      dist: "Rak buku berada di sudut ruangan.",
    },
  ];

  k5l3.forEach((d) => {
    if (d.jenis === "skala") {
      dataset.push({
        grade: 5,
        level: 3,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita skala peta untuk jarak sebenarnya ${d.js} km.`,
        hint: "Gabungkan informasi jarak pada peta dan skala peta, lalu akhiri dengan pertanyaan jarak sebenarnya.",
        explanation: `Jarak sebenarnya = Jarak peta × penyebut skala = ${d.jp} cm × ${d.skala.split(": ")[1]} = ${d.js} km.`,
        cards: [
          {
            card_text: `Jarak dua kota pada sebuah peta adalah ${d.jp} cm.`,
            is_distractor: false,
          },
          {
            card_text: `Peta tersebut menggunakan skala ${d.skala}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa kilometer jarak sebenarnya antara kedua kota itu?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message: "Tepat sekali! Soal skala peta sudah benar.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Menyebutkan skala peta lebih dulu tetap logis.",
          },
        ],
      });
    } else {
      dataset.push({
        grade: 5,
        level: 3,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita perbandingan ${d.r1} : ${d.r2} dengan jawaban ${d.val2}.`,
        hint: "Pilih kartu perbandingan, kartu nilai yang diketahui, lalu pertanyaan nilai yang dicari.",
        explanation: `Karena perbandingan ${d.r1} : ${d.r2} dan nilai pertama ${d.val1}, maka nilai kedua = (${d.r2}/${d.r1}) × ${d.val1} = ${d.val2}.`,
        cards: [
          {
            card_text: `Perbandingan banyak ${d.a} dan ${d.b} adalah ${d.r1} : ${d.r2}.`,
            is_distractor: false,
          },
          {
            card_text: `Diketahui banyak ${d.a} adalah ${d.val1}.`,
            is_distractor: false,
          },
          { card_text: `Berapa banyak ${d.b}?`, is_distractor: false },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message: "Mantap! Soal cerita perbandingan sudah tepat.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Kedua premis awal dapat ditukar urutannya.",
          },
        ],
      });
    }
  });

  // ==========================================================
  // KELAS 6 - LEVEL 1: Bilangan Bulat Negatif (10 Soal)
  // ==========================================================
  const k6l1 = [
    {
      ctx: "Suhu daging di dalam freezer",
      a: -8,
      b: 12,
      op: "+",
      u: "°C",
      act: "naik",
      dist: "Listrik di rumah menyala dengan normal.",
    },
    {
      ctx: "Suhu udara di puncak gunung",
      a: -5,
      b: 9,
      op: "+",
      u: "°C",
      act: "naik saat matahari terbit",
      dist: "Pendaki membawa 3 tenda berwarna biru.",
    },
    {
      ctx: "Suhu es krim di lemari pendingin",
      a: 4,
      b: 10,
      op: "-",
      u: "°C",
      act: "turun setelah dimasukkan freezer",
      dist: "Rasa es krim tersebut adalah cokelat.",
    },
    {
      ctx: "Suhu ruangan ber-AC",
      a: 22,
      b: 6,
      op: "-",
      u: "°C",
      act: "turun",
      dist: "Di ruangan ada 12 kursi.",
    },
    {
      ctx: "Suhu kota bersalju pada malam hari",
      a: -10,
      b: 4,
      op: "-",
      u: "°C",
      act: "turun lagi saat badai salju",
      dist: "Warga memakai mantel tebal.",
    },
    {
      ctx: "Suhu air sebelum direbus",
      a: -3,
      b: 18,
      op: "+",
      u: "°C",
      act: "naik setelah dipanaskan",
      dist: "Panci yang dipakai terbuat dari baja.",
    },
    {
      ctx: "Posisi seorang penyelam",
      a: -15,
      b: 6,
      op: "+",
      u: "meter",
      act: "naik ke atas",
      dist: "Penyelam melihat 5 ekor penyu.",
    },
    {
      ctx: "Posisi kapal selam",
      a: -20,
      b: 12,
      op: "-",
      u: "meter",
      act: "menyelam lebih dalam lagi",
      dist: "Awak kapal berjumlah 15 orang.",
    },
    {
      ctx: "Posisi lift di gedung bertingkat",
      a: -2,
      b: 7,
      op: "+",
      u: "lantai",
      act: "naik",
      dist: "Lift dilengkapi cermin besar.",
    },
    {
      ctx: "Posisi lift dari lantai atas",
      a: 3,
      b: 5,
      op: "-",
      u: "lantai",
      act: "turun ke area parkir bawah tanah",
      dist: "Ada 40 mobil terparkir di gedung.",
    },
  ];

  k6l1.forEach((d) => {
    const hasil = d.op === "+" ? d.a + d.b : d.a - d.b;
    dataset.push({
      grade: 6,
      level: 1,
      instruction: `Susun 3 kartu kalimat menjadi soal cerita bilangan bulat untuk (${d.a}) ${d.op} ${d.b} = ${hasil}.`,
      hint: "Mulai dari kondisi/posisi awal, lanjutkan perubahan naik (+) atau turun (-), lalu akhiri dengan pertanyaan posisi akhir.",
      explanation: `Dari nilai awal ${d.a} ${d.u}, karena ${d.act} sebesar ${d.b} ${d.u}, maka posisi akhirnya adalah (${d.a}) ${d.op} ${d.b} = ${hasil} ${d.u}.`,
      cards: [
        {
          card_text: `${d.ctx} mula-mula berada di angka ${d.a} ${d.u}.`,
          is_distractor: false,
        },
        {
          card_text: `Kemudian nilainya ${d.act} sebesar ${d.b} ${d.u}.`,
          is_distractor: false,
        },
        {
          card_text: `Berapa angka posisi atau suhu akhirnya sekarang?`,
          is_distractor: false,
        },
        { card_text: d.dist, is_distractor: true },
      ],
      combinations: [
        {
          card_indices: [0, 1, 2],
          feedback_message:
            "Cerdas! Cerita perubahan bilangan bulat sudah runtut.",
        },
      ],
    });
  });

  // ==========================================================
  // KELAS 6 - LEVEL 2: Lingkaran & Bangun Ruang (10 Soal)
  // ==========================================================
  const k6l2 = [
    {
      jenis: "k_lingkaran",
      r: 7,
      res: 44,
      dist: "Taman ditanami 10 pohon palem.",
    },
    {
      jenis: "k_lingkaran",
      r: 14,
      res: 88,
      dist: "Di tengah taman ada air mancur.",
    },
    {
      jenis: "k_lingkaran",
      r: 21,
      res: 132,
      dist: "Pengunjung duduk di 4 bangku kayu.",
    },
    {
      jenis: "l_lingkaran",
      r: 7,
      res: 154,
      dist: "Meja dicat menggunakan warna cokelat.",
    },
    {
      jenis: "l_lingkaran",
      r: 14,
      res: 616,
      dist: "Karpet dibeli di toko mebel.",
    },
    {
      jenis: "v_kubus",
      s: 5,
      res: 125,
      dist: "Kotak mainan itu sangat ringan.",
    },
    {
      jenis: "v_kubus",
      s: 8,
      res: 512,
      dist: "Akuarium berisi 6 ekor ikan kecil.",
    },
    {
      jenis: "v_balok",
      p: 10,
      l: 6,
      t: 5,
      res: 300,
      dist: "Kardus diikat menggunakan tali rafia.",
    },
    {
      jenis: "v_balok",
      p: 12,
      l: 5,
      t: 4,
      res: 240,
      dist: "Kotak pensil bergambar roket.",
    },
    {
      jenis: "v_balok",
      p: 8,
      l: 4,
      t: 6,
      res: 192,
      dist: "Bak mandi dibersihkan seminggu sekali.",
    },
  ];

  k6l2.forEach((d) => {
    if (d.jenis === "k_lingkaran") {
      dataset.push({
        grade: 6,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal keliling lingkaran dengan hasil ${d.res} cm (π = 22/7).`,
        hint: "Sebutkan bentuk benda lingkaran beserta jari-jarinya, lalu tanyakan kelilingnya.",
        explanation: `Keliling lingkaran = 2 × π × r = 2 × (22/7) × ${d.r} = ${d.res} cm.`,
        cards: [
          {
            card_text: `Sebuah hiasan dinding berbentuk lingkaran.`,
            is_distractor: false,
          },
          {
            card_text: `Panjang jari-jari lingkaran tersebut adalah ${d.r} cm (gunakan π = 22/7).`,
            is_distractor: false,
          },
          {
            card_text: `Berapa sentimeter keliling hiasan dinding tersebut?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Tepat! Susunan soal keliling lingkaran sudah benar.",
          },
        ],
      });
    } else if (d.jenis === "l_lingkaran") {
      dataset.push({
        grade: 6,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal luas lingkaran dengan hasil ${d.res} cm² (π = 22/7).`,
        hint: "Sebutkan objek berbentuk lingkaran, ukuran jari-jari, lalu pertanyaan luas permukaan.",
        explanation: `Luas lingkaran = π × r × r = (22/7) × ${d.r} × ${d.r} = ${d.res} cm².`,
        cards: [
          {
            card_text: `Sebuah taplak meja berbentuk lingkaran sempurna.`,
            is_distractor: false,
          },
          {
            card_text: `Jari-jari taplak meja itu berukuran ${d.r} cm (π = 22/7).`,
            is_distractor: false,
          },
          {
            card_text: `Berapa cm² luas permukaan taplak meja tersebut?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message: "Bagus! Soal luas lingkaran sudah tepat.",
          },
        ],
      });
    } else if (d.jenis === "v_kubus") {
      dataset.push({
        grade: 6,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal volume kubus untuk ${d.s}³ = ${d.res} cm³.`,
        hint: "Identifikasi bangun kubus, panjang rusuknya, lalu pertanyaan volume.",
        explanation: `Volume kubus = s × s × s = ${d.s} × ${d.s} × ${d.s} = ${d.res} cm³.`,
        cards: [
          {
            card_text: `Terdapat sebuah kotak penyimpanan berbentuk kubus.`,
            is_distractor: false,
          },
          {
            card_text: `Panjang setiap rusuk kubus tersebut adalah ${d.s} cm.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa cm³ volume kotak kubus tersebut?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Mantap! Cerita volume kubus sudah tersusun logis.",
          },
        ],
      });
    } else {
      dataset.push({
        grade: 6,
        level: 2,
        instruction: `Susun 3 kartu kalimat menjadi soal volume balok untuk ${d.p} × ${d.l} × ${d.t} = ${d.res} cm³.`,
        hint: "Pilih kartu bentuk balok, ukuran panjang-lebar-tinggi, lalu pertanyaan volume.",
        explanation: `Volume balok = p × l × t = ${d.p} × ${d.l} × ${d.t} = ${d.res} cm³.`,
        cards: [
          {
            card_text: `Sebuah wadah berbentuk balok memiliki panjang ${d.p} cm dan lebar ${d.l} cm.`,
            is_distractor: false,
          },
          {
            card_text: `Tinggi wadah balok tersebut adalah ${d.t} cm.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa cm³ volume wadah balok tersebut?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message: "Hebat! Susunan soal volume balok sudah tepat.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Menyebutkan tinggi terlebih dahulu tetap valid.",
          },
        ],
      });
    }
  });

  // ==========================================================
  // KELAS 6 - LEVEL 3: Pengolahan Data & Persentase (10 Soal)
  // ==========================================================
  const k6l3 = [
    {
      jenis: "diskon",
      item: "tas sekolah",
      harga: 100000,
      persen: 20,
      potongan: 20000,
      bayar: 80000,
      dist: "Toko buka mulai pukul 09.00 WIB.",
    },
    {
      jenis: "diskon",
      item: "sepatu olahraga",
      harga: 200000,
      persen: 25,
      potongan: 50000,
      bayar: 150000,
      dist: "Sepatu memiliki tali berwarna putih.",
    },
    {
      jenis: "diskon",
      item: "jaket hujan",
      harga: 80000,
      persen: 10,
      potongan: 8000,
      bayar: 72000,
      dist: "Hujan turun deras sejak sore.",
    },
    {
      jenis: "diskon",
      item: "buku ensiklopedia",
      harga: 120000,
      persen: 25,
      potongan: 30000,
      bayar: 90000,
      dist: "Buku tersebut memiliki 200 halaman.",
    },
    {
      jenis: "diskon",
      item: "botol minum",
      harga: 60000,
      persen: 50,
      potongan: 30000,
      bayar: 30000,
      dist: "Botol minum disimpan di dalam lemari.",
    },
    {
      jenis: "rata",
      sub: "nilai ulangan Raka",
      data: "70, 80, dan 90",
      n: 3,
      mean: 80,
      dist: "Raka belajar setiap malam selama 1 jam.",
    },
    {
      jenis: "rata",
      sub: "nilai kuis Dina",
      data: "80, 85, 90, dan 85",
      n: 4,
      mean: 85,
      dist: "Kuis dikerjakan menggunakan pensil 2B.",
    },
    {
      jenis: "rata",
      sub: "panen mangga selama 3 hari",
      data: "12 kg, 15 kg, dan 18 kg",
      n: 3,
      mean: 15,
      dist: "Pohon mangga tumbuh di belakang rumah.",
    },
    {
      jenis: "rata",
      sub: "tinggi tanaman dalam 4 pot",
      data: "20 cm, 22 cm, 24 cm, dan 26 cm",
      n: 4,
      mean: 23,
      dist: "Tanaman disiram dua kali sehari.",
    },
    {
      jenis: "rata",
      sub: "jumlah pengunjung perpustakaan selama 5 hari",
      data: "20, 25, 30, 35, dan 40 orang",
      n: 5,
      mean: 30,
      dist: "Perpustakaan memiliki pendingin ruangan.",
    },
  ];

  k6l3.forEach((d) => {
    if (d.jenis === "diskon") {
      dataset.push({
        grade: 6,
        level: 3,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita diskon dengan harga akhir Rp${d.bayar.toLocaleString("id-ID")}.`,
        hint: "Pilih kartu harga awal barang, besar persentase diskon, lalu pertanyaan harga yang harus dibayar.",
        explanation: `Potongan diskon = ${d.persen}% × Rp${d.harga.toLocaleString("id-ID")} = Rp${d.potongan.toLocaleString("id-ID")}. Harga akhir = Rp${d.harga.toLocaleString("id-ID")} - Rp${d.potongan.toLocaleString("id-ID")} = Rp${d.bayar.toLocaleString("id-ID")}.`,
        cards: [
          {
            card_text: `Harga awal sebuah ${d.item} di toko adalah Rp${d.harga.toLocaleString("id-ID")}.`,
            is_distractor: false,
          },
          {
            card_text: `Toko tersebut memberikan diskon sebesar ${d.persen}%.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa rupiah harga ${d.item} setelah mendapat diskon?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Tepat! Soal cerita persentase diskon sudah benar.",
          },
          {
            card_indices: [1, 0, 2],
            feedback_message:
              "Benar! Menyebutkan diskon lebih dulu tetap membentuk cerita yang jelas.",
          },
        ],
      });
    } else {
      dataset.push({
        grade: 6,
        level: 3,
        instruction: `Susun 3 kartu kalimat menjadi soal cerita rata-rata (mean) dengan hasil ${d.mean}.`,
        hint: "Gabungkan konteks data, rincian nilainya, lalu pertanyaan nilai rata-rata.",
        explanation: `Rata-rata (mean) dihitung dengan menjumlahkan seluruh data lalu dibagi banyak data (${d.n}), sehingga diperoleh hasil ${d.mean}.`,
        cards: [
          {
            card_text: `Tercatat ${d.n} data hasil ${d.sub}.`,
            is_distractor: false,
          },
          {
            card_text: `Data yang diperoleh berturut-turut adalah ${d.data}.`,
            is_distractor: false,
          },
          {
            card_text: `Berapa nilai rata-rata dari data tersebut?`,
            is_distractor: false,
          },
          { card_text: d.dist, is_distractor: true },
        ],
        combinations: [
          {
            card_indices: [0, 1, 2],
            feedback_message:
              "Sempurna! Susunan soal pengolahan data rata-rata sudah tepat.",
          },
        ],
      });
    }
  });

  return dataset;
}

async function seedQuestions() {
  const isReset = process.argv.includes("--reset");
  const questionsData = build90MathQuestions();
  const client = await pool.connect();

  try {
    console.log(
      `🚀 Memulai seeding ${questionsData.length} soal Matematika Monsakun...`,
    );
    await client.query("BEGIN");

    // Ambil peta level_id untuk mata pelajaran 'matematika'
    const levelsRes = await client.query(
      `SELECT l.id, g.grade_number, l.level_number
       FROM levels l
       JOIN grades g ON l.grade_id = g.id
       JOIN subjects s ON l.subject_id = s.id
       WHERE s.slug = 'matematika'`,
    );

    if (levelsRes.rows.length < 9) {
      throw new Error(
        "Data levels belum lengkap! Pastikan seed.sql sudah dijalankan di Supabase.",
      );
    }

    const levelMap = new Map();
    for (const row of levelsRes.rows) {
      levelMap.set(`${row.grade_number}-${row.level_number}`, row.id);
    }

    if (isReset) {
      console.log(
        "⚠️ Flag --reset aktif: menghapus soal lama sebelum mengisi ulang...",
      );
      await client.query("DELETE FROM questions");
    } else {
      const existingCount = await client.query(
        "SELECT COUNT(*)::int AS total FROM questions",
      );
      if (existingCount.rows[0].total >= 90) {
        console.log(
          `ℹ️ Database sudah memiliki ${existingCount.rows[0].total} soal. Lewati seeding (pakai --reset jika ingin ulang).`,
        );
        await client.query("ROLLBACK");
        return;
      }
    }

    let insertedCount = 0;

    for (const item of questionsData) {
      const levelId = levelMap.get(`${item.grade}-${item.level}`);
      if (!levelId) continue;

      const qRes = await client.query(
        `INSERT INTO questions (level_id, instruction, hint, explanation, is_published)
         VALUES ($1, $2, $3, $4, TRUE)
         RETURNING id`,
        [levelId, item.instruction, item.hint, item.explanation],
      );
      const questionId = qRes.rows[0].id;

      const cardIds = [];
      for (const card of item.cards) {
        const cRes = await client.query(
          `INSERT INTO sentence_cards (question_id, card_text, is_distractor)
           VALUES ($1, $2, $3)
           RETURNING id`,
          [questionId, card.card_text, card.is_distractor],
        );
        cardIds.push(cRes.rows[0].id);
      }

      for (const combo of item.combinations) {
        const sequence = combo.card_indices.map((idx) => cardIds[idx]);
        await client.query(
          `INSERT INTO answer_combinations (question_id, card_sequence, feedback_message)
           VALUES ($1, $2::int[], $3)`,
          [questionId, sequence, combo.feedback_message],
        );
      }

      insertedCount++;
    }

    await client.query("COMMIT");
    console.log(
      `✅ Sukses! ${insertedCount} soal Matematika (Kelas 4-6, Level 1-3) berhasil masuk ke Supabase.`,
    );
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("❌ Gagal seeding soal:", error.message);
  } finally {
    client.release();
    await pool.end();
  }
}

seedQuestions();
