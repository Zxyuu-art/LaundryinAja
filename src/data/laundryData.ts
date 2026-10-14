export interface ServiceItem {
  id: string;
  name: string;
  category: 'kiloan' | 'satuan' | 'special';
  price: number;
  unit: string;
  duration: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface FragranceOption {
  id: string;
  name: string;
  notes: string;
}

export interface TrackingOrder {
  id: string;
  customerName: string;
  serviceName: string;
  weightOrQty: string;
  receivedDate: string;
  estimatedDate: string;
  totalPrice: number;
  status: 'received' | 'washing' | 'ironing' | 'ready' | 'delivered';
  timeline: {
    status: string;
    time: string;
    completed: boolean;
    description: string;
  }[];
}

export const BUSINESS_CONFIG = {
  name: "KlinKlin Laundry & Care",
  tagline: "Bersih Higienis, Rapi Sempurna, Wangi Tahan Lama",
  phone: "+62 821-7967-1166",
  whatsappNumber: "6282179671166", // Ganti dengan nomor WhatsApp aktif
  address: "Jl. pulau tabuan No. 45, way halim bandar lampung, lampung",
  operationalHours: "Setiap Hari: 07.00 - 21.00 WIB",
  email: "hayqalkurniawan@gmail.com",
  freeDeliveryMinKm: "Gratis antar-jemput radius hingga 3 km (min. 5 kg)",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "kiloan-reguler",
    name: "Cuci Komplit Reguler",
    category: "kiloan",
    price: 8000,
    unit: "kg",
    duration: "2 Hari Kerja",
    description: "Pilihan hemat untuk pakaian sehari-hari. Dicuci bersih, dikeringkan mesin, dan disetrika uap rapi.",
    features: [
      "1 Mesin 1 Pelanggan (Tidak dicampur)",
      "Deterjen anti-bakteri ramah lingkungan",
      "Setrika uap halus bebas kusut",
      "Parfum premium tahan 14 hari",
      "Paking rapi & higienis"
    ],
    popular: true
  },
  {
    id: "kiloan-express",
    name: "Cuci Komplit Express 24 Jam",
    category: "kiloan",
    price: 13000,
    unit: "kg",
    duration: "24 Jam Selesai",
    description: "Solusi cepat bagi Anda yang butuh pakaian segera siap pakai dalam 1 hari.",
    features: [
      "Prioritas pengerjaan 24 jam",
      "1 Mesin khusus 1 pelanggan",
      "Setrika uap licin dan rapi",
      "Parfum ekstra wangi segar",
      "Gratis antar jemput (min. 5kg)"
    ]
  },
  {
    id: "kiloan-kilat",
    name: "Cuci Kilat Super 6 Jam",
    category: "kiloan",
    price: 18000,
    unit: "kg",
    duration: "6 Jam Selesai",
    description: "Cucian darurat untuk keperluan mendadak. Selesai dan harum dalam hitungan jam.",
    features: [
      "Proses langsung dikerjakan tanpa antre",
      "Pengeringan suhu optimal aman kain",
      "Setrika uap bertekanan tinggi",
      "Dibalut plastik segel proteksi debu",
      "Layanan pick-up express"
    ]
  },
  {
    id: "dry-clean-jas",
    name: "Cuci Jas & Blazer Satuan",
    category: "satuan",
    price: 35000,
    unit: "pcs",
    duration: "3 Hari",
    description: "Perawatan khusus jas formal pria/wanita dengan metode dry cleaning presisi menjaga bentuk bahu kain.",
    features: [
      "Metode dry cleaning khusus",
      "Free hanger & cover jas pelindung",
      "Penghilang noda membandel (spotting)",
      "Disetrika dengan alat presisi khusus jas"
    ]
  },
  {
    id: "bed-cover-large",
    name: "Bed Cover Jumbo / King",
    category: "satuan",
    price: 35000,
    unit: "pcs",
    duration: "2 - 3 Hari",
    description: "Dicuci dengan mesin berkapasitas besar agar serat dakron tetap empuk, mengembang, dan bebas tungau.",
    features: [
      "Mesin kapasitas besar 20kg",
      "Ekstraksi tungau & debu mendalam",
      "Kering 100% tanpa bau apek",
      "Packing vakum ringkas & higienis"
    ],
    popular: true
  },
  {
    id: "cuci-sepatu",
    name: "Deep Clean Sepatu & Sneakers",
    category: "special",
    price: 40000,
    unit: "pasang",
    duration: "2 Hari",
    description: "Pembersihan menyeluruh mulai dari upper, midsole, insole, hingga tali sepatu dengan formula khusus.",
    features: [
      "Pembersih shoe-care biodegradable",
      "Pengeringan suhu terkontrol tanpa jemur terik",
      "Unyellowing ringan untuk midsole",
      "Spray anti-bakteri & wangi segar"
    ]
  }
];

export const FRAGRANCES: FragranceOption[] = [
  { id: "ocean", name: "Ocean Fresh", notes: "Segar maskulin, bersih seperti angin pantai" },
  { id: "lavender", name: "Soft Lavender", notes: "Menenangkan, aroma klasik bunga lavender elegan" },
  { id: "sakura", name: "Cherry Blossom", notes: "Manis lembut, aroma bunga sakura musim semi" },
  { id: "vanilla", name: "Warm Vanilla & Musk", notes: "Mewah, hangat dan tahan hingga berminggu-minggu" }
];

export const SAMPLE_ORDERS: Record<string, TrackingOrder> = {
  "KLN-8821": {
    id: "KLN-8821",
    customerName: "Rian Pratama",
    serviceName: "Cuci Komplit Reguler + Wangi Sakura",
    weightOrQty: "6.5 kg",
    receivedDate: "14 Okt 2026, 09:30 WIB",
    estimatedDate: "16 Okt 2026, 12:00 WIB",
    totalPrice: 52000,
    status: "ironing",
    timeline: [
      { status: "Pesanan Diterima", time: "14 Okt 09:30", completed: true, description: "Cucian diterima di outlet dan ditimbang secara digital." },
      { status: "Penyortiran & Cuci", time: "14 Okt 11:15", completed: true, description: "Diproses di mesin cuci khusus dengan deterjen anti-bakteri." },
      { status: "Setrika Uap & QC", time: "14 Okt 15:00", completed: true, description: "Sedang disetrika uap presisi dan pemeriksaan kualitas kancing & lipatan." },
      { status: "Pengepakan Rapi", time: "15 Okt 10:00 (Estimasi)", completed: false, description: "Dibungkus plastik higienis bersegel dan semprotan parfum akhir." },
      { status: "Siap Diambil / Diantar", time: "16 Okt 12:00 (Estimasi)", completed: false, description: "Pesanan siap diambil atau diserahkan ke kurir pengantar." }
    ]
  },
  "KLN-2024": {
    id: "KLN-2024",
    customerName: "Siti Rahmawati",
    serviceName: "Deep Clean Sepatu & Bed Cover King",
    weightOrQty: "2 Item",
    receivedDate: "13 Okt 2026, 14:00 WIB",
    estimatedDate: "15 Okt 2026, 15:00 WIB",
    totalPrice: 75000,
    status: "ready",
    timeline: [
      { status: "Pesanan Diterima", time: "13 Okt 14:00", completed: true, description: "Item diterima dan dilakukan inspeksi kondisi material awal." },
      { status: "Penyortiran & Cuci", time: "13 Okt 16:30", completed: true, description: "Deep cleaning sepatu dan pencucian bed cover berkapasitas besar." },
      { status: "Pengeringan Khusus", time: "14 Okt 09:00", completed: true, description: "Pengeringan steril terhindar dari panas berlebih." },
      { status: "Pengepakan Rapi", time: "14 Okt 16:00", completed: true, description: "Packing rapi & spray pelindung anti jamur." },
      { status: "Siap Diambil / Diantar", time: "14 Okt 18:30", completed: true, description: "Pesanan sudah selesai sempurna dan siap diambil kapan saja!" }
    ]
  },
  "KLN-9011": {
    id: "KLN-9011",
    customerName: "Budi Santoso",
    serviceName: "Cuci Kilat Super 6 Jam",
    weightOrQty: "4.0 kg",
    receivedDate: "14 Okt 2026, 13:00 WIB",
    estimatedDate: "14 Okt 2026, 19:00 WIB",
    totalPrice: 72000,
    status: "washing",
    timeline: [
      { status: "Pesanan Diterima", time: "14 Okt 13:00", completed: true, description: "Pesanan masuk antrean prioritas ekspres." },
      { status: "Penyortiran & Cuci", time: "14 Okt 13:20", completed: true, description: "Sedang dalam siklus pencucian intensif." },
      { status: "Setrika Uap & QC", time: "14 Okt 16:00 (Estimasi)", completed: false, description: "Akan disetrika uap cepat begitu selesai pengeringan." },
      { status: "Pengepakan Rapi", time: "14 Okt 18:00 (Estimasi)", completed: false, description: "Pengepakan kedap udara." },
      { status: "Siap Diantar", time: "14 Okt 19:00 (Estimasi)", completed: false, description: "Kurir langsung meluncur ke alamat Anda." }
    ]
  }
};

export const FAQS = [
  {
    q: "Apakah pakaian saya akan dicampur dengan pakaian orang lain?",
    a: "Sama sekali tidak! Kami menerapkan kebijakan ketat 1 Mesin 1 Pelanggan untuk menjaga kebersihan, privasi, dan mencegah pakaian Anda tertukar atau terkontaminasi kotoran orang lain."
  },
  {
    q: "Bagaimana cara kerja layanan antar-jemput cucian?",
    a: "Sangat mudah! Cukup isi form penjemputan di website ini atau hubungi kami lewat WhatsApp. Kurir kami akan datang ke rumah/kost/kantor Anda membawa timbangan gantung digital akurat untuk menimbang langsung di depan Anda."
  },
  {
    q: "Berapa minimal order untuk mendapatkan gratis ongkir?",
    a: "Gratis antar-jemput berlaku untuk pemesanan minimal 5 kg (atau minimal transaksi Rp 40.000) dengan radius pengiriman hingga 3 km dari outlet kami."
  },
  {
    q: "Bagaimana jika pakaian saya rusak atau luntur?",
    a: "Kami melakukan penyortiran bahan dan warna sebelum mencuci. Jika terjadi kerusakan murni dari kelalaian proses kami, kami menyediakan garansi penggantian sesuai syarat & ketentuan perlindungan konsumen kami."
  },
  {
    q: "Berapa lama proses pengerjaan cucian?",
    a: "Tersedia pilihan Reguler (2 hari), Express (24 jam), dan Kilat Super (6 jam). Anda dapat memilih kecepatan sesuai kebutuhan mendesak Anda saat melakukan pemesanan."
  }
];

export const TESTIMONIALS = [
  {
    name: "Amanda Lestari",
    role: "Karyawati Swasta",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Paling suka sama wanginya yang tahan lama banget di lemari! Setrikanya juga bener-bener licin tanpa lipatan berlebih. Kurir antar jemputnya ramah dan tepat waktu."
  },
  {
    name: "Dimas Ardiansyah",
    role: "Mahasiswa Tingkat Akhir",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Penyelamat pas lagi banyak tugas skripsi dan baju numpuk. Tinggal WA, 30 menit kemudian kurir dateng nimbang. Praktis banget tanpa perlu keluar kamar kost!"
  },
  {
    name: "dr. Hendra Kusuma",
    role: "Dokter Umum",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    text: "Sebagai tenaga medis, faktor higienis itu nomor satu. KlinKlin bener-bener komitmen 1 mesin 1 orang, jas dokter dan kemeja saya selalu bersih steril dan wangi."
  }
];
