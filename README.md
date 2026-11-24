# lazqii.dev — Instagram Profile & Feed Portfolio

Website portofolio pribadi dengan konsep **Instagram Profile & Feed UI (Dark Mode Autentik)**.
Dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript**

---

## 🚀 Fitur Utama

1. **Instagram Dark Mode Autentik & Toggle Mode**:
   - Palet warna presisi Instagram Dark Mode (`#000000`, `#121212`, `#262626`, `#f5f5f5`, `#0095f6`, `#ff3040`).
   - Tombol toggle Dark/Light mode di navigasi atas dengan memori preferensi `localStorage`.
2. **Instagram Profile Header**:
   - Foto profil bulat dengan *Story Ring Gradient* khas Instagram (klik foto untuk membuka Story).
   - Username `lazqii.dev` dengan centang biru (*verified badge*).
   - Tombol aksi: `Contact` (salin email cepat), `Play Game 🚀` (menuju `https://spaceshooter.lazqii.my.id`), dan ikon GitHub.
   - Statistik baris: `6 Posts` · `D4 Teknik Informatika` · `Politeknik Negeri Jember`.
   - Bio profesional & link bio interaktif.
3. **Interactive Story Highlights (5 Kategori)**:
   - `PLAY ME` (ikon sprite pesawat Space Defender — preview & tombol langsung mainkan game).
   - `ABOUT` (biodata, pendidikan, dan domisili).
   - `SKILLS` (Mobile, Web, Machine Learning, dan Tools).
   - `EXPERIENCE` (Pengalaman magang Mobile Developer Intern di My Enviro).
   - `CONTACT` (Saluran komunikasi, tombol salin email, tautan media sosial).
   - Dilengkapi **Interactive Story Viewer** dengan progress bar otomatis (4.5s/slide), navigasi tap kiri/kanan, pause saat ditahan (*pointerdown*), dan tombol tutup `X`.
4. **Feed Tabs & Grid 3 Kolom (4:5 Vertical)**:
   - Tab `POSTS` (semua postingan) dan `SAVED` (postingan yang di-bookmark).
   - Thumbnail custom berkualitas tinggi dengan kombinasi SVG/CSS artwork & sprite game.
   - Hover overlay di desktop dengan indikator jumlah ❤️ Like dan ikon multi-slide.
5. **Interactive Post Detail Modal (Instagram 2-Column)**:
   - Kolom kiri: Slide carousel dengan tombol navigasi `<` `>` dan indikator dots.
   - Kolom kanan: Header akun `lazqii.dev`, detail studi kasus terstruktur (Latar Belakang, Fitur Utama, Peran & Implementasi Teknis, `#hashtags`).
   - Tombol interaktif: **Like (❤️)** dengan animasi pop, **Bookmark/Save (🔖)** yang tersimpan ke tab `SAVED` via `localStorage`, **Salin Tautan (📋)**, serta tombol **CTA Biru**.



## Cara Mengganti Foto Profil

1. Siapkan foto profil kamu (disarankan rasio persegi 1:1, minimal resolusi 400x400 px, format .png, .jpg, atau .webp).

2. Ganti nama file foto menjadi profile-placeholder.png.

3. Timpa file lama di folder portfolio-web/assets/profile-placeholder.png.

4. Muat ulang halaman di browser — foto akan otomatis tampil dengan bingkai Story Ring Instagram!


## Cara Mengubah atau Menambah Postingan

Buka file `js/posts-data.js` dan tambahkan atau ubah objek di dalam array `POSTS_DATA`:

```javascript
{
  id: "id-unik-postingan",
  isPinned: false,
  isCarousel: true,
  likes: 120,
  date: "2 hari yang lalu",
  badgeLabel: "▶ CAROUSEL",
  title: "Judul Proyek",
  shortDesc: "Deskripsi singkat 1-2 baris.",
  thumbnailType: "tipe-art",
  slides: [ ... ],
  details: {
    background: "Latar belakang pengembangan...",
    features: ["Fitur 1", "Fitur 2"],
    role: "Peran teknis kamu...",
    hashtags: ["#Flutter", "#Laravel"],
    ctaButton: { text: "Buka Live Demo", url: "https://..." }
  }
}
