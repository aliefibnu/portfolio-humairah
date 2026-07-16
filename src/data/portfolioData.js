// ==================== NAVIGATION ====================
export const navItems = [
  { id: "hero", label: "Home", icon: "🏠" },
  { id: "about", label: "About", icon: "🌸" },
  { id: "skills", label: "Skills", icon: "🪄" },
  { id: "portfolio", label: "Prestasi", icon: "🏆" },
  { id: "experience", label: "Experience", icon: "💼" },
  { id: "funfacts", label: "Fun", icon: "🎀" },
  { id: "contact", label: "Contact", icon: "💌" },
];

// ==================== HERO ====================
export const heroData = {
  greeting: "Haii! Aku",
  name: "Humairah",
  fullRole:
    "Photo & Video Editor | Story Teller | Putri Pelajar Kota Medan 2026 ✨👑",
  subtitle:
    "Photo & Video Editor yang suka menggambar, makeup, dan mendengarkan dongeng ✨",
  photoPath: "/src/assets/photo-profile.png",
};

// ==================== ABOUT ====================
export const aboutData = {
  title: "Tentang Aku",
  paragraphs: [
    "Halo! Aku <strong>Humairah</strong>, biasa dipanggil <strong>Mayra</strong> atau <strong>Umay</strong>. Tapi kalau sama orang spesial, aku dipanggil <strong>Adee Chubbyy</strong> 🥰",
    "Aku lulusan <strong>MAS Swasta Sidratul 'Ulya</strong>, sebuah Madrasah Aliyah di Tanjung Morawa, Deli Serdang, Sumatera Utara. Sekarang aku fokus mengembangkan skill di dunia photo & video editing!",
    "Aku tipe orang yang <strong>komitmen tinggi</strong> sama tugas. Pernah lho, bantu ngerjain tugas yang harusnya dikerjakan 4 orang sekaligus sendirian! 💪",
    "Selain editing, aku juga <strong>jago public speaking</strong> dan suka banget baca dongeng. Dunia fairy tale tuh kayak rumah kedua buat aku~ ✨👸",
  ],
  stats: [
    { number: "2026", label: "Tahun Lulus" },
    { number: "2+", label: "Tahun Pengalaman" },
    { number: "2", label: "Lomba Diikuti" },
    { number: "5+", label: "Keahlian" },
  ],
};

// ==================== SKILLS ====================
export const skillsData = [
  {
    name: "CapCut",
    icon: "🎬",
    level: 85,
    desc: "Video editing mobile & desktop",
  },
  { name: "Canva", icon: "🎨", level: 80, desc: "Desain grafis & presentasi" },
  {
    name: "TikTok Studio",
    icon: "📱",
    level: 75,
    desc: "Content creation & editing",
  },
  {
    name: "Story Telling",
    icon: "📖",
    level: 90,
    desc: "Mendongeng & public speaking",
  },
  { name: "Negosiasi", icon: "🤝", level: 70, desc: "Komunikasi & negosiasi" },
];

// ==================== PORTFOLIO / ACHIEVEMENTS ====================
export const achievementsData = [
  {
    badge: "👑",
    title: "Putri Pelajar Kota Medan",
    event: "Kota Medan, 2026",
    desc: "Terpilih sebagai Putri Pelajar Kota Medan, sebuah ajang penghargaan seperti Miss Award untuk pelajar berprestasi.",
    tags: ["Public Speaking", "Talent", "Prestasi"],
    result: "🏅 Peserta Terpilih",
    resultClass: "gold",
  },
  {
    badge: "📖",
    title: "Lomba Story Telling",
    event: "Tingkat Regional, 2025",
    desc: "Mengikuti lomba mendongeng dengan membawakan cerita dongeng kerajaan khas Indonesia.",
    tags: ["Story Telling", "Dongeng", "Performance"],
    result: "🌟 Finalis",
    resultClass: "silver",
  },
];

// ==================== EXPERIENCE ====================
export const experiencesData = [
  {
    icon: "🏪",
    date: "2024",
    title: "Kasir",
    place: "Toko Kelontong B",
    desc: "Melayani pelanggan, mengelola transaksi, dan menjaga inventaris toko selama 6 bulan.",
  },
  {
    icon: "🛒",
    date: "2023",
    title: "Kasir",
    place: "Toko Kelontong A",
    desc: "Pengalaman pertama di dunia retail, belajar melayani pelanggan dan mengelola keuangan toko selama 6 bulan.",
  },
];

// ==================== FUN FACTS ====================
export const funFactsData = [
  {
    icon: "🎤",
    title: "Jago Public Speaking",
    desc: "Bisa ngomong di depan banyak orang tanpa grogi. Lidahnya emas!",
  },
  {
    icon: "💪",
    title: "Komitmen Tinggi",
    desc: "Pernah bantu ngerjain tugas yang harusnya dikerjakan 4 orang sekaligus!",
  },
  {
    icon: "👸",
    title: "Pencinta Dongeng",
    desc: "Suka banget baca dan dengerin cerita dongeng, apalagi yang tema kerajaan.",
  },
  {
    icon: "💄",
    title: "Makeup Enthusiast",
    desc: "Suka eksperimen sama makeup dan selalu tampil cute!",
  },
];

// ==================== HOBBIES ====================
export const hobbiesData = [
  "🎨 Menggambar",
  "💄 Makeup",
  "🍳 Masak",
  "📖 Baca Dongeng",
  "🎧 Dengar Cerita",
  "📸 Foto",
  "🎬 Edit Video",
  "🌸 Jalan-jalan",
  "🐱 Kucing",
  "✨ Cantik-cantikan",
];

// ==================== QUOTE ====================
export const quoteData = {
  text: "Setiap perempuan adalah putri di kerajaannya sendiri. Bermimpilah setinggi langit, dan biarkan hatimu yang memimpin jalan. ✨👑",
  author: "Humairah",
};

// ==================== CONTACT ====================
export const contactData = {
  intro: "Mau kenalan, kolaborasi, atau sekadar say hi? Jangan ragu ya! 💕",
  waNumber: "6285348847199",
  waDisplay: "+62 853-4884-7199",
  links: [
    {
      icon: "💬",
      label: "WhatsApp",
      value: "+62 853-4884-7199",
      active: true,
      href: "https://wa.me/6285348847199",
      badge: "Aktif",
    },
    {
      icon: "📸",
      label: "Instagram",
      value: "Segera diisi",
      active: false,
      href: null,
      badge: "Soon",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "Segera diisi",
      active: false,
      href: null,
      badge: "Soon",
    },
    {
      icon: "📧",
      label: "Email",
      value: "Segera diisi",
      active: false,
      href: null,
      badge: "Soon",
    },
  ],
};

// ==================== FOOTER ====================
export const footerData = {
  text: "Made with 💖 for Humairah — Putri Pelajar Kota Medan ✨👑",
  copyright: "© 2024 Humairah. All rights reserved.",
};
