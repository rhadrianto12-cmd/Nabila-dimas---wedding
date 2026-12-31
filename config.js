/**
 * Konfigurasi Utama Undangan Pernikahan Nabila & Dimas
 * ---------------------------------------------------
 * Ubah data di bawah ini untuk menyesuaikan seluruh isi undangan
 * tanpa perlu mengedit struktur HTML atau CSS.
 * (Catatan: Data bertanda "[Contoh]" adalah data sementara yang siap diganti.)
 */
window.WEDDING_CONFIG = {
  // Identitas Pasangan
  bride: {
    shortName: "Nabila",
    fullName: "Nabila Azzahra Putri, S.Psi.",
    orderLabel: "Putri Pertama dari",
    father: "Bapak Hendra Wijaya",
    mother: "Ibu Ratna Dewi",
    instagram: "https://instagram.com/nabila.azzahra",
    instagramHandle: "@nabila.azzahra",
    bio: "Penyuka bunga peony, secangkir teh melati hangat, dan kisah sederhana yang menenangkan hati."
  },
  groom: {
    shortName: "Dimas",
    fullName: "Dimas Pratama Putra, S.Kom.",
    orderLabel: "Putra Kedua dari",
    father: "Bapak Budi Santoso",
    mother: "Ibu Siti Aminah",
    instagram: "https://instagram.com/dimas.pratama",
    instagramHandle: "@dimas.pratama",
    bio: "Penikmat senja di sudut kota, penggemar fotografi analog, yang selalu menemukan rumah dalam senyumnya."
  },

  // Tanggal Utama (WIB / UTC+7)
  // Format ISO dengan offset +07:00 agar hitung mundur akurat di semua zona waktu
  eventDateISO: "2027-06-12T08:00:00+07:00",
  eventEndISO: "2027-06-12T14:00:00+07:00",
  displayDay: "Sabtu",
  displayDate: "12 Juni 2027",
  rsvpDeadline: "Minggu, 6 Juni 2027",
  hashtag: "#NabilaDimasSelamanya",

  // Kutipan Suci
  quote: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
    text: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.”",
    source: "Q.S. Ar-Rum : 21"
  },

  // Rangkaian Acara [Contoh]
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      subtitle: "Ikatan Suci Pernikahan",
      dayDate: "Sabtu, 12 Juni 2027",
      time: "08.00 – 10.00 WIB",
      venueName: "Masjid Al-Firdaus Pavilion",
      address: "Jl. Kemang Raya No. 88, Bangka, Jakarta Selatan",
      note: "Diharapkan hadir 15 menit sebelum prosesi akad dimulai.",
      icon: "rings"
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      subtitle: "Perjamuan & Silaturahmi",
      dayDate: "Sabtu, 12 Juni 2027",
      time: "11.00 – 14.00 WIB",
      venueName: "Grand Floral Ballroom, Hotel Royal Blossom",
      address: "Jl. Kemang Raya No. 88, Bangka, Jakarta Selatan",
      note: "Suatu kehormatan bagi kami atas kehadiran dan doa restu Anda.",
      icon: "sparkles"
    }
  ],

  // Dress Code (Tambahan Elegan)
  dressCode: {
    title: "Nuansa Busana",
    description: "Kami menyarankan busana formal atau semi-formal dengan palet warna hangat yang selaras dengan suasana acara.",
    swatches: [
      { name: "Ivory Cream", hex: "#F7EFE6" },
      { name: "Blush Pink", hex: "#F2C6D0" },
      { name: "Dusty Rose", hex: "#C26D86" },
      { name: "Champagne Gold", hex: "#C89B5E" }
    ]
  },

  // Lokasi & Peta [Contoh]
  location: {
    venueName: "Hotel Royal Blossom — Grand Floral Ballroom",
    address: "Jl. Kemang Raya No. 88, RT.04/RW.01, Kel. Bangka, Kec. Mampang Prapatan, Jakarta Selatan 12730",
    landmark: "Seberang Taman Blossom Kemang (±10 menit dari Pintu Tol Cilandak)",
    mapsUrl: "https://maps.google.com/?q=Jl.+Kemang+Raya+No.+88+Jakarta+Selatan",
    parkingInfo: "Tersedia layanan parkir valet gratis & area parkir basement untuk tamu undangan.",
    shuttleInfo: "Akses ramah kursi roda tersedia langsung melalui lobi utama sisi timur."
  },

  // Kontak WhatsApp Konfirmasi RSVP [Contoh]
  whatsappNumber: "6281234567890",

  // Amplop Digital & Kado Fisik [Contoh]
  gifts: {
    banks: [
      {
        id: "bca",
        bankName: "BCA",
        label: "Bank Central Asia",
        accountNumber: "1234567890",
        displayNumber: "1234 5678 90",
        accountHolder: "Nabila Azzahra Putri",
        theme: "rose-gold"
      },
      {
        id: "mandiri",
        bankName: "Mandiri",
        label: "Bank Mandiri",
        accountNumber: "9876543210987",
        displayNumber: "9876 5432 1098 7",
        accountHolder: "Dimas Pratama Putra",
        theme: "pearl"
      }
    ],
    ewallets: [
      {
        id: "gopay",
        name: "GoPay",
        number: "081234567890",
        displayNumber: "0812-3456-7890",
        holder: "Nabila Azzahra Putri"
      },
      {
        id: "dana",
        name: "DANA",
        number: "081234567891",
        displayNumber: "0812-3456-7891",
        holder: "Dimas Pratama Putra"
      },
      {
        id: "ovo",
        name: "OVO",
        number: "081234567890",
        displayNumber: "0812-3456-7890",
        holder: "Nabila Azzahra Putri"
      }
    ],
    qrisNote: "Ganti area ini dengan gambar kode QRIS Anda di berkas config.js / assets/qris.png",
    physicalGift: {
      recipient: "Nabila & Dimas (Kediaman Keluarga)",
      phone: "0812-3456-7890",
      address: "Jl. Melati Indah No. 14, Kompleks Taman Asri, Kebayoran Baru, Jakarta Selatan 12150"
    }
  },

  // Cerita Singkat / Love Story [Contoh]
  loveStory: [
    {
      year: "2022",
      title: "Pertemuan Pertama",
      description: "Takdir mempertemukan kami di sebuah seminar pengembangan diri di Bandung. Dari percakapan singkat tentang buku favorit dan kopi hangat, tumbuh rasa nyaman yang sederhana."
    },
    {
      year: "2024",
      title: "Melangkah Bersama",
      description: "Setelah saling mengenal karakter, impian, dan keluarga masing-masing, kami sepakat untuk melangkah dengan niat yang lebih tulus dan penuh keseriusan."
    },
    {
      year: "2026",
      title: "Lamaran & Khitbah",
      description: "Dengan penuh rasa syukur dan restu kedua orang tua, Dimas menyampaikan niat baiknya untuk meminang Nabila di tengah kehangatan keluarga besar."
    },
    {
      year: "2027",
      title: "Ikatan Suci Pernikahan",
      description: "Kini tibalah saat yang kami nantikan untuk menyatukan dua hati dalam janji suci pernikahan, membangun keluarga yang sakinah, mawaddah, warahmah."
    }
  ],

  // Galeri Foto Pre-Wedding
  gallery: [
    {
      key: "gallery_staircase",
      src: "assets/gallery_staircase.jpg",
      caption: "Langkah pertama menuju babak baru kehidupan bersama",
      tag: "Potret Utama",
      span: "wide"
    },
    {
      key: "gallery_garden",
      src: "assets/gallery_garden.jpg",
      caption: "Di bawah lengkungan mawar merah muda saat senja menyapa",
      tag: "Taman Mawar",
      span: "tall"
    },
    {
      key: "gallery_rings",
      src: "assets/gallery_rings.jpg",
      caption: "Simbol janji suci dan doa yang terikat abadi",
      tag: "Detail Cincin",
      span: "tall"
    },
    {
      key: "gallery_conservatory",
      src: "assets/gallery_conservatory.jpg",
      caption: "Senyum tenang di tengah kehangatan taman kaca",
      tag: "Konservatori",
      span: "wide"
    },
    {
      key: "bride_portrait",
      src: "assets/bride_portrait.jpg",
      caption: "Nabila — anggun dalam balutan renda ivory & blush pink",
      tag: "Mempelai Wanita",
      span: "half"
    },
    {
      key: "groom_portrait",
      src: "assets/groom_portrait.jpg",
      caption: "Dimas — bersahaja menanti hari bahagia",
      tag: "Mempelai Pria",
      span: "half"
    }
  ],

  // Ucapan & Doa awal (contoh agar tampilan langsung hidup)
  initialWishes: [
    {
      id: "w-1",
      name: "Keluarga Bpk. Arif & Ibu Maya",
      relation: "Keluarga",
      status: "Hadir",
      message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat menempuh hidup baru untuk Nabila & Dimas, semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
      likes: 12,
      time: "2 jam lalu"
    },
    {
      id: "w-2",
      name: "Rania Putri Maharani",
      relation: "Sahabat",
      status: "Hadir",
      message: "MasyaAllah akhirnya tiba juga hari yang ditunggu-tunggu! Cantik dan serasi sekali kalian berdua. InsyaAllah hadir dari akad sampai resepsi, semoga dilancarkan segala persiapannya ya!",
      likes: 9,
      time: "5 jam lalu"
    },
    {
      id: "w-3",
      name: "Farhan Nugroho & Pasangan",
      relation: "Rekan Kerja",
      status: "Hadir",
      message: "Selamat berbahagia Dimas & Nabila! Semoga cinta dan rasa saling menghargai selalu tumbuh dari hari ke hari. Sampai jumpa di Grand Floral Ballroom!",
      likes: 6,
      time: "1 hari lalu"
    },
    {
      id: "w-4",
      name: "dr. Citra Amelia",
      relation: "Sahabat",
      status: "Berhalangan",
      message: "Mohon maaf lahir batin belum bisa hadir langsung karena sedang tugas di luar kota. Doa terbaik selalu terpanjat untuk kebahagiaan dan keberkahan rumah tangga Nabila & Dimas!",
      likes: 7,
      time: "2 hari lalu"
    }
  ]
};
