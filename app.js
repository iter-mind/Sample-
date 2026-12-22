/* ==========================================================================
   app.js — Hash Router, 5-Tab Homepage, Topic Pages, Demo Stage & Auto-Scroll
   ========================================================================== */

(function () {
  const TOPICS = window.ATLAS_TOPICS;
  const DEMOS = window.ATLAS_DEMOS;
  const RENDERERS = window.ATLAS_RENDERERS || {};
  const appEl = document.getElementById("app");
  const miniNav = document.getElementById("shell-mini-nav");
  const toastEl = document.getElementById("toast");

  let activeCleanup = null;
  let activeScroller = null;
  let autoRaf = 0;
  let autoDir = 1;
  let autoRunning = false;
  let toastTimer = null;

  /* ---------- Helpers ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(label || "Copied to clipboard!")).catch(() => fallbackCopy(txt, label));
    } else {
      fallbackCopy(txt, label);
    }
  }
  function fallbackCopy(txt, label) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(label || "Copied!"); } catch (e) { showToast("Select & copy manually"); }
    document.body.removeChild(ta);
  }

  function stopAutoScroll() {
    autoRunning = false;
    if (autoRaf) cancelAnimationFrame(autoRaf);
    autoRaf = 0;
    const btn = document.getElementById("btn-autoscroll");
    if (btn) { btn.classList.remove("playing"); btn.textContent = "▶ Auto-Scroll"; }
  }

  function toggleAutoScroll() {
    if (!activeScroller) return;
    if (autoRunning) {
      stopAutoScroll();
      return;
    }
    autoRunning = true;
    const btn = document.getElementById("btn-autoscroll");
    if (btn) { btn.classList.add("playing"); btn.textContent = "⏸ Pause"; }
    function step() {
      if (!autoRunning || !activeScroller) return;
      const max = Math.max(1, activeScroller.scrollHeight - activeScroller.clientHeight);
      const speed = Math.max(1.2, max / 420);
      let next = activeScroller.scrollTop + autoDir * speed;
      if (next >= max) { next = max; autoDir = -1; }
      else if (next <= 0) { next = 0; autoDir = 1; }
      activeScroller.scrollTop = next;
      autoRaf = requestAnimationFrame(step);
    }
    autoRaf = requestAnimationFrame(step);
  }

  function cleanupStage() {
    stopAutoScroll();
    activeScroller = null;
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (err) { console.warn("Cleanup error:", err); }
    }
    activeCleanup = null;
  }

  function bindSpotlight(scopeEl) {
    const cards = Array.from(scopeEl.querySelectorAll(".spot-card"));
    if (!cards.length) return;
    scopeEl.addEventListener("pointermove", (e) => {
      cards.forEach(c => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  function setAccent(color) {
    document.documentElement.style.setProperty("--accent", color || "#22d3ee");
  }

  function renderMiniNav(activeTopicId) {
    miniNav.innerHTML = TOPICS.map(t =>
      '<a href="#/topic/' + t.id + '" class="mini-nav-link ' + (t.id === activeTopicId ? "active" : "") + '">' + esc(t.short) + '</a>'
    ).join("");
  }

  /* ---------- Sliding Tab Pill ---------- */
  function initSlidingTabBar(barEl) {
    const pill = barEl.querySelector(".main-tab-pill");
    const btns = Array.from(barEl.querySelectorAll(".main-tab-btn"));
    if (!pill || !btns.length) return;
    function move(btn) {
      if (!btn) return;
      pill.style.width = btn.offsetWidth + "px";
      pill.style.transform = "translateX(" + (btn.offsetLeft - 6) + "px)";
      pill.style.opacity = "1";
    }
    const active = barEl.querySelector(".main-tab-btn.active") || btns[0];
    requestAnimationFrame(() => move(active));
    btns.forEach(b => {
      b.addEventListener("mouseenter", () => move(b));
      b.addEventListener("focus", () => move(b));
    });
    barEl.addEventListener("mouseleave", () => move(barEl.querySelector(".main-tab-btn.active") || btns[0]));
  }

  /* ---------- VIEW 1: HOMEPAGE (5 MAIN TABS) ---------- */
  function renderHome() {
    setAccent("#22d3ee");
    renderMiniNav(null);
    const tabsHtml = TOPICS.map((t, i) => {
      const cnt = DEMOS.filter(d => d.topic === t.id).length;
      return '<button class="main-tab-btn ' + (i === 0 ? "active" : "") + '" data-goto="' + t.id + '">' +
        '<span>' + t.icon + '</span>' +
        '<span>' + esc(t.short) + '</span>' +
        '<span class="tab-count">' + cnt + '</span>' +
      '</button>';
    }).join("");

    const cardsHtml = TOPICS.map((t, i) => {
      const tDemos = DEMOS.filter(d => d.topic === t.id);
      const previews = tDemos.slice(0, 3).map(d => '<span class="chip">' + esc(d.badge) + '</span>').join("");
      return '<article class="spot-card" data-goto="' + t.id + '" style="--card-glow:' + t.accent + '88;--card-accent:' + t.accent + ';">' +
        '<div class="spot-card-inner">' +
          '<div class="topic-card-top">' +
            '<div class="topic-icon">' + t.icon + '</div>' +
            '<span class="topic-num">0' + (i + 1) + ' • ' + tDemos.length + ' DEMOS</span>' +
          '</div>' +
          '<div>' +
            '<h3>' + esc(t.title) + '</h3>' +
            '<p style="margin-top:6px;">' + esc(t.tagline) + '</p>' +
          '</div>' +
          '<div class="topic-preview-list">' + previews + '<span class="chip">+' + Math.max(0, tDemos.length - 3) + ' more</span></div>' +
          '<span class="card-cta">Explore keywords →</span>' +
        '</div>' +
      '</article>';
    }).join("");

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<section class="home-hero">' +
          '<span class="eyebrow">● LIVE UI &amp; MOTION LAB</span>' +
          '<h1>Every design keyword,<br/>running live.</h1>' +
          '<p>Pick any of the <strong>5 main keyword tabs</strong> below to browse every term inside that topic, then click a keyword to launch its full interactive sample—ready to copy and host directly on GitHub Pages.</p>' +
        '</section>' +
        '<div class="main-tabs-shell">' +
          '<div class="main-tabs" id="home-5-tabs" role="tablist" aria-label="Main keyword categories">' +
            '<div class="main-tab-pill" style="opacity:0;"></div>' +
            tabsHtml +
          '</div>' +
        '</div>' +
        '<section class="topic-overview-grid" id="home-topic-grid">' + cardsHtml + '</section>' +
        '<section class="home-stats-row">' +
          '<div class="stat-tile"><strong>05</strong><span>Main Keyword Tabs</span></div>' +
          '<div class="stat-tile"><strong>35</strong><span>Working Live Samples</span></div>' +
          '<div class="stat-tile"><strong>60fps</strong><span>Pure CSS / Canvas / SVG</span></div>' +
          '<div class="stat-tile"><strong>0 deps</strong><span>GitHub Pages Ready</span></div>' +
        '</section>' +
      '</div>';

    const bar = document.getElementById("home-5-tabs");
    initSlidingTabBar(bar);
    bindSpotlight(document.getElementById("home-topic-grid"));
    appEl.querySelectorAll("[data-goto]").forEach(el => {
      el.onclick = () => { location.hash = "#/topic/" + el.dataset.goto; };
    });
  }

  /* ---------- VIEW 2: TOPIC PAGE (ALL KEYWORDS IN TOPIC) ---------- */
  function renderTopic(topicId) {
    const topic = TOPICS.find(t => t.id === topicId) || TOPICS[0];
    setAccent(topic.accent);
    renderMiniNav(topic.id);
    const list = DEMOS.filter(d => d.topic === topic.id);

    const switcherHtml = TOPICS.map(t =>
      '<button class="main-tab-btn ' + (t.id === topic.id ? "active" : "") + '" data-topic="' + t.id + '">' +
        '<span>' + t.icon + '</span><span>' + esc(t.short) + '</span>' +
      '</button>'
    ).join("");

    const gridHtml = list.map((d, i) =>
      '<article class="spot-card" data-demo="' + d.slug + '" style="--card-glow:' + topic.accent + '88;--card-accent:' + topic.accent + ';">' +
        '<div class="spot-card-inner">' +
          '<div class="kw-card-meta">' +
            '<span class="kw-badge">' + esc(d.badge) + (d.isScrollDemo ? " • SCROLL" : "") + '</span>' +
            '<span class="kw-idx">#' + String(i + 1).padStart(2, "0") + '</span>' +
          '</div>' +
          '<div>' +
            '<h3>' + esc(d.title) + '</h3>' +
            '<div class="kw-theme" style="margin-top:6px;">Sample: ' + esc(d.sampleTheme) + '</div>' +
            '<p style="margin-top:8px;">' + esc(d.summary) + '</p>' +
          '</div>' +
          '<div class="kw-prompt-snippet">' + esc(d.prompt) + '</div>' +
          '<span class="card-cta">Open live sample →</span>' +
        '</div>' +
      '</article>'
    ).join("");

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<button class="back-btn" id="btn-home">← All 5 Main Tabs</button>' +
        '<div class="main-tabs-shell" style="justify-content:flex-start;margin-bottom:22px;">' +
          '<div class="main-tabs" id="topic-tab-bar"><div class="main-tab-pill" style="opacity:0;"></div>' + switcherHtml + '</div>' +
        '</div>' +
        '<header class="topic-header">' +
          '<div>' +
            '<span class="eyebrow" style="color:' + topic.accent + ';border-color:' + topic.accent + '55;">' + topic.icon + ' TOPIC • ' + list.length + ' KEYWORDS</span>' +
            '<h1>' + esc(topic.title) + '</h1>' +
            '<p>' + esc(topic.description) + '</p>' +
          '</div>' +
        '</header>' +
        '<section class="keyword-grid" id="kw-grid">' + gridHtml + '</section>' +
      '</div>';

    document.getElementById("btn-home").onclick = () => { location.hash = "#/"; };
    initSlidingTabBar(document.getElementById("topic-tab-bar"));
    bindSpotlight(document.getElementById("kw-grid"));
    appEl.querySelectorAll("[data-topic]").forEach(el => { el.onclick = () => { location.hash = "#/topic/" + el.dataset.topic; }; });
    appEl.querySelectorAll("[data-demo]").forEach(el => { el.onclick = () => { location.hash = "#/demo/" + el.dataset.demo; }; });
  }

  /* ---------- VIEW 3: LIVE DEMO PAGE ---------- */
  function renderDemo(slug) {
    const idx = DEMOS.findIndex(d => d.slug === slug);
    const demo = idx >= 0 ? DEMOS[idx] : DEMOS[0];
    const topic = TOPICS.find(t => t.id === demo.topic) || TOPICS[0];
    const prev = DEMOS[(idx - 1 + DEMOS.length) % DEMOS.length];
    const next = DEMOS[(idx + 1) % DEMOS.length];

    setAccent(topic.accent);
    renderMiniNav(topic.id);

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<div class="demo-topbar">' +
          '<div class="demo-topbar-left">' +
            '<button class="back-btn" id="btn-back-topic" style="margin:0;">← ' + esc(topic.short) + '</button>' +
            '<button class="back-btn" id="btn-back-home" style="margin:0;">⌂ Home</button>' +
          '</div>' +
          '<div class="demo-topbar-right">' +
            '<span class="kw-badge" style="color:' + topic.accent + ';border-color:' + topic.accent + '55;">' + esc(demo.badge) + '</span>' +
            '<span class="kw-idx">Demo ' + (idx + 1) + ' / ' + DEMOS.length + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="demo-title-block">' +
          '<h1>' + esc(demo.title) + '</h1>' +
          '<p><strong>Showcase theme:</strong> ' + esc(demo.sampleTheme) + ' — ' + esc(demo.summary) + '</p>' +
        '</div>' +
        '<div class="prompt-bar">' +
          '<div>' +
            '<span class="prompt-bar-label">Keyword / Prompt to trigger this effect</span>' +
            '<code>' + esc(demo.prompt) + '</code>' +
          '</div>' +
          '<button class="copy-btn" id="btn-copy-prompt">Copy Keyword</button>' +
        '</div>' +
        '<section class="stage-frame" id="stage-frame">' +
          '<div class="stage-chrome">' +
            '<div class="chrome-dots"><span></span><span></span><span></span></div>' +
            '<div class="chrome-url">atlas.local / ' + esc(topic.id) + ' / ' + esc(demo.slug) + '</div>' +
            '<div class="chrome-tools">' +
              (demo.isScrollDemo ? '<button class="chrome-btn" id="btn-autoscroll">▶ Auto-Scroll</button>' : '') +
              '<button class="chrome-btn" id="btn-reset-demo" title="Reload demo">↻ Reset</button>' +
              '<button class="chrome-btn" id="btn-fullscreen" title="Toggle fullscreen">⤢ Expand</button>' +
            '</div>' +
          '</div>' +
          '<div class="stage-body" id="stage-body"></div>' +
        '</section>' +
        '<section class="anatomy-grid">' +
          demo.anatomy.map((tip, n) =>
            '<div class="anatomy-item"><strong>HOW IT WORKS • 0' + (n + 1) + '</strong>' + esc(tip) + '</div>'
          ).join("") +
        '</section>' +
        '<nav class="demo-pager">' +
          '<button class="pager-btn" id="btn-prev"><small>← PREVIOUS</small>' + esc(prev.title) + '</button>' +
          '<button class="pager-btn next" id="btn-next"><small>NEXT →</small>' + esc(next.title) + '</button>' +
        '</nav>' +
      '</div>';

    document.getElementById("btn-back-topic").onclick = () => { location.hash = "#/topic/" + topic.id; };
    document.getElementById("btn-back-home").onclick = () => { location.hash = "#/"; };
    document.getElementById("btn-copy-prompt").onclick = () => copyText(demo.prompt, "Copied prompt!");
    document.getElementById("btn-prev").onclick = () => { location.hash = "#/demo/" + prev.slug; };
    document.getElementById("btn-next").onclick = () => { location.hash = "#/demo/" + next.slug; };

    const stageFrame = document.getElementById("stage-frame");
    const fsBtn = document.getElementById("btn-fullscreen");
    fsBtn.onclick = () => {
      const on = stageFrame.classList.toggle("is-fullscreen");
      fsBtn.textContent = on ? "✕ Close" : "⤢ Expand";
      window.dispatchEvent(new Event("resize"));
    };

    const autoBtn = document.getElementById("btn-autoscroll");
    if (autoBtn) autoBtn.onclick = toggleAutoScroll;

    const stageBody = document.getElementById("stage-body");
    function mountDemo() {
      cleanupStage();
      stageBody.innerHTML = "";
      const fn = RENDERERS[demo.slug];
      if (typeof fn === "function") {
        activeCleanup = fn(stageBody, {
          registerScroller: function (el) {
            activeScroller = el;
            // Manual wheel/touch cancels autoscroll gracefully
            el.addEventListener("wheel", stopAutoScroll, { passive: true });
            el.addEventListener("touchstart", stopAutoScroll, { passive: true });
          }
        }) || null;
      } else {
        stageBody.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:#94a3b8;">Demo renderer missing for ' + esc(demo.slug) + '</div>';
      }
    }
    document.getElementById("btn-reset-demo").onclick = () => { mountDemo(); showToast("Demo reset"); };
    mountDemo();
  }

  /* ---------- ROUTER ---------- */
  function route() {
    cleanupStage();
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    window.scrollTo(0, 0);

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "topic" && parts[1]) {
      renderTopic(parts[1]);
    } else if (parts[0] === "demo" && parts[1]) {
      renderDemo(parts[1]);
    } else {
      renderHome();
    }
  }

  window.addEventListener("hashchange", route);

  /* Global buttons & shortcuts */
  document.getElementById("btn-random-demo").onclick = () => {
    const pick = DEMOS[Math.floor(Math.random() * DEMOS.length)];
    location.hash = "#/demo/" + pick.slug;
  };

  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const fs = document.querySelector(".stage-frame.is-fullscreen");
    if (e.key === "Escape" && fs) {
      fs.classList.remove("is-fullscreen");
      const btn = document.getElementById("btn-fullscreen");
      if (btn) btn.textContent = "⤢ Expand";
      window.dispatchEvent(new Event("resize"));
      return;
    }
    if (location.hash.startsWith("#/demo/")) {
      if (e.key === "ArrowRight") { const b = document.getElementById("btn-next"); if (b) b.click(); }
      if (e.key === "ArrowLeft") { const b = document.getElementById("btn-prev"); if (b) b.click(); }
    }
  });

  route();
})();
