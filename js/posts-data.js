/**
 * posts-data.js
 * Data Profil, Postingan, dan Sorotan untuk Instagram Web PC & Mobile (@lazqii)
 */

const PROFILE_DATA = {
  username: "lazqii",
  displayName: "Gilang",
  fullName: "Gilang Rizqi Ramadhan",
  postsCount: 6,
  followersCount: 462,
  followingCount: 573,
  bioOriginal: "one day...",
  bioTranslated: "Software Engineer · Mobile (Flutter), Web (Laravel & JS) & Machine Learning (CNN). Mahasiswa D4 Teknik Informatika — Politeknik Negeri Jember.",
  bioLink: {
    text: "www.linkedin.com/in/lazqii-b7053324a",
    url: "https://www.linkedin.com/in/lazqii-b7053324a"
  },
  gameLink: {
    text: "spaceshooter.lazqii.my.id",
    url: "https://spaceshooter.lazqii.my.id"
  },
  socialProof: {
    avatar1: "assets/follower-1.svg",
    avatar2: "assets/follower-2.svg",
    avatar3: "assets/follower-3.svg",
    text: "Diikuti oleh <strong>robby_dwijayanto</strong>, <strong>nanaasashi</strong>, dan <strong>4 lainnya</strong>"
  }
};

const HIGHLIGHTS_DATA = [
  {
    id: "sorotan-game",
    title: "Sorotan",
    iconType: "image",
    iconSrc: "assets/spaceship.png",
    slides: [
      {
        id: "game-1",
        badge: "GAME RELEASE",
        title: "Space Defender",
        subtitle: "Arcade Space Shooter Browser Game",
        content: "Game vertical shooter 2D berbasis HTML5 Canvas murni. Hadir dengan 5 senjata bertingkat, wave progresif, pertarungan boss masif, dan sistem Fusion Weapon legendaris!",
        highlightBox: "⚡ Tanpa install · Ringan 60 FPS · Support Mobile Joystick & PC Keyboard",
        ctaText: "MAIN SEKARANG 🚀",
        ctaLink: "https://spaceshooter.lazqii.my.id",
        bgGradient: "linear-gradient(135deg, #090e17 0%, #172554 50%, #1e1b4b 100%)",
        sprite: "assets/spaceship.png"
      }
    ]
  },
  {
    id: "about",
    title: "ABOUT",
    iconType: "emoji",
    iconText: "👨‍💻",
    slides: [
      {
        id: "about-1",
        badge: "BIODATA",
        title: "Gilang Rizqi Ramadhan",
        subtitle: "Software Engineer · Mobile, Web & ML",
        content: "Mahasiswa D4 Teknik Informatika di Politeknik Negeri Jember. Berfokus pada pembangunan solusi perangkat lunak yang andal, scalable, dan memberikan dampak nyata bagi pengguna.",
        highlightBox: "📍 Berdomisili di Jember, Jawa Timur, Indonesia.",
        ctaText: "SALIN EMAIL 📋",
        ctaAction: "copyEmail",
        bgGradient: "linear-gradient(135deg, #18181b 0%, #27272a 100%)"
      }
    ]
  },
  {
    id: "skills",
    title: "SKILLS",
    iconType: "emoji",
    iconText: "⚡",
    slides: [
      {
        id: "skills-1",
        badge: "TECH LOADOUT",
        title: "Mobile & Web Development",
        subtitle: "Flutter · Laravel · Python",
        content: "Spesialisasi aplikasi Android/iOS dengan Flutter (Provider, REST API, TFLite), backend Laravel (PHP, Eloquent ORM, MySQL), dan Deep Learning Computer Vision (TensorFlow, CNN, OpenCV).",
        highlightBox: "📱 Flutter, Dart, Laravel, PHP, Python, TensorFlow, Git",
        ctaText: "LIHAT PROYEK HERBA",
        ctaAction: "openPost:herba-nusantara",
        bgGradient: "linear-gradient(135deg, #022c22 0%, #064e3b 100%)"
      }
    ]
  },
  {
    id: "experience",
    title: "EXPERIENCE",
    iconType: "emoji",
    iconText: "💼",
    slides: [
      {
        id: "exp-1",
        badge: "PENGALAMAN KERJA",
        title: "Mobile Developer Intern",
        subtitle: "My Enviro · Ags – Des 2025",
        content: "Merancang dan mengimplementasikan aplikasi mobile pelanggan My Enviro menggunakan Flutter. Mengintegrasikan endpoint API Laravel backend, optimasi performa, dan pengelolaan state.",
        highlightBox: "🌱 Digitalisasi layanan pengelolaan limbah ramah lingkungan.",
        ctaText: "BACA STUDI KASUS",
        ctaAction: "openPost:myenviro-app",
        bgGradient: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)"
      }
    ]
  },
  {
    id: "contact",
    title: "CONTACT",
    iconType: "emoji",
    iconText: "📬",
    slides: [
      {
        id: "contact-1",
        badge: "GET IN TOUCH",
        title: "Mari Terhubung",
        subtitle: "Kolaborasi & Peluang Kerja",
        content: "Terbuka untuk diskusi proyek freelance, peluang kerja penuh waktu, maupun kolaborasi teknologi.",
        highlightBox: "✉️ gilangrizqiramadhan@gmail.com",
        ctaText: "SALIN EMAIL 📋",
        ctaAction: "copyEmail",
        bgGradient: "linear-gradient(135deg, #1c1917 0%, #292524 100%)"
      }
    ]
  }
];

const POSTS_DATA = [
  {
    id: "space-defender",
    isPinned: true,
    isCarousel: true,
    likes: 284,
    date: "3 HARI LALU",
    title: "Space Defender (Arcade Space Shooter)",
    shortDesc: "Browser 2D vertical shooter dengan HTML5 Canvas murni, 5 senjata bercabang, dan Fusion Weapon System.",
    thumbnailType: "game-art",
    slides: [
      {
        type: "game-preview",
        title: "Space Defender",
        tagline: "Arcade Browser Space Shooter",
        sprite: "assets/spaceship.png",
        stats: "60 FPS · Pure HTML5 Canvas & Vanilla JS",
        ctaDirect: "https://spaceshooter.lazqii.my.id"
      },
      {
        type: "feature-highlight",
        title: "Arsenal & Fusion Weapons",
        items: [
          "5 Senjata Utama: Laser, Spread Gun, Homing Missile, Artic Bullet, Shock Wave",
          "6 Tingkat Upgrade per senjata dengan percabangan evolusi pada level 4",
          "Fusion System: Cryo Machine, Time Stop, dan Doom untuk kombinasi senjata maksimal",
          "Boss Fight: Pola serangan unik dan fase kekebalan intro 3 detik"
        ]
      },
      {
        type: "code-architecture",
        title: "Arsitektur Engine Murni",
        items: [
          "Game Loop berbasis requestAnimationFrame dengan delta-time smoothing",
          "Custom Collision Detection (AABB & Circle) tanpa bergantung pada library engine",
          "Dual Input Handler: Keyboard PC & Mobile Virtual Touch Joystick",
          "Developer Tool Panel terintegrasi untuk debugging dan pengujian senjata"
        ]
      }
    ],
    details: {
      background: "Space Defender dibangun untuk membuktikan bahwa game web berperforma tinggi dan berkarakter dapat diciptakan sepenuhnya menggunakan Vanilla JavaScript dan Canvas API standar tanpa dependensi framework berat.",
      features: [
        "Sistem wave musuh tak terbatas dengan kurva kesulitan yang dinamis",
        "Sistem drop item: penambah HP, exp orb, dan power-up upgrade",
        "Sistem senjata fusion inovatif yang aktif otomatis saat dua senjata mencapai level maks",
        "UI HUD taktis bernuansa Sci-Fi dan responsif di layar mobile maupun desktop"
      ],
      role: "Lead Developer & Game Designer — Mengembangkan seluruh game loop, engine fisika, mekanik senjata, logika boss, hingga styling retro futuristik.",
      hashtags: ["#GameDev", "#HTML5Canvas", "#VanillaJS", "#IndieGame", "#PixelArt", "#ArcadeGaming", "#WebGame"],
      ctaButton: {
        text: "🚀 Mainkan Space Defender Sekarang",
        url: "https://spaceshooter.lazqii.my.id"
      }
    }
  },
  {
    id: "profile-card",
    isPinned: true,
    isCarousel: true,
    likes: 138,
    date: "5 HARI LALU",
    title: "Gilang Rizqi Ramadhan // Tech Profile",
    shortDesc: "Profil resmi, ringkasan keahlian, dan fokus rekayasa perangkat lunak.",
    thumbnailType: "profile-art",
    slides: [
      {
        type: "infographic",
        title: "Gilang Rizqi Ramadhan",
        subtitle: "D4 Teknik Informatika — Politeknik Negeri Jember",
        tagline: "Software Engineer · Mobile, Web & Machine Learning",
        items: [
          { label: "Mobile Dev", desc: "Flutter, Dart, Provider, REST API, TFLite" },
          { label: "Web Backend/Fullstack", desc: "Laravel, PHP, MySQL, JavaScript, Tailwind" },
          { label: "Machine Learning", desc: "Python, TensorFlow, Keras, CNN, OpenCV" },
          { label: "Tools & Deploy", desc: "Git, Laragon, Google Colab, Vercel, Netlify" }
        ]
      }
    ],
    details: {
      background: "Kompilasi profil profesional dan fokus rekayasa teknologi saya. Berfokus pada integrasi model Machine Learning ke dalam ekosistem aplikasi mobile (Edge AI) dan pembangunan web application terstruktur.",
      features: [
        "Penguasaan multi-platform development dengan Flutter untuk iOS & Android",
        "Arsitektur backend modular dengan Laravel dan database relasional teroptimasi",
        "Riset terapan Convolutional Neural Network (CNN) untuk computer vision",
        "Komitmen pada performa tinggi, clean architecture, dan pengalaman pengguna yang halus"
      ],
      role: "Software Engineer & Tech Enthusiast yang merancang sistem dari tahap riset data, perancangan antarmuka, hingga deployment ke cloud.",
      hashtags: ["#SoftwareEngineer", "#MobileDeveloper", "#Flutter", "#Laravel", "#MachineLearning", "#PoliteknikNegeriJember"],
      ctaButton: {
        text: "Kirim Pesan via Email",
        action: "copyEmail"
      }
    }
  },
  {
    id: "herba-nusantara",
    isPinned: false,
    isCarousel: true,
    likes: 173,
    date: "1 MINGGU LALU",
    title: "Herba Nusantara — AI Plant Recognition",
    shortDesc: "Aplikasi Android ensiklopedia tanaman obat berbasis citra digital dengan Flutter dan Deep Learning CNN.",
    thumbnailType: "herba-art",
    slides: [
      {
        type: "mockup",
        title: "Herba Nusantara",
        tagline: "Android Plant Recognition App",
        highlight: "Flutter + MobileNetV2 + TensorFlow Lite",
        icon: "🌿"
      },
      {
        type: "pipeline",
        title: "Pipeline Machine Learning",
        items: [
          "Dataset citra ribuan sampel daun tanaman obat khas Indonesia",
          "Fine-tuning arsitektur MobileNetV2 untuk akurasi tinggi dan ukuran model ringan",
          "Kuantisasi model ke format .tflite untuk inferensi instan on-device tanpa kuota",
          "Integrasi ke Flutter via Camera stream dengan bounding box dan akurasi skor"
        ]
      },
      {
        type: "app-features",
        title: "Fitur Ensiklopedia Lengkap",
        items: [
          "Deteksi tanaman seketika melalui bidikan kamera atau unggah foto galeri",
          "Katalog komprehensif: nama latin, khasiat kesehatan, dan panduan pengolahan",
          "Mode offline penuh untuk akses di area minim sinyal",
          "Antarmuka bersih mengacu pada panduan Material 3"
        ]
      }
    ],
    details: {
      background: "Dikembangkan sebagai Tugas Akhir untuk melestarikan kearifan lokal obat tradisional Indonesia melalui kecerdasan buatan, memudahkan masyarakat mengidentifikasi tanaman herbal di lingkungan sekitar.",
      features: [
        "Klasifikasi citra real-time dengan latency di bawah 120ms pada perangkat mobile standar",
        "Informasi farmakologi ringkas dan panduan pemanfaatan obat herbal yang terverifikasi",
        "Fitur bookmark tanaman favorit dan riwayat pemindaian pengguna"
      ],
      role: "Mobile & Machine Learning Engineer — Mengumpulkan dataset, melatih model CNN dengan Python/Keras, mengonversi ke TFLite, dan membangun antarmuka Flutter.",
      hashtags: ["#Flutter", "#AndroidApp", "#DeepLearning", "#TensorFlow", "#MobileNetV2", "#ComputerVision"],
      ctaButton: {
        text: "Hubungi Pengembang untuk Demo",
        action: "copyEmail"
      }
    }
  },
  {
    id: "myenviro-app",
    isPinned: false,
    isCarousel: true,
    likes: 142,
    date: "2 MINGGU LALU",
    title: "My Enviro Customer App (Internship)",
    shortDesc: "Aplikasi mobile layanan pengelolaan lingkungan terpadu dengan Flutter, Provider, dan REST API Laravel.",
    thumbnailType: "enviro-art",
    slides: [
      {
        type: "mockup",
        title: "My Enviro Customer",
        tagline: "Eco-Service On-Demand Mobile Platform",
        highlight: "Flutter · Provider · Laravel REST API",
        icon: "♻️"
      },
      {
        type: "intern-scope",
        title: "Ruang Lingkup Proyek Magang",
        items: [
          "Pengembangan aplikasi frontend mobile selama periode magang (Ags – Des 2025)",
          "Implementasi modul order pickup sampah daur ulang dan limbah terpilah",
          "Integrasi sistem autentikasi aman dengan token JWT",
          "Peta dan pelacakan status armada penjemputan secara berkala"
        ]
      },
      {
        type: "tech-deepdive",
        title: "Kualitas & Performa Kode",
        items: [
          "State management efisien menggunakan Provider pattern untuk re-render minimal",
          "Service layer terisolasi untuk penanganan network request dan error handling terpusat",
          "Kolaborasi aktif bersama tim backend Laravel dan UI/UX Designer"
        ]
      }
    ],
    details: {
      background: "Aplikasi ini mempermudah pelaku usaha dan rumah tangga dalam mengelola limbah secara bertanggung jawab, mendukung target keberlanjutan lingkungan hidup melalui teknologi mobile.",
      features: [
        "Pemesanan jadwal pickup limbah fleksibel disertai estimasi biaya otomatis",
        "Riwayat transaksi terperinci dan unduh invoice digital",
        "Notifikasi progres status penjemputan dari armada lapangan"
      ],
      role: "Mobile Developer Intern — Bertanggung jawab pada implementasi tampilan Flutter, konsumsi REST API, pengujian responsivitas pada berbagai tipe layar Android, dan refaktorisasi komponen.",
      hashtags: ["#Flutter", "#MobileApp", "#Internship", "#MyEnviro", "#CleanTech", "#ProviderStateManagement"],
      ctaButton: {
        text: "Diskusikan Pengalaman Magang",
        action: "copyEmail"
      }
    }
  },
  {
    id: "siakad-laravel",
    isPinned: false,
    isCarousel: true,
    likes: 119,
    date: "3 MINGGU LALU",
    title: "Sistem Informasi Akademik Kampus",
    shortDesc: "Aplikasi web manajemen data akademik kampus berbasis Laravel dengan relasi Eloquent dan sistem RBAC.",
    thumbnailType: "siakad-art",
    slides: [
      {
        type: "mockup",
        title: "SIAKAD Modern",
        tagline: "Campus Academic Management Platform",
        highlight: "Laravel · MySQL · Eloquent ORM · Bootstrap",
        icon: "🎓"
      },
      {
        type: "architecture",
        title: "Fitur Manajemen Terpusat",
        items: [
          "Role-Based Access Control (RBAC): Administrator, Dosen, dan Mahasiswa",
          "Manajemen Rencana Studi (KRS) dengan validasi prasyarat mata kuliah",
          "Input nilai oleh dosen serta kalkulasi otomatis Indeks Prestasi (IPS/IPK)",
          "Penjadwalan perkuliahan dengan deteksi bentrok ruangan dan waktu"
        ]
      },
      {
        type: "database",
        title: "Struktur Database & Keamanan",
        items: [
          "Relasi Eloquent kompleks (One-to-Many, Many-to-Many via pivot tables)",
          "Database migration & automated seeder untuk standardisasi environment pengujian",
          "Proteksi CSRF, sanitasi input FormRequest, dan validasi sisi server yang ketat"
        ]
      }
    ],
    details: {
      background: "Dikembangkan untuk memberikan solusi tata kelola administrasi akademik perguruan tinggi yang transparan, minim kesalahan manual, dan mudah dipelihara secara jangka panjang.",
      features: [
        "Dashboard analitik perolehan IPK rata-rata dan distribusi nilai mahasiswa",
        "Ekspor laporan nilai, transkrip, dan daftar hadir ke format PDF dan Excel",
        "Audit log aktivitas pengguna untuk menjamin integritas data penilaian"
      ],
      role: "Fullstack Web Developer — Merancang arsitektur basis data relasional, mengimplementasikan controller & model Eloquent, serta menyusun antarmuka Blade.",
      hashtags: ["#Laravel", "#PHP", "#WebDevelopment", "#MySQL", "#EloquentORM", "#SIAKAD"],
      ctaButton: {
        text: "Tanyakan Arsitektur Sistem",
        action: "copyEmail"
      }
    }
  },
  {
    id: "hearts2hearts-story",
    isPinned: false,
    isCarousel: true,
    likes: 195,
    date: "1 BULAN LALU",
    title: "Hearts2Hearts 1st Anniversary Scrollytelling",
    shortDesc: "Website interaktif berbasis scrollytelling dan transisi sinematik untuk debut anniversary Hearts2Hearts.",
    thumbnailType: "hearts-art",
    slides: [
      {
        type: "mockup",
        title: "Hearts2Hearts",
        tagline: "1st Debut Anniversary Interactive Web",
        highlight: "Scrollytelling · Vanilla JS · Intersection Observer · Netlify",
        icon: "💖"
      },
      {
        type: "creative-tech",
        title: "Teknik Animasi & Interaksi",
        items: [
          "Scrollytelling dinamis yang menggerakkan elemen visual sinkron dengan scroll pengguna",
          "Pemanfaatan Intersection Observer API native demi performa 60fps tanpa lagging",
          "Komposisi audio-visual dan tipografi ekspresif bernuansa selebrasi",
          "Transisi halaman mulus tanpa membebani memori browser"
        ]
      },
      {
        type: "deployment",
        title: "Optimasi Aset & Deployment",
        items: [
          "Kompresi aset gambar dan media untuk waktu muat halaman sekejap",
          "Responsif di seluruh ukuran layar smartphone, tablet, hingga monitor ultrawide",
          "Penerapan continuous deployment (CI/CD) otomatis melalui platform Netlify"
        ]
      }
    ],
    details: {
      background: "Sebuah karya perayaan kreatif yang memadukan storytelling naratif dengan rekayasa web interaktif, menghadirkan perjalanan emosional selama satu tahun pertama dalam format digital yang berkesan.",
      features: [
        "Narasi visual bertahap dengan efek parallax dan reveal yang presisi",
        "Galeri interaktif lightbox dengan preview resolusi penuh",
        "Dukungan sound effect opsional yang dapat dihidupkan/dimatikan dengan satu klik"
      ],
      role: "Creative Web Developer — Mengonsep tata visual, menulis script animasi JavaScript murni, dan mengoptimalkan performa web di Netlify.",
      hashtags: ["#CreativeWeb", "#Scrollytelling", "#JavaScript", "#WebDesign", "#IntersectionObserver", "#Netlify"],
      ctaButton: {
        text: "Konsultasi Pembuatan Web Interaktif",
        action: "copyEmail"
      }
    }
  }
];
