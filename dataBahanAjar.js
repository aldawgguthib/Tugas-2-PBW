const dataBahanAjar = {
  upbjjList: [
    "Jakarta",
    "Surabaya",
    "Makassar",
    "Padang",
    "Denpasar"
  ],
  
  kategoriList: [
    "MK Wajib",
    "MK Pilihan",
    "Praktikum",
    "Problem-Based"
  ],
  
  ekspedisiList: [
    "JNE Regular",
    "JNE Express",
    "Pos Indonesia",
    "SiCepat",
    "J&T Express"
  ],
  
  stok: [
    {
      id: 1,
      kode: "EKMA4116",
      judul: "Pengantar Manajemen",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A3",
      harga: 65000,
      qty: 28,
      safety: 20,
      catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
    },
    {
      id: 2,
      kode: "EKMA4115",
      judul: "Pengantar Akuntansi",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A4",
      harga: 60000,
      qty: 7,
      safety: 15,
      catatanHTML: "<strong>Cover baru</strong>"
    },
    {
      id: 3,
      kode: "BIOL4201",
      judul: "Biologi Umum (Praktikum)",
      kategori: "Praktikum",
      upbjj: "Surabaya",
      lokasiRak: "R3-B2",
      harga: 80000,
      qty: 12,
      safety: 10,
      catatanHTML: "Butuh <u>pendingin</u>"
    },
    {
      id: 4,
      kode: "FISIP4001",
      judul: "Dasar-Dasar Sosiologi",
      kategori: "MK Pilihan",
      upbjj: "Makassar",
      lokasiRak: "R2-C1",
      harga: 55000,
      qty: 2,
      safety: 8,
      catatanHTML: "Stok <i>menipis</i>"
    },
    {
      id: 5,
      kode: "FISI4101",
      judul: "Fisika Dasar I",
      kategori: "MK Wajib",
      upbjj: "Surabaya",
      lokasiRak: "R3-A1",
      harga: 70000,
      qty: 0,
      safety: 12,
      catatanHTML: "<strong style='color: red;'>Segera re-order!</strong>"
    },
    {
      id: 6,
      kode: "MATE4101",
      judul: "Matematika I",
      kategori: "MK Wajib",
      upbjj: "Padang",
      lokasiRak: "R2-B5",
      harga: 58000,
      qty: 25,
      safety: 15,
      catatanHTML: "Edisi terbaru"
    },
    {
      id: 7,
      kode: "BING4201",
      judul: "English for Business",
      kategori: "MK Pilihan",
      upbjj: "Denpasar",
      lokasiRak: "R4-C2",
      harga: 52000,
      qty: 18,
      safety: 10,
      catatanHTML: "Include CD audio"
    },
    {
      id: 8,
      kode: "PBIS4301",
      judul: "Strategi Pembelajaran Problem-Based",
      kategori: "Problem-Based",
      upbjj: "Jakarta",
      lokasiRak: "R1-D3",
      harga: 75000,
      qty: 5,
      safety: 8,
      catatanHTML: "Stok terbatas"
    }
  ],
  
  paket: [
    {
      id: "PAKET-UT-001",
      nama: "Paket Manajemen Semester 1",
      harga: 180000,
      isi: [
        { kode: "EKMA4116", judul: "Pengantar Manajemen" },
        { kode: "EKMA4115", judul: "Pengantar Akuntansi" },
        { kode: "MATE4101", judul: "Matematika I" }
      ]
    },
    {
      id: "PAKET-UT-002",
      nama: "Paket Biologi Praktikum",
      harga: 150000,
      isi: [
        { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)" },
        { kode: "FISI4101", judul: "Fisika Dasar I" }
      ]
    },
    {
      id: "PAKET-UT-003",
      nama: "Paket Sosial Humaniora",
      harga: 120000,
      isi: [
        { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi" },
        { kode: "BING4201", judul: "English for Business" }
      ]
    },
    {
      id: "PAKET-UT-004",
      nama: "Paket Problem-Based Learning",
      harga: 135000,
      isi: [
        { kode: "PBIS4301", judul: "Strategi Pembelajaran Problem-Based" },
        { kode: "EKMA4116", judul: "Pengantar Manajemen" }
      ]
    }
  ],
  
  tracking: {
    "DO2025-001": {
      nim: "123456789",
      nama: "Rina Wulandari",
      status: "Dalam Perjalanan",
      ekspedisi: "JNE Regular",
      tanggalKirim: "2025-01-25",
      paket: "PAKET-UT-001",
      total: 180000,
      perjalanan: [
        {
          waktu: "2025-01-25 10:12",
          keterangan: "Paket diterima di loket"
        },
        {
          waktu: "2025-01-25 14:07",
          keterangan: "Paket tiba di HUB Jakarta"
        },
        {
          waktu: "2025-01-26 08:44",
          keterangan: "Paket dikirim ke alamat tujuan"
        }
      ]
    },
    "DO2025-002": {
      nim: "987654321",
      nama: "Budi Santoso",
      status: "Terkirim",
      ekspedisi: "JNE Express",
      tanggalKirim: "2025-01-22",
      paket: "PAKET-UT-002",
      total: 150000,
      perjalanan: [
        {
          waktu: "2025-01-22 09:30",
          keterangan: "Paket diterima di loket"
        },
        {
          waktu: "2025-01-22 15:20",
          keterangan: "Paket tiba di HUB Surabaya"
        },
        {
          waktu: "2025-01-23 10:15",
          keterangan: "Paket dalam proses pengiriman"
        },
        {
          waktu: "2025-01-23 16:45",
          keterangan: "Paket telah diterima oleh penerima"
        }
      ]
    }
  }
};