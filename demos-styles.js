/* ==========================================================================
   demos-styles.js — 8 Live Visual Styles & Surfaces Samples
   ========================================================================== */

window.ATLAS_RENDERERS = window.ATLAS_RENDERERS || {};

/* --------------------------------------------------------------------------
   10. Bento grid layout — Creator Workstation Hub
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["bento-grid-layout"] = function (container) {
  let light = false;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;padding:22px;display:flex;align-items:center;justify-content:center;transition:background 0.3s,color 0.3s;";
  container.appendChild(wrap);

  function render() {
    const bg = light ? "#f3f4f6" : "#07090e";
    const card = light ? "#ffffff" : "#111520";
    const bdr = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.09)";
    const ink = light ? "#09090b" : "#f8fafc";
    const sub = light ? "#52525b" : "#94a3b8";
    wrap.style.background = bg;
    wrap.style.color = ink;

    const bars = [38, 62, 48, 86, 70, 94, 58, 76, 82, 64, 91, 74];
    wrap.innerHTML =
      '<div style="width:min(920px,100%);display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:104px;gap:12px;">' +
        '<div style="grid-column:span 2;grid-row:span 2;background:linear-gradient(145deg,#0ea5e9,#6366f1);border-radius:20px;padding:22px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;opacity:0.85;">SYSTEM THROUGHPUT</span>' +
          '<div><div style="font-size:clamp(2.2rem,4vw,3.4rem);font-weight:900;letter-spacing:-0.04em;font-variant-numeric:tabular-nums;">98.4%</div><p style="font-size:0.82rem;opacity:0.88;">Zero dropped frames across 14 edge regions.</p></div>' +
        '</div>' +
        '<div style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-size:0.72rem;color:' + sub + ';font-weight:700;">LOCAL TIME</span>' +
          '<strong data-role="bento-clk" style="font-family:var(--font-mono);font-size:1.35rem;font-variant-numeric:tabular-nums;">--:--</strong>' +
        '</div>' +
        '<button data-role="bento-theme" style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:16px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;color:' + ink + ';">' +
          '<span style="font-size:1.25rem;">' + (light ? "☀️" : "🌙") + '</span>' +
          '<strong style="font-size:0.82rem;">' + (light ? "Light Grid" : "Dark Grid") + '</strong>' +
        '</button>' +
        '<div style="grid-column:span 2;background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.72rem;color:' + sub + ';font-weight:700;"><span>WEEKLY SESSIONS</span><span style="color:#10b981;">+24%</span></div>' +
          '<div style="display:flex;align-items:flex-end;gap:6px;height:46px;">' +
            bars.map(h => '<div style="flex:1;height:' + h + '%;border-radius:5px;background:linear-gradient(180deg,#22d3ee,#6366f1);"></div>').join("") +
          '</div>' +
        '</div>' +
        '<div style="grid-column:span 2;background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;">' +
          '<div><span style="font-size:0.7rem;color:' + sub + ';font-family:var(--font-mono);">DEPLOY STATUS</span><div style="font-size:1rem;font-weight:800;margin-top:3px;">● All Systems Green</div></div>' +
          '<span style="padding:6px 12px;border-radius:999px;background:rgba(16,185,129,0.16);color:#10b981;font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">99.99%</span>' +
        '</div>' +
        '<div style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-size:0.7rem;color:' + sub + ';font-weight:700;">LATENCY</span>' +
          '<strong style="font-family:var(--font-mono);font-size:1.3rem;color:#22d3ee;">18<small style="font-size:0.72rem;color:' + sub + ';">ms</small></strong>' +
        '</div>' +
        '<div style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-size:0.7rem;color:' + sub + ';font-weight:700;">QUEUE</span>' +
          '<strong style="font-family:var(--font-mono);font-size:1.3rem;color:#fbbf24;">04</strong>' +
        '</div>' +
      '</div>';

    wrap.querySelector('[data-role="bento-theme"]').onclick = () => { light = !light; render(); };
    tick();
  }
  function tick() {
    const el = wrap.querySelector('[data-role="bento-clk"]');
    if (el) el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
  render();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
};

/* --------------------------------------------------------------------------
   11. Linear-style / Vercel-style dark UI — Issue Workspace
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["linear-vercel-dark-ui"] = function (container) {
  const issues = [
    { id: "ENG-402", title: "Ship GPU-accelerated scroll scrub engine", status: "In Progress", tag: "Motion", pri: "High", col: "#fbbf24" },
    { id: "ENG-398", title: "Tighten hairline border contrast on OLED", status: "Done", tag: "Design", pri: "Med", col: "#34d399" },
    { id: "ENG-409", title: "Fix Safari backdrop-filter clipping bug", status: "Todo", tag: "Bug", pri: "High", col: "#94a3b8" },
    { id: "ENG-412", title: "Add Cmd+K quick palette shortcuts", status: "In Progress", tag: "UX", pri: "Low", col: "#fbbf24" },
    { id: "ENG-415", title: "Benchmark tabular-nums table render", status: "Done", tag: "Perf", pri: "Med", col: "#34d399" }
  ];
  let filter = "All";
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#050507;padding:24px;display:flex;align-items:center;justify-content:center;";
  container.appendChild(wrap);

  function render() {
    const shown = filter === "All" ? issues : issues.filter(i => i.status === filter);
    wrap.innerHTML =
      '<div style="width:min(820px,100%);border-radius:14px;border:1px solid rgba(255,255,255,0.09);background:#0a0a0e;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,0.75);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.07);flex-wrap:wrap;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:0.86rem;font-weight:700;color:#f4f4f5;">Active Sprint</span>' +
            '<span style="font-family:var(--font-mono);font-size:0.68rem;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,0.06);color:#a1a1aa;">CYCLE 24</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;align-items:center;">' +
            ["All", "Todo", "In Progress", "Done"].map(f =>
              '<button data-flt="' + f + '" style="font-size:0.72rem;font-weight:600;padding:4px 10px;border-radius:6px;border:1px solid ' + (filter === f ? "rgba(255,255,255,0.22)" : "transparent") + ';background:' + (filter === f ? "rgba(255,255,255,0.1)" : "transparent") + ';color:' + (filter === f ? "#fff" : "#71717a") + ';cursor:pointer;">' + f + '</button>'
            ).join("") +
            '<kbd style="margin-left:6px;font-family:var(--font-mono);font-size:0.66rem;padding:3px 6px;border-radius:5px;border:1px solid rgba(255,255,255,0.12);color:#71717a;">⌘K</kbd>' +
          '</div>' +
        '</div>' +
        '<div>' +
          shown.map(it =>
            '<div data-toggle="' + it.id + '" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,0.05);cursor:pointer;transition:background 0.14s;" onmouseover="this.style.background=\'rgba(255,255,255,0.03)\'" onmouseout="this.style.background=\'transparent\'">' +
              '<div style="display:flex;align-items:center;gap:12px;min-width:0;">' +
                '<span style="width:9px;height:9px;border-radius:50%;border:2px solid ' + it.col + ';background:' + (it.status === "Done" ? it.col : "transparent") + ';flex-shrink:0;"></span>' +
                '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#71717a;flex-shrink:0;">' + it.id + '</span>' +
                '<span style="font-size:0.84rem;color:' + (it.status === "Done" ? "#71717a;text-decoration:line-through;" : "#e4e4e7;") + 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + it.title + '</span>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
                '<span style="font-family:var(--font-mono);font-size:0.66rem;padding:2px 7px;border-radius:999px;border:1px solid rgba(255,255,255,0.1);color:#a1a1aa;">' + it.tag + '</span>' +
                '<span style="font-size:0.72rem;color:' + (it.pri === "High" ? "#fb7185" : "#71717a") + ';">' + it.pri + '</span>' +
              '</div>' +
            '</div>'
          ).join("") +
        '</div>' +
        '<div style="padding:10px 16px;font-family:var(--font-mono);font-size:0.68rem;color:#52525b;display:flex;justify-content:space-between;">' +
          '<span>Click any row to toggle Done</span><span>' + shown.length + ' issues • #050507 obsidian</span>' +
        '</div>' +
      '</div>';

    wrap.querySelectorAll("[data-flt]").forEach(b => b.onclick = () => { filter = b.dataset.flt; render(); });
    wrap.querySelectorAll("[data-toggle]").forEach(row => row.onclick = () => {
      const target = issues.find(x => x.id === row.dataset.toggle);
      if (target) {
        target.status = target.status === "Done" ? "In Progress" : "Done";
        target.col = target.status === "Done" ? "#34d399" : "#fbbf24";
        render();
      }
    });
  }
  render();
};

/* --------------------------------------------------------------------------
   12. Glassmorphism — Frosted Titanium Cards + Live Blur/Tint Sliders
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["glassmorphism-frosted-glass-ui"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;background:#0c0a20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;";
  wrap.innerHTML =
    '<div style="position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#ec4899,#7c3aed);top:-40px;left:10%;filter:blur(8px);animation:floatSlow 6s ease-in-out infinite;"></div>' +
    '<div style="position:absolute;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,#06b6d4,#3b82f6);bottom:-50px;right:12%;filter:blur(6px);animation:floatSlow 7.5s ease-in-out infinite reverse;"></div>' +
    '<div style="position:absolute;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#fbbf24,#f97316);top:36%;left:46%;filter:blur(2px);"></div>' +
    '<div style="position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;width:min(780px,100%);">' +
      '<div data-glass style="border-radius:22px;padding:22px;border:1px solid rgba(255,255,255,0.28);box-shadow:0 24px 60px rgba(0,0,0,0.38);display:flex;flex-direction:column;justify-content:space-between;min-height:190px;">' +
        '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.72rem;opacity:0.9;"><span>PLATINUM PASS</span><span>NFC ●</span></div>' +
        '<div style="font-family:var(--font-mono);font-size:1.15rem;letter-spacing:0.14em;margin:18px 0;">4532 •••• •••• 8891</div>' +
        '<div style="display:flex;justify-content:space-between;font-size:0.78rem;"><span>A. MEHTA</span><span>09 / 29</span></div>' +
      '</div>' +
      '<div data-glass style="border-radius:22px;padding:22px;border:1px solid rgba(255,255,255,0.28);box-shadow:0 24px 60px rgba(0,0,0,0.38);display:flex;flex-direction:column;justify-content:space-between;min-height:190px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:0.78rem;font-weight:700;opacity:0.85;">ZURICH • NOW</span><span style="font-size:1.6rem;">⛅</span></div>' +
        '<div style="font-size:3rem;font-weight:900;letter-spacing:-0.04em;">14°</div>' +
        '<div style="font-size:0.78rem;opacity:0.85;">Wind 12 km/h • Clear dusk</div>' +
      '</div>' +
    '</div>' +
    '<div class="demo-controls" style="position:relative;z-index:3;">' +
      '<label>Blur <input type="range" data-r="blur" min="0" max="36" value="20"> <span data-v="blur" style="font-family:var(--font-mono);width:36px;">20px</span></label>' +
      '<label>Tint <input type="range" data-r="tint" min="4" max="55" value="16"> <span data-v="tint" style="font-family:var(--font-mono);width:34px;">16%</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const glasses = Array.from(wrap.querySelectorAll("[data-glass]"));
  const rBlur = wrap.querySelector('[data-r="blur"]');
  const rTint = wrap.querySelector('[data-r="tint"]');
  const vBlur = wrap.querySelector('[data-v="blur"]');
  const vTint = wrap.querySelector('[data-v="tint"]');

  function apply() {
    const b = rBlur.value, t = rTint.value;
    vBlur.textContent = b + "px";
    vTint.textContent = t + "%";
    glasses.forEach(el => {
      el.style.backdropFilter = "blur(" + b + "px) saturate(140%)";
      el.style.webkitBackdropFilter = "blur(" + b + "px) saturate(140%)";
      el.style.background = "rgba(255,255,255," + (t / 100) + ")";
    });
  }
  rBlur.oninput = apply;
  rTint.oninput = apply;
  apply();
};

/* --------------------------------------------------------------------------
   13. Swiss / editorial minimalism — Daylight Print Monograph
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["swiss-editorial-minimalism"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#f5f2eb;color:#141414;padding:clamp(22px,4vw,42px);display:flex;flex-direction:column;justify-content:space-between;overflow-y:auto;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1.5px solid #141414;font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.12em;">' +
        '<span>KUNSTHALLE ZÜRICH</span><span>ISSUE NO. 14 / 2026</span><span style="color:#d9381e;font-weight:800;">● EXHIBITION</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.45fr 1fr;gap:28px;align-items:end;padding:28px 0;">' +
        '<h1 style="font-family:var(--font-serif);font-size:clamp(2.4rem,5.4vw,4.6rem);font-weight:900;line-height:0.96;letter-spacing:-0.04em;">Order,<br/>Space &amp;<br/><em style="color:#d9381e;font-style:italic;">Silence.</em></h1>' +
        '<div style="border-left:1.5px solid #141414;padding-left:20px;display:flex;flex-direction:column;gap:14px;">' +
          '<p style="font-size:0.9rem;line-height:1.65;color:#27272a;max-width:34ch;">A retrospective exploring Josef Müller-Brockmann’s mathematical grid discipline and contemporary typographic architecture.</p>' +
          '<div style="display:flex;gap:14px;font-family:var(--font-mono);font-size:0.72rem;"><strong>NOV 12 — MAR 04</strong><span style="color:#52525b;">HALL 03</span></div>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);border-top:1.5px solid #141414;padding-top:14px;gap:18px;font-size:0.78rem;">' +
        '<div><span style="font-family:var(--font-mono);font-size:0.66rem;color:#71717a;">01 / RATIO</span><br/><strong>1 : 1.414 DIN Scale</strong></div>' +
        '<div><span style="font-family:var(--font-mono);font-size:0.66rem;color:#71717a;">02 / INK</span><br/><strong>Carbon &amp; Vermilion</strong></div>' +
        '<div style="text-align:right;"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#71717a;">03 / ADMISSION</span><br/><strong>Open Daily 10–18h</strong></div>' +
      '</div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   14. Aurora mesh gradient — Animated Fluid Light Canvas
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["aurora-mesh-gradient"] = function (container) {
  const palettes = {
    northern: ["#050814", ["#22d3ee", "#6366f1", "#34d399", "#a855f7"]],
    solar:    ["#12060d", ["#fb7185", "#f59e0b", "#c026d3", "#fb923c"]],
    ocean:    ["#030914", ["#0ea5e9", "#2dd4bf", "#1d4ed8", "#38bdf8"]]
  };
  let palKey = "northern";
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;display:grid;place-items:center;";
  wrap.innerHTML =
    '<canvas data-role="aur" style="position:absolute;inset:0;width:100%;height:100%;"></canvas>' +
    '<div style="position:relative;z-index:2;text-align:center;padding:24px;max-width:600px;">' +
      '<div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.18em;color:rgba(255,255,255,0.85);margin-bottom:10px;">ANIMATED MESH CANVAS</div>' +
      '<h2 style="font-size:clamp(2.2rem,5vw,3.8rem);font-weight:900;letter-spacing:-0.04em;line-height:1.05;margin-bottom:16px;text-shadow:0 8px 30px rgba(0,0,0,0.35);">Fluid Ambient Atmosphere</h2>' +
      '<div class="demo-controls" style="display:inline-flex;">' +
        '<button class="demo-pill-btn active" data-p="northern">Northern Lights</button>' +
        '<button class="demo-pill-btn" data-p="solar">Solar Dusk</button>' +
        '<button class="demo-pill-btn" data-p="ocean">Ocean Biolume</button>' +
      '</div>' +
    '</div>';
  container.appendChild(wrap);
  const canvas = wrap.querySelector('[data-role="aur"]');
  const gctx = canvas.getContext("2d");
  wrap.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
    palKey = b.dataset.p;
    wrap.querySelectorAll("[data-p]").forEach(x => x.classList.toggle("active", x === b));
  });

  let raf = 0;
  function draw(t) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(100, Math.round(rect.width)), h = Math.max(100, Math.round(rect.height));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const [base, cols] = palettes[palKey];
    gctx.fillStyle = base;
    gctx.fillRect(0, 0, w, h);
    gctx.globalCompositeOperation = "screen";
    const s = t * 0.00055;
    cols.forEach((col, i) => {
      const cx = w * (0.5 + 0.34 * Math.sin(s * (1 + i * 0.27) + i * 1.6));
      const cy = h * (0.5 + 0.32 * Math.cos(s * (0.8 + i * 0.22) + i * 2.1));
      const rad = Math.max(w, h) * (0.42 + 0.06 * Math.sin(s + i));
      const grad = gctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, col + "cc");
      grad.addColorStop(0.5, col + "44");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, w, h);
    });
    gctx.globalCompositeOperation = "source-over";
    raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(raf);
};

/* --------------------------------------------------------------------------
   15. Neo-brutalism — Punchy Sticker Board
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["neo-brutalism"] = function (container) {
  let clicks = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#fff7e0;color:#111;padding:26px;display:flex;align-items:center;justify-content:center;background-image:radial-gradient(#111 1px,transparent 1px);background-size:24px 24px;";
  wrap.innerHTML =
    '<div style="width:min(780px,100%);display:grid;grid-template-columns:1.3fr 1fr;gap:18px;align-items:stretch;">' +
      '<div style="background:#ffde59;border:3px solid #111;box-shadow:7px 7px 0 #111;border-radius:14px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div style="display:inline-block;align-self:flex-start;background:#fff;border:2.5px solid #111;padding:4px 10px;font-family:var(--font-mono);font-size:0.72rem;font-weight:800;transform:rotate(-2deg);">LOUD BY DESIGN ★</div>' +
        '<h2 style="font-size:clamp(2rem,4vw,3.1rem);font-weight:900;line-height:0.98;letter-spacing:-0.03em;margin:14px 0;">ZERO BLUR.<br/>ALL PUNCH.</h2>' +
        '<button data-role="brut-btn" style="align-self:flex-start;background:#ff5c5c;color:#111;font-weight:900;font-size:0.95rem;padding:12px 22px;border:3px solid #111;border-radius:10px;box-shadow:5px 5px 0 #111;cursor:pointer;transition:transform 0.08s,box-shadow 0.08s;">SMASH ME (<span data-role="cnt">0</span>)</button>' +
      '</div>' +
      '<div style="display:grid;gap:14px;">' +
        '<div style="background:#a3e635;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:14px;padding:18px;">' +
          '<strong style="font-size:0.86rem;font-family:var(--font-mono);">RULE 01</strong>' +
          '<p style="font-weight:700;font-size:0.95rem;margin-top:4px;">3px solid #111 ink border on every container.</p>' +
        '</div>' +
        '<div style="background:#67e8f9;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:14px;padding:18px;transform:rotate(1.2deg);">' +
          '<strong style="font-size:0.86rem;font-family:var(--font-mono);">RULE 02</strong>' +
          '<p style="font-weight:700;font-size:0.95rem;margin-top:4px;">Hard offset drop shadow — zero soft blur!</p>' +
        '</div>' +
      '</div>' +
    '</div>';
  container.appendChild(wrap);
  const btn = wrap.querySelector('[data-role="brut-btn"]');
  const cnt = wrap.querySelector('[data-role="cnt"]');
  btn.onpointerdown = () => { btn.style.transform = "translate(5px,5px)"; btn.style.boxShadow = "0 0 0 #111"; };
  btn.onpointerup = btn.onpointerleave = () => { btn.style.transform = "translate(0,0)"; btn.style.boxShadow = "5px 5px 0 #111"; };
  btn.onclick = () => { clicks++; cnt.textContent = clicks; btn.style.background = clicks % 2 ? "#c084fc" : "#ff5c5c"; };
};

/* --------------------------------------------------------------------------
   16. Monochrome + single accent — Precision Audio Spec Card
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["monochrome-single-accent"] = function (container) {
  const accents = [
    { name: "Orange", hex: "#ff5a1f" },
    { name: "Cobalt", hex: "#3b82f6" },
    { name: "Lime", hex: "#a3e635" },
    { name: "Emerald", hex: "#10b981" }
  ];
  let cur = accents[0].hex;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#0a0a0a;color:#fafafa;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;";
  container.appendChild(wrap);

  function render() {
    wrap.innerHTML =
      '<div style="width:min(740px,100%);border:1px solid #262626;border-radius:18px;padding:28px;background:#111111;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.14em;color:' + cur + ';">● MONITOR SERIES M-04</span>' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#737373;">90% NEUTRAL / 10% SIGNAL</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center;">' +
          '<div>' +
            '<h2 style="font-size:clamp(1.8rem,3.4vw,2.6rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:10px;">Reference Flat Sound.</h2>' +
            '<p style="color:#a3a3a3;font-size:0.9rem;line-height:1.55;margin-bottom:18px;">Discipline beats rainbow palettes. Notice how every control remains zinc-gray until one single accent highlights action.</p>' +
            '<button style="padding:11px 22px;border-radius:10px;border:none;background:' + cur + ';color:#050505;font-weight:800;cursor:pointer;">Reserve Batch 02 →</button>' +
          '</div>' +
          '<div style="display:grid;gap:10px;font-family:var(--font-mono);">' +
            '<div style="border:1px solid #262626;padding:12px 14px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#737373;">THD</span><strong style="color:' + cur + ';">0.004%</strong></div>' +
            '<div style="border:1px solid #262626;padding:12px 14px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#737373;">RANGE</span><strong>18Hz–42kHz</strong></div>' +
            '<div style="border:1px solid #262626;padding:12px 14px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#737373;">WEIGHT</span><strong>248 g</strong></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="demo-controls">' +
        '<span style="color:#a3a3a3;font-weight:700;">Swap Single Accent:</span>' +
        accents.map(a => '<button data-acc="' + a.hex + '" class="demo-pill-btn ' + (a.hex === cur ? "active" : "") + '" style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:50%;background:' + a.hex + ';"></span>' + a.name + '</button>').join("") +
      '</div>';
    wrap.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => { cur = b.dataset.acc; render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   17. Subtle film grain / noise overlay — Live Analog Grain Dial
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["subtle-film-grain-noise-overlay"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:radial-gradient(circle at 22% 28%,#d97706 0%,#7c2d12 38%,#111827 82%);";
  wrap.innerHTML =
    '<div class="grain-layer" data-role="grain" style="opacity:0.22;"></div>' +
    '<div style="position:relative;z-index:2;text-align:center;max-width:560px;">' +
      '<span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.2em;color:#fde68a;">35MM ANALOG TEXTURE</span>' +
      '<h2 style="font-family:var(--font-serif);font-size:clamp(2.4rem,5vw,4.2rem);font-weight:900;line-height:0.98;margin:10px 0 12px;">Warm Paper &amp; Cinema Depth</h2>' +
      '<p style="font-size:0.94rem;color:#fed7aa;line-height:1.55;">Slide to 0% to see cold digital gradient banding, then lift to 12%–24% for subtle tactile film grain.</p>' +
    '</div>' +
    '<div class="demo-controls" style="position:relative;z-index:3;">' +
      '<label>Grain Intensity <input type="range" data-role="slider" min="0" max="55" value="22"> <span data-role="pct" style="font-family:var(--font-mono);width:36px;">22%</span></label>' +
      '<button class="demo-pill-btn" data-role="off">0% Flat</button>' +
      '<button class="demo-pill-btn active" data-role="rec">18% Cinema</button>' +
    '</div>';
  container.appendChild(wrap);
  const grain = wrap.querySelector('[data-role="grain"]');
  const slider = wrap.querySelector('[data-role="slider"]');
  const pct = wrap.querySelector('[data-role="pct"]');
  const btnOff = wrap.querySelector('[data-role="off"]');
  const btnRec = wrap.querySelector('[data-role="rec"]');
  function setVal(v) {
    slider.value = v;
    pct.textContent = v + "%";
    grain.style.opacity = (v / 100).toFixed(2);
    btnOff.classList.toggle("active", Number(v) === 0);
    btnRec.classList.toggle("active", Number(v) === 18);
  }
  slider.oninput = () => setVal(slider.value);
  btnOff.onclick = () => setVal(0);
  btnRec.onclick = () => setVal(18);
};
