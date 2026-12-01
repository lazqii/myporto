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
    id: "wisuda",
    title: "Wisuda",
    iconType: "emoji",
    iconText: "🎓",
    slides: [
      {
        image: "assets/highlight/wisuda.webp",
        caption: "Wisuda D4 Teknik Informatika — Politeknik Negeri Jember 🎓",
        date: "7 Nov 2026"
      }
    ]
  }
];

const POSTS_DATA = [
  //feed bio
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

  //feed herba nusantara
  {
    id: "herba-nusantara",
    title: "Herba Nusantara — Ensiklopedia Tanaman Obat",
    thumbnailType: "herba-art",
    isCarousel: true,
    likes: 84,
    date: "JULI 2026",
    description:
      "Aplikasi mobile untuk mengenali dan mendokumentasikan tanaman herbal Indonesia secara offline & real-time menggunakan CNN MobileNetV2 (TensorFlow Lite), dilengkapi web admin untuk CRUD data tanaman serta pembaruan model AI secara Over-The-Air (OTA).",
    techStack: ["Flutter", "Dart", "Python", "TensorFlow Lite", "MobileNetV2 (CNN)"],
    skills: [
      "Mobile Development",
      "Computer Vision",
      "Image Classification",
      "AI Integration",
      "UI/UX Design"
    ],
    githubUrl: "https://github.com/lazqii/herba-nusantara-mobile.git",
    slides: [
      { image: "assets/herba-nusantara/herba-nusantara-1.webp" },
      { image: "assets/herba-nusantara/herba-nusantara-2.webp" },
      { image: "assets/herba-nusantara/herba-nusantara-3.webp" },
      { image: "assets/herba-nusantara/herba-nusantara-4.webp" }
    ]
  },

  //feed my enviro
  {
    id: "myenviro-app",
    title: "My Enviro — Customer Mobile App",
    thumbnailType: "enviro-art",
    isCarousel: true,
    likes: 1067,
    date: "DESEMBER 2025",
    description:
      "Aplikasi mobile pelanggan yang dikembangkan selama program magang untuk mempermudah akses layanan lingkungan, pemesanan layanan, pelacakan status secara real-time, dan riwayat transaksi pengguna.",
    techStack: ["Flutter", "Dart", "REST API", "Firebase"],
    skills: [
      "Mobile Development",
      "REST API Integration",
      "State Management",
      "UI/UX Implementation"
    ],
    // githubUrl: "https://github.com/lazqii",
    slides: [
      { image: "assets/my-enviro/my-enviro-1.webp" },
      { image: "assets/my-enviro/my-enviro-2.webp" },
      { image: "assets/my-enviro/my-enviro-3.webp" },
      { image: "assets/my-enviro/my-enviro-4.webp" },
    ]
  },

  //feed internify
  {
    id: "internify",
    title: "Internify — Mobile Internship Platform",
    thumbnailType: "internify-art",
    isCarousel: true,
    likes: 59,
    date: "2025",
    description:
      "Aplikasi mobile hasil pengembangan tim untuk memfasilitasi pencarian, pendaftaran, serta pemantauan aktivitas magang mahasiswa dalam satu platform terintegrasi.",
    techStack: ["Flutter", "Dart", "REST API", "Laravel"],
    skills: [
      "Team Collaboration",
      "Mobile Development",
      "API Consumption",
      "Git Workflow"
    ],
    // githubUrl: "https://github.com/lazqii",
    slides: [
      { image: "assets/internify/internify-1.webp" },
      { image: "assets/internify/internify-2.webp" },
      { image: "assets/internify/internify-3.webp" },
      { image: "assets/internify/internify-4.webp" },
    ]
  },

  // game space shooter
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
];
