// Game Edukasi Interaktif - EduPlay
// Data dan logika untuk semua game

// Konfigurasi utama
const config = {
    currentLevel: null,
    currentGame: null,
    currentScore: 0,
    highestScore: localStorage.getItem('highestScore') || 0,
    mode: 'belajar', // 'belajar' atau 'kuis'
    soundEnabled: true
};

// Data soal lengkap untuk semua jenjang dan semua game (5 soal per game)
const gameData = {
    sd: {
        "pilihan-ganda": {
            title: "Pilihan Ganda - SD",
            description: "Pilih jawaban yang tepat dari beberapa pilihan. Cocok untuk siswa SD!",
            instructions: [
                "Baca pertanyaan dengan seksama",
                "Pilih satu jawaban yang paling tepat",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 10 poin"
            ],
            questions: [
                {
                    question: "Berapakah hasil dari 5 + 7?",
                    options: ["10", "11", "12", "13"],
                    answer: "12"
                },
                {
                    question: "Hewan apa yang memiliki belalai panjang?",
                    options: ["Gajah", "Jerapah", "Singa", "Harimau"],
                    answer: "Gajah"
                },
                {
                    question: "Warna apa yang dihasilkan dari campuran merah dan biru?",
                    options: ["Hijau", "Ungu", "Oranye", "Kuning"],
                    answer: "Ungu"
                },
                {
                    question: "Buah apa yang dikenal dengan sebutan 'king of fruits'?",
                    options: ["Mangga", "Durian", "Jeruk", "Apel"],
                    answer: "Durian"
                },
                {
                    question: "Berapa jumlah hari dalam satu minggu?",
                    options: ["5", "6", "7", "8"],
                    answer: "7"
                }
            ]
        },
        "drag-drop": {
            title: "Drag & Drop - SD",
            description: "Seret dan lepas gambar ke tempat yang sesuai!",
            instructions: [
                "Seret gambar dari area kiri ke area kanan",
                "Tempatkan gambar pada zona yang sesuai",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    items: ["Apel", "Pensil", "Bola", "Mobil"],
                    zones: ["Buah", "Alat Tulis", "Mainan", "Kendaraan"],
                    matches: {
                        "Apel": "Buah",
                        "Pensil": "Alat Tulis",
                        "Bola": "Mainan",
                        "Mobil": "Kendaraan"
                    },
                    itemImages: {
                        "Apel": "gambar_apel.jpg",
                        "Pensil": "gambar_pensil.jpg",
                        "Bola": "gambar_bola.jpg",
                        "Mobil": "gambar_mobil.jpg"
                    }
                },
                {
                    items: ["Sapi", "Burung", "Ikan", "Kupu-kupu"],
                    zones: ["Hewan Darat", "Hewan Udara", "Hewan Air", "Serangga"],
                    matches: {
                        "Sapi": "Hewan Darat",
                        "Burung": "Hewan Udara",
                        "Ikan": "Hewan Air",
                        "Kupu-kupu": "Serangga"
                    },
                    itemImages: {
                        "Sapi": "gambar_sapi.jpg",
                        "Burung": "gambar_burung.jpg",
                        "Ikan": "gambar_ikan.jpg",
                        "Kupu-kupu": "gambar_kupu_kupu.jpg"
                    }
                },
                {
                    items: ["Buku", "Penggaris", "Penghapus", "Tas"],
                    zones: ["Bacaan", "Alat Ukur", "Alat Hapus", "Wadah"],
                    matches: {
                        "Buku": "Bacaan",
                        "Penggaris": "Alat Ukur",
                        "Penghapus": "Alat Hapus",
                        "Tas": "Wadah"
                    },
                    itemImages: {
                        "Buku": "gambar_buku.jpg",
                        "Penggaris": "gambar_penggaris.jpg",
                        "Penghapus": "gambar_penghapus.jpg",
                        "Tas": "gambar_tas.jpg"
                    }
                },
                {
                    items: ["Matahari", "Bulan", "Bintang", "Awan"],
                    zones: ["Bintang", "Satelit", "Bintang Kecil", "Uap Air"],
                    matches: {
                        "Matahari": "Bintang",
                        "Bulan": "Satelit",
                        "Bintang": "Bintang Kecil",
                        "Awan": "Uap Air"
                    },
                    itemImages: {
                        "Matahari": "gambar_matahari.jpg",
                        "Bulan": "gambar_bulan.jpg",
                        "Bintang": "gambar_bintang.jpg",
                        "Awan": "gambar_awan.jpg"
                    }
                },
                {
                    items: ["Merah", "Biru", "Kuning", "Hijau"],
                    zones: ["Warna Dasar", "Warna Dasar", "Warna Dasar", "Warna Sekunder"],
                    matches: {
                        "Merah": "Warna Dasar",
                        "Biru": "Warna Dasar",
                        "Kuning": "Warna Dasar",
                        "Hijau": "Warna Sekunder"
                    },
                    itemImages: {
                        "Merah": "gambar_warna_merah.jpg",
                        "Biru": "gambar_warna_biru.jpg",
                        "Kuning": "gambar_warna_kuning.jpg",
                        "Hijau": "gambar_warna_hijau.jpg"
                    }
                }
            ]
        },
        "tebak-gambar": {
            title: "Tebak Gambar - SD",
            description: "Tebak nama gambar yang ditampilkan. Cocok untuk siswa SD!",
            instructions: [
                "Perhatikan gambar dengan baik",
                "Pilih jawaban yang paling tepat dari pilihan yang tersedia",
                "Klik tombol 'Jawab' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 10 poin"
            ],
            questions: [
                {
                    image: "gambar_apel.jpg",
                    question: "Gambar apakah ini?",
                    options: ["Apel", "Jeruk", "Pisang", "Mangga"],
                    answer: "Apel"
                },
                {
                    image: "gambar_kucing.jpg",
                    question: "Gambar apakah ini?",
                    options: ["Anjing", "Kucing", "Kelinci", "Burung"],
                    answer: "Kucing"
                },
                {
                    image: "gambar_sepeda.jpg",
                    question: "Gambar apakah ini?",
                    options: ["Mobil", "Sepeda", "Motor", "Becak"],
                    answer: "Sepeda"
                },
                {
                    image: "gambar_buku.jpg",
                    question: "Gambar apakah ini?",
                    options: ["Buku", "Pensil", "Penghapus", "Penggaris"],
                    answer: "Buku"
                },
                {
                    image: "gambar_rumah.jpg",
                    question: "Gambar apakah ini?",
                    options: ["Sekolah", "Rumah", "Kantor", "Toko"],
                    answer: "Rumah"
                }
            ]
        },
        "susun-kata": {
            title: "Susun Kata - SD",
            description: "Susun huruf-huruf acak menjadi kata yang benar!",
            instructions: [
                "Perhatikan huruf-huruf yang tersedia",
                "Susun huruf-huruf tersebut menjadi kata yang bermakna",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    scrambled: ["B", "U", "K", "U"],
                    answer: "BUKU",
                    hint: "Tempat untuk membaca"
                },
                {
                    scrambled: ["M", "E", "J", "A"],
                    answer: "JEMA",
                    hint: "Tempat duduk di sekolah"
                },
                {
                    scrambled: ["P", "N", "S", "I", "E", "L"],
                    answer: "PENSIL",
                    hint: "Alat tulis"
                },
                {
                    scrambled: ["R", "U", "M", "A", "H"],
                    answer: "RUMAH",
                    hint: "Tempat tinggal"
                },
                {
                    scrambled: ["G", "U", "R", "U"],
                    answer: "GURU",
                    hint: "Orang yang mengajar di sekolah"
                }
            ]
        },
        "true-false": {
            title: "True / False - SD",
            description: "Tentukan apakah pernyataan berikut benar atau salah!",
            instructions: [
                "Baca pernyataan dengan seksama",
                "Tentukan apakah pernyataan tersebut Benar atau Salah",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 10 poin"
            ],
            questions: [
                {
                    statement: "Matahari terbit dari timur.",
                    answer: true
                },
                {
                    statement: "Semua ikan bisa terbang.",
                    answer: false
                },
                {
                    statement: "Air laut rasanya asin.",
                    answer: true
                },
                {
                    statement: "Bulan lebih besar dari bumi.",
                    answer: false
                },
                {
                    statement: "Semua tumbuhan memerlukan air.",
                    answer: true
                }
            ]
        }
    },
    smp: {
        "pilihan-ganda": {
            title: "Pilihan Ganda - SMP",
            description: "Pilih jawaban yang tepat dari beberapa pilihan. Cocok untuk siswa SMP!",
            instructions: [
                "Baca pertanyaan dengan seksama",
                "Pilih satu jawaban yang paling tepat",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    question: "Apa ibukota Indonesia?",
                    options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
                    answer: "Jakarta"
                },
                {
                    question: "Berapakah hasil dari 15 × 3?",
                    options: ["30", "35", "45", "50"],
                    answer: "45"
                },
                {
                    question: "Planet terdekat dengan matahari adalah?",
                    options: ["Venus", "Mars", "Merkurius", "Bumi"],
                    answer: "Merkurius"
                },
                {
                    question: "Siapa penemu bola lampu?",
                    options: ["Thomas Edison", "Albert Einstein", "Isaac Newton", "Nikola Tesla"],
                    answer: "Thomas Edison"
                },
                {
                    question: "Apa nama satuan SI untuk arus listrik?",
                    options: ["Volt", "Ampere", "Watt", "Ohm"],
                    answer: "Ampere"
                }
            ]
        },
        "drag-drop": {
            title: "Drag & Drop - SMP",
            description: "Seret dan lepas item ke tempat yang sesuai!",
            instructions: [
                "Seret item dari area kiri ke area kanan",
                "Tempatkan item pada zona yang sesuai",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 25 poin"
            ],
            questions: [
                {
                    items: ["H₂O", "CO₂", "O₂", "NaCl"],
                    zones: ["Air", "Karbon Dioksida", "Oksigen", "Garam"],
                    matches: {
                        "H₂O": "Air",
                        "CO₂": "Karbon Dioksida",
                        "O₂": "Oksigen",
                        "NaCl": "Garam"
                    }
                },
                {
                    items: ["Soekarno", "Soeharto", "Habibie", "Megawati"],
                    zones: ["Presiden ke-1", "Presiden ke-2", "Presiden ke-3", "Presiden ke-5"],
                    matches: {
                        "Soekarno": "Presiden ke-1",
                        "Soeharto": "Presiden ke-2",
                        "Habibie": "Presiden ke-3",
                        "Megawati": "Presiden ke-5"
                    }
                },
                {
                    items: ["Jawa", "Sumatra", "Kalimantan", "Papua"],
                    zones: ["Pulau Terpadat", "Pulau Terluas", "Pulau Terbesar ke-3", "Pulau Terbesar ke-2"],
                    matches: {
                        "Jawa": "Pulau Terpadat",
                        "Sumatra": "Pulau Terluas",
                        "Kalimantan": "Pulau Terbesar ke-3",
                        "Papua": "Pulau Terbesar ke-2"
                    }
                },
                {
                    items: ["Tambah", "Kurang", "Kali", "Bagi"],
                    zones: ["+", "-", "×", "÷"],
                    matches: {
                        "Tambah": "+",
                        "Kurang": "-",
                        "Kali": "×",
                        "Bagi": "÷"
                    }
                },
                {
                    items: ["Fotosintesis", "Respirasi", "Transpirasi", "Digesti"],
                    zones: ["Tumbuhan", "Makhluk Hidup", "Penguapan", "Pencernaan"],
                    matches: {
                        "Fotosintesis": "Tumbuhan",
                        "Respirasi": "Makhluk Hidup",
                        "Transpirasi": "Penguapan",
                        "Digesti": "Pencernaan"
                    }
                }
            ]
        },
        "tebak-gambar": {
            title: "Tebak Gambar - SMP",
            description: "Tebak gambar untuk mengasah pengetahuan umum SMP!",
            instructions: [
                "Perhatikan gambar dengan baik",
                "Pilih jawaban yang paling tepat dari pilihan yang tersedia",
                "Klik tombol 'Jawab' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    image: "gambar_monas.jpg",
                    question: "Monumen apakah ini?",
                    options: ["Monas", "Eiffel", "Big Ben", "Colosseum"],
                    answer: "Monas"
                },
                {
                    image: "gambar_borobudur.jpg",
                    question: "Candi apakah ini?",
                    options: ["Borobudur", "Prambanan", "Angkor Wat", "Taj Mahal"],
                    answer: "Borobudur"
                },
                {
                    image: "gambar_mikroskop.jpg",
                    question: "Alat apakah ini?",
                    options: ["Mikroskop", "Teleskop", "Periskop", "Kaleidoskop"],
                    answer: "Mikroskop"
                },
                {
                    image: "gambar_kompas.jpg",
                    question: "Alat apakah ini?",
                    options: ["Kompas", "Jam", "Termometer", "Barometer"],
                    answer: "Kompas"
                },
                {
                    image: "gambar_globe.jpg",
                    question: "Benda apakah ini?",
                    options: ["Globe", "Bola Dunia", "Planetarium", "Model Bumi"],
                    answer: "Globe"
                }
            ]
        },
        "susun-kata": {
            title: "Susun Kata - SMP",
            description: "Susun huruf-huruf acak menjadi kata yang benar!",
            instructions: [
                "Perhatikan huruf-huruf yang tersedia",
                "Susun huruf-huruf tersebut menjadi kata yang bermakna",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    scrambled: ["K", "A", "L", "O", "M", "I"],
                    answer: "MOLIKA",
                    hint: "Logam yang ringan dan kuat"
                },
                {
                    scrambled: ["F", "O", "T", "O", "S", "I", "N", "T", "E", "S", "I", "S"],
                    answer: "FOTOSINTESIS",
                    hint: "Proses pembuatan makanan pada tumbuhan"
                },
                {
                    scrambled: ["E", "N", "E", "R", "G", "I"],
                    answer: "ENERGI",
                    hint: "Kemampuan untuk melakukan kerja"
                },
                {
                    scrambled: ["D", "E", "M", "O", "K", "R", "A", "S", "I"],
                    answer: "DEMOKRASI",
                    hint: "Sistem pemerintahan dari rakyat, oleh rakyat, untuk rakyat"
                },
                {
                    scrambled: ["P", "H", "O", "T", "O", "S", "I", "N", "T", "E", "S", "I", "S"],
                    answer: "FOTOSINTESIS",
                    hint: "Proses pembuatan makanan pada tumbuhan"
                }
            ]
        },
        "true-false": {
            title: "True / False - SMP",
            description: "Tentukan apakah pernyataan berikut benar atau salah!",
            instructions: [
                "Baca pernyataan dengan seksama",
                "Tentukan apakah pernyataan tersebut Benar atau Salah",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    statement: "Matahari adalah sebuah planet.",
                    answer: false
                },
                {
                    statement: "Air mendidih pada suhu 100°C di permukaan laut.",
                    answer: true
                },
                {
                    statement: "Indonesia memiliki 34 provinsi.",
                    answer: true
                },
                {
                    statement: "Burung adalah mamalia.",
                    answer: false
                },
                {
                    statement: "Gula dapat larut dalam air.",
                    answer: true
                }
            ]
        }
    },
    sma: {
        "pilihan-ganda": {
            title: "Pilihan Ganda - SMA",
            description: "Pertanyaan pilihan ganda dengan tingkat kesulitan lebih tinggi untuk siswa SMA",
            instructions: [
                "Baca pertanyaan dan pilihan jawaban dengan teliti",
                "Pilih satu jawaban yang paling tepat",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 25 poin"
            ],
            questions: [
                {
                    question: "Rumus kimia untuk air adalah?",
                    options: ["CO₂", "H₂O", "O₂", "NaCl"],
                    answer: "H₂O"
                },
                {
                    question: "Siapa presiden pertama Indonesia?",
                    options: ["Soeharto", "Soekarno", "Joko Widodo", "Susilo Bambang Yudhoyono"],
                    answer: "Soekarno"
                },
                {
                    question: "Apa fungsi utama klorofil pada tumbuhan?",
                    options: ["Fotosintesis", "Respirasi", "Reproduksi", "Transportasi"],
                    answer: "Fotosintesis"
                },
                {
                    question: "Hukum Newton pertama juga dikenal sebagai hukum?",
                    options: ["Aksi-Reaksi", "Gravitasi", "Inersia", "Percepatan"],
                    answer: "Inersia"
                },
                {
                    question: "Apa nama proses pembelahan sel pada sel somatik?",
                    options: ["Meiosis", "Mitosis", "Amitosis", "Sitokinesis"],
                    answer: "Mitosis"
                }
            ]
        },
        "drag-drop": {
            title: "Drag & Drop - SMA",
            description: "Seret dan lepas item ke tempat yang sesuai!",
            instructions: [
                "Seret item dari area kiri ke area kanan",
                "Tempatkan item pada zona yang sesuai",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 30 poin"
            ],
            questions: [
                {
                    items: ["H₂O", "CO₂", "O₂", "NaCl"],
                    zones: ["Air", "Karbon Dioksida", "Oksigen", "Garam"],
                    matches: {
                        "H₂O": "Air",
                        "CO₂": "Karbon Dioksida",
                        "O₂": "Oksigen",
                        "NaCl": "Garam"
                    }
                },
                {
                    items: ["Soekarno", "Soeharto", "Habibie", "Megawati"],
                    zones: ["Presiden ke-1", "Presiden ke-2", "Presiden ke-3", "Presiden ke-5"],
                    matches: {
                        "Soekarno": "Presiden ke-1",
                        "Soeharto": "Presiden ke-2",
                        "Habibie": "Presiden ke-3",
                        "Megawati": "Presiden ke-5"
                    }
                },
                {
                    items: ["DNA", "RNA", "Protein", "Enzim"],
                    zones: ["Materi Genetik", "Pembawa Pesan", "Struktur Sel", "Katalis Biologis"],
                    matches: {
                        "DNA": "Materi Genetik",
                        "RNA": "Pembawa Pesan",
                        "Protein": "Struktur Sel",
                        "Enzim": "Katalis Biologis"
                    }
                },
                {
                    items: ["Mitokondria", "Kloroplas", "Inti Sel", "Retikulum Endoplasma"],
                    zones: ["Pembangkit Energi", "Fotosintesis", "Kendali Sel", "Sintesis Protein"],
                    matches: {
                        "Mitokondria": "Pembangkit Energi",
                        "Kloroplas": "Fotosintesis",
                        "Inti Sel": "Kendali Sel",
                        "Retikulum Endoplasma": "Sintesis Protein"
                    }
                },
                {
                    items: ["Integral", "Turunan", "Limit", "Matriks"],
                    zones: ["Kalkulus", "Kalkulus", "Kalkulus", "Aljabar Linear"],
                    matches: {
                        "Integral": "Kalkulus",
                        "Turunan": "Kalkulus",
                        "Limit": "Kalkulus",
                        "Matriks": "Aljabar Linear"
                    }
                }
            ]
        },
        "tebak-gambar": {
            title: "Tebak Gambar - SMA",
            description: "Tebak gambar untuk mengasah pengetahuan SMA!",
            instructions: [
                "Perhatikan gambar dengan baik",
                "Pilih jawaban yang paling tepat dari pilihan yang tersedia",
                "Klik tombol 'Jawab' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    image: "gambar_dna.jpg",
                    question: "Struktur apakah ini?",
                    options: ["DNA", "RNA", "Protein", "Enzim"],
                    answer: "DNA"
                },
                {
                    image: "gambar_mikroskop_elektron.jpg",
                    question: "Alat apakah ini?",
                    options: ["Mikroskop Elektron", "Mikroskop Cahaya", "Teleskop", "Spektrometer"],
                    answer: "Mikroskop Elektron"
                },
                {
                    image: "gambar_periodik.jpg",
                    question: "Tabel apakah ini?",
                    options: ["Tabel Periodik", "Tabel Perkalian", "Tabel Statistik", "Tabel Logaritma"],
                    answer: "Tabel Periodik"
                },
                {
                    image: "gambar_integral.jpg",
                    question: "Simbol matematika apakah ini?",
                    options: ["Integral", "Turunan", "Sigma", "Pi"],
                    answer: "Integral"
                },
                {
                    image: "gambar_mitokondria.jpg",
                    question: "Organel sel apakah ini?",
                    options: ["Mitokondria", "Kloroplas", "Inti Sel", "Ribosom"],
                    answer: "Mitokondria"
                }
            ]
        },
        "susun-kata": {
            title: "Susun Kata - SMA",
            description: "Susun huruf-huruf acak menjadi kata yang benar!",
            instructions: [
                "Perhatikan huruf-huruf yang tersedia",
                "Susun huruf-huruf tersebut menjadi kata yang bermakna",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 25 poin"
            ],
            questions: [
                {
                    scrambled: ["D", "I", "F", "E", "R", "E", "N", "S", "I", "A", "L"],
                    answer: "DIFFERENSIAL",
                    hint: "Bagian dari kalkulus"
                },
                {
                    scrambled: ["M", "I", "T", "O", "K", "O", "N", "D", "R", "I", "A"],
                    answer: "MITOKONDRIA",
                    hint: "Organel penghasil energi"
                },
                {
                    scrambled: ["P", "H", "O", "T", "O", "S", "I", "N", "T", "E", "S", "I", "S"],
                    answer: "FOTOSINTESIS",
                    hint: "Proses pembuatan makanan pada tumbuhan"
                },
                {
                    scrambled: ["E", "K", "O", "N", "O", "M", "I", "K", "R", "O"],
                    answer: "EKONOMI MIKRO",
                    hint: "Ilmu ekonomi yang mempelajari unit individu"
                },
                {
                    scrambled: ["B", "I", "O", "D", "I", "V", "E", "R", "S", "I", "T", "A", "S"],
                    answer: "BIODIVERSITAS",
                    hint: "Keanekaragaman hayati"
                }
            ]
        },
        "true-false": {
            title: "True / False - SMA",
            description: "Tentukan apakah pernyataan berikut benar atau salah!",
            instructions: [
                "Baca pernyataan dengan seksama",
                "Tentukan apakah pernyataan tersebut Benar atau Salah",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    statement: "DNA berbentuk heliks ganda.",
                    answer: true
                },
                {
                    statement: "Cahaya merambat lebih cepat di air daripada di udara.",
                    answer: false
                },
                {
                    statement: "Fotosintesis menghasilkan oksigen.",
                    answer: true
                },
                {
                    statement: "Elektron memiliki muatan positif.",
                    answer: false
                },
                {
                    statement: "Hukum kekekalan energi berlaku dalam sistem tertutup.",
                    answer: true
                }
            ]
        }
    },
    umum: {
        "pilihan-ganda": {
            title: "Pilihan Ganda - Umum",
            description: "Pertanyaan pengetahuan umum untuk semua usia",
            instructions: [
                "Baca pertanyaan dengan seksama",
                "Pilih satu jawaban yang paling tepat",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    question: "Bendera negara apakah yang berwarna merah putih?",
                    options: ["Indonesia", "Polandia", "Monako", "Singapura"],
                    answer: "Indonesia"
                },
                {
                    question: "Siapa penulis novel 'Laskar Pelangi'?",
                    options: ["Andrea Hirata", "Dee Lestari", "Tere Liye", "Habiburrahman El Shirazy"],
                    answer: "Andrea Hirata"
                },
                {
                    question: "Apa nama ibu kota Jepang?",
                    options: ["Tokyo", "Osaka", "Kyoto", "Nagoya"],
                    answer: "Tokyo"
                },
                {
                    question: "Berapa jumlah pemain dalam satu tim sepak bola?",
                    options: ["11", "10", "12", "9"],
                    answer: "11"
                },
                {
                    question: "Apa nama planet terbesar di tata surya?",
                    options: ["Jupiter", "Saturnus", "Neptunus", "Uranus"],
                    answer: "Jupiter"
                }
            ]
        },
        "drag-drop": {
            title: "Drag & Drop - Umum",
            description: "Seret dan lepas item ke tempat yang sesuai!",
            instructions: [
                "Seret item dari area kiri ke area kanan",
                "Tempatkan item pada zona yang sesuai",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    items: ["Merah", "Kuning", "Biru", "Hijau"],
                    zones: ["Warna Primer", "Warna Primer", "Warna Primer", "Warna Sekunder"],
                    matches: {
                        "Merah": "Warna Primer",
                        "Kuning": "Warna Primer",
                        "Biru": "Warna Primer",
                        "Hijau": "Warna Sekunder"
                    }
                },
                {
                    items: ["Indonesia", "Malaysia", "Singapura", "Thailand"],
                    zones: ["Jakarta", "Kuala Lumpur", "Singapura", "Bangkok"],
                    matches: {
                        "Indonesia": "Jakarta",
                        "Malaysia": "Kuala Lumpur",
                        "Singapura": "Singapura",
                        "Thailand": "Bangkok"
                    }
                },
                {
                    items: ["Facebook", "Twitter", "Instagram", "WhatsApp"],
                    zones: ["Media Sosial", "Media Sosial", "Media Sosial", "Aplikasi Chat"],
                    matches: {
                        "Facebook": "Media Sosial",
                        "Twitter": "Media Sosial",
                        "Instagram": "Media Sosial",
                        "WhatsApp": "Aplikasi Chat"
                    }
                },
                {
                    items: ["Matahari", "Bulan", "Mars", "Venus"],
                    zones: ["Bintang", "Satelit", "Planet", "Planet"],
                    matches: {
                        "Matahari": "Bintang",
                        "Bulan": "Satelit",
                        "Mars": "Planet",
                        "Venus": "Planet"
                    }
                },
                {
                    items: ["Kertas", "Gunting", "Batu", "Kadal", "Spock"],
                    zones: ["Menutupi Batu", "Memotong Kertas", "Menghancurkan Gunting", "Memakan Spock", "Menghancurkan Gunting"],
                    matches: {
                        "Kertas": "Menutupi Batu",
                        "Gunting": "Memotong Kertas",
                        "Batu": "Menghancurkan Gunting",
                        "Kadal": "Memakan Spock",
                        "Spock": "Menghancurkan Gunting"
                    }
                }
            ]
        },
        "tebak-gambar": {
            title: "Tebak Gambar - Umum",
            description: "Tebak gambar untuk mengasah pengetahuan umum!",
            instructions: [
                "Perhatikan gambar dengan baik",
                "Pilih jawaban yang paling tepat dari pilihan yang tersedia",
                "Klik tombol 'Jawab' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    image: "gambar_monas.jpg",
                    question: "Monumen apakah ini?",
                    options: ["Monas", "Eiffel", "Big Ben", "Colosseum"],
                    answer: "Monas"
                },
                {
                    image: "gambar_borobudur.jpg",
                    question: "Candi apakah ini?",
                    options: ["Borobudur", "Prambanan", "Angkor Wat", "Taj Mahal"],
                    answer: "Borobudur"
                },
                {
                    image: "gambar_eiffel.jpg",
                    question: "Menara apakah ini?",
                    options: ["Menara Eiffel", "Menara Pisa", "Menara Kuala Lumpur", "Menara Tokyo"],
                    answer: "Menara Eiffel"
                },
                {
                    image: "gambar_taj_mahal.jpg",
                    question: "Bangunan apakah ini?",
                    options: ["Taj Mahal", "Candi Borobudur", "Piramida", "Patung Liberty"],
                    answer: "Taj Mahal"
                },
                {
                    image: "gambar_pizza.jpg",
                    question: "Makanan apakah ini?",
                    options: ["Pizza", "Burger", "Sandwich", "Taco"],
                    answer: "Pizza"
                }
            ]
        },
        "susun-kata": {
            title: "Susun Kata - Umum",
            description: "Susun huruf-huruf acak menjadi kata yang benar!",
            instructions: [
                "Perhatikan huruf-huruf yang tersedia",
                "Susun huruf-huruf tersebut menjadi kata yang bermakna",
                "Klik tombol 'Periksa' untuk memeriksa jawaban",
                "Jika benar, kamu akan mendapatkan 20 poin"
            ],
            questions: [
                {
                    scrambled: ["E", "D", "U", "K", "A", "S", "I"],
                    answer: "EDUKASI",
                    hint: "Proses pembelajaran"
                },
                {
                    scrambled: ["K", "O", "M", "P", "U", "T", "E", "R"],
                    answer: "KOMPUTER",
                    hint: "Alat elektronik untuk mengolah data"
                },
                {
                    scrambled: ["I", "N", "T", "E", "R", "N", "E", "T"],
                    answer: "INTERNET",
                    hint: "Jaringan komputer global"
                },
                {
                    scrambled: ["T", "E", "L", "E", "P", "O", "N"],
                    answer: "TELEPON",
                    hint: "Alat komunikasi jarak jauh"
                },
                {
                    scrambled: ["M", "U", "S", "I", "K"],
                    answer: "MUSIK",
                    hint: "Seni suara yang indah"
                }
            ]
        },
        "true-false": {
            title: "True / False - Umum",
            description: "Tentukan apakah pernyataan berikut benar atau salah!",
            instructions: [
                "Baca pernyataan dengan seksama",
                "Tentukan apakah pernyataan tersebut Benar atau Salah",
                "Klik tombol 'Jawab' untuk mengirim jawaban",
                "Jika benar, kamu akan mendapatkan 15 poin"
            ],
            questions: [
                {
                    statement: "Matahari adalah sebuah bintang.",
                    answer: true
                },
                {
                    statement: "Semua beruang hidup di kutub.",
                    answer: false
                },
                {
                    statement: "Indonesia terletak di garis khatulistiwa.",
                    answer: true
                },
                {
                    statement: "Semua burung bisa terbang.",
                    answer: false
                },
                {
                    statement: "Air membeku pada suhu 0°C.",
                    answer: true
                }
            ]
        }
    }
};

// Variabel global untuk game state
let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;
let gameCompleted = false;
let resetCount = 0;
let originalQuestions = [];
let currentQuestions = [];

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    
    // Set tanggal sertifikat
    document.getElementById('certificateDate').textContent = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Set skor tertinggi
    updateHighestScore();
});

// Fungsi inisialisasi aplikasi
function initApp() {
    // Event listener untuk tombol jenjang
    document.querySelectorAll('.btn-level').forEach(button => {
        button.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            selectLevel(level);
        });
    });
    
    // Event listener untuk tombol game
    document.querySelectorAll('.btn-game').forEach(button => {
        button.addEventListener('click', function() {
            const game = this.getAttribute('data-game');
            selectGame(game);
        });
    });
    
    // Event listener untuk toggle mode
    document.getElementById('modeToggle').addEventListener('click', toggleMode);
    
    // Event listener untuk reset skor
    document.getElementById('resetScore').addEventListener('click', resetScore);
    
    // Smooth scroll untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight menu aktif saat scroll
    window.addEventListener('scroll', highlightActiveMenu);
}

// Fungsi untuk memilih jenjang
function selectLevel(level) {
    config.currentLevel = level;
    
    // Update tampilan jenjang yang dipilih
    const levelNames = {
        'sd': 'Sekolah Dasar (SD)',
        'smp': 'Sekolah Menengah Pertama (SMP)',
        'sma': 'Sekolah Menengah Atas (SMA)',
        'umum': 'Umum'
    };
    
    document.getElementById('currentLevel').textContent = levelNames[level];
    
    // Highlight card jenjang yang dipilih
    document.querySelectorAll('.level-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    document.querySelector(`.level-card[data-level="${level}"]`).classList.add('selected');
    
    // Scroll ke bagian game
    document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
    
    // Tampilkan notifikasi
    showNotification(`Jenjang ${levelNames[level]} dipilih! Pilih jenis permainan.`, 'info');
}

// Fungsi untuk memilih game
function selectGame(game) {
    if (!config.currentLevel) {
        showNotification('Silakan pilih jenjang pendidikan terlebih dahulu!', 'warning');
        document.getElementById('level-select').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    
    config.currentGame = game;
    
    // Periksa apakah game tersedia untuk jenjang ini
    if (!gameData[config.currentLevel] || !gameData[config.currentLevel][game]) {
        showNotification('Game ini belum tersedia untuk jenjang yang dipilih. Silakan pilih game lain.', 'warning');
        return;
    }
    
    // Reset reset count
    resetCount = 0;
    
    // Simpan pertanyaan asli
    originalQuestions = [...gameData[config.currentLevel][game].questions];
    currentQuestions = shuffleArray([...originalQuestions]);
    
    // Highlight card game yang dipilih
    document.querySelectorAll('.game-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    document.querySelector(`.game-card[data-game="${game}"]`).classList.add('selected');
    
    // Load game yang dipilih
    loadGame(game);
}

// Fungsi untuk mengacak array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Fungsi untuk mendapatkan set pertanyaan berdasarkan reset count
function getQuestionsForReset() {
    resetCount++;
    
    if (resetCount <= 5) {
        // Untuk reset 1-5, gunakan pertanyaan baru (dummy data)
        return generateRandomQuestions();
    } else {
        // Untuk reset ke-6+, acak pertanyaan asli
        resetCount = 0;
        return shuffleArray([...originalQuestions]);
    }
}

// Fungsi untuk menghasilkan pertanyaan acak
function generateRandomQuestions() {
    const gameType = config.currentGame;
    const level = config.currentLevel;
    const questions = [];
    
    // Template pertanyaan berdasarkan jenis game
    if (gameType === 'pilihan-ganda') {
        const templates = [
            { question: "Berapakah hasil dari 8 × 9?", options: ["72", "81", "64", "56"], answer: "72" },
            { question: "Apa warna daun yang sehat?", options: ["Hijau", "Merah", "Kuning", "Coklat"], answer: "Hijau" },
            { question: "Hewan apa yang dikenal sebagai 'raja hutan'?", options: ["Singa", "Harimau", "Gajah", "Jerapah"], answer: "Singa" },
            { question: "Berapa jumlah sisi pada segitiga?", options: ["3", "4", "5", "6"], answer: "3" },
            { question: "Planet apa yang dikenal memiliki cincin?", options: ["Saturnus", "Mars", "Venus", "Merkurius"], answer: "Saturnus" }
        ];
        
        // Acak template dan ambil 5
        const shuffledTemplates = shuffleArray(templates);
        return shuffledTemplates.slice(0, 5);
    }
    else if (gameType === 'tebak-gambar') {
        // Untuk tebak gambar, gunakan placeholder
        return [
            {
                image: "placeholder1.jpg",
                question: "Gambar apakah ini?",
                options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
                answer: "Pilihan A"
            },
            {
                image: "placeholder2.jpg",
                question: "Gambar apakah ini?",
                options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
                answer: "Pilihan B"
            },
            {
                image: "placeholder3.jpg",
                question: "Gambar apakah ini?",
                options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
                answer: "Pilihan C"
            },
            {
                image: "placeholder4.jpg",
                question: "Gambar apakah ini?",
                options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
                answer: "Pilihan D"
            },
            {
                image: "placeholder5.jpg",
                question: "Gambar apakah ini?",
                options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
                answer: "Pilihan A"
            }
        ];
    }
    
    // Default: kembalikan pertanyaan asli yang diacak
    return shuffleArray([...originalQuestions]);
}

// Fungsi untuk memuat game
function loadGame(gameType) {
    const gameContainer = document.getElementById('gameContainer');
    const gameInfo = gameData[config.currentLevel][gameType];
    
    // Update judul dan deskripsi game
    document.getElementById('gameTitle').textContent = gameInfo.title;
    document.getElementById('gameDescription').textContent = gameInfo.description;
    
    // Update petunjuk
    const instructionsList = document.querySelector('#gameInstructions ol');
    instructionsList.innerHTML = '';
    gameInfo.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });
    
    // Reset game state
    currentQuestionIndex = 0;
    selectedAnswer = null;
    score = 0;
    gameCompleted = false;
    
    // Render game berdasarkan jenisnya
    switch(gameType) {
        case 'tebak-gambar':
            renderTebakGambar(gameInfo);
            break;
        case 'pilihan-ganda':
            renderPilihanGanda(gameInfo);
            break;
        case 'drag-drop':
            renderDragDrop(gameInfo);
            break;
        case 'susun-kata':
            renderSusunKata(gameInfo);
            break;
        case 'true-false':
            renderTrueFalse(gameInfo);
            break;
    }
    
    // Update skor
    updateScoreDisplay();
}

// Fungsi untuk merender game Tebak Gambar
function renderTebakGambar(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    gameContainer.innerHTML = `
        <div class="game-content">
            <div class="game-header">
                <h3 class="game-title">${gameInfo.title}</h3>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Soal ${currentQuestionIndex + 1} dari ${currentQuestions.length}</span>
                        <span>${score} poin</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="game-image">
                <img src="${currentQuestion.image}" alt="Gambar untuk ditebak" style="width: 300px; height: 200px; object-fit: cover; border-radius: 10px;">
            </div>
            
            <div class="game-question">
                <p>${currentQuestion.question}</p>
            </div>
            
            <div class="mc-options">
                ${currentQuestion.options.map((option, index) => `
                    <div class="mc-option" data-answer="${option}">
                        ${option}
                    </div>
                `).join('')}
            </div>
            
            <div class="feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button class="btn-secondary" id="resetBtn">Reset</button>
                <button class="btn-primary" id="submitAnswer" disabled>Jawab</button>
                <button class="btn-primary" id="nextQuestion" style="display: none;">Soal Berikutnya</button>
            </div>
        </div>
    `;
    
    // Event listener untuk pilihan
    document.querySelectorAll('.mc-option').forEach(option => {
        option.addEventListener('click', function() {
            // Hapus seleksi sebelumnya
            document.querySelectorAll('.mc-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Tandai pilihan yang dipilih
            this.classList.add('selected');
            selectedAnswer = this.getAttribute('data-answer');
            
            // Aktifkan tombol jawab
            document.getElementById('submitAnswer').disabled = false;
        });
    });
    
    // Event listener untuk tombol jawab
    document.getElementById('submitAnswer').addEventListener('click', function() {
        const correctAnswer = currentQuestion.answer;
        const feedback = document.getElementById('feedback');
        
        if (selectedAnswer === correctAnswer) {
            // Jawaban benar
            score += (config.currentLevel === 'sma' ? 20 : 
                     config.currentLevel === 'smp' ? 15 : 10);
            feedback.textContent = `Benar! ${selectedAnswer} adalah jawaban yang tepat.`;
            feedback.className = 'feedback correct';
            playSound('correct');
        } else {
            // Jawaban salah
            feedback.textContent = `Salah. Jawaban yang benar adalah: ${correctAnswer}`;
            feedback.className = 'feedback incorrect';
            playSound('wrong');
        }
        
        // Update skor
        updateScoreDisplay();
        
        // Tampilkan tombol berikutnya
        this.style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'inline-block';
    });
    
    // Event listener untuk tombol berikutnya
    document.getElementById('nextQuestion').addEventListener('click', function() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            // Render soal berikutnya
            renderTebakGambar(gameInfo);
        } else {
            // Game selesai
            finishGame(gameInfo);
        }
    });
    
    // Event listener untuk tombol reset
    document.getElementById('resetBtn').addEventListener('click', function() {
        // Dapatkan pertanyaan baru berdasarkan reset count
        currentQuestions = getQuestionsForReset();
        currentQuestionIndex = 0;
        score = 0;
        renderTebakGambar(gameInfo);
    });
}

// Fungsi untuk merender game Pilihan Ganda
function renderPilihanGanda(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    gameContainer.innerHTML = `
        <div class="game-content">
            <div class="game-header">
                <h3 class="game-title">${gameInfo.title}</h3>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Soal ${currentQuestionIndex + 1} dari ${currentQuestions.length}</span>
                        <span>${score} poin</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="game-question">
                <p>${currentQuestion.question}</p>
            </div>
            
            <div class="mc-options">
                ${currentQuestion.options.map((option, index) => `
                    <div class="mc-option" data-answer="${option}">
                        ${option}
                    </div>
                `).join('')}
            </div>
            
            <div class="feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button class="btn-secondary" id="resetBtn">Reset</button>
                <button class="btn-primary" id="submitAnswer" disabled>Jawab</button>
                <button class="btn-primary" id="nextQuestion" style="display: none;">Soal Berikutnya</button>
            </div>
        </div>
    `;
    
    // Event listener untuk pilihan
    document.querySelectorAll('.mc-option').forEach(option => {
        option.addEventListener('click', function() {
            // Hapus seleksi sebelumnya
            document.querySelectorAll('.mc-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Tandai pilihan yang dipilih
            this.classList.add('selected');
            selectedAnswer = this.getAttribute('data-answer');
            
            // Aktifkan tombol jawab
            document.getElementById('submitAnswer').disabled = false;
        });
    });
    
    // Event listener untuk tombol jawab
    document.getElementById('submitAnswer').addEventListener('click', function() {
        const correctAnswer = currentQuestion.answer;
        const feedback = document.getElementById('feedback');
        
        if (selectedAnswer === correctAnswer) {
            // Jawaban benar
            score += (config.currentLevel === 'sma' ? 25 : 
                     config.currentLevel === 'smp' ? 20 : 
                     config.currentLevel === 'sd' ? 10 : 15);
            feedback.textContent = `Benar! ${selectedAnswer} adalah jawaban yang tepat.`;
            feedback.className = 'feedback correct';
            playSound('correct');
        } else {
            // Jawaban salah
            feedback.textContent = `Salah. Jawaban yang benar adalah: ${correctAnswer}`;
            feedback.className = 'feedback incorrect';
            playSound('wrong');
        }
        
        // Update skor
        updateScoreDisplay();
        
        // Tampilkan tombol berikutnya
        this.style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'inline-block';
    });
    
    // Event listener untuk tombol berikutnya
    document.getElementById('nextQuestion').addEventListener('click', function() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            // Render soal berikutnya
            renderPilihanGanda(gameInfo);
        } else {
            // Game selesai
            finishGame(gameInfo);
        }
    });
    
    // Event listener untuk tombol reset
    document.getElementById('resetBtn').addEventListener('click', function() {
        // Dapatkan pertanyaan baru berdasarkan reset count
        currentQuestions = getQuestionsForReset();
        currentQuestionIndex = 0;
        score = 0;
        renderPilihanGanda(gameInfo);
    });
}

// Fungsi untuk merender game True/False
function renderTrueFalse(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    gameContainer.innerHTML = `
        <div class="game-content">
            <div class="game-header">
                <h3 class="game-title">${gameInfo.title}</h3>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Soal ${currentQuestionIndex + 1} dari ${currentQuestions.length}</span>
                        <span>${score} poin</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="game-question">
                <p>${currentQuestion.statement}</p>
            </div>
            
            <div class="tf-options">
                <div class="tf-option true-option" data-answer="true">
                    BENAR
                </div>
                <div class="tf-option false-option" data-answer="false">
                    SALAH
                </div>
            </div>
            
            <div class="feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button class="btn-secondary" id="resetBtn">Reset</button>
                <button class="btn-primary" id="submitAnswer" disabled>Jawab</button>
                <button class="btn-primary" id="nextQuestion" style="display: none;">Soal Berikutnya</button>
            </div>
        </div>
    `;
    
    // Event listener untuk pilihan
    document.querySelectorAll('.tf-option').forEach(option => {
        option.addEventListener('click', function() {
            // Hapus seleksi sebelumnya
            document.querySelectorAll('.tf-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Tandai pilihan yang dipilih
            this.classList.add('selected');
            selectedAnswer = this.getAttribute('data-answer') === 'true';
            
            // Aktifkan tombol jawab
            document.getElementById('submitAnswer').disabled = false;
        });
    });
    
    // Event listener untuk tombol jawab
    document.getElementById('submitAnswer').addEventListener('click', function() {
        const correctAnswer = currentQuestion.answer;
        const feedback = document.getElementById('feedback');
        
        if (selectedAnswer === correctAnswer) {
            // Jawaban benar
            score += (config.currentLevel === 'sma' ? 20 : 
                     config.currentLevel === 'smp' ? 15 : 
                     config.currentLevel === 'sd' ? 10 : 15);
            feedback.textContent = `Benar! Pernyataan tersebut ${correctAnswer ? 'benar' : 'salah'}.`;
            feedback.className = 'feedback correct';
            playSound('correct');
        } else {
            // Jawaban salah
            feedback.textContent = `Salah. Pernyataan tersebut ${correctAnswer ? 'benar' : 'salah'}.`;
            feedback.className = 'feedback incorrect';
            playSound('wrong');
        }
        
        // Update skor
        updateScoreDisplay();
        
        // Tampilkan tombol berikutnya
        this.style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'inline-block';
    });
    
    // Event listener untuk tombol berikutnya
    document.getElementById('nextQuestion').addEventListener('click', function() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            // Render soal berikutnya
            renderTrueFalse(gameInfo);
        } else {
            // Game selesai
            finishGame(gameInfo);
        }
    });
    
    // Event listener untuk tombol reset
    document.getElementById('resetBtn').addEventListener('click', function() {
        // Dapatkan pertanyaan baru berdasarkan reset count
        currentQuestions = getQuestionsForReset();
        currentQuestionIndex = 0;
        score = 0;
        renderTrueFalse(gameInfo);
    });
}

// Fungsi untuk merender game Susun Kata (simplified version)
function renderSusunKata(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    gameContainer.innerHTML = `
        <div class="game-content">
            <div class="game-header">
                <h3 class="game-title">${gameInfo.title}</h3>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Soal ${currentQuestionIndex + 1} dari ${currentQuestions.length}</span>
                        <span>${score} poin</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="game-question">
                <p>Susun huruf-huruf berikut menjadi kata yang benar!</p>
                <p><small>Petunjuk: ${currentQuestion.hint}</small></p>
            </div>
            
            <div class="scrambled-letters">
                <div style="display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; flex-wrap: wrap;">
                    ${currentQuestion.scrambled.map(letter => `
                        <div class="letter-box" style="width: 50px; height: 50px; background-color: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; border-radius: 8px;">
                            ${letter}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div style="text-align: center; margin-bottom: 20px;">
                <label for="answerInput">Jawaban:</label>
                <input type="text" id="answerInput" style="padding: 10px; font-size: 1.2rem; margin-left: 10px; border-radius: 8px; border: 2px solid #ddd; width: 200px;">
            </div>
            
            <div class="feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button class="btn-secondary" id="resetBtn">Reset</button>
                <button class="btn-primary" id="submitAnswer">Periksa</button>
                <button class="btn-primary" id="nextQuestion" style="display: none;">Soal Berikutnya</button>
            </div>
        </div>
    `;
    
    // Event listener untuk tombol jawab
    document.getElementById('submitAnswer').addEventListener('click', function() {
        const userAnswer = document.getElementById('answerInput').value.toUpperCase();
        const correctAnswer = currentQuestion.answer;
        const feedback = document.getElementById('feedback');
        
        if (userAnswer === correctAnswer) {
            // Jawaban benar
            score += (config.currentLevel === 'sma' ? 25 : 
                     config.currentLevel === 'smp' ? 20 : 
                     config.currentLevel === 'sd' ? 15 : 20);
            feedback.textContent = `Benar! "${correctAnswer}" adalah jawaban yang tepat.`;
            feedback.className = 'feedback correct';
            playSound('correct');
        } else {
            // Jawaban salah
            feedback.textContent = `Salah. Jawaban yang benar adalah: "${correctAnswer}"`;
            feedback.className = 'feedback incorrect';
            playSound('wrong');
        }
        
        // Update skor
        updateScoreDisplay();
        
        // Tampilkan tombol berikutnya
        this.style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'inline-block';
    });
    
    // Event listener untuk tombol berikutnya
    document.getElementById('nextQuestion').addEventListener('click', function() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            // Render soal berikutnya
            renderSusunKata(gameInfo);
        } else {
            // Game selesai
            finishGame(gameInfo);
        }
    });
    
    // Event listener untuk tombol reset
    document.getElementById('resetBtn').addEventListener('click', function() {
        // Dapatkan pertanyaan baru berdasarkan reset count
        currentQuestions = getQuestionsForReset();
        currentQuestionIndex = 0;
        score = 0;
        renderSusunKata(gameInfo);
    });
}

// Fungsi untuk merender game Drag & Drop (simplified version)
function renderDragDrop(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    gameContainer.innerHTML = `
        <div class="game-content">
            <div class="game-header">
                <h3 class="game-title">${gameInfo.title}</h3>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Soal ${currentQuestionIndex + 1} dari ${currentQuestions.length}</span>
                        <span>${score} poin</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="game-question">
                <p>Pasangkan item di kiri dengan zona di kanan!</p>
            </div>
            
            <div class="drag-drop-area">
                <div class="drag-items">
                    ${currentQuestion.items.map(item => `
                        <div class="drag-item" data-item="${item}" draggable="true">
                            ${item}
                        </div>
                    `).join('')}
                </div>
                
                <div class="drop-zones">
                    ${currentQuestion.zones.map(zone => `
                        <div class="drop-zone" data-zone="${zone}">
                            ${zone}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button class="btn-secondary" id="resetBtn">Reset</button>
                <button class="btn-primary" id="submitAnswer">Periksa</button>
                <button class="btn-primary" id="nextQuestion" style="display: none;">Soal Berikutnya</button>
            </div>
        </div>
    `;
    
    // Setup drag and drop
    const dragItems = document.querySelectorAll('.drag-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    dragItems.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.getAttribute('data-item'));
            this.style.opacity = '0.5';
        });
        
        item.addEventListener('dragend', function() {
            this.style.opacity = '1';
        });
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('active');
        });
        
        zone.addEventListener('dragleave', function() {
            this.classList.remove('active');
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            const item = e.dataTransfer.getData('text/plain');
            this.classList.remove('active');
            
            // Simpan pairing untuk pemeriksaan nanti
            this.setAttribute('data-paired', item);
            this.innerHTML = `${this.getAttribute('data-zone')} <br><small>(${item})</small>`;
        });
    });
    
    // Event listener untuk tombol periksa
    document.getElementById('submitAnswer').addEventListener('click', function() {
        const matches = currentQuestion.matches;
        let correct = true;
        const dropZones = document.querySelectorAll('.drop-zone');
        
        dropZones.forEach(zone => {
            const zoneName = zone.getAttribute('data-zone');
            const pairedItem = zone.getAttribute('data-paired');
            
            if (!pairedItem || matches[pairedItem] !== zoneName) {
                correct = false;
            }
        });
        
        const feedback = document.getElementById('feedback');
        
        if (correct) {
            // Jawaban benar
            score += (config.currentLevel === 'sma' ? 30 : 
                     config.currentLevel === 'smp' ? 25 : 
                     config.currentLevel === 'sd' ? 15 : 20);
            feedback.textContent = "Benar! Semua item ditempatkan dengan tepat.";
            feedback.className = 'feedback correct';
            playSound('correct');
        } else {
            // Jawaban salah
            feedback.textContent = "Salah. Beberapa item belum ditempatkan dengan benar.";
            feedback.className = 'feedback incorrect';
            playSound('wrong');
        }
        
        // Update skor
        updateScoreDisplay();
        
        // Tampilkan tombol berikutnya
        this.style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'inline-block';
    });
    
    // Event listener untuk tombol berikutnya
    document.getElementById('nextQuestion').addEventListener('click', function() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < currentQuestions.length) {
            // Render soal berikutnya
            renderDragDrop(gameInfo);
        } else {
            // Game selesai
            finishGame(gameInfo);
        }
    });
    
    // Event listener untuk tombol reset
    document.getElementById('resetBtn').addEventListener('click', function() {
        // Dapatkan pertanyaan baru berdasarkan reset count
        currentQuestions = getQuestionsForReset();
        currentQuestionIndex = 0;
        score = 0;
        renderDragDrop(gameInfo);
    });
}

// Fungsi untuk menyelesaikan game
function finishGame(gameInfo) {
    const gameContainer = document.getElementById('gameContainer');
    const maxScore = currentQuestions.length * (config.currentLevel === 'sma' ? 
                    (config.currentGame === 'pilihan-ganda' ? 25 : 
                     config.currentGame === 'drag-drop' ? 30 : 
                     config.currentGame === 'tebak-gambar' ? 20 : 
                     config.currentGame === 'susun-kata' ? 25 : 20) : 
                config.currentLevel === 'smp' ? 
                    (config.currentGame === 'pilihan-ganda' ? 20 : 
                     config.currentGame === 'drag-drop' ? 25 : 
                     config.currentGame === 'tebak-gambar' ? 15 : 
                     config.currentGame === 'susun-kata' ? 20 : 15) :
                config.currentLevel === 'sd' ? 
                    (config.currentGame === 'pilihan-ganda' ? 10 : 
                     config.currentGame === 'drag-drop' ? 15 : 
                     config.currentGame === 'tebak-gambar' ? 10 : 
                     config.currentGame === 'susun-kata' ? 15 : 10) :
                    (config.currentGame === 'pilihan-ganda' ? 15 : 
                     config.currentGame === 'drag-drop' ? 20 : 
                     config.currentGame === 'tebak-gambar' ? 15 : 
                     config.currentGame === 'susun-kata' ? 20 : 15));
    
    // Tentukan pesan berdasarkan skor
    let message = '';
    let messageType = '';
    
    if (score === maxScore) {
        message = "Sempurna! Kamu benar semua. Luar biasa!";
        messageType = 'perfect';
    } else if (score >= maxScore * 0.7) {
        message = "Bagus sekali! Hampir sempurna.";
        messageType = 'good';
    } else if (score >= maxScore * 0.5) {
        message = "Lumayan! Terus berlatih ya.";
        messageType = 'average';
    } else {
        message = "Jangan menyerah! Coba lagi untuk hasil yang lebih baik.";
        messageType = 'poor';
    }
    
    gameContainer.innerHTML = `
        <div class="game-content" style="text-align: center;">
            <div class="game-header">
                <h3 class="game-title">Game Selesai!</h3>
            </div>
            
            <div style="font-size: 5rem; color: var(--primary); margin: 30px 0;">
                <i class="fas fa-trophy"></i>
            </div>
            
            <h3>Skor Akhir: ${score} / ${maxScore}</h3>
            
            <div class="feedback ${messageType}" style="display: block; font-size: 1.2rem; margin: 30px 0;">
                ${message}
            </div>
            
            <p style="margin-bottom: 30px;">Kamu telah menyelesaikan ${gameInfo.title}. Ingin mencoba game lain?</p>
            
            <div class="game-controls">
                <button class="btn-secondary" id="playAgain">Main Lagi</button>
                <button class="btn-primary" id="selectOtherGame">Pilih Game Lain</button>
            </div>
        </div>
    `;
    
    // Update skor global
    config.currentScore += score;
    updateScoreDisplay();
    updateHighestScore();
    
    // Event listener untuk tombol main lagi
    document.getElementById('playAgain').addEventListener('click', function() {
        // Reset ke pertanyaan awal
        currentQuestions = shuffleArray([...originalQuestions]);
        currentQuestionIndex = 0;
        score = 0;
        loadGame(config.currentGame);
    });
    
    // Event listener untuk tombol pilih game lain
    document.getElementById('selectOtherGame').addEventListener('click', function() {
        document.querySelector('.game-cards').scrollIntoView({ behavior: 'smooth' });
    });
}

// Fungsi untuk memperbarui tampilan skor
function updateScoreDisplay() {
    document.getElementById('currentScore').textContent = config.currentScore;
    
    // Update pesan skor
    const scoreMessage = document.getElementById('scoreMessage');
    if (config.currentScore === 0) {
        scoreMessage.textContent = "Mulailah bermain untuk mendapatkan poin!";
    } else if (config.currentScore < 50) {
        scoreMessage.textContent = "Lanjutkan! Kamu sedang dalam perjalanan.";
    } else if (config.currentScore < 100) {
        scoreMessage.textContent = "Bagus! Skormu terus bertambah.";
    } else {
        scoreMessage.textContent = "Hebat! Kamu adalah pemain yang handal.";
    }
}

// Fungsi untuk memperbarui skor tertinggi
function updateHighestScore() {
    if (config.currentScore > config.highestScore) {
        config.highestScore = config.currentScore;
        localStorage.setItem('highestScore', config.highestScore);
    }
    
    document.getElementById('highestScore').textContent = config.highestScore;
}

// Fungsi untuk mereset skor
function resetScore() {
    if (confirm("Apakah Anda yakin ingin mereset skor?")) {
        config.currentScore = 0;
        updateScoreDisplay();
        showNotification("Skor telah direset!", 'info');
    }
}

// Fungsi untuk mengganti mode (belajar/kuis)
function toggleMode() {
    const modeToggle = document.getElementById('modeToggle');
    
    if (config.mode === 'belajar') {
        config.mode = 'kuis';
        modeToggle.innerHTML = '<i class="fas fa-graduation-cap"></i><span>Mode Kuis</span>';
        showNotification("Mode kuis diaktifkan. Waktu terbatas untuk setiap soal!", 'info');
    } else {
        config.mode = 'belajar';
        modeToggle.innerHTML = '<i class="fas fa-book"></i><span>Mode Belajar</span>';
        showNotification("Mode belajar diaktifkan. Nikmati pembelajaran tanpa tekanan!", 'info');
    }
}

// Fungsi untuk memainkan suara
function playSound(type) {
    if (!config.soundEnabled) return;
    
    try {
        const audio = document.getElementById(`${type}Sound`);
        audio.currentTime = 0;
        audio.play();
    } catch (e) {
        console.log("Suara tidak dapat diputar: ", e);
    }
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type) {
    // Cek jika sudah ada notifikasi
    let notification = document.querySelector('.notification');
    if (notification) {
        notification.remove();
    }
    
    // Buat elemen notifikasi
    notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Tambahkan styling untuk notifikasi
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            z-index: 9999;
            min-width: 300px;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
        }
        
        .notification.info {
            background-color: var(--secondary);
        }
        
        .notification.warning {
            background-color: var(--warning);
        }
        
        .notification.success {
            background-color: var(--success);
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 1rem;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    
    // Event listener untuk tombol tutup
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.remove();
    });
    
    // Hapus notifikasi setelah 5 detik
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Fungsi untuk highlight menu aktif saat scroll
function highlightActiveMenu() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}