/* ==========================================================================
   demos-micro-type.js — 8 Micro-Interactions + 6 Layout & Typography Labs
   ========================================================================== */

window.ATLAS_RENDERERS = window.ATLAS_RENDERERS || {};

/* --------------------------------------------------------------------------
   18. Cursor-reactive 3D tilt — Holographic Titanium Card
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["cursor-reactive-3d-tilt"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;perspective:1100px;background:radial-gradient(circle at center,#111827 0%,#05070d 72%);padding:24px;";
  wrap.innerHTML =
    '<div data-role="card" style="position:relative;width:min(380px,90vw);height:230px;border-radius:22px;padding:24px;background:linear-gradient(135deg,#1e293b 0%,#0f172a 55%,#1e1b4b 100%);border:1px solid rgba(255,255,255,0.22);box-shadow:0 35px 80px rgba(0,0,0,0.65);transform-style:preserve-3d;transition:transform 0.14s ease-out;cursor:crosshair;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div data-role="glare" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(280px circle at 50% 50%,rgba(255,255,255,0.28),transparent 65%);opacity:0;transition:opacity 0.2s;"></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;transform:translateZ(34px);">' +
        '<span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.14em;color:#fbbf24;font-weight:800;">OBSIDIAN // VIP</span>' +
        '<div style="width:42px;height:30px;border-radius:6px;background:linear-gradient(135deg,#fde68a,#ca8a04);border:1px solid rgba(0,0,0,0.2);"></div>' +
      '</div>' +
      '<div style="transform:translateZ(46px);font-family:var(--font-mono);font-size:1.25rem;letter-spacing:0.15em;font-weight:700;text-shadow:0 8px 20px rgba(0,0,0,0.5);">8492 0194 4410 7721</div>' +
      '<div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#cbd5e1;transform:translateZ(26px);"><span>MOVE CURSOR TO TILT</span><span style="font-family:var(--font-mono);color:#22d3ee;" data-role="ang">0°, 0°</span></div>' +
    '</div>' +
    '<div style="font-family:var(--font-mono);font-size:0.72rem;color:#64748b;">Inner chip &amp; number float on separate translateZ layers</div>';
  container.appendChild(wrap);
  const card = wrap.querySelector('[data-role="card"]');
  const glare = wrap.querySelector('[data-role="glare"]');
  const ang = wrap.querySelector('[data-role="ang"]');

  function onMove(e) {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 28;
    const rx = -(py - 0.5) * 24;
    card.style.transform = "rotateX(" + rx.toFixed(1) + "deg) rotateY(" + ry.toFixed(1) + "deg)";
    glare.style.opacity = "1";
    glare.style.background = "radial-gradient(280px circle at " + (px * 100) + "% " + (py * 100) + "%, rgba(255,255,255,0.32), transparent 65%)";
    ang.textContent = rx.toFixed(0) + "°, " + ry.toFixed(0) + "°";
  }
  function onLeave() {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
    glare.style.opacity = "0";
    ang.textContent = "0°, 0°";
  }
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", onLeave);
};

/* --------------------------------------------------------------------------
   19. Spotlight border glow — 3×2 Developer Grid
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["spotlight-border-glow"] = function (container) {
  const items = [
    ["⚡", "Edge Compute", "Sub-15ms global workers across 30+ POPs."],
    ["🔐", "Zero Trust", "Hardware-backed keys & signed sessions."],
    ["📊", "Live Metrics", "Streaming telemetry with zero sampling lag."],
    ["🧩", "Plugin SDK", "Typed hooks designed for tree-shaking."],
    ["🗄️", "Vector DB", "Hybrid semantic + keyword retrieval."],
    ["🚀", "Instant Rollback", "Atomic immutable deploys in 1 click."]
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;";
  wrap.innerHTML =
    '<div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.14em;color:#22d3ee;">SWEEP POINTER ACROSS THE HAIRLINE BORDERS</div>' +
    '<div data-role="grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:min(820px,100%);">' +
      items.map(it =>
        '<div class="spot-card" style="--card-glow:rgba(34,211,238,0.85);">' +
          '<div class="spot-card-inner" style="padding:20px;gap:8px;min-height:142px;">' +
            '<span style="font-size:1.35rem;">' + it[0] + '</span>' +
            '<strong style="font-size:0.96rem;">' + it[1] + '</strong>' +
            '<p style="font-size:0.78rem;color:#94a3b8;line-height:1.45;">' + it[2] + '</p>' +
          '</div>' +
        '</div>'
      ).join("") +
    '</div>';
  container.appendChild(wrap);
  const grid = wrap.querySelector('[data-role="grid"]');
  const cards = Array.from(grid.querySelectorAll(".spot-card"));
  function onMove(e) {
    cards.forEach(c => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }
  grid.addEventListener("pointermove", onMove);
};

/* --------------------------------------------------------------------------
   20. Magnetic hover buttons — CTA Magnetic Field
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["magnetic-hover-buttons"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:radial-gradient(circle at center,#111827,#05080f 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:24px;";
  wrap.innerHTML =
    '<div style="text-align:center;">' +
      '<div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.16em;color:#fbbf24;margin-bottom:6px;">MAGNETIC FIELD RADIUS = 120PX</div>' +
      '<h2 style="font-size:1.6rem;font-weight:900;">Approach any button slowly</h2>' +
    '</div>' +
    '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:34px;">' +
      '<div data-mag style="padding:26px;"><button style="padding:16px 32px;border-radius:999px;border:none;background:#22d3ee;color:#05080f;font-weight:900;font-size:0.98rem;cursor:pointer;box-shadow:0 16px 40px rgba(34,211,238,0.38);transition:transform 0.28s cubic-bezier(0.22,1.6,0.36,1);"><span>Launch Demo →</span></button></div>' +
      '<div data-mag style="padding:26px;"><button style="padding:16px 32px;border-radius:999px;border:1.5px solid #fbbf24;background:rgba(251,191,36,0.12);color:#fbbf24;font-weight:900;font-size:0.98rem;cursor:pointer;transition:transform 0.28s cubic-bezier(0.22,1.6,0.36,1);"><span>Grab Template</span></button></div>' +
      '<div data-mag style="padding:26px;"><button style="padding:16px 32px;border-radius:999px;border:none;background:#f8fafc;color:#05080f;font-weight:900;font-size:0.98rem;cursor:pointer;transition:transform 0.28s cubic-bezier(0.22,1.6,0.36,1);"><span>Star Repo ★</span></button></div>' +
    '</div>';
  container.appendChild(wrap);
  wrap.querySelectorAll("[data-mag]").forEach(zone => {
    const btn = zone.querySelector("button");
    const lbl = btn.querySelector("span");
    lbl.style.display = "inline-block";
    lbl.style.transition = "transform 0.28s cubic-bezier(0.22,1.6,0.36,1)";
    zone.addEventListener("pointermove", (e) => {
      const r = zone.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transition = "transform 0.08s ease-out";
      lbl.style.transition = "transform 0.08s ease-out";
      btn.style.transform = "translate(" + (dx * 0.42) + "px," + (dy * 0.42) + "px)";
      lbl.style.transform = "translate(" + (dx * 0.16) + "px," + (dy * 0.16) + "px)";
    });
    zone.addEventListener("pointerleave", () => {
      btn.style.transition = "transform 0.45s cubic-bezier(0.22,1.65,0.36,1)";
      lbl.style.transition = "transform 0.45s cubic-bezier(0.22,1.65,0.36,1)";
      btn.style.transform = "translate(0,0)";
      lbl.style.transform = "translate(0,0)";
    });
  });
};

/* --------------------------------------------------------------------------
   21. Physics-based spring easing — Race & Live Harmonic Oscillator
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["physics-based-spring-easing"] = function (container) {
  let flipped = false;
  let k = 180, damping = 14;
  let x = 0, v = 0, target = 0;

  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:24px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px;";
  wrap.innerHTML =
    '<div style="width:min(760px,100%);display:grid;gap:12px;">' +
      [
        ["Linear (robotic)", "linear", "#64748b"],
        ["Ease-Out (standard)", "cubic-bezier(0,0,0.2,1)", "#38bdf8"],
        ["Snappy Spring", "cubic-bezier(0.22,1.25,0.36,1)", "#34d399"],
        ["Live Physics Spring (k/c)", "PHYSICS", "#fbbf24"]
      ].map((r, i) =>
        '<div style="display:grid;grid-template-columns:170px 1fr;gap:12px;align-items:center;">' +
          '<span style="font-family:var(--font-mono);font-size:0.74rem;color:' + r[2] + ';">' + r[0] + '</span>' +
          '<div style="height:36px;border-radius:999px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);position:relative;padding:4px;">' +
            '<div data-ball="' + i + '" style="width:26px;height:26px;border-radius:50%;background:' + r[2] + ';box-shadow:0 0 14px ' + r[2] + '66;' + (i < 3 ? ("transition:transform 0.65s " + r[1] + ";") : "") + '"></div>' +
          '</div>' +
        '</div>'
      ).join("") +
    '</div>' +
    '<div class="demo-controls">' +
      '<button class="demo-pill-btn active" data-role="go">⚡ Trigger Race</button>' +
      '<label>Stiffness <input type="range" data-r="k" min="60" max="420" value="180"> <span data-v="k" style="font-family:var(--font-mono);width:32px;">180</span></label>' +
      '<label>Damping <input type="range" data-r="d" min="4" max="36" value="14"> <span data-v="d" style="font-family:var(--font-mono);width:26px;">14</span></label>' +
    '</div>';
  container.appendChild(wrap);

  const balls = Array.from(wrap.querySelectorAll("[data-ball]"));
  const trackW = () => Math.max(120, balls[0].parentElement.clientWidth - 38);

  wrap.querySelector('[data-role="go"]').onclick = () => {
    flipped = !flipped;
    const dist = flipped ? trackW() : 0;
    balls[0].style.transform = "translateX(" + dist + "px)";
    balls[1].style.transform = "translateX(" + dist + "px)";
    balls[2].style.transform = "translateX(" + dist + "px)";
    target = dist;
  };
  wrap.querySelector('[data-r="k"]').oninput = (e) => { k = Number(e.target.value); wrap.querySelector('[data-v="k"]').textContent = k; };
  wrap.querySelector('[data-r="d"]').oninput = (e) => { damping = Number(e.target.value); wrap.querySelector('[data-v="d"]').textContent = damping; };

  let raf = 0, last = performance.now();
  function step(now) {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    const force = -k * (x - target) - damping * v;
    v += force * dt;
    x += v * dt;
    balls[3].style.transform = "translateX(" + x.toFixed(2) + "px)";
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
};

/* --------------------------------------------------------------------------
   22. Shared-element / sliding tab pill — Adaptive Width Morph
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["shared-element-sliding-tab-pill"] = function (container) {
  const panels = [
    ["Overview", "Clean metrics overview showing real-time retention and active velocity across 4 regions."],
    ["Engineering & Logs", "Zero-blink pill resizes smoothly even for much longer multi-word navigation titles!"],
    ["Billing", "Pro plan • $19/mo billed annually • Next renewal 22 Jan 2027."],
    ["API", "Read-only key rotated 4 days ago • 14,210 req/min burst ceiling."]
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:24px;";
  wrap.innerHTML =
    '<div data-role="bar" style="position:relative;display:inline-flex;flex-wrap:wrap;gap:4px;padding:6px;border-radius:999px;background:#111727;border:1px solid rgba(255,255,255,0.12);">' +
      '<div data-role="pill" style="position:absolute;top:6px;left:0;height:calc(100% - 12px);border-radius:999px;background:#f8fafc;transition:transform 0.36s cubic-bezier(0.22,1.2,0.36,1),width 0.36s cubic-bezier(0.22,1.2,0.36,1);pointer-events:none;"></div>' +
      panels.map((p, i) => '<button data-ti="' + i + '" style="position:relative;z-index:1;border:none;background:transparent;padding:10px 18px;border-radius:999px;font-weight:700;font-size:0.84rem;cursor:pointer;color:' + (i === 0 ? "#05080f" : "#94a3b8") + ';transition:color 0.2s;">' + p[0] + '</button>').join("") +
    '</div>' +
    '<div data-role="panel" style="width:min(540px,100%);min-height:130px;padding:24px;border-radius:18px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);display:flex;flex-direction:column;justify-content:center;transition:opacity 0.2s,transform 0.24s;">' +
      '<strong style="font-size:1.15rem;margin-bottom:6px;color:#22d3ee;" data-role="ptitle">' + panels[0][0] + '</strong>' +
      '<p style="font-size:0.9rem;color:#cbd5e1;line-height:1.55;" data-role="pbody">' + panels[0][1] + '</p>' +
    '</div>';
  container.appendChild(wrap);
  const bar = wrap.querySelector('[data-role="bar"]');
  const pill = wrap.querySelector('[data-role="pill"]');
  const btns = Array.from(bar.querySelectorAll("[data-ti]"));
  const ptitle = wrap.querySelector('[data-role="ptitle"]');
  const pbody = wrap.querySelector('[data-role="pbody"]');
  const panel = wrap.querySelector('[data-role="panel"]');

  function moveTo(idx) {
    const b = btns[idx];
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = "translateX(" + b.offsetLeft + "px)";
    btns.forEach((x, i) => x.style.color = i === idx ? "#05080f" : "#94a3b8");
    panel.style.opacity = "0";
    panel.style.transform = "translateY(8px)";
    setTimeout(() => {
      ptitle.textContent = panels[idx][0];
      pbody.textContent = panels[idx][1];
      panel.style.opacity = "1";
      panel.style.transform = "translateY(0)";
    }, 110);
  }
  btns.forEach((b, i) => b.onclick = () => moveTo(i));
  requestAnimationFrame(() => moveTo(0));
};

/* --------------------------------------------------------------------------
   23. Staggered cascade reveal — Choreography Replay
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["staggered-cascade-reveal"] = function (container) {
  let delay = 60;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;";
  const cards = ["Design Tokens", "Grid System", "Motion Curves", "Icon Library", "Contrast Audit", "Dark Surface", "Keyboard Nav", "Ship Build"];
  wrap.innerHTML =
    '<div data-role="grid" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:min(780px,100%);"></div>' +
    '<div class="demo-controls">' +
      '<button class="demo-pill-btn active" data-role="replay">↻ Replay Cascade</button>' +
      '<label>Step Delay <input type="range" data-role="del" min="20" max="160" value="60"> <span data-role="dval" style="font-family:var(--font-mono);width:42px;">60ms</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const grid = wrap.querySelector('[data-role="grid"]');
  function play() {
    grid.innerHTML = cards.map((name, i) =>
      '<div style="padding:18px 14px;border-radius:14px;border:1px solid rgba(255,255,255,0.12);background:linear-gradient(155deg,#131b2e,#0a0e1a);opacity:0;animation:cascadeIn 0.42s cubic-bezier(0.22,1,0.36,1) ' + (i * delay) + 'ms forwards;">' +
        '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#22d3ee;">0' + (i + 1) + '</span>' +
        '<div style="font-weight:800;font-size:0.9rem;margin-top:8px;">' + name + '</div>' +
      '</div>'
    ).join("");
  }
  wrap.querySelector('[data-role="replay"]').onclick = play;
  wrap.querySelector('[data-role="del"]').oninput = (e) => {
    delay = Number(e.target.value);
    wrap.querySelector('[data-role="dval"]').textContent = delay + "ms";
    play();
  };
  play();
};

/* --------------------------------------------------------------------------
   24. Drag-to-compare slider — Wireframe vs. Finished UI
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["drag-to-compare-slider"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;user-select:none;";
  wrap.innerHTML =
    '<div data-role="cmp" style="position:relative;width:min(760px,100%);height:340px;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,0.18);cursor:ew-resize;touch-action:none;">' +
      // Bottom layer: Finished Render
      '<div style="position:absolute;inset:0;padding:28px;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 55%,#0e7490 100%);display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:1.1rem;color:#fff;">FinStack Pro</strong><span style="padding:4px 10px;border-radius:999px;background:rgba(52,211,153,0.22);color:#34d399;font-family:var(--font-mono);font-size:0.7rem;">● POLISHED UI</span></div>' +
        '<div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px;">' +
          '<div style="background:rgba(255,255,255,0.1);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:20px;">' +
            '<span style="font-size:0.72rem;color:#cbd5e1;">NET PORTFOLIO</span>' +
            '<div style="font-size:2.4rem;font-weight:900;font-variant-numeric:tabular-nums;margin:4px 0;">$84,210</div>' +
            '<span style="color:#34d399;font-family:var(--font-mono);font-size:0.76rem;">+14.8% this quarter</span>' +
          '</div>' +
          '<div style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:18px;display:flex;align-items:flex-end;gap:8px;">' +
            [35,58,44,82,96].map(h => '<div style="flex:1;height:' + h + '%;border-radius:6px;background:linear-gradient(180deg,#22d3ee,#818cf8);"></div>').join("") +
          '</div>' +
        '</div>' +
        '<div style="font-size:0.78rem;color:#e2e8f0;font-family:var(--font-mono);">FINISHED RENDER →</div>' +
      '</div>' +
      // Top layer: Wireframe Blueprint
      '<div data-role="top" style="position:absolute;inset:0;padding:28px;background:#f8fafc;color:#334155;clip-path:inset(0 50% 0 0);display:flex;flex-direction:column;justify-content:space-between;background-image:linear-gradient(#e2e8f0 1px,transparent 1px),linear-gradient(90deg,#e2e8f0 1px,transparent 1px);background-size:20px 20px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-family:var(--font-mono);">[ LOGO_BOX ]</strong><span style="border:1.5px dashed #64748b;padding:4px 10px;font-family:var(--font-mono);font-size:0.7rem;">WIREFRAME</span></div>' +
        '<div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px;">' +
          '<div style="border:2px dashed #64748b;border-radius:12px;padding:20px;background:#fff;">' +
            '<div style="width:90px;height:10px;background:#cbd5e1;margin-bottom:12px;"></div>' +
            '<div style="width:170px;height:38px;border:2px solid #94a3b8;margin-bottom:10px;display:grid;place-items:center;font-family:var(--font-mono);font-size:0.7rem;">$XX,XXX</div>' +
            '<div style="width:120px;height:10px;background:#cbd5e1;"></div>' +
          '</div>' +
          '<div style="border:2px dashed #64748b;border-radius:12px;padding:18px;display:flex;align-items:flex-end;gap:8px;background:#fff;">' +
            [35,58,44,82,96].map(h => '<div style="flex:1;height:' + h + '%;border:2px solid #64748b;"></div>').join("") +
          '</div>' +
        '</div>' +
        '<div style="font-size:0.78rem;font-family:var(--font-mono);">← RAW BLUEPRINT</div>' +
      '</div>' +
      '<div data-role="handle" style="position:absolute;top:0;bottom:0;left:50%;width:3px;background:#22d3ee;box-shadow:0 0 18px #22d3ee;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;">' +
        '<div style="width:36px;height:36px;border-radius:50%;background:#22d3ee;color:#05080f;font-weight:900;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,0.45);font-size:0.85rem;">⇄</div>' +
      '</div>' +
    '</div>' +
    '<div style="font-family:var(--font-mono);font-size:0.72rem;color:#94a3b8;">Drag the glowing divider left or right (works on touch &amp; mouse)</div>';
  container.appendChild(wrap);
  const cmp = wrap.querySelector('[data-role="cmp"]');
  const top = wrap.querySelector('[data-role="top"]');
  const handle = wrap.querySelector('[data-role="handle"]');
  let dragging = false;

  function setPos(clientX) {
    const r = cmp.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
    top.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
    handle.style.left = pct + "%";
  }
  cmp.addEventListener("pointerdown", (e) => { dragging = true; cmp.setPointerCapture(e.pointerId); setPos(e.clientX); });
  cmp.addEventListener("pointermove", (e) => { if (dragging) setPos(e.clientX); });
  cmp.addEventListener("pointerup", () => { dragging = false; });
};

/* --------------------------------------------------------------------------
   25. Kinetic typography — Scroll-Driven Velocity Headline
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["kinetic-typography"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "340%",
    '<div style="width:100%;height:100%;background:#070709;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden;gap:10px;padding:10px;">' +
      '<div data-k="0" style="font-size:clamp(2.4rem,6.6vw,5.2rem);font-weight:900;white-space:nowrap;letter-spacing:-0.04em;color:#f8fafc;will-change:transform;">WORDS IN MOTION &nbsp; WORDS IN MOTION</div>' +
      '<div data-k="1" style="font-size:clamp(2.4rem,6.6vw,5.2rem);font-weight:900;white-space:nowrap;color:transparent;-webkit-text-stroke:2px #fbbf24;will-change:transform;">SCROLL VELOCITY &nbsp; SCROLL VELOCITY</div>' +
      '<div data-k="2" style="font-size:clamp(2.4rem,6.6vw,5.2rem);font-weight:900;white-space:nowrap;letter-spacing:-0.04em;color:#22d3ee;will-change:transform;">KINETIC ENERGY &nbsp; KINETIC ENERGY</div>' +
      '<div data-role="vel" style="margin-top:16px;font-family:var(--font-mono);font-size:0.74rem;color:#94a3b8;letter-spacing:0.12em;">SHEAR: 0.0° // TRACKING: -0.04em</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const rows = [scroller.querySelector('[data-k="0"]'), scroller.querySelector('[data-k="1"]'), scroller.querySelector('[data-k="2"]')];
  const velLbl = scroller.querySelector('[data-role="vel"]');
  let lastY = 0, skew = 0, raf = 0;

  function tick() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = Math.max(0, Math.min(1, 1 - p * 4));
    const dy = scroller.scrollTop - lastY;
    lastY = scroller.scrollTop;
    skew += (Math.max(-18, Math.min(18, dy * 0.45)) - skew) * 0.14;
    const tx = (p - 0.5) * 320;
    const trk = (-0.04 + Math.abs(skew) * 0.008).toFixed(3);
    rows[0].style.transform = "translateX(" + (-tx) + "px) skewX(" + (-skew).toFixed(1) + "deg)";
    rows[1].style.transform = "translateX(" + (tx * 1.15) + "px) skewX(" + skew.toFixed(1) + "deg)";
    rows[2].style.transform = "translateX(" + (-tx * 0.9) + "px) skewX(" + (-skew * 0.8).toFixed(1) + "deg)";
    rows[0].style.letterSpacing = trk + "em";
    velLbl.textContent = "SHEAR: " + skew.toFixed(1) + "° // TRACKING: " + trk + "em";
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
};

/* --------------------------------------------------------------------------
   26. Fluid typography (clamp() scaling) — Interactive Viewport Simulator
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["fluid-typography-clamp"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;";
  wrap.innerHTML =
    '<div data-role="frame" style="width:680px;max-width:100%;border-radius:18px;border:1px solid rgba(255,255,255,0.2);background:#0f172a;padding:28px;transition:width 0.1s;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.55);">' +
      '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#34d399;margin-bottom:14px;">' +
        '<span>SIMULATED VIEWPORT</span><span data-role="vw">680px</span>' +
      '</div>' +
      '<h1 data-role="h" style="font-weight:900;letter-spacing:-0.03em;line-height:1.06;margin-bottom:10px;color:#fff;">Design Scales Smoothly.</h1>' +
      '<p data-role="p" style="color:#cbd5e1;line-height:1.6;">No jarring media-query breakpoint jumps—font sizes breathe proportionally from pocket phones to desktop monitors.</p>' +
    '</div>' +
    '<div class="demo-controls">' +
      '<label>Viewport <input type="range" data-role="r" min="320" max="980" value="680"> <span data-role="read" style="font-family:var(--font-mono);color:#22d3ee;">h1: 42px | body: 16px</span></label>' +
    '</div>' +
    '<code style="font-family:var(--font-mono);font-size:0.74rem;color:#94a3b8;">h1 { font-size: clamp(1.65rem, 4.8vw, 3.6rem); }</code>';
  container.appendChild(wrap);
  const frame = wrap.querySelector('[data-role="frame"]');
  const h = wrap.querySelector('[data-role="h"]');
  const p = wrap.querySelector('[data-role="p"]');
  const vw = wrap.querySelector('[data-role="vw"]');
  const read = wrap.querySelector('[data-role="read"]');
  const slider = wrap.querySelector('[data-role="r"]');
  function upd() {
    const w = Number(slider.value);
    frame.style.width = w + "px";
    vw.textContent = w + "px";
    const hPx = Math.max(24, Math.min(58, w * 0.056));
    const pPx = Math.max(13, Math.min(18, 11 + w * 0.007));
    h.style.fontSize = hPx.toFixed(1) + "px";
    p.style.fontSize = pPx.toFixed(1) + "px";
    read.textContent = "h1: " + Math.round(hPx) + "px | body: " + Math.round(pPx) + "px";
  }
  slider.oninput = upd;
  upd();
};

/* --------------------------------------------------------------------------
   27. Tight display tracking + generous line height — Tuning Lab
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["tight-display-tracking-line-height"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#0a0d14;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;";
  wrap.innerHTML =
    '<div style="width:min(680px,100%);padding:30px;border-radius:18px;border:1px solid rgba(255,255,255,0.12);background:#111520;">' +
      '<h2 data-role="h" style="font-size:clamp(1.85rem,3.6vw,2.75rem);font-weight:900;line-height:1.05;margin-bottom:14px;letter-spacing:-0.03em;">Craft lives in the invisible spacing between letters.</h2>' +
      '<p data-role="p" style="color:#cbd5e1;font-size:0.96rem;line-height:1.72;max-width:58ch;">Display headlines naturally appear loose at large sizes, so negative letter-spacing pulls words into crisp sculptural blocks. Meanwhile body prose needs airy line-height so the eye glides effortlessly back to the next line margin.</p>' +
    '</div>' +
    '<div class="demo-controls">' +
      '<button class="demo-pill-btn" data-mode="bad">Loose Default</button>' +
      '<button class="demo-pill-btn active" data-mode="good">Tuned Precision</button>' +
      '<label>Tracking <input type="range" data-r="tr" min="-6" max="8" value="-3"> <span data-v="tr" style="font-family:var(--font-mono);width:48px;">-0.03em</span></label>' +
      '<label>Line-Height <input type="range" data-r="lh" min="110" max="200" value="172"> <span data-v="lh" style="font-family:var(--font-mono);width:32px;">1.72</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const h = wrap.querySelector('[data-role="h"]');
  const p = wrap.querySelector('[data-role="p"]');
  const rTr = wrap.querySelector('[data-r="tr"]');
  const rLh = wrap.querySelector('[data-r="lh"]');
  const vTr = wrap.querySelector('[data-v="tr"]');
  const vLh = wrap.querySelector('[data-v="lh"]');
  function setVals(tr, lh) {
    rTr.value = tr; rLh.value = lh;
    h.style.letterSpacing = (tr / 100).toFixed(2) + "em";
    p.style.lineHeight = (lh / 100).toFixed(2);
    vTr.textContent = (tr / 100).toFixed(2) + "em";
    vLh.textContent = (lh / 100).toFixed(2);
  }
  rTr.oninput = () => setVals(rTr.value, rLh.value);
  rLh.oninput = () => setVals(rTr.value, rLh.value);
  wrap.querySelector('[data-mode="bad"]').onclick = () => { setVals(4, 120); wrap.querySelector('[data-mode="bad"]').classList.add("active"); wrap.querySelector('[data-mode="good"]').classList.remove("active"); };
  wrap.querySelector('[data-mode="good"]').onclick = () => { setVals(-3, 172); wrap.querySelector('[data-mode="good"]').classList.add("active"); wrap.querySelector('[data-mode="bad"]').classList.remove("active"); };
};

/* --------------------------------------------------------------------------
   28. Tabular numerals / monospace badges — Live Trading Terminal
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["tabular-numerals-monospace-badges"] = function (container) {
  let tabular = true;
  const tickers = [
    { sym: "AAPL", ex: "NASDAQ", px: 248.12, chg: 1.42 },
    { sym: "RELIANCE", ex: "NSE", px: 2941.80, chg: -0.64 },
    { sym: "BTC/USD", ex: "SPOT", px: 108412.50, chg: 3.18 },
    { sym: "EUR/INR", ex: "FX", px: 91.1140, chg: 0.08 }
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;";
  wrap.innerHTML =
    '<div style="width:min(680px,100%);border-radius:16px;border:1px solid rgba(255,255,255,0.12);background:#0c101b;overflow:hidden;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 18px;border-bottom:1px solid rgba(255,255,255,0.08);font-family:var(--font-mono);font-size:0.72rem;color:#94a3b8;">' +
        '<span>LIVE MARKET FEED • 250ms TICK</span><span data-role="mode" style="color:#34d399;">tabular-nums: ON</span>' +
      '</div>' +
      '<div data-role="rows"></div>' +
    '</div>' +
    '<div class="demo-controls">' +
      '<button class="demo-pill-btn active" data-tab="on">tabular-nums ON (Zero Jitter)</button>' +
      '<button class="demo-pill-btn" data-tab="off">tabular-nums OFF (Watch Columns Wobble)</button>' +
    '</div>';
  container.appendChild(wrap);
  const rows = wrap.querySelector('[data-role="rows"]');
  const modeLbl = wrap.querySelector('[data-role="mode"]');

  function draw() {
    rows.style.fontVariantNumeric = tabular ? "tabular-nums" : "proportional-nums";
    rows.innerHTML = tickers.map(t =>
      '<div style="display:grid;grid-template-columns:1fr auto 130px 90px;gap:14px;align-items:center;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.05);">' +
        '<strong style="font-size:0.94rem;">' + t.sym + '</strong>' +
        '<span style="font-family:var(--font-mono);font-size:0.65rem;padding:2px 7px;border-radius:5px;background:rgba(255,255,255,0.07);color:#cbd5e1;">' + t.ex + '</span>' +
        '<span style="text-align:right;font-size:1.05rem;font-weight:700;">' + t.px.toFixed(t.ex === "FX" ? 4 : 2) + '</span>' +
        '<span style="text-align:right;font-size:0.84rem;font-weight:700;color:' + (t.chg >= 0 ? "#34d399" : "#fb7185") + ';">' + (t.chg >= 0 ? "+" : "") + t.chg.toFixed(2) + '%</span>' +
      '</div>'
    ).join("");
  }
  wrap.querySelector('[data-tab="on"]').onclick = () => { tabular = true; modeLbl.textContent = "tabular-nums: ON"; modeLbl.style.color = "#34d399"; wrap.querySelector('[data-tab="on"]').classList.add("active"); wrap.querySelector('[data-tab="off"]').classList.remove("active"); draw(); };
  wrap.querySelector('[data-tab="off"]').onclick = () => { tabular = false; modeLbl.textContent = "tabular-nums: OFF"; modeLbl.style.color = "#fb7185"; wrap.querySelector('[data-tab="off"]').classList.add("active"); wrap.querySelector('[data-tab="on"]').classList.remove("active"); draw(); };

  draw();
  const id = setInterval(() => {
    tickers.forEach(t => {
      const delta = (Math.random() - 0.5) * (t.px * 0.008);
      t.px = Math.max(1, t.px + delta);
      t.chg += (Math.random() - 0.5) * 0.25;
    });
    draw();
  }, 260);
  return () => clearInterval(id);
};

/* --------------------------------------------------------------------------
   29. Visual hierarchy with eyebrow badges — 4-Tier Builder
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["visual-hierarchy-eyebrow-badges"] = function (container) {
  let lvl = 3;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#06080f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;";
  container.appendChild(wrap);
  function render() {
    const html =
      lvl === 0 ? '<p style="font-size:1rem;color:#cbd5e1;line-height:1.5;max-width:480px;">New Release v4.0. Faster Cloud Builds. Compile, preview, and ship static apps across 24 global edge regions with instant rollbacks and built-in analytics. Start Free Trial.</p>' :
      lvl === 1 ? '<div style="max-width:480px;"><div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.14em;color:#34d399;text-transform:uppercase;margin-bottom:8px;">● NEW RELEASE V4.0</div><p style="font-size:1rem;color:#cbd5e1;line-height:1.5;">Faster Cloud Builds. Compile, preview, and ship static apps across 24 global edge regions with instant rollbacks. Start Free Trial.</p></div>' :
      lvl === 2 ? '<div style="max-width:520px;"><div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.14em;color:#34d399;text-transform:uppercase;margin-bottom:10px;">● NEW RELEASE V4.0</div><h2 style="font-size:2.6rem;font-weight:900;letter-spacing:-0.04em;margin-bottom:10px;line-height:1.02;">Faster Cloud Builds.</h2><p style="font-size:1rem;color:#94a3b8;line-height:1.6;">Compile, preview, and ship static apps across 24 global edge regions with instant rollbacks and built-in analytics. Start Free Trial.</p></div>' :
      '<div style="max-width:520px;text-align:center;"><span style="display:inline-block;font-family:var(--font-mono);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;color:#34d399;padding:5px 12px;border-radius:999px;background:rgba(52,211,153,0.12);border:1px solid rgba(52,211,153,0.35);margin-bottom:14px;">● NEW RELEASE V4.0</span><h2 style="font-size:clamp(2.2rem,4vw,3.1rem);font-weight:900;letter-spacing:-0.04em;margin-bottom:12px;line-height:1.02;">Faster Cloud Builds.</h2><p style="font-size:0.96rem;color:#94a3b8;line-height:1.62;margin-bottom:22px;">Compile, preview, and ship static apps across 24 global edge regions with instant rollbacks and built-in analytics.</p><div style="display:inline-flex;gap:10px;"><button style="padding:11px 22px;border-radius:999px;border:none;background:#f8fafc;color:#05080f;font-weight:800;cursor:pointer;">Start Free Trial →</button><button style="padding:11px 20px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:#fff;font-weight:700;cursor:pointer;">Read Notes</button></div></div>';

    wrap.innerHTML =
      '<div style="width:min(680px,100%);min-height:290px;border-radius:20px;border:1px solid rgba(255,255,255,0.12);background:#0c111e;padding:34px;display:flex;align-items:center;justify-content:center;">' + html + '</div>' +
      '<div class="demo-controls">' +
        ["0. Raw Text", "1. + Eyebrow", "2. + Headline", "3. Full Hierarchy"].map((lbl, i) => '<button data-lv="' + i + '" class="demo-pill-btn ' + (lvl === i ? "active" : "") + '">' + lbl + '</button>').join("") +
      '</div>';
    wrap.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { lvl = Number(b.dataset.lv); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   30. Generous negative space — Whitespace Dial
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["generous-negative-space"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#f8f7f4;color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;";
  wrap.innerHTML =
    '<div data-role="card" style="width:min(620px,100%);background:#fff;border:1px solid rgba(0,0,0,0.1);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,0.08);transition:padding 0.12s;">' +
      '<div data-role="stack" style="display:flex;flex-direction:column;transition:gap 0.12s;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.14em;color:#737373;">CERAMIC EDITION</span>' +
        '<h2 style="font-family:var(--font-serif);font-size:2rem;font-weight:900;letter-spacing:-0.03em;line-height:1.08;">Quiet Objects for Calm Desks.</h2>' +
        '<p style="font-size:0.92rem;color:#525252;line-height:1.6;">Notice how increasing padding and gaps immediately elevates perceived value—without changing a single word or color.</p>' +
        '<div><button style="padding:10px 20px;border-radius:999px;border:none;background:#111;color:#fff;font-weight:700;cursor:pointer;">Explore Piece</button></div>' +
      '</div>' +
    '</div>' +
    '<div class="demo-controls" style="background:#111;color:#fff;">' +
      '<label>Negative Space <input type="range" data-role="s" min="0" max="100" value="80"> <span data-role="v" style="font-family:var(--font-mono);width:42px;">80%</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const card = wrap.querySelector('[data-role="card"]');
  const stack = wrap.querySelector('[data-role="stack"]');
  const s = wrap.querySelector('[data-role="s"]');
  const v = wrap.querySelector('[data-role="v"]');
  function upd() {
    const val = Number(s.value);
    v.textContent = val + "%";
    card.style.padding = Math.round(10 + val * 0.56) + "px";
    stack.style.gap = Math.round(2 + val * 0.24) + "px";
  }
  s.oninput = upd;
  upd();
};

/* --------------------------------------------------------------------------
   31. Floating glass HUD navigation — Scroll-Spy Pill & Rail
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["floating-glass-hud-navigation"] = function (container, ctx) {
  const scroller = document.createElement("div");
  scroller.className = "demo-scroller";
  scroller.style.cssText = "background:#060912;position:relative;";
  const sections = [
    ["overview", "Overview", "#22d3ee", "Watch the floating glass pill bar above stay detached from the top edge and highlight the current chapter automatically."],
    ["features", "Features", "#a78bfa", "Scroll down further to watch the top pill compress subtly while the right-edge progress rail fills vertically."],
    ["pricing", "Pricing", "#34d399", "Clicking any pill in the floating bar smoothly jumps straight to that anchored section inside this simulated page."],
    ["faq", "FAQ", "#fbbf24", "This exact HUD pattern makes long documentation, reports, and scrollytelling sites effortless to navigate."]
  ];
  scroller.innerHTML =
    '<div style="position:sticky;top:14px;z-index:20;display:flex;justify-content:center;padding:0 16px;">' +
      '<div data-role="hud" style="display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:rgba(15,23,42,0.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.16);box-shadow:0 12px 32px rgba(0,0,0,0.45);transition:padding 0.25s,transform 0.25s;">' +
        '<span style="width:8px;height:8px;border-radius:50%;background:#22d3ee;margin-right:4px;"></span>' +
        sections.map((s, i) => '<button data-jump="' + s[0] + '" style="border:none;background:' + (i === 0 ? "#f8fafc" : "transparent") + ';color:' + (i === 0 ? "#05080f" : "#cbd5e1") + ';font-weight:700;font-size:0.74rem;padding:5px 12px;border-radius:999px;cursor:pointer;">' + s[1] + '</button>').join("") +
      '</div>' +
    '</div>' +
    '<div style="position:sticky;top:50%;float:right;margin-right:16px;transform:translateY(-50%);width:4px;height:140px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;z-index:15;">' +
      '<div data-role="rail" style="width:100%;height:0%;background:linear-gradient(180deg,#22d3ee,#a78bfa,#34d399,#fbbf24);"></div>' +
    '</div>' +
    sections.map(s =>
      '<section id="hud-sec-' + s[0] + '" style="min-height:420px;padding:84px 44px;display:flex;flex-direction:column;justify-content:center;border-bottom:1px solid rgba(255,255,255,0.06);">' +
        '<span style="font-family:var(--font-mono);font-size:0.72rem;color:' + s[2] + ';letter-spacing:0.15em;margin-bottom:8px;">SECTION // ' + s[1].toUpperCase() + '</span>' +
        '<h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:10px;">' + s[1] + ' Zone</h2>' +
        '<p style="color:#94a3b8;max-width:540px;line-height:1.65;">' + s[3] + '</p>' +
      '</section>'
    ).join("");
  container.appendChild(scroller);
  ctx.registerScroller(scroller);

  const hud = scroller.querySelector('[data-role="hud"]');
  const rail = scroller.querySelector('[data-role="rail"]');
  const navBtns = Array.from(hud.querySelectorAll("[data-jump]"));
  navBtns.forEach(btn => {
    btn.onclick = () => {
      const target = scroller.querySelector("#hud-sec-" + btn.dataset.jump);
      if (target) scroller.scrollTo({ top: target.offsetTop - 20, behavior: "smooth" });
    };
  });

  function update() {
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    const p = Math.max(0, Math.min(1, scroller.scrollTop / max));
    rail.style.height = (p * 100) + "%";
    hud.style.padding = scroller.scrollTop > 60 ? "5px 10px" : "8px 14px";
    hud.style.transform = scroller.scrollTop > 60 ? "scale(0.95)" : "scale(1)";
    let activeIdx = 0;
    sections.forEach((s, i) => {
      const sec = scroller.querySelector("#hud-sec-" + s[0]);
      if (sec && scroller.scrollTop >= sec.offsetTop - 160) activeIdx = i;
    });
    navBtns.forEach((b, i) => {
      b.style.background = i === activeIdx ? "#f8fafc" : "transparent";
      b.style.color = i === activeIdx ? "#05080f" : "#cbd5e1";
    });
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};
