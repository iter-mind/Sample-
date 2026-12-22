/* ==========================================================================
   demos-motion.js — 9 Live Scroll & Motion Mechanics Samples
   ========================================================================== */

window.ATLAS_RENDERERS = window.ATLAS_RENDERERS || {};

function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function lerpNum(a, b, t) { return a + (b - a) * t; }

function makeScrollStage(container, heightPct, innerHtml) {
  const scroller = document.createElement("div");
  scroller.className = "demo-scroller";
  scroller.innerHTML =
    '<div class="demo-scroll-track" style="height:' + heightPct + ';">' +
      '<div class="demo-sticky">' +
        '<div class="scroll-meter"></div>' +
        innerHtml +
        '<div class="scroll-hint">Scroll inside frame or click Auto-Scroll</div>' +
      '</div>' +
    '</div>';
  container.appendChild(scroller);
  const meter = scroller.querySelector(".scroll-meter");
  const hint = scroller.querySelector(".scroll-hint");
  function getP() {
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    return clamp01(scroller.scrollTop / max);
  }
  return { scroller, meter, hint, getP };
}

/* --------------------------------------------------------------------------
   1. Scroll-linked / scroll-scrubbed animation — Orbital Rocket Launch
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["scroll-scrubbed-animation"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "420%",
    '<div style="position:relative;width:100%;height:100%;overflow:hidden;" data-role="sky">' +
      '<div data-role="stars" style="position:absolute;inset:0;opacity:0;background-image:radial-gradient(2px 2px at 14% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 34% 68%,#fff,transparent),radial-gradient(2px 2px at 56% 14%,#bae6fd,transparent),radial-gradient(1.5px 1.5px at 78% 36%,#fff,transparent),radial-gradient(2px 2px at 88% 72%,#fff,transparent),radial-gradient(1.5px 1.5px at 22% 80%,#e0f2fe,transparent),radial-gradient(1.5px 1.5px at 66% 52%,#fff,transparent),radial-gradient(2px 2px at 44% 34%,#fde68a,transparent),radial-gradient(1.5px 1.5px at 90% 18%,#fff,transparent),radial-gradient(1.5px 1.5px at 8% 48%,#fff,transparent);"></div>' +
      '<div data-role="horizon" style="position:absolute;left:-20%;right:-20%;bottom:-320px;height:420px;border-radius:50%;background:radial-gradient(ellipse at center top,rgba(56,189,248,0.55) 0%,rgba(14,116,144,0.35) 35%,#0f172a 72%);box-shadow:0 -24px 90px rgba(56,189,248,0.35);"></div>' +
      '<div data-role="pad" style="position:absolute;left:50%;bottom:54px;width:240px;height:14px;transform:translateX(-50%);background:#334155;border-radius:4px;border-top:2px solid #94a3b8;">' +
        '<div style="position:absolute;left:22px;bottom:14px;width:12px;height:120px;background:repeating-linear-gradient(0deg,#475569 0 10px,#1e293b 10px 20px);border:1px solid #64748b;"></div>' +
      '</div>' +
      '<div data-role="telemetry" style="position:absolute;top:24px;left:24px;display:grid;gap:8px;z-index:10;font-family:var(--font-mono);">' +
        '<div style="font-size:0.68rem;letter-spacing:0.14em;color:#38bdf8;">MISSION ARES-IX // SCRUB TIMELINE</div>' +
        '<div style="font-size:1.55rem;font-weight:800;font-variant-numeric:tabular-nums;" data-role="phase">T+00:00 PAD HOLD</div>' +
        '<div style="display:flex;gap:14px;font-size:0.78rem;color:#cbd5e1;font-variant-numeric:tabular-nums;">' +
          '<span>ALT <strong data-role="alt" style="color:#fff;">0.0</strong> km</span>' +
          '<span>VEL <strong data-role="vel" style="color:#22d3ee;">0</strong> m/s</span>' +
          '<span>SCRUB <strong data-role="pct" style="color:#fbbf24;">0%</strong></span>' +
        '</div>' +
      '</div>' +
      '<div data-role="rocket" style="position:absolute;left:50%;bottom:68px;transform:translateX(-50%);will-change:transform;">' +
        '<svg width="96" height="170" viewBox="0 0 96 170">' +
          '<g data-role="plume" style="transform-origin:48px 116px;">' +
            '<path d="M36 116 Q48 170 60 116 Z" fill="#f97316" opacity="0.9"></path>' +
            '<path d="M41 116 Q48 154 55 116 Z" fill="#fef08a"></path>' +
          '</g>' +
          '<g data-role="booster-l"><rect x="18" y="64" width="12" height="50" rx="4" fill="#cbd5e1"/><path d="M18 64 L24 50 L30 64 Z" fill="#f97316"/></g>' +
          '<g data-role="booster-r"><rect x="66" y="64" width="12" height="50" rx="4" fill="#cbd5e1"/><path d="M66 64 L72 50 L78 64 Z" fill="#f97316"/></g>' +
          '<path d="M34 114 L34 42 Q48 8 62 42 L62 114 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
          '<path d="M34 44 Q48 8 62 44 Z" fill="#0f172a"/>' +
          '<circle cx="48" cy="60" r="6" fill="#22d3ee" stroke="#0f172a" stroke-width="2"/>' +
          '<rect x="34" y="88" width="28" height="6" fill="#f97316"/>' +
        '</svg>' +
      '</div>' +
      '<div data-role="orbit-badge" style="position:absolute;right:24px;top:24px;padding:10px 14px;border-radius:12px;background:rgba(15,23,42,0.72);border:1px solid rgba(56,189,248,0.35);font-family:var(--font-mono);font-size:0.72rem;opacity:0;text-align:right;">' +
        '<div style="color:#34d399;font-weight:800;">● ORBIT INSERTION</div>' +
        '<div style="color:#cbd5e1;margin-top:2px;">Apogee: 408 km • Incl. 51.6°</div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);

  const sky = scroller.querySelector('[data-role="sky"]');
  const stars = scroller.querySelector('[data-role="stars"]');
  const horizon = scroller.querySelector('[data-role="horizon"]');
  const pad = scroller.querySelector('[data-role="pad"]');
  const rocket = scroller.querySelector('[data-role="rocket"]');
  const plume = scroller.querySelector('[data-role="plume"]');
  const bL = scroller.querySelector('[data-role="booster-l"]');
  const bR = scroller.querySelector('[data-role="booster-r"]');
  const phase = scroller.querySelector('[data-role="phase"]');
  const altEl = scroller.querySelector('[data-role="alt"]');
  const velEl = scroller.querySelector('[data-role="vel"]');
  const pctEl = scroller.querySelector('[data-role="pct"]');
  const orbitBadge = scroller.querySelector('[data-role="orbit-badge"]');

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const r = Math.round(lerpNum(15, 3, p));
    const g = Math.round(lerpNum(36, 6, p));
    const b = Math.round(lerpNum(68, 18, p));
    sky.style.background = "linear-gradient(180deg, rgb(" + r + "," + g + "," + b + ") 0%, #09152b 65%, rgb(" + Math.round(lerpNum(30,6,p)) + "," + Math.round(lerpNum(58,12,p)) + "," + Math.round(lerpNum(92,28,p)) + ") 100%)";
    stars.style.opacity = clamp01((p - 0.15) * 1.4);
    pad.style.transform = "translateX(-50%) translateY(" + (p * 320) + "px)";
    horizon.style.transform = "translateY(" + (-p * 260) + "px) scale(" + (1 + p * 0.25) + ")";

    const liftY = -Math.pow(p, 0.9) * 230;
    const tilt = Math.max(0, (p - 0.42)) * 125;
    const driftX = Math.max(0, (p - 0.42)) * 165;
    rocket.style.transform = "translateX(calc(-50% + " + driftX + "px)) translateY(" + liftY + "px) rotate(" + tilt + "deg)";

    const flameScale = p < 0.03 ? 0.18 : 0.7 + Math.sin(p * 42) * 0.25 + clamp01(1 - p * 0.4) * 0.4;
    plume.style.transform = "scaleY(" + flameScale + ")";

    const sep = clamp01((p - 0.5) * 2.5);
    bL.style.transform = "translate(" + (-sep * 44) + "px," + (sep * 58) + "px) rotate(" + (-sep * 34) + "deg)";
    bL.style.opacity = 1 - sep * 0.7;
    bR.style.transform = "translate(" + (sep * 44) + "px," + (sep * 58) + "px) rotate(" + (sep * 34) + "deg)";
    bR.style.opacity = 1 - sep * 0.7;

    const alt = (Math.pow(p, 1.8) * 408).toFixed(1);
    const vel = Math.round(Math.pow(p, 1.35) * 7660);
    altEl.textContent = alt;
    velEl.textContent = vel.toLocaleString();
    pctEl.textContent = Math.round(p * 100) + "%";
    if (p < 0.08) phase.textContent = "T+00:00 PAD HOLD";
    else if (p < 0.42) phase.textContent = "T+01:12 MAX-Q ASCENT";
    else if (p < 0.72) phase.textContent = "T+02:45 BOOSTER SEP";
    else phase.textContent = "T+08:30 ORBITAL CRUISE";
    orbitBadge.style.opacity = clamp01((p - 0.72) * 3.5);
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   2. Sticky pinned sections — Apex-1 Watch 3-Chapter Morph
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["sticky-pinned-sections"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "380%",
    '<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:center;width:min(880px,92%);padding:20px;">' +
      '<div style="position:relative;height:260px;" data-role="copy-wrap">' +
        '<div data-step="0" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;transition:opacity 0.2s,transform 0.2s;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#22d3ee;letter-spacing:0.14em;">PINNED CHAPTER 01 / 03</span>' +
          '<h2 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:900;letter-spacing:-0.03em;margin:8px 0;">Sculpted Grade-5 Titanium</h2>' +
          '<p style="color:#94a3b8;line-height:1.55;font-size:0.94rem;">Milled from a single aerospace billet down to 0.02mm tolerance. The stage stays pinned while this spec evolves.</p>' +
        '</div>' +
        '<div data-step="1" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;opacity:0;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#fbbf24;letter-spacing:0.14em;">PINNED CHAPTER 02 / 03</span>' +
          '<h2 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:900;letter-spacing:-0.03em;margin:8px 0;">Calibre AX-09 Skeleton Core</h2>' +
          '<p style="color:#94a3b8;line-height:1.55;font-size:0.94rem;">28,800 vibrations per hour, silicon hairspring, and 72-hour twin-barrel reserve revealed inside the pinned frame.</p>' +
        '</div>' +
        '<div data-step="2" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;opacity:0;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#34d399;letter-spacing:0.14em;">PINNED CHAPTER 03 / 03</span>' +
          '<h2 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:900;letter-spacing:-0.03em;margin:8px 0;">300m Abyssal Seal</h2>' +
          '<p style="color:#94a3b8;line-height:1.55;font-size:0.94rem;">Triple-gasket crown locks shut under extreme pressure—once chapter 3 concludes, normal page flow resumes.</p>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:14px;">' +
        '<div data-role="watch" style="width:230px;height:230px;border-radius:50%;display:grid;place-items:center;position:relative;border:8px solid #334155;background:radial-gradient(circle,#1e293b,#090d16);box-shadow:0 28px 65px rgba(0,0,0,0.65);">' +
          '<svg width="176" height="176" viewBox="0 0 176 176">' +
            '<circle cx="88" cy="88" r="78" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>' +
            '<g data-role="gears" style="transform-origin:88px 88px;opacity:0.25;">' +
              '<circle cx="88" cy="88" r="46" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="10 7"/>' +
              '<circle cx="88" cy="88" r="26" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 5"/>' +
            '</g>' +
            '<line data-role="hand-h" x1="88" y1="88" x2="88" y2="52" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" style="transform-origin:88px 88px;"/>' +
            '<line data-role="hand-m" x1="88" y1="88" x2="88" y2="30" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round" style="transform-origin:88px 88px;"/>' +
            '<circle cx="88" cy="88" r="6" fill="#fbbf24"/>' +
          '</svg>' +
        '</div>' +
        '<div style="display:flex;gap:8px;" data-role="dots">' +
          '<span style="width:28px;height:4px;border-radius:99px;background:#22d3ee;"></span>' +
          '<span style="width:28px;height:4px;border-radius:99px;background:rgba(255,255,255,0.16);"></span>' +
          '<span style="width:28px;height:4px;border-radius:99px;background:rgba(255,255,255,0.16);"></span>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const steps = Array.from(scroller.querySelectorAll("[data-step]"));
  const dots = Array.from(scroller.querySelectorAll('[data-role="dots"] span'));
  const watch = scroller.querySelector('[data-role="watch"]');
  const gears = scroller.querySelector('[data-role="gears"]');
  const handH = scroller.querySelector('[data-role="hand-h"]');
  const handM = scroller.querySelector('[data-role="hand-m"]');
  const ringColors = ["#22d3ee", "#fbbf24", "#34d399"];

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const active = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    steps.forEach((s, i) => {
      const dist = Math.abs(p * 2 - i);
      const op = clamp01(1 - dist * 1.45);
      s.style.opacity = op;
      s.style.transform = "translateY(" + ((i - p * 2) * 32) + "px)";
    });
    dots.forEach((d, i) => { d.style.background = i === active ? ringColors[active] : "rgba(255,255,255,0.16)"; });
    watch.style.borderColor = ringColors[active];
    watch.style.boxShadow = "0 24px 65px rgba(0,0,0,0.65), 0 0 42px " + ringColors[active] + "44";
    gears.style.opacity = active === 1 ? "0.95" : "0.22";
    gears.style.transform = "rotate(" + (p * 360) + "deg)";
    handM.style.transform = "rotate(" + (p * 540) + "deg)";
    handH.style.transform = "rotate(" + (p * 95) + "deg)";
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   3. Multi-layer parallax depth — Alpine Dusk Range
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["multi-layer-parallax-depth"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "340%",
    '<div style="position:relative;width:100%;height:100%;overflow:hidden;background:linear-gradient(180deg,#1e1b4b 0%,#4c1d95 36%,#c2410c 72%,#f59e0b 100%);">' +
      '<div data-l="sun" style="position:absolute;left:50%;top:22%;width:180px;height:180px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,#fef08a 0%,#fb923c 55%,rgba(251,146,60,0) 75%);"></div>' +
      '<div data-l="title" style="position:absolute;left:0;right:0;top:16%;text-align:center;z-index:2;">' +
        '<div style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.22em;color:#fde68a;">ALTITUDE 4,478M // 5 LAYERS</div>' +
        '<h2 style="font-size:clamp(2.2rem,5vw,4.2rem);font-weight:900;letter-spacing:-0.04em;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,0.4);">VALHALLA RIDGE</h2>' +
      '</div>' +
      '<svg data-l="r1" viewBox="0 0 1200 320" preserveAspectRatio="none" style="position:absolute;left:-6%;bottom:110px;width:112%;height:260px;"><path d="M0 240 L140 120 L270 190 L430 70 L610 175 L780 95 L960 165 L1100 85 L1200 155 L1200 320 L0 320 Z" fill="#4338ca" opacity="0.72"/></svg>' +
      '<svg data-l="r2" viewBox="0 0 1200 320" preserveAspectRatio="none" style="position:absolute;left:-6%;bottom:70px;width:112%;height:250px;"><path d="M0 190 L190 90 L350 185 L520 110 L690 210 L890 85 L1080 180 L1200 120 L1200 320 L0 320 Z" fill="#312e81" opacity="0.9"/></svg>' +
      '<svg data-l="r3" viewBox="0 0 1200 300" preserveAspectRatio="none" style="position:absolute;left:-6%;bottom:20px;width:112%;height:230px;"><path d="M0 140 Q180 40 360 150 T760 130 T1200 110 L1200 300 L0 300 Z" fill="#1e1b4b"/></svg>' +
      '<svg data-l="r4" viewBox="0 0 1200 220" preserveAspectRatio="none" style="position:absolute;left:-8%;bottom:-14px;width:116%;height:190px;"><path d="M0 150 L50 85 L95 140 L150 55 L205 140 L290 120 L350 70 L410 135 L520 120 L600 95 L680 145 L790 60 L860 138 L940 75 L1010 142 L1090 50 L1160 135 L1200 100 L1200 220 L0 220 Z" fill="#090b16"/></svg>' +
      '<div data-role="speeds" style="position:absolute;top:16px;right:16px;font-family:var(--font-mono);font-size:0.68rem;padding:8px 10px;border-radius:10px;background:rgba(9,11,22,0.72);border:1px solid rgba(255,255,255,0.16);color:#e2e8f0;line-height:1.5;">' +
        'SUN: 0.15× &nbsp;|&nbsp; PEAK 1: 0.35×<br/>PEAK 2: 0.6× &nbsp;|&nbsp; TREES: 1.05×' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const sun = scroller.querySelector('[data-l="sun"]');
  const title = scroller.querySelector('[data-l="title"]');
  const r1 = scroller.querySelector('[data-l="r1"]');
  const r2 = scroller.querySelector('[data-l="r2"]');
  const r3 = scroller.querySelector('[data-l="r3"]');
  const r4 = scroller.querySelector('[data-l="r4"]');
  let mx = 0;

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    sun.style.transform = "translateX(calc(-50% + " + (mx * 10) + "px)) translateY(" + (p * 170) + "px) scale(" + (1 + p * 0.12) + ")";
    title.style.transform = "translateY(" + (p * 130) + "px)";
    title.style.opacity = clamp01(1 - p * 0.85);
    r1.style.transform = "translate(" + (mx * 14) + "px," + (p * 85) + "px)";
    r2.style.transform = "translate(" + (mx * 24) + "px," + (p * 42) + "px)";
    r3.style.transform = "translate(" + (mx * 34) + "px," + (-p * 26) + "px)";
    r4.style.transform = "translate(" + (mx * 46) + "px," + (-p * 64) + "px)";
  }
  function onMove(e) {
    const rect = container.getBoundingClientRect();
    mx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    update();
  }
  scroller.addEventListener("scroll", update, { passive: true });
  container.addEventListener("pointermove", onMove);
  update();
  return () => {
    scroller.removeEventListener("scroll", update);
    container.removeEventListener("pointermove", onMove);
  };
};

/* --------------------------------------------------------------------------
   4. Z-axis depth tunnel — Deep Ocean Descent
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["z-axis-depth-tunnel"] = function (container, ctx) {
  const zones = [
    { depth: "0 m", name: "Sunlight Zone", desc: "Photosynthesis, coral reefs, and bright turquoise refraction down to 200m.", color: "#22d3ee" },
    { depth: "200 m", name: "Twilight Zone", desc: "Less than 1% sunlight survives; lanternfish trigger delicate bioluminescence.", color: "#38bdf8" },
    { depth: "1,000 m", name: "Midnight Zone", desc: "Pitch black pressure at 100 atm. Cold water hovers cleanly near 4°C.", color: "#818cf8" },
    { depth: "4,000 m", name: "Abyssal Plain", desc: "Hydrothermal vents feed tube worms in complete absence of daylight.", color: "#a78bfa" },
    { depth: "10,929 m", name: "Challenger Deep", desc: "Bottom of the Mariana Trench—pressure exceeds 1,086 bar.", color: "#f472b6" }
  ];
  const cardsHtml = zones.map(z =>
    '<div data-zcard style="position:absolute;width:min(420px,82vw);height:210px;padding:24px;border-radius:22px;background:rgba(8,14,32,0.82);border:1px solid ' + z.color + '66;backdrop-filter:blur(12px);box-shadow:0 24px 60px rgba(0,0,0,0.6);display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-family:var(--font-mono);font-size:0.75rem;color:' + z.color + ';font-weight:800;">DEPTH // ' + z.depth + '</span>' +
        '<span style="width:10px;height:10px;border-radius:50%;background:' + z.color + ';box-shadow:0 0 12px ' + z.color + ';"></span>' +
      '</div>' +
      '<div><h3 style="font-size:1.55rem;font-weight:900;letter-spacing:-0.02em;margin-bottom:6px;">' + z.name + '</h3>' +
      '<p style="font-size:0.88rem;color:#cbd5e1;line-height:1.5;">' + z.desc + '</p></div>' +
    '</div>'
  ).join("");

  const { scroller, meter, hint, getP } = makeScrollStage(container, "460%",
    '<div data-role="ocean" style="position:relative;width:100%;height:100%;display:grid;place-items:center;perspective:1100px;overflow:hidden;">' +
      '<div style="position:relative;width:100%;height:260px;display:grid;place-items:center;transform-style:preserve-3d;">' + cardsHtml + '</div>' +
      '<div data-role="depth-hud" style="position:absolute;top:22px;right:24px;font-family:var(--font-mono);font-size:0.84rem;font-variant-numeric:tabular-nums;color:#22d3ee;">0 m</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const ocean = scroller.querySelector('[data-role="ocean"]');
  const hud = scroller.querySelector('[data-role="depth-hud"]');
  const cards = Array.from(scroller.querySelectorAll("[data-zcard]"));

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const blue = Math.round(lerpNum(92, 16, p));
    const green = Math.round(lerpNum(52, 8, p));
    ocean.style.background = "radial-gradient(circle at center, rgba(14," + green + "," + blue + ",0.95) 0%, #02040a 85%)";
    const f = p * (cards.length - 1);
    hud.textContent = Math.round(Math.pow(p, 1.55) * 10929).toLocaleString() + " m";
    cards.forEach((c, i) => {
      const d = i - f;
      const z = -d * 540;
      const y = d * 18;
      const x = (i % 2 === 0 ? -1 : 1) * Math.min(Math.abs(d), 1) * 90;
      const op = d < -0.65 ? 0 : d > 2.6 ? 0 : d < 0 ? clamp01(1 + d * 1.6) : clamp01(1 - d * 0.36);
      c.style.transform = "translate3d(" + x + "px," + y + "px," + z + "px) rotateY(" + (d * (i % 2 === 0 ? 12 : -12)) + "deg)";
      c.style.opacity = op;
      c.style.zIndex = Math.round(50 - Math.abs(d) * 10);
    });
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   5. Exploded-view 3D stack — Nova Watch Ultra Hardware Teardown
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["exploded-view-3d-stack"] = function (container, ctx) {
  const layers = [
    { name: "Sapphire Crystal", sub: "Flat 2.2mm diamond-hard cover", bg: "linear-gradient(135deg,rgba(224,242,254,0.42),rgba(56,189,248,0.22))", bdr: "#bae6fd" },
    { name: "LTPO OLED Matrix", sub: "3,000 nits peak • 1Hz Always-On", bg: "linear-gradient(135deg,rgba(15,23,42,0.94),rgba(30,41,59,0.94))", bdr: "#22d3ee" },
    { name: "S10 Neural SiP", sub: "Dual-core 64-bit • 4-core NPU", bg: "linear-gradient(135deg,rgba(6,78,59,0.92),rgba(16,185,129,0.55))", bdr: "#34d399" },
    { name: "Thermal Li-Ion Core", sub: "564 mAh • 72h Expedition Mode", bg: "linear-gradient(135deg,rgba(120,53,15,0.92),rgba(245,158,11,0.58))", bdr: "#fbbf24" },
    { name: "Grade-5 Titanium Case", sub: "CNC-milled 49mm unibody shell", bg: "linear-gradient(135deg,rgba(51,65,85,0.96),rgba(15,23,42,0.96))", bdr: "#94a3b8" }
  ];
  const stackHtml = layers.map((l, i) =>
    '<div data-slab="' + i + '" style="position:absolute;inset:0;border-radius:36px;background:' + l.bg + ';border:1.5px solid ' + l.bdr + ';display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:12px;box-shadow:0 20px 45px rgba(0,0,0,0.55);backdrop-filter:blur(8px);">' +
      '<strong style="font-size:0.9rem;letter-spacing:0.02em;color:#fff;">' + l.name + '</strong>' +
      '<span style="font-size:0.7rem;color:#e2e8f0;margin-top:3px;">' + l.sub + '</span>' +
    '</div>'
  ).join("");

  const { scroller, meter, hint, getP } = makeScrollStage(container, "340%",
    '<div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:24px;gap:18px;background:radial-gradient(circle at 35% 50%,rgba(34,211,238,0.14),#06080f 70%);">' +
      '<div style="display:grid;place-items:center;perspective:1100px;height:340px;">' +
        '<div data-role="stack" style="position:relative;width:190px;height:215px;transform-style:preserve-3d;">' + stackHtml + '</div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px;max-width:360px;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#22d3ee;letter-spacing:0.14em;">EXPLODED ASSEMBLY // <span data-role="gap">0%</span></span>' +
        '<h2 style="font-size:clamp(1.45rem,2.6vw,2.1rem);font-weight:900;letter-spacing:-0.03em;">Nova Watch Ultra</h2>' +
        '<div data-role="list" style="display:grid;gap:6px;">' +
          layers.map((l, i) => '<div data-row="' + i + '" style="display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);font-size:0.8rem;background:rgba(255,255,255,0.03);"><strong>0' + (i + 1) + ' ' + l.name + '</strong><span style="color:#94a3b8;font-family:var(--font-mono);font-size:0.7rem;">Z+' + (4 - i) + '</span></div>').join("") +
        '</div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const stack = scroller.querySelector('[data-role="stack"]');
  const slabs = Array.from(scroller.querySelectorAll("[data-slab]"));
  const rows = Array.from(scroller.querySelectorAll("[data-row]"));
  const gapEl = scroller.querySelector('[data-role="gap"]');

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const spread = 6 + p * 64;
    gapEl.textContent = Math.round(p * 100) + "%";
    stack.style.transform = "rotateX(" + (62 - p * 10) + "deg) rotateZ(" + (-36 + p * 22) + "deg)";
    slabs.forEach((s, i) => {
      const z = (2 - i) * spread;
      s.style.transform = "translateZ(" + z + "px)";
    });
    const active = Math.min(4, Math.floor(p * 5));
    rows.forEach((r, i) => {
      r.style.borderColor = i === active ? layers[i].bdr : "rgba(255,255,255,0.1)";
      r.style.background = i === active ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.03)";
    });
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   6. Horizontal scroll gallery — Orbital Missions Strip
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["horizontal-scroll-gallery"] = function (container, ctx) {
  const items = [
    { yr: "1969", code: "APOLLO 11", title: "Sea of Tranquility", color: "#fbbf24", desc: "First human lunar landing—384,400 km from home on 32KB guidance memory." },
    { yr: "1977", code: "VOYAGER 2", title: "Grand Planetary Tour", color: "#22d3ee", desc: "Sole spacecraft to fly past Jupiter, Saturn, Uranus, and Neptune." },
    { yr: "2004", code: "CASSINI", title: "Saturnian Rings", color: "#a78bfa", desc: "Thirteen years orbiting Saturn plus the historic Huygens descent onto Titan." },
    { yr: "2021", code: "JWST", title: "First Light Infrared", color: "#f97316", desc: "Eighteen gold-beryllium mirror segments unfolding at Lagrange Point L2." },
    { yr: "2026", code: "ARTEMIS", title: "South Pole Return", color: "#34d399", desc: "Next-generation lunar orbit and permanently shadowed crater exploration." }
  ];
  const cards = items.map((m, i) =>
    '<div data-hcard style="flex:0 0 320px;height:300px;border-radius:22px;padding:24px;background:linear-gradient(155deg,#111727,#070a12);border:1px solid ' + m.color + '55;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 26px 55px rgba(0,0,0,0.6);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.72rem;">' +
        '<span style="color:' + m.color + ';font-weight:800;">' + m.code + '</span><span style="color:#94a3b8;">' + m.yr + '</span>' +
      '</div>' +
      '<div style="height:86px;border-radius:14px;background:radial-gradient(circle at 30% 35%,' + m.color + '44,rgba(255,255,255,0.03) 70%);border:1px solid rgba(255,255,255,0.08);display:grid;place-items:center;font-family:var(--font-mono);font-size:2.2rem;font-weight:900;color:' + m.color + ';">0' + (i + 1) + '</div>' +
      '<div><h3 style="font-size:1.3rem;font-weight:900;margin-bottom:5px;">' + m.title + '</h3><p style="font-size:0.84rem;color:#94a3b8;line-height:1.45;">' + m.desc + '</p></div>' +
    '</div>'
  ).join("");

  const { scroller, meter, hint, getP } = makeScrollStage(container, "380%",
    '<div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden;background:#050811;">' +
      '<div style="margin-bottom:18px;text-align:center;">' +
        '<div style="font-family:var(--font-mono);font-size:0.7rem;color:#a78bfa;letter-spacing:0.16em;">VERTICAL SCROLL → LATERAL MOTION</div>' +
        '<h2 style="font-size:clamp(1.4rem,2.6vw,2rem);font-weight:900;margin-top:4px;">Deep Space Archive</h2>' +
      '</div>' +
      '<div style="width:100%;overflow:hidden;perspective:1100px;padding:10px 0;">' +
        '<div data-role="strip" style="display:flex;gap:34px;padding:0 calc(50% - 160px);will-change:transform;">' + cards + '</div>' +
      '</div>' +
      '<div style="width:min(480px,78%);height:4px;background:rgba(255,255,255,0.12);border-radius:99px;margin-top:20px;overflow:hidden;">' +
        '<div data-role="hbar" style="height:100%;width:0%;background:linear-gradient(90deg,#fbbf24,#22d3ee,#a78bfa,#34d399);"></div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const strip = scroller.querySelector('[data-role="strip"]');
  const hbar = scroller.querySelector('[data-role="hbar"]');
  const hcards = Array.from(strip.querySelectorAll("[data-hcard]"));

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hbar.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const maxShift = Math.max(0, strip.scrollWidth - scroller.clientWidth);
    strip.style.transform = "translate3d(" + (-p * maxShift) + "px,0,0)";
    const cx = scroller.getBoundingClientRect().left + scroller.clientWidth / 2;
    hcards.forEach(card => {
      const r = card.getBoundingClientRect();
      const diff = Math.max(-1.4, Math.min(1.4, (r.left + r.width / 2 - cx) / (scroller.clientWidth * 0.55)));
      card.style.transform = "rotateY(" + (-diff * 20) + "deg) scale(" + (1 - Math.abs(diff) * 0.1) + ")";
      card.style.opacity = Math.max(0.32, 1 - Math.abs(diff) * 0.42);
    });
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   7. Clip-path / mask wipe reveal — Four Geometric Reveals
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["clip-path-mask-wipe-reveal"] = function (container, ctx) {
  const plates = [
    { label: "01 • CIRCLE IRIS", title: "SOLSTICE", bg: "linear-gradient(135deg,#f59e0b 0%,#dc2626 100%)", sub: "clip-path: circle(r at 50% 50%)" },
    { label: "02 • DIAGONAL BLADE", title: "MONOLITH", bg: "linear-gradient(135deg,#0f172a 0%,#0891b2 100%)", sub: "clip-path: polygon(...)" },
    { label: "03 • SPLIT CURTAIN", title: "EQUINOX", bg: "linear-gradient(135deg,#4c1d95 0%,#ec4899 100%)", sub: "clip-path: inset(0 h 0 h)" },
    { label: "04 • DIAMOND EXPAND", title: "ZENITH", bg: "linear-gradient(135deg,#064e3b 0%,#10b981 100%)", sub: "clip-path: polygon(50% 0, 100% 50%...)" }
  ];
  const plateHtml = plates.map((pl, i) =>
    '<div data-plate="' + i + '" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:' + pl.bg + ';color:#fff;will-change:clip-path;">' +
      '<span style="font-family:var(--font-mono);font-size:0.76rem;letter-spacing:0.2em;opacity:0.9;">' + pl.label + '</span>' +
      '<h2 style="font-size:clamp(2.8rem,7vw,5.4rem);font-weight:900;letter-spacing:-0.05em;margin:8px 0;">' + pl.title + '</h2>' +
      '<code style="font-family:var(--font-mono);font-size:0.78rem;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,0.32);">' + pl.sub + '</code>' +
    '</div>'
  ).join("");

  const { scroller, meter, hint, getP } = makeScrollStage(container, "400%",
    '<div style="position:relative;width:100%;height:100%;background:#090b12;overflow:hidden;">' +
      '<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#94a3b8;">' +
        '<span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.16em;">BASE LAYER 00</span>' +
        '<h2 style="font-size:2.4rem;font-weight:900;color:#fff;margin-top:6px;">Scroll to slice open masks</h2>' +
      '</div>' +
      plateHtml +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const els = Array.from(scroller.querySelectorAll("[data-plate]"));

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);

    // 4 segments across 0..1
    const s0 = clamp01(p / 0.25);
    const s1 = clamp01((p - 0.25) / 0.25);
    const s2 = clamp01((p - 0.50) / 0.25);
    const s3 = clamp01((p - 0.75) / 0.25);

    els[0].style.clipPath = "circle(" + (s0 * 80) + "% at 50% 50%)";
    els[1].style.clipPath = "polygon(0 0, " + (s1 * 130) + "% 0, " + Math.max(0, s1 * 130 - 30) + "% 100%, 0 100%)";
    const h = (1 - s2) * 50;
    els[2].style.clipPath = "inset(0 " + h + "% 0 " + h + "%)";
    const d = s3 * 115;
    els[3].style.clipPath = "polygon(50% " + (50 - d) + "%, " + (50 + d) + "% 50%, 50% " + (50 + d) + "%, " + (50 - d) + "% 50%)";
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   8. SVG path drawing on scroll — Voyager Trajectory
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["svg-path-drawing-on-scroll"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "380%",
    '<div style="position:relative;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px;background:radial-gradient(circle at 20% 20%,rgba(56,189,248,0.14),#050811 68%);">' +
      '<div style="font-family:var(--font-mono);font-size:0.72rem;color:#38bdf8;letter-spacing:0.15em;margin-bottom:8px;">VOYAGER GRAND TOUR // STROKE-DASHOFFSET SCRUB</div>' +
      '<svg data-role="svg" viewBox="0 0 860 360" style="width:min(860px,96%);height:auto;max-height:380px;">' +
        '<path d="M 70 290 C 180 280, 210 110, 320 130 C 430 150, 410 270, 525 250 C 640 230, 625 90, 790 85" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3" stroke-dasharray="6 8"/>' +
        '<path data-role="route" d="M 70 290 C 180 280, 210 110, 320 130 C 430 150, 410 270, 525 250 C 640 230, 625 90, 790 85" fill="none" stroke="url(#voyGrad)" stroke-width="4.5" stroke-linecap="round"/>' +
        '<defs><linearGradient id="voyGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>' +
        '<g data-node="0"><circle cx="70" cy="290" r="10" fill="#38bdf8"/><text x="70" y="325" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">EARTH 1977</text></g>' +
        '<g data-node="1"><circle cx="320" cy="130" r="12" fill="#f59e0b"/><text x="320" y="102" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">JUPITER 1979</text></g>' +
        '<g data-node="2"><circle cx="525" cy="250" r="12" fill="#fbbf24"/><text x="525" y="286" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">SATURN 1981</text></g>' +
        '<g data-node="3"><circle cx="670" cy="142" r="10" fill="#2dd4bf"/><text x="670" y="176" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">URANUS 1986</text></g>' +
        '<g data-node="4"><circle cx="790" cy="85" r="11" fill="#a78bfa"/><text x="790" y="58" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">NEPTUNE 1989</text></g>' +
        '<circle data-role="probe" cx="70" cy="290" r="7" fill="#fff" style="filter:drop-shadow(0 0 10px #38bdf8);"/>' +
      '</svg>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const route = scroller.querySelector('[data-role="route"]');
  const probe = scroller.querySelector('[data-role="probe"]');
  const nodes = Array.from(scroller.querySelectorAll("[data-node]"));
  const totalLen = route.getTotalLength();
  route.style.strokeDasharray = totalLen;
  route.style.strokeDashoffset = totalLen;
  const thresholds = [0, 0.28, 0.56, 0.78, 0.96];

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    route.style.strokeDashoffset = totalLen * (1 - p);
    const pt = route.getPointAtLength(totalLen * p);
    probe.setAttribute("cx", pt.x);
    probe.setAttribute("cy", pt.y);
    nodes.forEach((n, i) => {
      const on = p >= thresholds[i] - 0.02;
      n.style.opacity = on ? "1" : "0.28";
      n.style.transition = "opacity 0.25s";
    });
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   9. Apple-style scroll-scrubbed canvas — Procedural 3D Machined Torus
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["apple-style-scroll-scrubbed-canvas"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "400%",
    '<div style="position:relative;width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at center,#111827 0%,#03050a 72%);">' +
      '<canvas data-role="c3d" style="width:100%;height:100%;display:block;"></canvas>' +
      '<div style="position:absolute;left:24px;top:24px;font-family:var(--font-mono);">' +
        '<div style="font-size:0.68rem;letter-spacing:0.15em;color:#94a3b8;">STUDIO 3D FRAME SCRUB</div>' +
        '<div data-role="frame-lbl" style="font-size:1.35rem;font-weight:800;font-variant-numeric:tabular-nums;color:#f8fafc;margin-top:2px;">FRAME 001 / 120</div>' +
      '</div>' +
      '<div data-role="cap" style="position:absolute;right:24px;bottom:48px;text-align:right;max-width:260px;">' +
        '<div style="font-size:1.2rem;font-weight:800;letter-spacing:-0.02em;">Machined Titanium Coil</div>' +
        '<p style="font-size:0.8rem;color:#94a3b8;margin-top:4px;">Pure JS 3D vertex projection + depth-sorted studio lighting scrubbed by scroll.</p>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const canvas = scroller.querySelector('[data-role="c3d"]');
  const gctx = canvas.getContext("2d");
  const frameLbl = scroller.querySelector('[data-role="frame-lbl"]');

  // Precompute parametric torus-knot style rings (crisp 60fps geometry)
  const uSteps = 44, vSteps = 16;
  const R = 1.65, rTube = 0.56;
  const quads = [];
  function torusPt(u, v) {
    const cu = Math.cos(u), su = Math.sin(u);
    const cv = Math.cos(v), sv = Math.sin(v);
    const x = (R + rTube * cv) * cu;
    const y = (R + rTube * cv) * su;
    const z = rTube * sv;
    return [x, y, z];
  }
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < vSteps; j++) {
      const u0 = (i / uSteps) * Math.PI * 2;
      const u1 = ((i + 1) / uSteps) * Math.PI * 2;
      const v0 = (j / vSteps) * Math.PI * 2;
      const v1 = ((j + 1) / vSteps) * Math.PI * 2;
      const p0 = torusPt(u0, v0), p1 = torusPt(u1, v0), p2 = torusPt(u1, v1), p3 = torusPt(u0, v1);
      const um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
      const nx = Math.cos(vm) * Math.cos(um);
      const ny = Math.cos(vm) * Math.sin(um);
      const nz = Math.sin(vm);
      quads.push({ pts: [p0, p1, p2, p3], n: [nx, ny, nz], band: i % 4 === 0 });
    }
  }

  function rot(pt, ax, ay) {
    let x = pt[0], y = pt[1], z = pt[2];
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const y1 = y * cx - z * sx, z1 = y * sx + z * cx;
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
    return [x2, y1, z2];
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(100, Math.round(rect.width));
    const h = Math.max(100, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr; canvas.height = h * dpr;
    }
    gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gctx.clearRect(0, 0, w, h);

    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = clamp01(1 - p * 4);
    const frameNo = Math.max(1, Math.min(120, Math.round(p * 119) + 1));
    frameLbl.textContent = "FRAME " + String(frameNo).padStart(3, "0") + " / 120";

    const ax = 0.65 + p * Math.PI * 1.4;
    const ay = 0.4 + p * Math.PI * 2.2;
    const scale = Math.min(w, h) * 0.23 * (1 + Math.sin(p * Math.PI) * 0.18);
    const camZ = 6.2;
    const lx = Math.cos(p * Math.PI * 2) * 0.8, ly = -0.65, lz = 0.8;
    const lLen = Math.hypot(lx, ly, lz);

    const projected = quads.map(q => {
      const rp = q.pts.map(pt => rot(pt, ax, ay));
      const rn = rot(q.n, ax, ay);
      const avgZ = (rp[0][2] + rp[1][2] + rp[2][2] + rp[3][2]) / 4;
      const diff = Math.max(0, (rn[0] * lx + rn[1] * ly + rn[2] * lz) / lLen);
      const spec = Math.pow(Math.max(0, rn[2] * 0.7 + diff * 0.5), 8);
      return { rp, avgZ, diff, spec, band: q.band };
    }).sort((a, b) => a.avgZ - b.avgZ);

    projected.forEach(q => {
      if (q.avgZ < -2.2) return;
      gctx.beginPath();
      q.rp.forEach((pt, idx) => {
        const s = camZ / (camZ - pt[2]);
        const px = w / 2 + pt[0] * s * scale;
        const py = h / 2 + pt[1] * s * scale;
        if (idx === 0) gctx.moveTo(px, py); else gctx.lineTo(px, py);
      });
      gctx.closePath();
      const base = q.band ? 48 : 26;
      const cr = Math.round(base + q.diff * 115 + q.spec * 120);
      const cg = Math.round(base + 12 + q.diff * 145 + q.spec * 110);
      const cb = Math.round(base + 30 + q.diff * 175 + q.spec * 110);
      gctx.fillStyle = "rgb(" + Math.min(255, cr) + "," + Math.min(255, cg) + "," + Math.min(255, cb) + ")";
      gctx.fill();
      gctx.strokeStyle = q.band ? "rgba(34,211,238,0.22)" : "rgba(255,255,255,0.06)";
      gctx.lineWidth = 0.7;
      gctx.stroke();
    });
  }

  scroller.addEventListener("scroll", draw, { passive: true });
  window.addEventListener("resize", draw);
  draw();
  return () => {
    scroller.removeEventListener("scroll", draw);
    window.removeEventListener("resize", draw);
  };
};
