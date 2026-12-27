/**
 * Semua konten portofolio ada di file ini.
 * Field opsional yang kosong otomatis disembunyikan di halaman.
 */

export const site = {
  name: "Vid",
  role: "Creative Developer",
  location: "Bogor, ID — WIB",
  /** Isi alamat email asli di sini. Selama kosong, tombol Copy Email tidak tampil. */
  email: "",
  copyright: "© 2026 Farrel Alvidi",
  socials: {
    github: "https://github.com/FarrelAlvidi",
    linkedin: "https://www.linkedin.com/in/muhammad-farrel-alvidi-356688330",
    instagram: "https://www.instagram.com/alvidi.farrel/",
  },
};

export const projectCategories = [
  "Web Development",
  "UI/UX Design",
  "Experiments",
  "Project",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectStatus = "In Progress" | "Completed" | "Prototype";
export type PlaceholderVisual = "browser" | "mobile" | "terminal" | "quiz";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  tagline?: string;
  category: ProjectCategory;
  year: number;
  status: ProjectStatus;
  role: string;
  description: string;
  challenge: string;
  approach: string;
  stack: string[];
  /** Ilustrasi yang tampil selama `image` kosong. */
  visual: PlaceholderVisual;
  /** Path dari folder public, misalnya "/assets/bem-sv.jpg". */
  image?: string;
  imageAlt?: string;
  /** Gambar tambahan yang tampil di detail studi kasus. */
  gallery?: ProjectImage[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  // {
  //   id: "bem-sv-ipb",
  //   title: "BEM SV IPB Official Website",
  //   tagline: "#ManifestasiAsa",
  //   category: "Web Development",
  //   year: 2026,
  //   status: "In Progress",
  //   role: "Web Developer",
  //   description:
  //     "Membangun website resmi organisasi BEM Sekolah Vokasi IPB dari nol dengan fokus pada identitas visual #ManifestasiAsa, struktur informasi yang rapi, dan pengalaman interaksi yang responsif.",
  //   challenge:
  //     "Website dimulai dari nol, sehingga identitas visual dan struktur informasinya perlu tumbuh bersama agar terasa sebagai satu kesatuan.",
  //   approach:
  //     "Antarmuka disusun dengan Next.js, Tailwind CSS, dan komponen Radix UI, lalu diberi gerak secukupnya lewat Framer Motion.",
  //   stack: [
  //     "Next.js (App Router, TSX)",
  //     "Tailwind CSS",
  //     "Radix UI / shadcn",
  //     "Framer Motion",
  //   ],
  //   visual: "browser",
  // },
  {
    id: "healthcare-app",
    title: "Healthcare Mobile App UI/UX",
    category: "UI/UX Design",
    year: 2026,
    status: "Completed",
    role: "UI/UX Designer (Collaborative Project)",
    description:
      "Proyek kolaboratif perancangan antarmuka dan Information Architecture (IA) aplikasi kesehatan mobile di Figma, mencakup alur Awalan, Beranda Pasien, Cari Dokter/RS, Kunjungan, Rekam Medis, hingga Akun.",
    challenge:
      "Cakupan alurnya luas, dari Awalan hingga Akun, sehingga setiap layar perlu punya tempat yang jelas bagi pasien.",
    approach:
      "Information Architecture menjadi dasar pembagian alur, kemudian diterjemahkan menjadi layar dan prototipe interaktif di Figma.",
    stack: ["Figma", "Information Architecture", "Interactive Prototyping"],
    visual: "mobile",
    image: "/assets/rehat/cover.png",
    imageAlt: "Tiga layar aplikasi REHAT: Cari, Beranda, dan Kunjungan",
    gallery: [
      {
        src: "/assets/rehat/discover.png",
        alt: "Layar onboarding, Beranda, dan Cari pada aplikasi REHAT",
        caption: "Onboarding, Beranda, dan pencarian dokter atau rumah sakit",
        width: 1500,
        height: 1100,
      },
      {
        src: "/assets/rehat/visit.png",
        alt: "Layar Kunjungan dan Pelacak Kunjungan berisi janji dokter serta tahapan layanan",
        caption: "Janji temu dan pelacak tahapan kunjungan",
        width: 1500,
        height: 1200,
      },
      {
        src: "/assets/rehat/records.png",
        alt: "Layar Rekam Medis dan Akun pada aplikasi REHAT",
        caption: "Rekam medis dan pengaturan akun",
        width: 1500,
        height: 1200,
      },
    ],
  },
  {
    id: "dungeon-rpg",
    title: "Project_Uas — Dungeon RPG (CLI)",
    category: projectCategories[3],
    year: 2026,
    status: "Completed",
    role: "Developer (Collaborative Project)",
    description:
      "Game dungeon RPG berbasis teks menggunakan Python dengan sistem manajemen karakter, pertarungan turn-based, penyimpanan progres JSON, dan antarmuka tabel terminal menggunakan Rich.",
    challenge:
      "Pertarungan dan perkembangan karakter harus tetap mudah diikuti meski seluruhnya tampil sebagai teks di terminal.",
    approach:
      "Pertarungan berjalan bergiliran, progres disimpan ke JSON, dan status karakter ditampilkan lewat tabel Rich agar cepat dibaca.",
    stack: ["Python", "JSON", "Rich"],
    visual: "terminal",
    image: "/assets/dungeon-rpg/cover.png",
    imageAlt: "Menu utama Dungeon RPG di terminal dengan status karakter Farrel level 2",
    gallery: [
      {
        src: "/assets/dungeon-rpg/dungeon.png",
        alt: "Menu Dungeon berisi status karakter dan pilihan monster Skeleton, Goblin, Shadow, dan Brute",
        caption: "Pilih lantai dan monster di menu Dungeon",
        width: 1500,
        height: 904,
      },
      {
        src: "/assets/dungeon-rpg/battle.png",
        alt: "Log pertarungan melawan Goblin yang berakhir dengan kemenangan di lantai 2",
        caption: "Pertarungan turn-based melawan Goblin",
        width: 1500,
        height: 976,
      },
      {
        src: "/assets/dungeon-rpg/shop.png",
        alt: "Tabel barang di toko berisi potion dan pedang beserta efek dan harganya",
        caption: "Belanja potion dan senjata di toko",
        width: 1500,
        height: 1264,
      },
      {
        src: "/assets/dungeon-rpg/inventory.png",
        alt: "Tabel isi tas dan pesan HP pulih dari 44 menjadi 74 setelah memakai Potion Kecil",
        caption: "Memakai potion dari inventory",
        width: 1500,
        height: 1264,
      },
    ],
  },
  {
    id: "exam-quiz",
    title: "Interactive Exam Quiz Web App",
    category: "Experiments",
    year: 2026,
    status: "Prototype",
    role: "Designer & Developer",
    description:
      "Prototipe aplikasi web latihan kuis pilihan ganda dan benar/salah untuk persiapan ujian kuliah, mengeksplorasi tema visual ekspresif (Neo-Brutalism, Retro, Y2K, dan Pixel Art).",
    challenge:
      "Tema visual yang ekspresif tidak boleh mengalahkan hal terpenting saat latihan: soal dan pilihan jawaban yang mudah dibaca.",
    approach:
      "Beberapa arah visual dieksplorasi pada format kuis yang sama melalui AI-assisted prototyping dengan React dan Tailwind CSS.",
    stack: ["React", "Tailwind CSS", "AI-Assisted Prototyping"],
    visual: "quiz",
  },
];

export const capabilities = [
  {
    title: "Design & UX",
    items: ["Figma", "Information Architecture", "Wireframing", "Prototyping"],
  },
  {
    title: "Frontend & Motion",
    items: [
      "HTML / CSS / JS",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "GSAP",
      "Lenis",
    ],
  },
  {
    title: "Backend & Logic",
    items: ["PHP", "Laravel", "Python", "Git Workflow"],
  },
];

export interface JourneyItem {
  title: string;
  description: string;
  /** Tampil di kolom kiri selama `period` kosong. */
  label: string;
  period?: string;
  organization?: string;
}

export const journey: JourneyItem[] = [
  {
    label: "Education",
    period: "2026 - Present",
    title: "Sekolah Vokasi IPB University — Bogor",
    organization: "D4 Teknologi Rekayasa Perangkat Lunak (TRPL)",
    description: "Mahasiswa program sarjana terapan rekayasa perangkat lunak.",
  },
  {
    label: "Education",
    period: "2023 - 2026",
    title: "SMK Informatika Pesat — Bogor",
    organization: "Rekayasa Perangkat Lunak (RPL)",
    description: "Lulus dari program keahlian RPL dengan pengalaman membangun aplikasi web dan mobile.  ",
  },
  // {
  //   label: "Organization",
  //   title: "Web Developer",
  //   organization: "BEM SV IPB",
  //   description:
  //     "Mengembangkan platform digital dan website resmi organisasi di bawah Departemen Kominfo.",
  // },
  {
    label: "Internship",
    // Lengkapi dengan `period` dan `organization` bila sudah siap ditampilkan.
    title: "Junior Web Development Intern",
    description: "Pengalaman magang sebelumnya dalam pengembangan web.",
  },
];

export const contact = {
  heading: "Let's build something thoughtful.",
  description:
    "Punya ide produk digital yang ingin dibangun dari nol? Saya terbuka untuk kolaborasi jarak jauh dengan studio, startup, maupun individu.",
};
