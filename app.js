(() => {
  const DATA = window.PORTFOLIO_DATA;
  const TOTAL_PAGES = 6;

  const state = {
    lang: "zh",
    page: 0,
    soundEnabled: true,
    activeBookIdx: 0,
    activeTabIdx: 0,
    activePassionTab: "vinyl",
    activeCinemaFilter: "all",
    activeCinemaId: "yes-minister",
    cinemaReelPlaying: true,
    activeVinylIdx: null,
    hoverVinylIdx: null,
    retractedVinylIdx: null,
    lastVinylHoverSoundAt: 0,
    audioCtx: null,
    isTurning: false
  };

  // ---------- Subtle Web Audio API Foley (Zero BGM, Non-blocking) ----------
  function ensureAudio() {
    if (!state.soundEnabled) return null;
    try {
      if (!state.audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) state.audioCtx = new AC();
      }
      if (state.audioCtx && state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
      return state.audioCtx;
    } catch {
      return null;
    }
  }

  function playPageFlipSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.24;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        const t = i / sampleCount;
        const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.7);
        data[i] = (Math.random() * 2 - 1) * env * 0.16;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + duration);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } catch {}
  }

  function playSoftTapSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch {}
  }

  function playVinylClickSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      // Warm stylus drop click + subtle paper sleeve slide
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {}
  }

  function playVinylRetractSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.065);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    } catch {}
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2100);
  }

  // ---------- Apple-style Vertical Scroll Storytelling & Motion ----------
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REVEAL_SELECTOR = [
    ".hero-eyebrow", ".hero-title", ".hero-subline", ".hero-roles", ".hero-hint", ".room-hotspot",
    ".spread-header > *", ".book-spine-btn", ".book-reader-card", ".dossier-tab", ".dossier-card",
    ".stat-box", ".project-card", ".scene-char", ".scene-sticker", ".scene-caption",
    ".vinyl-poster-canvas", ".vinyl-quick-strip", ".vinyl-now-card",
    ".back-inner > *", ".mobile-id-card"
  ].join(",");

  function prepareReveals() {
    document.querySelectorAll(".book-page").forEach((pageEl) => {
      const items = pageEl.querySelectorAll(REVEAL_SELECTOR);
      items.forEach((el, i) => {
        el.classList.add("reveal-item");
        el.style.setProperty("--d", `${50 + Math.min(i, 10) * 48}ms`);
      });
      if (REDUCED_MOTION) {
        pageEl.classList.add("is-inview", "is-revealed");
      }
    });
  }

  function setupScrollStory() {
    const pages = Array.from(document.querySelectorAll(".book-page"));
    if (!pages.length) return;

    // Immediately reveal cover page on load
    pages[0].classList.add("is-inview", "is-revealed");

    // IntersectionObserver for Apple-style scroll entrance & active chapter highlight
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview", "is-revealed");
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );

    const activeObs = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry;
          }
        });
        if (best) {
          const idx = Number(best.target.dataset.page);
          if (idx !== state.page) {
            state.page = idx;
            updateChromeState();
          }
        }
      },
      { threshold: [0.3, 0.55, 0.8], rootMargin: "-10% 0px -20% 0px" }
    );

    pages.forEach((p) => {
      revealObs.observe(p);
      activeObs.observe(p);
    });

    // Smooth rAF scroll-linked progress bar, subtle hero depth scale & character parallax
    let ticking = false;
    function onScrollFrame() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const bar = document.getElementById("scrollProgress");
      if (bar) bar.style.width = `${(progress * 100).toFixed(2)}%`;

      if (REDUCED_MOTION || window.matchMedia("(max-width: 900px)").matches) return;

      const vh = window.innerHeight;
      pages.forEach((p, idx) => {
        const rect = p.getBoundingClientRect();
        // Normalized position relative to viewport center (-1 above, 0 centered, +1 below)
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        if (idx === 0) {
          // Subtle Apple hero gentle recede as you scroll down
          const recede = Math.max(0, Math.min(1, -rect.top / (vh * 0.85)));
          p.style.setProperty("--scroll-scale", (1 - recede * 0.038).toFixed(4));
        } else {
          const dist = Math.min(1, Math.abs(centerOffset));
          p.style.setProperty("--scroll-scale", (1 - dist * 0.022).toFixed(4));
        }
        const charEl = p.querySelector(".scene-char");
        if (charEl) {
          const shift = Math.max(-20, Math.min(20, centerOffset * 26));
          charEl.style.setProperty("--char-y", `${shift.toFixed(1)}px`);
        }
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScrollFrame);
        }
      },
      { passive: true }
    );
    onScrollFrame();
  }

  function setupCoverParallax() {
    const scene = document.querySelector(".cover-scene");
    if (!scene || REDUCED_MOTION || !window.matchMedia("(hover: hover)").matches) return;
    scene.addEventListener("pointermove", (e) => {
      const r = scene.getBoundingClientRect();
      scene.style.setProperty("--px", (((e.clientX - r.left) / r.width) - 0.5) * 2);
      scene.style.setProperty("--py", (((e.clientY - r.top) / r.height) - 0.5) * 2);
    });
    scene.addEventListener("pointerleave", () => {
      scene.style.setProperty("--px", 0);
      scene.style.setProperty("--py", 0);
    });
  }

  function goToPage(nextPage, withSound = true) {
    const target = Math.max(0, Math.min(TOTAL_PAGES - 1, nextPage));
    const pages = document.querySelectorAll(".book-page");
    const toEl = pages[target];
    if (!toEl) return;

    if (withSound) playSoftTapSound();
    state.page = target;
    updateChromeState();

    toEl.scrollIntoView({
      behavior: "auto",
      block: "start"
    });

    // Re-trigger the fade-in on every navigation (up and down alike)
    if (!REDUCED_MOTION) {
      toEl.classList.remove("is-revealed");
      void toEl.offsetWidth;
      toEl.classList.add("is-revealed");
    }
  }

  function updateChromeState() {
    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.goPage) === state.page);
    });

    const counter = document.getElementById("pageCounter");
    if (counter) counter.textContent = `${state.page + 1} / ${TOTAL_PAGES}`;

    document.querySelectorAll(".page-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === state.page);
      dot.setAttribute("aria-current", idx === state.page ? "page" : "false");
    });
  }

  // ---------- Render Everything for Current Language ----------
  function renderAll() {
    const copy = DATA[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = copy.siteTitle;

    // Header & Footer labels
    document.getElementById("brandName").textContent = copy.brandName;
    document.getElementById("brandSub").textContent = copy.brandSub;
    document.getElementById("navLearn").textContent = copy.nav.learn;
    document.getElementById("navWork").textContent = copy.nav.work;
    document.getElementById("navCreate").textContent = copy.nav.create;
    const navMusic = document.getElementById("navMusic");
    if (navMusic) navMusic.textContent = copy.nav.music;
    document.getElementById("langBtn").textContent = copy.nav.langToggle;
    document.getElementById("soundLabel").textContent = state.soundEnabled ? copy.nav.soundOn : copy.nav.soundOff;
    document.getElementById("soundBtn").setAttribute("aria-pressed", String(state.soundEnabled));
    document.getElementById("topResumeBtn").textContent = copy.nav.resume;
    const cueText = document.getElementById("scrollCueText");
    if (cueText) cueText.textContent = state.lang === "zh" ? "向下滚动探索" : "Scroll to explore";

    // Page 1 Cover
    document.getElementById("coverEyebrow").textContent = copy.cover.eyebrow;
    document.getElementById("coverHeadline").textContent = copy.cover.headline;
    document.getElementById("coverSubline").textContent = copy.cover.subline;
    document.getElementById("coverRoles").textContent = copy.cover.roles;
    document.getElementById("coverHint").textContent = copy.cover.hint;
    document.getElementById("deskCardLabel").textContent = copy.cover.deskCardLabel;

    document.getElementById("hsLearnTag").textContent = copy.cover.hotspots[0].tag;
    document.getElementById("hsLearnSub").textContent = copy.cover.hotspots[0].desc;
    document.getElementById("hsWorkTag").textContent = copy.cover.hotspots[1].tag;
    document.getElementById("hsWorkSub").textContent = copy.cover.hotspots[1].desc;
    document.getElementById("hsCreateTag").textContent = copy.cover.hotspots[2].tag;
    document.getElementById("hsCreateSub").textContent = copy.cover.hotspots[2].desc;

    // Mobile Cover Shortcut Cards (click to launch proud spotlight intro!)
    const mobList = document.getElementById("mobileIdentityList");
    mobList.innerHTML = copy.cover.hotspots
      .map(
        (h, idx) => `
      <button class="mobile-id-card" type="button" data-spotlight="${idx}">
        <div>
          <strong>${h.tag} · ${h.title}</strong>
          <span>${h.desc}</span>
        </div>
        <span class="mobile-id-arrow">✦</span>
      </button>`
      )
      .join("");

    // Page 2 Learn
    document.getElementById("learnEyebrow").textContent = copy.learn.eyebrow;
    document.getElementById("learnTitle").textContent = copy.learn.title;
    document.getElementById("learnHint").textContent = copy.learn.hint;
    document.getElementById("learnSceneCaption").textContent = copy.learn.sceneCaption;
    renderBookshelf();

    // Page 3 Work
    document.getElementById("workEyebrow").textContent = copy.work.eyebrow;
    document.getElementById("workTitle").textContent = copy.work.title;
    document.getElementById("workHint").textContent = copy.work.hint;
    document.getElementById("workSceneCaption").textContent = copy.work.sceneCaption;
    renderDossier();

    // Page 4 Create
    document.getElementById("createEyebrow").textContent = copy.create.eyebrow;
    document.getElementById("createTitle").textContent = copy.create.title;
    document.getElementById("createHint").textContent = copy.create.hint;
    document.getElementById("createSceneCaption").textContent = copy.create.sceneCaption;
    renderCreateGallery();

    // Page 5 Passion & Taste (Tab 1: DT Vinyl Corner + Tab 2: Film & TV Shelf)
    const passionPage = document.querySelector(".page-passion");
    if (passionPage && copy.passion) {
      passionPage.setAttribute("aria-label", copy.passion.ariaPage);
    }
    if (copy.passion) {
      const kickerEl = document.getElementById("passionKicker");
      if (kickerEl) kickerEl.textContent = copy.passion.kicker;
      const tabsWrap = document.getElementById("passionBookmarkTabs");
      if (tabsWrap) tabsWrap.setAttribute("aria-label", copy.passion.ariaTabs);
      const tabVinylLbl = document.getElementById("passionTabVinylLabel");
      if (tabVinylLbl) tabVinylLbl.textContent = copy.passion.tabs[0].label;
      const tabCinemaLbl = document.getElementById("passionTabCinemaLabel");
      if (tabCinemaLbl) tabCinemaLbl.textContent = copy.passion.tabs[1].label;
    }

    document.getElementById("vinylEyebrow").textContent = copy.vinyl.eyebrow;
    document.getElementById("vinylTitle").textContent = copy.vinyl.title;
    document.getElementById("vinylHint").textContent = copy.vinyl.hint;
    const posterImg = document.getElementById("vinylPosterImg");
    if (posterImg) {
      if (DATA.vinylPosterAsset) posterImg.src = DATA.vinylPosterAsset;
      posterImg.alt = copy.vinyl.posterAlt;
    }
    const hotspotLayer = document.getElementById("vinylHotspotLayer");
    if (hotspotLayer) hotspotLayer.setAttribute("aria-label", copy.vinyl.ariaOrbit);
    renderVinylCorner();
    renderCinemaShelf();
    syncPassionTabUI();

    // Page 6 Back Cover
    document.getElementById("backEyebrow").textContent = copy.back.eyebrow;
    const backTitleEl = document.getElementById("backTitle");
    const backTitleHandEl = document.getElementById("backTitleHand");
    if (copy.back.handTitle && backTitleHandEl) {
      backTitleEl.hidden = true;
      backTitleHandEl.hidden = false;
    } else {
      if (backTitleHandEl) backTitleHandEl.hidden = true;
      backTitleEl.hidden = false;
      backTitleEl.textContent = copy.back.title;
    }
    document.getElementById("backDesc").textContent = copy.back.desc;
    document.getElementById("backItalic").textContent = copy.back.italicLine;
    document.getElementById("backEmailLink").textContent = copy.back.emailBtn;
    document.getElementById("copyEmailBtn").textContent = copy.back.copyBtn;
    document.getElementById("backResumeBtn").textContent = copy.back.resumeBtn;
    document.getElementById("backPrivacy").textContent = copy.back.privacyNote;

    // Resume Modal Content
    document.getElementById("rmTitle").textContent = copy.modals.resumeTitle;
    document.getElementById("printResumeBtn").textContent = copy.modals.printResume;
    renderResumeSheet();

    // Page Dots
    const dotsWrap = document.getElementById("pageDots");
    if (!dotsWrap.children.length) {
      for (let i = 0; i < TOTAL_PAGES; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "page-dot";
        b.setAttribute("aria-label", `Page ${i + 1}`);
        b.addEventListener("click", () => goToPage(i));
        dotsWrap.appendChild(b);
      }
    }

    updateChromeState();
  }

  function renderBookshelf() {
    const books = DATA[state.lang].learn.books;
    const spinesEl = document.getElementById("bookSpines");
    spinesEl.innerHTML = books
      .map(
        (b, idx) => `
      <button
        type="button"
        role="tab"
        aria-selected="${idx === state.activeBookIdx}"
        class="book-spine-btn spine-${b.color} ${idx === state.activeBookIdx ? "is-active" : ""}"
        data-book-idx="${idx}"
      >
        <span class="spine-band"></span>
        <span class="spine-label">${b.spine}</span>
        <span class="spine-diamond">❖</span>
      </button>`
      )
      .join("");

    const active = books[state.activeBookIdx];
    const readerEl = document.getElementById("bookReaderCard");
    readerEl.innerHTML = `
      <div>
        <span class="reader-tag">${active.tag}</span>
        <h3 class="reader-heading">${active.heading}</h3>
        <p class="reader-sub">${active.subtitle}</p>
        <ul class="reader-list">
          ${active.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="pill-row">
        ${active.pills.map((p) => `<span class="pill">${p}</span>`).join("")}
      </div>
    `;
  }

  function renderDossier() {
    const work = DATA[state.lang].work;
    const tabsEl = document.getElementById("dossierTabs");
    tabsEl.innerHTML = work.tabs
      .map(
        (t, idx) => `
      <button
        type="button"
        role="tab"
        aria-selected="${idx === state.activeTabIdx}"
        class="dossier-tab tab-${t.color} ${idx === state.activeTabIdx ? "is-active" : ""}"
        data-tab-idx="${idx}"
      >${t.tabName}</button>`
      )
      .join("");

    const cur = work.tabs[state.activeTabIdx];
    const contentEl = document.getElementById("dossierContent");
    contentEl.innerHTML = `
      <div class="dossier-head">
        <h3 class="dossier-org">${cur.org}</h3>
        <span class="dossier-period">${cur.period}</span>
      </div>
      <p class="dossier-role">${cur.role}</p>

      <div class="flow-track" aria-label="执行流程">
        ${cur.flow
          .map((step, i) => `<span class="flow-node">${step}</span>${i < cur.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ""}`)
          .join("")}
      </div>

      <div class="dossier-cols">
        <div class="col-handled">
          <h4 class="dossier-col-title">${work.handledLabel}</h4>
          <ul class="dossier-list">
            ${cur.handled.map((li) => `<li>${li}</li>`).join("")}
          </ul>
        </div>
        <div class="col-impact">
          <h4 class="dossier-col-title">${work.impactLabel}</h4>
          <ul class="dossier-list">
            ${cur.impact.map((li) => `<li>${li}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="pill-row">
        ${cur.metrics.map((m) => `<span class="pill">${m}</span>`).join("")}
      </div>
    `;
  }

  function renderCreateGallery() {
    const create = DATA[state.lang].create;
    document.getElementById("createStats").innerHTML = create.summaryStats
      .map(
        (s) => `
      <div class="stat-box">
        <span class="stat-val">${s.value}</span>
        <span class="stat-lbl">${s.label}</span>
      </div>`
      )
      .join("");

    document.getElementById("projectGrid").innerHTML = create.projects
      .map(
        (p, idx) => `
      <button type="button" class="project-card" data-project-idx="${idx}">
        <div class="project-banner banner-${p.theme}">
          <span>${p.badge}</span>
          <span class="project-metric">${p.metric}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-brief">${p.brief}</p>
          <span class="project-link">${create.openDetail}</span>
        </div>
      </button>`
      )
      .join("");
  }

  // ---------- Interactive DT 5-Album Vinyl Corner (Approved Poster) ----------
  function renderVinylCorner() {
    const vinyl = DATA[state.lang].vinyl;
    if (!vinyl) return;
    const albums = vinyl.albums;
    const layerEl = document.getElementById("vinylHotspotLayer");
    const stripEl = document.getElementById("vinylQuickStrip");
    if (!layerEl || !stripEl) return;

    layerEl.innerHTML = albums
      .map((alb, idx) => {
        const s = alb.slot;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="false"
            aria-expanded="false"
            aria-label="${alb.year} ${alb.title}"
            class="poster-album-hotspot"
            data-vinyl-idx="${idx}"
            data-album-id="${alb.id}"
            data-dir="${s.dir}"
            style="--hx:${s.left}%;--hy:${s.top}%;--hw:${s.width}%;--hh:${s.height}%;--htilt:${s.tilt}deg;--vaccent:${alb.accent};"
          >
            <span class="hotspot-pullout" aria-hidden="true">
              <span class="hotspot-pullout-disc">
                <span class="hotspot-pullout-disc-label">DT</span>
              </span>
              <span class="hotspot-pullout-jacket">
                <img src="${alb.img}" alt="" loading="lazy">
              </span>
            </span>
            <span class="hotspot-badge">${alb.year} · ${alb.shortTitle}</span>
          </button>`;
      })
      .join("");

    stripEl.innerHTML = albums
      .map(
        (alb, idx) => `
        <button
          type="button"
          role="tab"
          aria-selected="false"
          class="vinyl-quick-pill"
          data-vinyl-idx="${idx}"
          data-album-id="${alb.id}"
          style="--vaccent:${alb.accent};"
        >
          <span class="vinyl-quick-year">${alb.year}</span>
          <span>${alb.shortTitle}</span>
        </button>`
      )
      .join("");

    layerEl.querySelectorAll(".poster-album-hotspot").forEach((btn) => {
      const idx = Number(btn.dataset.vinylIdx);
      btn.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        if (state.retractedVinylIdx === idx) return;
        const changed = state.hoverVinylIdx !== idx;
        state.hoverVinylIdx = idx;
        if (changed && state.activeVinylIdx !== idx) {
          const now = Date.now();
          if (now - state.lastVinylHoverSoundAt > 120) {
            state.lastVinylHoverSoundAt = now;
            playVinylClickSound();
          }
        }
        syncVinylUI();
      });

      btn.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "touch") return;
        if (state.retractedVinylIdx === idx) state.retractedVinylIdx = null;
        if (state.hoverVinylIdx === idx) {
          state.hoverVinylIdx = null;
          syncVinylUI();
        }
      });
    });

    syncVinylUI();
  }

  function syncVinylUI() {
    const vinyl = DATA[state.lang].vinyl;
    if (!vinyl) return;
    const albums = vinyl.albums;
    const layerEl = document.getElementById("vinylHotspotLayer");
    const stripEl = document.getElementById("vinylQuickStrip");
    const cardEl = document.getElementById("vinylNowCard");
    if (!layerEl || !stripEl || !cardEl) return;

    const displayIdx = state.hoverVinylIdx !== null ? state.hoverVinylIdx : state.activeVinylIdx;
    const isLockedView = displayIdx !== null && state.activeVinylIdx === displayIdx;

    layerEl.querySelectorAll(".poster-album-hotspot").forEach((btn) => {
      const idx = Number(btn.dataset.vinylIdx);
      const isLocked = state.activeVinylIdx === idx;
      const isPulled = isLocked || state.hoverVinylIdx === idx;
      btn.classList.toggle("is-pulled", isPulled);
      btn.classList.toggle("is-locked", isLocked);
      btn.setAttribute("aria-selected", String(isLocked));
      btn.setAttribute("aria-expanded", String(isPulled));
    });

    stripEl.querySelectorAll(".vinyl-quick-pill").forEach((btn) => {
      const idx = Number(btn.dataset.vinylIdx);
      const isActive = idx === displayIdx;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(state.activeVinylIdx === idx));
    });

    if (displayIdx === null) {
      cardEl.classList.remove("is-active");
      cardEl.style.removeProperty("--vaccent");
      cardEl.innerHTML = `
        <div class="vinyl-idle-state">
          <img class="vinyl-idle-char" src="${DATA.vinylCharAsset || "assets/ip-sit-dt-vinyl.png"}" alt="${vinyl.title}">
          <span class="vinyl-idle-badge">${vinyl.idleBadge}</span>
          <h3 class="vinyl-idle-title">${vinyl.idleTitle}</h3>
          <p class="vinyl-idle-desc">${vinyl.idleDesc}</p>
          <span class="vinyl-idle-tip">${vinyl.idleTip}</span>
        </div>
      `;
      return;
    }

    const cur = albums[displayIdx];
    if (!cur) return;
    cardEl.classList.add("is-active");
    cardEl.style.setProperty("--vaccent", cur.accent);
    cardEl.innerHTML = `
      <div class="turntable-row">
        <div class="turntable-unit">
          <div class="turntable-disc" aria-hidden="true">
            <span class="turntable-label">DT</span>
          </div>
          <div class="turntable-sleeve">
            <img src="${cur.img}" alt="${cur.title}">
          </div>
        </div>
        <div class="turntable-meta">
          <span class="vinyl-live-badge">
            <span class="vinyl-live-dot" aria-hidden="true"></span>
            ${isLockedView ? vinyl.drawnBadge : vinyl.previewBadge} · ${cur.year}
          </span>
          <span class="vinyl-album-year">${cur.year} · ${cur.type}</span>
          <h3 class="vinyl-album-title">${cur.title}</h3>
        </div>
      </div>

      <p class="vinyl-album-note">${cur.note}</p>

      <div class="vinyl-tracks-block">
        <span class="vinyl-tracks-label">${vinyl.tracksLabel}</span>
        <div class="vinyl-tracks-list">
          ${cur.tracks.map((tr) => `<span class="vinyl-track-pill">♪ ${tr}</span>`).join("")}
        </div>
      </div>

      <div class="vinyl-card-footer">
        <span class="vinyl-release-date">${cur.releaseDate}</span>
        ${
          isLockedView
            ? `<button class="vinyl-retract-btn" type="button" data-vinyl-retract="true">${vinyl.retractBtn} ×</button>`
            : ""
        }
      </div>
    `;
  }

  // ---------- Page 5 Dual Bookmark Tabs & Film/TV Shelf ----------
  function syncPassionTabUI() {
    const isVinyl = state.activePassionTab === "vinyl";
    const tabVinyl = document.getElementById("passionTabVinyl");
    const tabCinema = document.getElementById("passionTabCinema");
    const panelVinyl = document.getElementById("passionPanelVinyl");
    const panelCinema = document.getElementById("passionPanelCinema");

    if (tabVinyl) {
      tabVinyl.classList.toggle("is-active", isVinyl);
      tabVinyl.setAttribute("aria-selected", String(isVinyl));
      tabVinyl.setAttribute("tabindex", isVinyl ? "0" : "-1");
    }
    if (tabCinema) {
      tabCinema.classList.toggle("is-active", !isVinyl);
      tabCinema.setAttribute("aria-selected", String(!isVinyl));
      tabCinema.setAttribute("tabindex", !isVinyl ? "0" : "-1");
    }
    if (panelVinyl) panelVinyl.hidden = !isVinyl;
    if (panelCinema) panelCinema.hidden = isVinyl;

    if (isVinyl) {
      stopReelAnimation();
    } else {
      startReelAnimation();
    }
  }

  function getFilteredCinemaItems(cinema) {
    if (!cinema || !Array.isArray(cinema.items)) return [];
    if (state.activeCinemaFilter === "all") return cinema.items;
    return cinema.items.filter((item) => item.category === state.activeCinemaFilter);
  }

  // ---------- Film/TV Reel Marquee (auto-scroll) ----------
  let reelRafId = null;
  let reelOffset = 0;
  let reelLoop = 0;
  let reelLastTs = 0;
  let reelHovering = false;
  const REEL_SPEED = 26;

  function posterCardHtml(item, catLabel, isActive) {
    return `
      <button
        type="button"
        role="option"
        aria-selected="${isActive}"
        class="cinema-poster-card ${isActive ? "is-active" : ""}"
        data-cinema-id="${item.id}"
        style="--caccent:${item.accent};"
      >
        <span class="poster-frame">
          <img src="${item.poster}" alt="${item.titlePrimary} · ${item.titleSecondary}">
          <span class="poster-frame-badges">
            <span class="cinema-cat-badge cat-${item.category}">${catLabel}</span>
            <span class="poster-year-chip">${item.year}</span>
          </span>
        </span>
        <span class="poster-caption">
          <span class="poster-card-title">${item.titlePrimary}</span>
          <span class="poster-card-sub">${item.titleSecondary}</span>
        </span>
      </button>`;
  }

  function syncCinemaReelControls() {
    const toggleEl = document.getElementById("cinemaReelToggle");
    const trackEl = document.getElementById("cinemaReelTrack");
    if (!toggleEl) return;
    const isSingle = trackEl && trackEl.classList.contains("is-single");
    const cinema = DATA[state.lang].passion && DATA[state.lang].passion.cinema;
    const iconEl = toggleEl.querySelector(".reel-toggle-icon");
    const labelEl = toggleEl.querySelector(".reel-toggle-label");
    if (isSingle) {
      toggleEl.disabled = true;
      if (iconEl) iconEl.textContent = "•";
      if (labelEl) labelEl.textContent = cinema ? cinema.staticReel : "";
      return;
    }
    toggleEl.disabled = false;
    const playing = state.cinemaReelPlaying;
    toggleEl.setAttribute("data-cinema-toggle-play", String(playing));
    toggleEl.setAttribute("aria-pressed", String(!playing));
    toggleEl.classList.toggle("is-paused", !playing);
    if (iconEl) iconEl.textContent = playing ? "❚❚" : "▶";
    if (labelEl) labelEl.textContent = cinema ? (playing ? cinema.pauseReel : cinema.playReel) : "";
  }

  function stopReelAnimation() {
    if (reelRafId !== null) {
      cancelAnimationFrame(reelRafId);
      reelRafId = null;
    }
    reelLastTs = 0;
  }

  function startReelAnimation() {
    stopReelAnimation();
    const trackEl = document.getElementById("cinemaReelTrack");
    const isSingle = trackEl && trackEl.classList.contains("is-single");
    if (isSingle || REDUCED_MOTION) {
      if (trackEl) trackEl.style.transform = "";
      reelOffset = 0;
      reelLoop = 0;
      return;
    }
    const cards = trackEl.querySelectorAll(".cinema-poster-card");
    const half = Math.floor(cards.length / 2);
    if (half < 1) return;
    const firstLeft = cards[0].getBoundingClientRect().left;
    const dupLeft = cards[half].getBoundingClientRect().left;
    reelLoop = Math.max(0, dupLeft - firstLeft);
    if (reelLoop <= 0) return;
    reelOffset = reelOffset % reelLoop;
    reelRafId = requestAnimationFrame(tickReel);
  }

  function tickReel(now) {
    if (!reelLastTs) reelLastTs = now;
    const dt = Math.min(0.05, (now - reelLastTs) / 1000);
    reelLastTs = now;

    const panel = document.getElementById("passionPanelCinema");
    const shouldAdvance =
      state.cinemaReelPlaying && !reelHovering && !REDUCED_MOTION &&
      panel && !panel.hidden;

    if (shouldAdvance && reelLoop > 0) {
      reelOffset += REEL_SPEED * dt;
      if (reelOffset >= reelLoop) reelOffset -= reelLoop;
    }

    const trackEl = document.getElementById("cinemaReelTrack");
    if (trackEl && !trackEl.classList.contains("is-single")) {
      trackEl.style.transform = `translateX(${(-reelOffset).toFixed(2)}px)`;
    }

    reelRafId = requestAnimationFrame(tickReel);
  }

  function renderCinemaShelf() {
    const passion = DATA[state.lang].passion;
    if (!passion || !passion.cinema) return;
    const cinema = passion.cinema;

    const eyebrowEl = document.getElementById("cinemaEyebrow");
    const titleEl = document.getElementById("cinemaTitle");
    const hintEl = document.getElementById("cinemaHint");
    const filtersEl = document.getElementById("cinemaFilters");
    const trackEl = document.getElementById("cinemaReelTrack");
    const dotsEl = document.getElementById("cinemaReelDots");
    const journalEl = document.getElementById("cinemaJournalCard");
    const viewportEl = document.getElementById("cinemaReelViewport");
    if (!filtersEl || !trackEl || !dotsEl || !journalEl) return;

    if (eyebrowEl) eyebrowEl.textContent = cinema.eyebrow;
    if (titleEl) titleEl.textContent = cinema.title;
    if (hintEl) hintEl.textContent = cinema.hint;
    filtersEl.setAttribute("aria-label", cinema.ariaFilters);
    trackEl.setAttribute("aria-label", cinema.ariaList);
    dotsEl.setAttribute("aria-label", cinema.ariaDots);

    const counts = { all: cinema.items.length, film: 0, uk: 0, us: 0 };
    cinema.items.forEach((it) => {
      if (counts[it.category] !== undefined) counts[it.category] += 1;
    });

    filtersEl.innerHTML = cinema.filters
      .map((f) => {
        const isActive = state.activeCinemaFilter === f.id;
        const cnt = counts[f.id] ?? 0;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="cinema-filter-pill ${isActive ? "is-active" : ""}"
            data-cinema-filter="${f.id}"
          >
            <span>${f.label}</span>
            <span class="cinema-filter-count">(${cnt})</span>
          </button>`;
      })
      .join("");

    const filtered = getFilteredCinemaItems(cinema);
    if (!filtered.length) return;

    let activeIdx = filtered.findIndex((it) => it.id === state.activeCinemaId);
    if (activeIdx === -1) {
      activeIdx = 0;
      state.activeCinemaId = filtered[0].id;
    }
    const cur = filtered[activeIdx];
    const isSingle = filtered.length <= 1;

    const cardsHtml = filtered
      .map((item) => {
        const catLabel = cinema.categoryLabels[item.category] || item.category;
        return posterCardHtml(item, catLabel, item.id === cur.id);
      })
      .join("");
    trackEl.innerHTML = isSingle ? cardsHtml : cardsHtml + cardsHtml;
    if (!isSingle) {
      const allCards = trackEl.querySelectorAll(".cinema-poster-card");
      for (let i = allCards.length / 2; i < allCards.length; i++) {
        allCards[i].tabIndex = -1;
        allCards[i].setAttribute("aria-hidden", "true");
      }
    }

    dotsEl.innerHTML = filtered
      .map((item) => {
        const isActive = item.id === cur.id;
        return `
          <button
            type="button"
            class="cinema-dot-btn ${isActive ? "is-active" : ""}"
            data-cinema-id="${item.id}"
            style="--caccent:${item.accent};"
            aria-label="${item.titlePrimary}"
          >
            <span class="cinema-dot-pip" aria-hidden="true"></span>
            <span>${item.ticketCode}</span>
          </button>`;
      })
      .join("");

    const curCatLabel = cinema.categoryLabels[cur.category] || cur.category;
    const posText = `${String(activeIdx + 1).padStart(2, "0")} / ${String(filtered.length).padStart(2, "0")}`;
    const originHeading = state.lang === "zh" ? "出品 / 地区" : "Origin";
    const navDisabled = filtered.length <= 1 ? "disabled" : "";

    journalEl.style.setProperty("--caccent", cur.accent);
    journalEl.innerHTML = `
      <div class="journal-ribbon" aria-hidden="true"></div>
      <div class="journal-body">
        <div class="journal-hero-row">
          <div class="journal-poster-thumb">
            <img src="${cur.poster}" alt="${cur.titlePrimary} · ${cur.titleSecondary}">
          </div>
          <div class="journal-hero-info">
            <div class="journal-top-bar">
              <span class="cinema-cat-badge cat-${cur.category}">${curCatLabel}</span>
              <span class="journal-index">${posText}</span>
            </div>
            <div class="journal-title-block">
              <h3 class="journal-title-primary">${cur.titlePrimary}</h3>
              <p class="journal-title-secondary">${cur.titleSecondary}</p>
            </div>
            <span class="journal-year-pill">${cur.year} · ${cur.formatMeta}</span>
          </div>
        </div>

        <div class="journal-credits">
          <div class="journal-credit-item">
            <span class="journal-credit-label">${cur.creatorRole}</span>
            <span class="journal-credit-value">${cur.creator}</span>
          </div>
          <div class="journal-credit-item">
            <span class="journal-credit-label">${originHeading}</span>
            <span class="journal-credit-value">${cur.origin}</span>
          </div>
        </div>

        <div class="journal-review-section">
          <span class="journal-note-label">${cinema.noteLabel}</span>
          <p class="journal-review-box">${cur.review}</p>
        </div>

        <div class="journal-tags">
          ${cur.tags.map((t) => `<span class="journal-vibe-tag"># ${t}</span>`).join("")}
        </div>

        <div class="journal-footer">
          <span class="journal-stamp">TICKET ${cur.ticketCode} · ${cur.year}</span>
          <div class="journal-nav-btns">
            <button class="journal-nav-btn" type="button" data-cinema-nav="-1" ${navDisabled}>← ${cinema.prevBtn}</button>
            <button class="journal-nav-btn" type="button" data-cinema-nav="1" ${navDisabled}>${cinema.nextBtn} →</button>
          </div>
        </div>
      </div>
    `;

    if (viewportEl) viewportEl.classList.toggle("is-single", isSingle);
    trackEl.classList.toggle("is-single", isSingle);
    syncCinemaReelControls();
    startReelAnimation();
  }

  // ---------- Character Keynote Spotlight Modal ----------
  function animateTrophyNumbers(container) {
    if (REDUCED_MOTION) return;
    container.querySelectorAll(".sp-trophy-num").forEach((el) => {
      const raw = el.dataset.raw || el.textContent;
      const match = raw.match(/^([+]?)(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const prefix = match[1];
      const target = parseFloat(match[2]);
      const suffix = match[3];
      const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;
      const start = performance.now();
      const dur = 760;
      function step(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      }
      requestAnimationFrame(step);
    });
  }

  function openCharacterSpotlight(idx) {
    playSoftTapSound();
    const list = DATA[state.lang].cover.spotlights;
    const item = list[idx % list.length];
    const nextIdx = (idx + 1) % list.length;

    const stage = document.getElementById("spotlightStage");
    stage.style.setProperty("--sp-accent", item.accent);

    const body = document.getElementById("spotlightBody");
    body.innerHTML = `
      <div class="sp-visual">
        <div class="sp-halo" aria-hidden="true"></div>
        <img class="sp-char" src="${item.charImg}" alt="${item.kicker}">
        <img class="sp-sticker" src="${item.stickerImg}" alt="sticker">
      </div>
      <div class="sp-copy">
        <span class="sp-kicker">${item.kicker}</span>
        <h3 class="sp-headline" id="spHeadline">${item.headline}</h3>
        <p class="sp-quote">${item.quote}</p>
        <div class="sp-trophies">
          ${item.trophies
            .map(
              (t, i) => `
            <div class="sp-trophy" style="--td:${100 + i * 90}ms">
              <span class="sp-trophy-num" data-raw="${t.num}">${t.num}</span>
              <span class="sp-trophy-lbl">${t.label}</span>
            </div>`
            )
            .join("")}
        </div>
        <p class="sp-story">${item.story}</p>
        <div class="sp-actions">
          <button class="sp-btn-primary" type="button" data-spotlight-go="${item.page}">${item.goBtn}</button>
          <button class="sp-btn-next" type="button" data-spotlight="${nextIdx}">${item.nextBtn}</button>
        </div>
      </div>
    `;

    document.getElementById("spotlightModal").hidden = false;
    animateTrophyNumbers(body);
  }

  function openProjectModal(idx) {
    playSoftTapSound();
    const copy = DATA[state.lang];
    const p = copy.create.projects[idx];
    document.getElementById("projectModalBody").innerHTML = `
      <span class="pm-badge">${p.badge} · ${p.period}</span>
      <h3 class="pm-title" id="pmTitle">${p.title}</h3>
      <p class="pm-metric">${p.metric}</p>

      <h4 class="pm-sec-title">${copy.modals.problem}</h4>
      <p class="pm-text">${p.problem}</p>

      <h4 class="pm-sec-title">${copy.modals.solution}</h4>
      <ul class="pm-list">
        ${p.solution.map((s) => `<li>${s}</li>`).join("")}
      </ul>

      <h4 class="pm-sec-title">${copy.modals.result}</h4>
      <p class="pm-text">${p.result}</p>

      <div class="pill-row" style="margin-top:16px">
        ${p.tags.map((t) => `<span class="pill">${t}</span>`).join("")}
      </div>
    `;
    document.getElementById("projectModal").hidden = false;
  }

  function renderResumeSheet() {
    const copy = DATA[state.lang];
    const isZh = state.lang === "zh";
    document.getElementById("resumeSheet").innerHTML = `
      <div class="rs-header">
        <div>
          <h3 class="rs-name">${isZh ? "韩佳浩 · Miles Han" : "Miles Han (Jiahao Han)"}</h3>
          <p class="rs-meta">${isZh ? "南京邮电大学（双一流）· 管理学院 工商管理本科（2024–2028）" : "Nanjing University of Posts & Telecom · Business Administration (2024–2028)"}</p>
          <p class="rs-meta">Email: ${DATA.email}</p>
        </div>
        <img class="rs-avatar" src="assets/avatar.png" alt="avatar">
      </div>

      <div class="rs-sec">
        <h4>${isZh ? "核心项目与竞赛成果" : "KEY PROJECTS & AWARDS"}</h4>
        ${copy.create.projects
          .slice(0, 2)
          .map(
            (p) => `
          <div class="rs-row">
            <div class="rs-row-head"><span>${p.title}</span><span>${p.period}</span></div>
            <div>${p.result}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="rs-sec">
        <h4>${isZh ? "实习与校园实践" : "INTERNSHIP & CAMPUS PRACTICE"}</h4>
        ${copy.work.tabs
          .map(
            (t) => `
          <div class="rs-row">
            <div class="rs-row-head"><span>${t.org} · ${t.role}</span><span>${t.period}</span></div>
            <div>${t.impact.join(" ")}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="rs-sec">
        <h4>${isZh ? "AI 工具栈与资格证书" : "SKILLS & CERTIFICATES"}</h4>
        <div>${copy.learn.books[2].pills.join(" · ")} ｜ ${copy.learn.books[3].pills.join(" · ")}</div>
      </div>

      <p class="rs-privacy">${copy.modals.resumePrivacy}</p>
    `;
  }

  function openResumeModal() {
    playSoftTapSound();
    document.getElementById("resumeModal").hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  // ---------- Event Bindings ----------
  document.addEventListener("click", (e) => {
    const spGoBtn = e.target.closest("[data-spotlight-go]");
    if (spGoBtn) {
      closeModal("spotlightModal");
      goToPage(Number(spGoBtn.dataset.spotlightGo));
      return;
    }

    const spBtn = e.target.closest("[data-spotlight]");
    if (spBtn) {
      openCharacterSpotlight(Number(spBtn.dataset.spotlight));
      return;
    }

    const goBtn = e.target.closest("[data-go-page]");
    if (goBtn) {
      goToPage(Number(goBtn.dataset.goPage));
      return;
    }

    const bookBtn = e.target.closest("[data-book-idx]");
    if (bookBtn) {
      playSoftTapSound();
      state.activeBookIdx = Number(bookBtn.dataset.bookIdx);
      renderBookshelf();
      return;
    }

    const tabBtn = e.target.closest("[data-tab-idx]");
    if (tabBtn) {
      playSoftTapSound();
      state.activeTabIdx = Number(tabBtn.dataset.tabIdx);
      renderDossier();
      return;
    }

    const projBtn = e.target.closest("[data-project-idx]");
    if (projBtn) {
      openProjectModal(Number(projBtn.dataset.projectIdx));
      return;
    }

    const passionTabBtn = e.target.closest("[data-passion-tab]");
    if (passionTabBtn) {
      const nextTab = passionTabBtn.dataset.passionTab;
      if (nextTab && nextTab !== state.activePassionTab) {
        playSoftTapSound();
        state.activePassionTab = nextTab;
        syncPassionTabUI();
      }
      return;
    }

    const cinemaFilterBtn = e.target.closest("[data-cinema-filter]");
    if (cinemaFilterBtn) {
      const nextFilter = cinemaFilterBtn.dataset.cinemaFilter;
      if (nextFilter && nextFilter !== state.activeCinemaFilter) {
        playSoftTapSound();
        state.activeCinemaFilter = nextFilter;
        renderCinemaShelf();
      }
      return;
    }

    const cinemaStubBtn = e.target.closest("[data-cinema-id]");
    if (cinemaStubBtn) {
      const nextId = cinemaStubBtn.dataset.cinemaId;
      if (nextId) {
        playSoftTapSound();
        state.activeCinemaId = nextId;
        renderCinemaShelf();
      }
      return;
    }

    const cinemaNavBtn = e.target.closest("[data-cinema-nav]");
    if (cinemaNavBtn && !cinemaNavBtn.disabled) {
      const delta = Number(cinemaNavBtn.dataset.cinemaNav);
      const cinema = DATA[state.lang].passion && DATA[state.lang].passion.cinema;
      const filtered = getFilteredCinemaItems(cinema);
      if (filtered.length > 1) {
        const curIdx = Math.max(0, filtered.findIndex((it) => it.id === state.activeCinemaId));
        const nextIdx = (curIdx + delta + filtered.length) % filtered.length;
        state.activeCinemaId = filtered[nextIdx].id;
        playSoftTapSound();
        renderCinemaShelf();
      }
      return;
    }

    const vinylRetractBtn = e.target.closest("[data-vinyl-retract]");
    if (vinylRetractBtn) {
      playVinylRetractSound();
      state.activeVinylIdx = null;
      state.hoverVinylIdx = null;
      state.retractedVinylIdx = null;
      syncVinylUI();
      return;
    }

    const vinylBtn = e.target.closest("[data-vinyl-idx]");
    if (vinylBtn) {
      const idx = Number(vinylBtn.dataset.vinylIdx);
      if (state.activeVinylIdx === idx) {
        playVinylRetractSound();
        state.activeVinylIdx = null;
        state.hoverVinylIdx = null;
        state.retractedVinylIdx = idx;
      } else {
        playVinylClickSound();
        state.activeVinylIdx = idx;
        state.retractedVinylIdx = null;
      }
      syncVinylUI();
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      playSoftTapSound();
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) {
      e.target.hidden = true;
    }
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => goToPage(0));

  document.getElementById("langBtn").addEventListener("click", () => {
    playSoftTapSound();
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderAll();
  });

  document.getElementById("soundBtn").addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    if (state.soundEnabled) playSoftTapSound();
    renderAll();
  });

  document.getElementById("topResumeBtn").addEventListener("click", openResumeModal);
  document.getElementById("backResumeBtn").addEventListener("click", openResumeModal);
  document.getElementById("printResumeBtn").addEventListener("click", () => window.print());

  const reelToggle = document.getElementById("cinemaReelToggle");
  if (reelToggle) {
    reelToggle.addEventListener("click", () => {
      if (reelToggle.disabled) return;
      playSoftTapSound();
      state.cinemaReelPlaying = !state.cinemaReelPlaying;
      syncCinemaReelControls();
    });
  }

  const reelViewport = document.getElementById("cinemaReelViewport");
  if (reelViewport) {
    reelViewport.addEventListener("pointerenter", () => { reelHovering = true; });
    reelViewport.addEventListener("pointerleave", () => { reelHovering = false; reelLastTs = 0; });
  }

  window.addEventListener("resize", () => {
    if (state.activePassionTab === "cinema") startReelAnimation();
  });

  document.getElementById("copyEmailBtn").addEventListener("click", async () => {
    playSoftTapSound();
    try {
      await navigator.clipboard.writeText(DATA.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = DATA.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(DATA[state.lang].back.copied);
  });

  const passionTabsWrap = document.getElementById("passionBookmarkTabs");
  if (passionTabsWrap) {
    passionTabsWrap.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      e.stopPropagation();
      const order = ["vinyl", "cinema"];
      const curIdx = order.indexOf(state.activePassionTab);
      let nextTab = state.activePassionTab;
      if (e.key === "Home") nextTab = order[0];
      else if (e.key === "End") nextTab = order[order.length - 1];
      else nextTab = order[(curIdx + (e.key === "ArrowRight" ? 1 : -1) + order.length) % order.length];
      if (nextTab !== state.activePassionTab) {
        playSoftTapSound();
        state.activePassionTab = nextTab;
        syncPassionTabUI();
      }
      const nextBtn = passionTabsWrap.querySelector(`[data-passion-tab="${nextTab}"]`);
      if (nextBtn) nextBtn.focus();
    });
  }

  document.addEventListener("keydown", (e) => {
    const modalOpen =
      !document.getElementById("spotlightModal").hidden ||
      !document.getElementById("projectModal").hidden ||
      !document.getElementById("resumeModal").hidden;
    if (e.key === "Escape") {
      if (modalOpen) {
        closeModal("spotlightModal");
        closeModal("projectModal");
        closeModal("resumeModal");
      } else if (state.activeVinylIdx !== null) {
        playVinylRetractSound();
        state.activeVinylIdx = null;
        state.hoverVinylIdx = null;
        state.retractedVinylIdx = null;
        syncVinylUI();
      }
      return;
    }
    if (modalOpen) return;
    if (e.target && e.target.closest("#passionBookmarkTabs, #cinemaFilters")) return;
    if (e.key === "ArrowRight") goToPage(state.page + 1);
    if (e.key === "ArrowLeft") goToPage(state.page - 1);
  });

  // One wheel tick = instant jump to the next/previous page (desktop only)
  (function setupPageWheel() {
    if (!window.matchMedia("(min-width: 901px)").matches) return;
    let lockUntil = 0;
    const nestedCanScroll = (startEl, deltaY) => {
      const down = deltaY > 0;
      let el = startEl;
      while (el && el.nodeType === 1 && el !== document.body && el !== document.documentElement) {
        const cs = getComputedStyle(el);
        const oy = cs.overflowY;
        if (oy === "auto" || oy === "scroll" || oy === "overlay") {
          if (down && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
          if (!down && el.scrollTop > 1) return true;
        }
        el = el.parentElement;
      }
      return false;
    };
    window.addEventListener("wheel", (e) => {
      const modalOpen =
        !document.getElementById("spotlightModal").hidden ||
        !document.getElementById("projectModal").hidden ||
        !document.getElementById("resumeModal").hidden;
      if (modalOpen) return;
      if (REDUCED_MOTION) return;
      if (Math.abs(e.deltaY) < 4) return;
      if (nestedCanScroll(e.target, e.deltaY)) return;
      const now = performance.now();
      if (now < lockUntil) return;
      e.preventDefault();
      lockUntil = now + 700;
      goToPage(state.page + (e.deltaY > 0 ? 1 : -1), false);
    }, { passive: false });
  })();

  // ---------- Pure Minimal Stroke-by-Stroke Handwritten Opening ----------
  function runCinematicIntro() {
    const intro = document.getElementById("cinematicIntro");
    const skipBtn = document.getElementById("introSkipBtn");
    const maskGroup = document.getElementById("hwMaskGroup");
    if (!intro) return;

    if (REDUCED_MOTION) {
      intro.classList.add("is-done");
      document.body.classList.remove("intro-active");
      return;
    }

    document.body.classList.add("intro-active");
    requestAnimationFrame(() => {
      intro.classList.add("is-poster-in");
    });
    let rafId = null;
    let finished = false;
    let autoCloseTimer = null;

    const SVG_NS = "http://www.w3.org/2000/svg";
    const strokeSchedule = [];
    const hwData = window.HW_STROKES;
    // Medium-paced natural human writing windows (ms):
    // 0: 你好， | 1: 很高兴认识你 | 2: 韩佳浩. | 3: Miles Han ☆
    const lineWindows = [
      { start: 220, end: 1320 },
      { start: 1560, end: 3760 },
      { start: 4000, end: 5260 },
      { start: 5420, end: 6680 }
    ];

    if (hwData && Array.isArray(hwData.strokes) && maskGroup) {
      maskGroup.innerHTML = "";
      const byLine = [[], [], [], []];
      hwData.strokes.forEach((st) => {
        const g = Math.min(3, Math.max(0, st.g || 0));
        byLine[g].push(st);
      });

      byLine.forEach((lineStrokes, gIdx) => {
        const win = lineWindows[gIdx];
        const totalWeight = lineStrokes.reduce((acc, s) => acc + Math.max(s.l, 14), 0) || 1;
        const winDur = win.end - win.start;
        let cursor = win.start;

        lineStrokes.forEach((st) => {
          const pathEl = document.createElementNS(SVG_NS, "path");
          pathEl.setAttribute("d", st.d);
          maskGroup.appendChild(pathEl);

          const len = Math.max(pathEl.getTotalLength ? pathEl.getTotalLength() : st.l, 2);
          pathEl.style.strokeDasharray = `${len + 2} ${len + 4}`;
          pathEl.style.strokeDashoffset = `${len + 2}`;

          const w = Math.max(st.l, 14);
          const dur = (w / totalWeight) * winDur;
          strokeSchedule.push({
            el: pathEl,
            len,
            t0: cursor,
            t1: cursor + dur,
            done: false
          });
          cursor += dur;
        });
      });
    }

    const startTime = performance.now();
    const writeEndMs = 6720;

    function finishIntro() {
      if (finished) return;
      finished = true;
      clearTimeout(autoCloseTimer);
      cancelAnimationFrame(rafId);
      intro.classList.add("is-opening");
      document.body.classList.remove("intro-active");
      setTimeout(() => {
        intro.classList.add("is-done");
      }, 960);
    }

    function tick(now) {
      if (finished) return;
      const elapsed = now - startTime;

      for (let i = 0; i < strokeSchedule.length; i++) {
        const s = strokeSchedule[i];
        if (elapsed >= s.t1) {
          if (!s.done) {
            s.el.style.strokeDashoffset = "0";
            s.done = true;
          }
        } else if (elapsed > s.t0) {
          const p = (elapsed - s.t0) / Math.max(s.t1 - s.t0, 1);
          const drawn = s.len * p;
          s.el.style.strokeDashoffset = `${Math.max(0, s.len + 2 - drawn)}`;
        }
      }

      if (elapsed >= writeEndMs) {
        autoCloseTimer = setTimeout(finishIntro, 680);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        playSoftTapSound();
        finishIntro();
      }, { once: true });
    }

    rafId = requestAnimationFrame(tick);
  }

  // Initial render + Cinematic Intro + Apple-style vertical scroll storytelling & cover parallax
  renderAll();
  prepareReveals();
  setupScrollStory();
  setupCoverParallax();

  const urlParams = new URLSearchParams(window.location.search);
  const directPage = urlParams.get("page");
  if (directPage !== null && !Number.isNaN(Number(directPage))) {
    const intro = document.getElementById("cinematicIntro");
    if (intro) intro.classList.add("is-done");
    document.body.classList.remove("intro-active");
    const targetIdx = Math.max(0, Math.min(TOTAL_PAGES - 1, Number(directPage)));
    const pages = document.querySelectorAll(".book-page");
    if (pages[targetIdx]) {
      pages[targetIdx].classList.add("is-inview", "is-revealed");
      state.page = targetIdx;
      updateChromeState();
      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      pages[targetIdx].scrollIntoView({ behavior: "auto", block: isMobile ? "start" : "center" });
    }
  } else {
    runCinematicIntro();
  }
})();
