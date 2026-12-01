/**
 * app.js
 * Logika Interaktif Instagram Web PC & Mobile Responsive (@lazqii)
 * Pure Vanilla JavaScript
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  const EMAIL_ADDRESS = "gilangrizqiramadhan@gmail.com";
  let isFollowing = true;
  let isBioTranslated = false;
  let activeTab = "grid"; // 'grid' | 'repost' | 'tagged'

  // Saved & Liked Posts
  let savedPostIds = new Set(JSON.parse(localStorage.getItem("lazqii_saved_posts") || "[]"));
  let likedPostIds = new Set(JSON.parse(localStorage.getItem("lazqii_liked_posts") || '["space-defender"]'));

  // Modal Post State
  let currentModalPost = null;
  let currentModalSlideIndex = 0;

  // Story Viewer State
  let currentHighlightIndex = 0;
  let currentStorySlideIndex = 0;
  let storyTimerInterval = null;
  let storyProgressValue = 0;
  let isStoryPaused = false;
  const STORY_DURATION_MS = 4500;
  const STORY_TICK_MS = 50;

  // --- DOM ELEMENTS ---
  const avatarStoryTrigger = document.getElementById("avatarStoryTrigger");
  const bioText = document.getElementById("bioText");
  const translateBtn = document.getElementById("translateBtn");
  const followBtn = document.getElementById("followBtn");
  const messageBtn = document.getElementById("messageBtn");
  const desktopDotsBtn = document.getElementById("desktopDotsBtn");

  // Mobile Top Bar
  const mobileBackBtn = document.getElementById("mobileBackBtn");
  const mobileBellBtn = document.getElementById("mobileBellBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  // Desktop Sidebar & Footer
  const desktopSearchBtn = document.getElementById("desktopSearchBtn");
  const desktopMsgBtn = document.getElementById("desktopMsgBtn");
  const desktopNotifBtn = document.getElementById("desktopNotifBtn");
  const desktopMoreBtn = document.getElementById("desktopMoreBtn");
  const footerEmailBtn = document.getElementById("footerEmailBtn");

  // Highlights & Tabs
  const highlightsScroll = document.getElementById("highlightsScroll");
  const tabGrid = document.getElementById("tabGrid");
  const tabRepost = document.getElementById("tabRepost");
  const tabTagged = document.getElementById("tabTagged");
  const feedGrid = document.getElementById("feedGrid");

  // Post Modal Elements
  const postModal = document.getElementById("postModal");
  const modalCloseOutsideBtn = document.getElementById("modalCloseOutsideBtn");
  const modalMobileBackBtn = document.getElementById("modalMobileBackBtn");
  const dialogMediaCol = document.getElementById("dialogMediaCol");
  const dialogInfoCol = document.getElementById("dialogInfoCol");

  // Story Viewer Elements
  const storyViewer = document.getElementById("storyViewer");
  const storyPhoneShell = document.getElementById("storyPhoneShell");
  const storyProgressWrapper = document.getElementById("storyProgressWrapper");
  const storyTimeAgo = document.getElementById("storyTimeAgo");
  const storyCloseBtn = document.getElementById("storyCloseBtn");
  const storyTapLeft = document.getElementById("storyTapLeft");
  const storyTapRight = document.getElementById("storyTapRight");
  const storyContentBody = document.getElementById("storyContentBody");

  const toastMsg = document.getElementById("toastMsg");

  // ============================================================
  // 1. TOAST NOTIFICATION HELPER
  // ============================================================
  let toastTimeout = null;
  function showToast(message) {
    if (!toastMsg) return;
    toastMsg.textContent = message;
    toastMsg.classList.add("show");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastMsg.classList.remove("show");
    }, 2200);
  }

  // ============================================================
  // 2. COPY EMAIL HELPER
  // ============================================================
  function copyEmailToClipboard() {
    navigator.clipboard.writeText(EMAIL_ADDRESS).then(() => {
      showToast(`Email disalin: ${EMAIL_ADDRESS} 📋`);
    }).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = EMAIL_ADDRESS;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`Email disalin: ${EMAIL_ADDRESS} 📋`);
    });
  }

  // ============================================================
  // 3. HEADER & BUTTON INTERACTIONS
  // ============================================================
  if (translateBtn) {
    translateBtn.addEventListener("click", () => {
      isBioTranslated = !isBioTranslated;
      if (isBioTranslated) {
        bioText.textContent = PROFILE_DATA.bioTranslated;
        translateBtn.textContent = "Lihat teks asli";
      } else {
        bioText.textContent = PROFILE_DATA.bioOriginal;
        translateBtn.textContent = "Lihat terjemahan";
      }
    });
  }

  // Follow Button Toggle (Sesuai style Instagram Web)
  if (followBtn) {
    followBtn.addEventListener("click", () => {
      isFollowing = !isFollowing;
      if (isFollowing) {
        followBtn.style.backgroundColor = "";
        followBtn.style.color = "";
        followBtn.innerHTML = `
          <span>Mengikuti</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        `;
        showToast("Mengikuti @lazqii ✓");
      } else {
        followBtn.style.backgroundColor = "#4a5df9";
        followBtn.style.color = "#ffffff";
        followBtn.innerHTML = `<span>Ikuti</span>`;
        showToast("Batal mengikuti @lazqii");
      }
    });
  }

  if (messageBtn) messageBtn.addEventListener("click", copyEmailToClipboard);
  if (footerEmailBtn) footerEmailBtn.addEventListener("click", copyEmailToClipboard);

  if (desktopDotsBtn) {
    desktopDotsBtn.addEventListener("click", () => {
      const shareUrl = window.location.href;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Tautan profil @lazqii disalin! 📋");
      });
    });
  }

  // Mobile Top Bar
  if (mobileBackBtn) {
    mobileBackBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Berada di profil @lazqii");
    });
  }

  if (mobileBellBtn) {
    mobileBellBtn.addEventListener("click", () => {
      showToast("Pemberitahuan postingan aktif 🔔");
    });
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      const shareUrl = window.location.href;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Tautan profil @lazqii disalin! 📋");
      });
    });
  }

  // Desktop Sidebar Links
  if (desktopSearchBtn) {
    desktopSearchBtn.addEventListener("click", () => {
      showToast("Eksplorasi Proyek: Flutter, Laravel, CNN, HTML5 Game");
    });
  }

  if (desktopMsgBtn) {
    desktopMsgBtn.addEventListener("click", copyEmailToClipboard);
  }

  if (desktopNotifBtn) {
    desktopNotifBtn.addEventListener("click", () => {
      showToast("Notifikasi: Space Defender telah dirilis 🚀");
    });
  }

  if (desktopMoreBtn) {
    desktopMoreBtn.addEventListener("click", copyEmailToClipboard);
  }

  // Avatar klik buka Sorotan
  if (avatarStoryTrigger) {
    avatarStoryTrigger.addEventListener("click", () => {
      openStoryViewer(0, 0);
    });
  }

  // ============================================================
  // 4. RENDER STORY HIGHLIGHTS (SOROTAN)
  // ============================================================
  function renderHighlights() {
    if (!highlightsScroll) return;
    highlightsScroll.innerHTML = "";
    HIGHLIGHTS_DATA.forEach((hl, index) => {
      const card = document.createElement("div");
      card.className = "highlight-circle-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      let discContent = "";
      if (hl.iconType === "image") {
        discContent = `<img src="${hl.iconSrc}" alt="${hl.title}" />`;
      } else {
        discContent = `<span class="disc-emoji">${hl.iconText}</span>`;
      }

      card.innerHTML = `
        <div class="highlight-ring-outer">
          <div class="highlight-inner-disc">
            ${discContent}
          </div>
        </div>
        <div class="highlight-label-text">${hl.title}</div>
      `;

      card.addEventListener("click", () => {
        openStoryViewer(index, 0);
      });

      highlightsScroll.appendChild(card);
    });
  }

  // ============================================================
  // 5. RENDER FEED GRID
  // ============================================================
  function renderFeedGrid() {
    if (!feedGrid) return;
    feedGrid.innerHTML = "";

    if (activeTab === "repost") {
      const gamePost = POSTS_DATA.find(p => p.id === "space-defender");
      if (gamePost) {
        feedGrid.appendChild(createGridCard(gamePost));
      }
      return;
    }

    if (activeTab === "tagged") {
      const tagged = POSTS_DATA.filter(p => p.id === "myenviro-app" || p.id === "herba-nusantara");
      tagged.forEach(p => feedGrid.appendChild(createGridCard(p)));
      return;
    }

    POSTS_DATA.forEach(p => feedGrid.appendChild(createGridCard(p)));
  }

  function createGridCard(post) {
    const box = document.createElement("article");
    box.className = "feed-card-box";
    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.setAttribute("aria-label", post.title);

    const isLiked = likedPostIds.has(post.id);
    const totalLikes = post.likes + (isLiked ? 1 : 0);

    let cornerIcon = "";
    if (post.isCarousel) {
      cornerIcon = `
        <div class="card-multipost-icon" title="Multi-post">
          <svg viewBox="0 0 24 24">
            <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12z"/>
          </svg>
        </div>
      `;
    }

    const hoverHtml = `
      <div class="feed-hover-curtain">
        <div class="hover-stat-item">
          <svg viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span>${totalLikes}</span>
        </div>
        <div class="hover-stat-item">
          <svg viewBox="0 0 24 24">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          <span>${post.slides.length}</span>
        </div>
      </div>
    `;

    box.innerHTML = `
      ${cornerIcon}
      ${generateCardVisual(post)}
      ${hoverHtml}
    `;

    box.addEventListener("click", () => {
      openPostDetail(post.id);
    });

    return box;
  }

  function generateCardVisual(post) {
    if (post.thumbnailImage) {
      return `
        <img src="${post.thumbnailImage}" alt="${post.title}" loading="lazy"
             style="width:100%; height:100%; object-fit:cover;" />
      `;
    }

    const coverPhoto = post.slides?.[0]?.image || post.thumbnailImage;
    if (coverPhoto) {
      return `
        <img src="${coverPhoto}" alt="${post.title}" class="feed-grid-photo" loading="lazy"
             style="width:100%; height:100%; object-fit:cover; display:block;" />
      `;
    }

    switch (post.thumbnailType) {
      case "game-art":
        return `
          <div class="card-art-panel game-bg">
            <div></div>
            <div class="game-hero-ship">
              <img src="assets/spaceship.png" alt="Spaceship" />
              <div class="game-pill-badge">PLAYABLE WEB GAME</div>
            </div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">Space Defender</div>
              <div class="panel-footer-sub">HTML5 Canvas Arcade Game</div>
            </div>
          </div>
        `;
      case "profile-art":
        return `
          <div class="card-art-panel profile-bg">
            <div class="profile-monogram-badge">GR</div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">Gilang Rizqi R.</div>
              <div class="panel-footer-sub">Software Engineer Profile</div>
            </div>
          </div>
        `;
      case "herba-art":
        return `
          <div class="card-art-panel herba-bg">
            <div class="panel-big-icon">🌿</div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">Herba Nusantara</div>
              <div class="panel-footer-sub">Flutter · CNN MobileNetV2</div>
            </div>
          </div>
        `;
      case "enviro-art":
        return `
          <div class="card-art-panel enviro-bg">
            <div class="panel-big-icon">♻️</div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">My Enviro Customer App</div>
              <div class="panel-footer-sub">Mobile Developer Intern</div>
            </div>
          </div>
        `;
      case "siakad-art":
        return `
          <div class="card-art-panel siakad-bg">
            <div class="panel-big-icon">🎓</div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">SIAKAD Kampus</div>
              <div class="panel-footer-sub">Laravel · Eloquent · MySQL</div>
            </div>
          </div>
        `;
      case "hearts-art":
        return `
          <div class="card-art-panel hearts-bg">
            <div class="panel-big-icon">💖</div>
            <div class="panel-footer-meta">
              <div class="panel-footer-title">Hearts2Hearts</div>
              <div class="panel-footer-sub">Scrollytelling Interactive Web</div>
            </div>
          </div>
        `;
      default:
        return `
          <div class="card-art-panel" style="background:#18181b;">
            <div class="panel-footer-title">${post.title}</div>
          </div>
        `;
    }
  }

  // Tabs Switching
  if (tabGrid) {
    tabGrid.addEventListener("click", () => {
      activeTab = "grid";
      tabGrid.classList.add("active");
      if (tabRepost) tabRepost.classList.remove("active");
      if (tabTagged) tabTagged.classList.remove("active");
      renderFeedGrid();
    });
  }

  if (tabRepost) {
    tabRepost.addEventListener("click", () => {
      activeTab = "repost";
      tabRepost.classList.add("active");
      if (tabGrid) tabGrid.classList.remove("active");
      if (tabTagged) tabTagged.classList.remove("active");
      renderFeedGrid();
    });
  }

  if (tabTagged) {
    tabTagged.addEventListener("click", () => {
      activeTab = "tagged";
      tabTagged.classList.add("active");
      if (tabGrid) tabGrid.classList.remove("active");
      if (tabRepost) tabRepost.classList.remove("active");
      renderFeedGrid();
    });
  }

  // ============================================================
  // 6. POST DETAIL MODAL (RESPONSIVE 2-COL / MOBILE)
  // ============================================================
  function openPostDetail(postId, pushHistory = true) {
    const post = POSTS_DATA.find(p => p.id === postId);
    if (!post) return;

    currentModalPost = post;
    currentModalSlideIndex = 0;

    renderDialogMedia();
    renderDialogInfo();

    postModal.classList.add("active");
    document.body.style.overflow = "hidden";

    if (pushHistory) {
      if (history.state?.modal === "story") {
        history.replaceState({ modal: "post", postId }, "", `#${postId}`);
      } else if (history.state?.modal !== "post") {
        history.pushState({ modal: "post", postId }, "", `#${postId}`);
      }
    }
  }

  function closePostDetail(fromPopState = false) {
    if (!postModal.classList.contains("active")) return;
    postModal.classList.remove("active");
    document.body.style.overflow = "";
    currentModalPost = null;

    if (!fromPopState && history.state?.modal === "post") {
      history.back();
    }
  }

  if (modalCloseOutsideBtn) modalCloseOutsideBtn.addEventListener("click", () => closePostDetail(false));
  if (modalMobileBackBtn) modalMobileBackBtn.addEventListener("click", () => closePostDetail(false));

  if (postModal) {
    postModal.addEventListener("click", (e) => {
      if (e.target === postModal) closePostDetail(false);
    });
  }

  if (modalCloseOutsideBtn) modalCloseOutsideBtn.addEventListener("click", closePostDetail);
  if (modalMobileBackBtn) modalMobileBackBtn.addEventListener("click", closePostDetail);

  if (postModal) {
    postModal.addEventListener("click", (e) => {
      if (e.target === postModal) closePostDetail();
    });
  }

  function renderDialogMedia() {
    if (!currentModalPost || !dialogMediaCol) return;
    const slides = currentModalPost.slides;

    let slidesHtml = "";
    slides.forEach((slide) => {
      if (slide.image) {
        slidesHtml += `
          <div class="carousel-slide-block has-photo">
            <img src="${slide.image}" alt="${slide.title || currentModalPost.title}" class="dialog-slide-photo" loading="lazy" />
            ${slide.caption ? `<div class="dialog-photo-caption">${slide.caption}</div>` : ''}
          </div>
        `;
      } else {
        slidesHtml += `
          <div class="carousel-slide-block">
            ${slide.badge ? `<div class="dialog-slide-badge">${slide.badge}</div>` : ''}
            <div class="dialog-slide-title">${slide.title}</div>
            ${slide.tagline ? `<div class="dialog-slide-sub">${slide.tagline}</div>` : ''}
            ${slide.subtitle ? `<div class="dialog-slide-sub">${slide.subtitle}</div>` : ''}

            ${slide.sprite ? `
              <div style="margin: 12px 0;">
                <img src="${slide.sprite}" alt="Sprite" style="width: 68px; height: 68px; margin: 0 auto; image-rendering: pixelated; filter: drop-shadow(0 0 16px #38bdf8);" />
              </div>
            ` : ''}

            ${slide.stats ? `
              <div style="font-size:0.82rem; color:#facc15; font-weight:700; margin-bottom:12px;">
                ${slide.stats}
              </div>
            ` : ''}

            ${slide.highlight ? `
              <div style="font-size:0.82rem; background:rgba(0,149,246,0.15); border:1px solid rgba(0,149,246,0.3); padding:6px 12px; border-radius:6px; margin-bottom:12px; color:#38bdf8; font-weight:600;">
                ${slide.highlight}
              </div>
            ` : ''}

            ${slide.items ? `
              <ul class="dialog-slide-list">
                ${slide.items.map(it => `
                  <li>${typeof it === 'object' ? `<strong>${it.label}:</strong> ${it.desc}` : it}</li>
                `).join('')}
              </ul>
            ` : ''}

            ${slide.ctaDirect ? `
              <a href="${slide.ctaDirect}" target="_blank" rel="noopener" class="dock-full-btn" style="margin-top:14px; max-width:280px;">
                Buka Game Space Defender 🚀
              </a>
            ` : ''}
          </div>
        `;
      }
    });

    const hasNav = slides.length > 1;

    dialogMediaCol.innerHTML = `
      <div class="carousel-stage-inner" id="carouselStageInner">
        ${slidesHtml}
      </div>

      ${hasNav ? `
        <button class="carousel-arrow-btn prev" id="dialogPrevBtn">‹</button>
        <button class="carousel-arrow-btn next" id="dialogNextBtn">›</button>
        <div class="carousel-dots-row" id="dialogDotsRow">
          ${slides.map((_, i) => `<span class="carousel-dot-point ${i === 0 ? 'active' : ''}"></span>`).join('')}
        </div>
      ` : ''}
    `;

    updateDialogSlidePosition();

    if (hasNav) {
      document.getElementById("dialogPrevBtn").addEventListener("click", () => {
        if (currentModalSlideIndex > 0) {
          currentModalSlideIndex--;
        } else {
          currentModalSlideIndex = slides.length - 1;
        }
        updateDialogSlidePosition();
      });

      document.getElementById("dialogNextBtn").addEventListener("click", () => {
        if (currentModalSlideIndex < slides.length - 1) {
          currentModalSlideIndex++;
        } else {
          currentModalSlideIndex = 0;
        }
        updateDialogSlidePosition();
      });
    }
  }

  function updateDialogSlidePosition() {
    const stage = document.getElementById("carouselStageInner");
    if (!stage) return;
    stage.style.transform = `translateX(-${currentModalSlideIndex * 100}%)`;

    const dots = document.querySelectorAll("#dialogDotsRow .carousel-dot-point");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentModalSlideIndex);
    });
  }

  function renderDialogInfo() {
    if (!currentModalPost || !dialogInfoCol) return;
    const post = currentModalPost;
    const isLiked = likedPostIds.has(post.id);
    const isSaved = savedPostIds.has(post.id);
    const totalLikes = post.likes + (isLiked ? 1 : 0);

    const descText = post.description || post.shortDesc || "";
    const techList = Array.isArray(post.techStack) ? post.techStack : [];
    const skillList = Array.isArray(post.skills) ? post.skills : [];
    const repoLink = post.githubUrl || post.details?.ctaButton?.url || "";
    const ctaText = post.githubUrl ? "Lihat Repository GitHub" : (post.details?.ctaButton?.text || "Buka Tautan");

    dialogInfoCol.innerHTML = `
      <!-- Account Subheader -->
      <div class="dialog-account-bar">
        <div class="dialog-account-left">
          <img src="assets/profile-placeholder.png" alt="lazqii" class="dialog-avatar-mini" />
          <span class="dialog-user-text">lazqii</span>
        </div>
        <button class="dock-icon-btn" id="dialogCopyLinkBtn" title="Salin Tautan">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <circle cx="5" cy="12" r="2"></circle>
            <circle cx="12" cy="12" r="2"></circle>
            <circle cx="19" cy="12" r="2"></circle>
          </svg>
        </button>
      </div>

      <!-- Scrollable Project Info -->
      <div class="dialog-scroll-caption">
        <div>
          <span style="font-weight:700; margin-right:6px;">lazqii</span>
          <strong>${post.title}</strong>
        </div>

        ${descText ? `<p style="color:var(--ig-text); line-height:1.55;">${descText}</p>` : ''}

        ${techList.length > 0 ? `
          <div>
            <div class="meta-section-label">Tech Stack</div>
            <div class="meta-pill-group">
              ${techList.map(item => `<span class="meta-pill tech">${item}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${skillList.length > 0 ? `
          <div>
            <div class="meta-section-label">Skill</div>
            <div class="meta-pill-group">
              ${skillList.map(item => `<span class="meta-pill skill">${item}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${post.details?.background ? `
          <div>
            <div class="meta-section-label">Latar Belakang</div>
            <p>${post.details.background}</p>
          </div>
        ` : ''}

        ${Array.isArray(post.details?.features) ? `
          <div>
            <div class="meta-section-label">Fitur Utama</div>
            <ul class="dialog-slide-list" style="margin-top:4px;">
              ${post.details.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <div style="font-size:0.72rem; color:var(--ig-text-muted); text-transform:uppercase; margin-top:4px;">
          ${post.date || ""}
        </div>
      </div>

      <!-- Action Dock -->
      <div class="dialog-action-dock">
        <div class="action-dock-icons">
          <div class="dock-left-icons">
            <button class="dock-icon-btn ${isLiked ? 'liked' : ''}" id="dialogLikeBtn" title="Suka">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>

            <button class="dock-icon-btn" id="dialogCommentBtn" title="Kirim Pesan">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </button>

            <button class="dock-icon-btn" id="dialogShareBtn" title="Bagikan">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>

          <button class="dock-icon-btn ${isSaved ? 'saved' : ''}" id="dialogSaveBtn" title="Simpan">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M19 2H5c-1.1 0-2 .9-2 2v18l9-4 9 4V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </button>
        </div>

        <div class="dock-likes-count" id="dialogLikesCount">
          Disukai oleh <strong>robby_dwijayanto</strong> dan <strong>${totalLikes} lainnya</strong>
        </div>

        ${repoLink ? `
          <a href="${repoLink}" target="_blank" rel="noopener" class="dock-full-btn">
            <span>${ctaText}</span>
          </a>
        ` : ''}
      </div>
    `;

    // Hook Like Button
    const likeBtn = document.getElementById("dialogLikeBtn");
    likeBtn.addEventListener("click", () => {
      if (likedPostIds.has(post.id)) {
        likedPostIds.delete(post.id);
        likeBtn.classList.remove("liked");
      } else {
        likedPostIds.add(post.id);
        likeBtn.classList.add("liked");
      }
      localStorage.setItem("lazqii_liked_posts", JSON.stringify([...likedPostIds]));

      const newLikes = post.likes + (likedPostIds.has(post.id) ? 1 : 0);
      document.getElementById("dialogLikesCount").innerHTML = `
        Disukai oleh <strong>robby_dwijayanto</strong> dan <strong>${newLikes} lainnya</strong>
      `;
      renderFeedGrid();
    });

    // Hook Save Button
    const saveBtn = document.getElementById("dialogSaveBtn");
    saveBtn.addEventListener("click", () => {
      if (savedPostIds.has(post.id)) {
        savedPostIds.delete(post.id);
        saveBtn.classList.remove("saved");
        showToast("Dihapus dari koleksi disimpan");
      } else {
        savedPostIds.add(post.id);
        saveBtn.classList.add("saved");
        showToast("Disimpan ke koleksi 🔖");
      }
      localStorage.setItem("lazqii_saved_posts", JSON.stringify([...savedPostIds]));
    });

    const shareAction = () => {
      const shareUrl = `${window.location.origin}${window.location.pathname}#${post.id}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Tautan postingan disalin ke papan klip! 📋");
      });
    };

    document.getElementById("dialogShareBtn").addEventListener("click", shareAction);
    document.getElementById("dialogCopyLinkBtn").addEventListener("click", shareAction);
    document.getElementById("dialogCommentBtn").addEventListener("click", copyEmailToClipboard);
  }

  // ============================================================
  // 7. INTERACTIVE STORY VIEWER
  // ============================================================
  function openStoryViewer(highlightIdx = 0, slideIdx = 0, pushHistory = true) {
    if (highlightIdx < 0 || highlightIdx >= HIGHLIGHTS_DATA.length) return;
    currentHighlightIndex = highlightIdx;
    currentStorySlideIndex = slideIdx;

    storyViewer.classList.add("active");
    document.body.style.overflow = "hidden";

    if (pushHistory && history.state?.modal !== "story") {
      history.pushState({ modal: "story" }, "", "#story");
    }

    loadStorySlide();
  }

  function closeStoryViewer(fromPopState = false) {
    if (!storyViewer.classList.contains("active")) return;
    stopStoryTimer();
    storyViewer.classList.remove("active");
    document.body.style.overflow = "";

    if (!fromPopState && history.state?.modal === "story") {
      history.back();
    }
  }

  if (storyCloseBtn) storyCloseBtn.addEventListener("click", () => closeStoryViewer(false));

  // Tangkap tombol Back bawaan HP / browser agar kembali ke profil
  window.addEventListener("popstate", () => {
    if (storyViewer && storyViewer.classList.contains("active")) {
      closeStoryViewer(true);
    }
    if (postModal && postModal.classList.contains("active")) {
      closePostDetail(true);
    }
  });

  function loadStorySlide() {
    stopStoryTimer();
    const hl = HIGHLIGHTS_DATA[currentHighlightIndex];
    const totalSlides = hl.slides.length;
    const slide = hl.slides[currentStorySlideIndex];

    storyProgressWrapper.innerHTML = "";
    for (let i = 0; i < totalSlides; i++) {
      const seg = document.createElement("div");
      seg.className = "story-seg";
      const fill = document.createElement("div");
      fill.className = "story-seg-fill";

      if (i < currentStorySlideIndex) {
        fill.classList.add("done");
      } else if (i === currentStorySlideIndex) {
        fill.id = "activeStoryFill";
        fill.style.width = "0%";
      } else {
        fill.style.width = "0%";
      }

      seg.appendChild(fill);
      storyProgressWrapper.appendChild(seg);
    }

    storyTimeAgo.textContent = slide.date ? `${hl.title} • ${slide.date}` : hl.title;

    if (slide.image) {
      storyContentBody.style.background = "#000";
      storyContentBody.style.padding = "0";
      storyContentBody.innerHTML = `
        <img src="${slide.image}" alt="${hl.title}"
             style="width:100%; height:100%; object-fit:cover; display:block;" />
        ${slide.caption ? `
          <div style="position:absolute; bottom:24px; left:16px; right:16px; background:rgba(0,0,0,0.6); backdrop-filter:blur(6px); padding:10px 14px; border-radius:10px; font-size:0.84rem; line-height:1.45; color:#fff; text-align:center;">
            ${slide.caption}
          </div>
        ` : ''}
      `;
    } else {
      storyContentBody.style.padding = "";
      storyContentBody.style.background = slide.bgGradient || "linear-gradient(135deg, #18181b 0%, #27272a 100%)";

      storyContentBody.innerHTML = `
        ${slide.sprite ? `
          <div style="margin-bottom: 18px;">
            <img src="${slide.sprite}" alt="Sprite" style="width: 76px; height: 76px; margin: 0 auto; image-rendering: pixelated; filter: drop-shadow(0 0 18px #38bdf8);" />
          </div>
        ` : ''}

        ${slide.badge ? `
          <div style="font-size:0.7rem; font-weight:800; letter-spacing:1px; color:#facc15; margin-bottom:8px; text-transform:uppercase; background:rgba(0,0,0,0.5); padding:3px 10px; border-radius:12px;">
            ${slide.badge}
          </div>
        ` : ''}
        ${slide.title ? `<h2 style="font-size:1.55rem; font-weight:800; margin-bottom:6px; line-height:1.2;">${slide.title}</h2>` : ''}
        ${slide.subtitle ? `<div style="font-size:0.92rem; color:rgba(255,255,255,0.85); margin-bottom:14px; font-weight:600;">${slide.subtitle}</div>` : ''}
        ${slide.content ? `<p style="font-size:0.88rem; line-height:1.55; color:rgba(255,255,255,0.95); margin-bottom:16px; max-width:320px;">${slide.content}</p>` : ''}

        ${slide.highlightBox ? `
          <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.2); padding:10px 14px; border-radius:8px; font-size:0.8rem; font-weight:600; margin-bottom:18px; max-width:320px;">
            ${slide.highlightBox}
          </div>
        ` : ''}

        ${slide.ctaText ? `
          <button class="story-action-btn" id="storyActionBtn">
            ${slide.ctaText}
          </button>
        ` : ''}
      `;
    }

    const ctaBtn = document.getElementById("storyActionBtn");
    if (ctaBtn) {
      ctaBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (slide.ctaLink) {
          window.open(slide.ctaLink, "_blank", "noopener");
        } else if (slide.ctaAction === "copyEmail") {
          copyEmailToClipboard();
        } else if (slide.ctaAction && slide.ctaAction.startsWith("openPost:")) {
          const target = slide.ctaAction.split(":")[1];
          closeStoryViewer();
          openPostDetail(target);
        }
      });
    }

    startStoryTimer();
  }

  function startStoryTimer() {
    stopStoryTimer();
    storyProgressValue = 0;
    const fill = document.getElementById("activeStoryFill");

    storyTimerInterval = setInterval(() => {
      if (isStoryPaused) return;
      storyProgressValue += (STORY_TICK_MS / STORY_DURATION_MS) * 100;
      if (fill) fill.style.width = `${Math.min(storyProgressValue, 100)}%`;

      if (storyProgressValue >= 100) {
        nextStorySlide();
      }
    }, STORY_TICK_MS);
  }

  function stopStoryTimer() {
    if (storyTimerInterval) {
      clearInterval(storyTimerInterval);
      storyTimerInterval = null;
    }
  }

  function nextStorySlide() {
    const hl = HIGHLIGHTS_DATA[currentHighlightIndex];
    if (currentStorySlideIndex < hl.slides.length - 1) {
      currentStorySlideIndex++;
      loadStorySlide();
    } else {
      if (currentHighlightIndex < HIGHLIGHTS_DATA.length - 1) {
        currentHighlightIndex++;
        currentStorySlideIndex = 0;
        loadStorySlide();
      } else {
        closeStoryViewer();
      }
    }
  }

  function prevStorySlide() {
    if (currentStorySlideIndex > 0) {
      currentStorySlideIndex--;
      loadStorySlide();
    } else {
      if (currentHighlightIndex > 0) {
        currentHighlightIndex--;
        currentStorySlideIndex = HIGHLIGHTS_DATA[currentHighlightIndex].slides.length - 1;
        loadStorySlide();
      } else {
        loadStorySlide();
      }
    }
  }

  if (storyTapLeft) storyTapLeft.addEventListener("click", prevStorySlide);
  if (storyTapRight) storyTapRight.addEventListener("click", nextStorySlide);

  if (storyPhoneShell) {
    storyPhoneShell.addEventListener("pointerdown", () => { isStoryPaused = true; });
    window.addEventListener("pointerup", () => { isStoryPaused = false; });
    window.addEventListener("pointercancel", () => { isStoryPaused = false; });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (storyViewer && storyViewer.classList.contains("active")) closeStoryViewer();
      else if (postModal && postModal.classList.contains("active")) closePostDetail();
    }
  });

  // Mobile Bottom Nav Handlers
  const navHome = document.getElementById("navHome");
  const navSearch = document.getElementById("navSearch");
  const navReels = document.getElementById("navReels");
  const navProfile = document.getElementById("navProfile");

  if (navHome) {
    navHome.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Beranda @lazqii");
    });
  }

  if (navSearch) {
    navSearch.addEventListener("click", () => {
      showToast("Eksplorasi Proyek: Flutter, Laravel, CNN, HTML5 Game");
    });
  }

  if (navReels) {
    navReels.addEventListener("click", () => {
      openStoryViewer(0, 0);
    });
  }

  if (navProfile) {
    navProfile.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // INIT
  renderHighlights();
  renderFeedGrid();
});