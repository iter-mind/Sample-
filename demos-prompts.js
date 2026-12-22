/* ==========================================================================
   demos-prompts.js — 4 Full Multi-Section Mini-Website Power Prompt Samples
   ========================================================================== */

window.ATLAS_RENDERERS = window.ATLAS_RENDERERS || {};

/* --------------------------------------------------------------------------
   32. Apple-style explainer — CHRONOS-X Titanium Headphones
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["power-apple-explainer"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "420%",
    '<div style="width:100%;height:100%;background:#050505;color:#f5f5f7;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;padding:clamp(18px,4vw,42px);gap:24px;">' +
      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.18em;color:#ff5a1f;">● CHRONOS-X // TITANIUM</span>' +
        '<h1 data-role="title" style="font-size:clamp(2rem,4vw,3.3rem);font-weight:900;letter-spacing:-0.04em;line-height:0.98;">Pure silence,<br/>machined.</h1>' +
        '<p data-role="copy" style="font-size:0.92rem;color:#a1a1aa;line-height:1.6;max-width:40ch;">Scroll to disassemble the five-layer acoustic core. Monochrome chassis, single burnt-orange signal accent, crisp 1px hairlines.</p>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #262626;border-bottom:1px solid #262626;padding:12px 0;gap:12px;font-family:var(--font-mono);margin-top:6px;">' +
          '<div><strong style="display:block;font-size:1.1rem;color:#ff5a1f;" data-role="spec1">48 dB</strong><span style="font-size:0.65rem;color:#737373;">ANC DEPTH</span></div>' +
          '<div><strong style="display:block;font-size:1.1rem;">62 hrs</strong><span style="font-size:0.65rem;color:#737373;">BATTERY</span></div>' +
          '<div><strong style="display:block;font-size:1.1rem;">254 g</strong><span style="font-size:0.65rem;color:#737373;">MASS</span></div>' +
        '</div>' +
        '<div><span style="display:inline-block;padding:10px 20px;border-radius:999px;background:#ff5a1f;color:#050505;font-weight:800;font-size:0.84rem;">Pre-order — $549</span></div>' +
      '</div>' +
      '<div style="display:grid;place-items:center;perspective:1100px;height:360px;">' +
        '<div data-role="stack" style="position:relative;width:190px;height:190px;transform-style:preserve-3d;">' +
          [
            ["Acoustic Mesh", "linear-gradient(135deg,#27272a,#09090b)", "#52525b"],
            ["50mm Beryllium", "linear-gradient(135deg,#ff5a1f,#9a3412)", "#ff8a5c"],
            ["Damping Chamber", "linear-gradient(135deg,#18181b,#27272a)", "#71717a"],
            ["H10 DSP Board", "linear-gradient(135deg,#09090b,#1c1917)", "#ff5a1f"],
            ["Titanium Shell", "linear-gradient(135deg,#52525b,#18181b)", "#a1a1aa"]
          ].map((l, i) =>
            '<div data-disc="' + i + '" style="position:absolute;inset:0;border-radius:50%;background:' + l[1] + ';border:1.5px solid ' + l[2] + ';display:grid;place-items:center;box-shadow:0 22px 45px rgba(0,0,0,0.75);font-family:var(--font-mono);font-size:0.68rem;font-weight:800;color:#fff;text-align:center;">' + l[0] + '</div>'
          ).join("") +
        '</div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const stack = scroller.querySelector('[data-role="stack"]');
  const discs = Array.from(scroller.querySelectorAll("[data-disc]"));
  const title = scroller.querySelector('[data-role="title"]');
  const copy = scroller.querySelector('[data-role="copy"]');
  const spec1 = scroller.querySelector('[data-role="spec1"]');

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = Math.max(0, Math.min(1, 1 - p * 4));
    const spread = 8 + p * 60;
    stack.style.transform = "rotateX(" + (62 - p * 14) + "deg) rotateZ(" + (-28 + p * 48) + "deg)";
    discs.forEach((d, i) => { d.style.transform = "translateZ(" + ((2 - i) * spread) + "px)"; });
    if (p < 0.35) {
      title.innerHTML = "Pure silence,<br/>machined.";
      copy.textContent = "CNC-turned Grade-5 titanium shell eliminates harmonic resonance across the entire audible spectrum.";
      spec1.textContent = "48 dB";
    } else if (p < 0.7) {
      title.innerHTML = "Beryllium<br/>precision.";
      copy.textContent = "Custom 50mm beryllium dome paired with the H10 DSP samples room reflections 48,000 times per second.";
      spec1.textContent = "0.004%";
    } else {
      title.innerHTML = "Built for<br/>deep focus.";
      copy.textContent = "Sixty-two hours on a single USB-C charge. Acoustic layers lock effortlessly back into travel form.";
      spec1.textContent = "62 hrs";
    }
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   33. Ultra-crisp SaaS / study dashboard — PulseOS Command Hub
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["power-linear-dashboard"] = function (container) {
  let tab = "Overview";
  const tasks = [
    { id: "STD-104", txt: "Complete Exemptions Ch. 11 mock quiz", done: false },
    { id: "STD-108", txt: "Review Circular 245/02/2025-GST note", done: true },
    { id: "STD-112", txt: "Revise Entry 3A 25% threshold rule", done: false }
  ];
  let seconds = 1524;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#050507;color:#f8fafc;padding:20px;display:flex;flex-direction:column;gap:14px;overflow-y:auto;";
  container.appendChild(wrap);

  function fmt(s) {
    const m = Math.floor(s / 60), sec = s % 60;
    return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  }

  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,0.04);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);">' +
        '<div style="display:flex;align-items:center;gap:10px;"><span style="width:9px;height:9px;border-radius:50%;background:#22d3ee;"></span><strong style="font-size:0.9rem;">PulseOS</strong><span style="font-family:var(--font-mono);font-size:0.66rem;color:#71717a;">WORKSPACE v3</span></div>' +
        '<div data-role="tabbar" style="position:relative;display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#0f131f;border:1px solid rgba(255,255,255,0.08);">' +
          '<div data-role="tpill" style="position:absolute;top:4px;left:0;height:calc(100% - 8px);border-radius:999px;background:#f8fafc;transition:transform 0.3s cubic-bezier(0.22,1.2,0.36,1),width 0.3s;"></div>' +
          ["Overview", "Focus Queue", "Metrics"].map(t =>
            '<button data-tb="' + t + '" style="position:relative;z-index:1;border:none;background:transparent;padding:5px 12px;border-radius:999px;font-size:0.74rem;font-weight:700;cursor:pointer;color:' + (tab === t ? "#050507" : "#94a3b8") + ';">' + t + '</button>'
          ).join("") +
        '</div>' +
        '<span data-role="clk" style="font-family:var(--font-mono);font-size:0.8rem;font-variant-numeric:tabular-nums;color:#34d399;">● ' + fmt(seconds) + '</span>' +
      '</div>' +
      (tab === "Overview" ?
        '<div data-role="sgrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">' +
          [
            ["FOCUS STREAK", "14 Days", "+3 vs last week", "#22d3ee"],
            ["ACCURACY RATE", "92.6%", "Last 48 cards", "#34d399"],
            ["DAILY TARGET", "3.2 / 4h", "80% complete", "#a78bfa"]
          ].map(k =>
            '<div class="spot-card" style="--card-glow:' + k[3] + '88;"><div class="spot-card-inner" style="padding:18px;gap:6px;"><span style="font-family:var(--font-mono);font-size:0.68rem;color:#71717a;">' + k[0] + '</span><strong style="font-size:1.7rem;font-variant-numeric:tabular-nums;color:' + k[3] + ';">' + k[1] + '</strong><span style="font-size:0.76rem;color:#94a3b8;">' + k[2] + '</span></div></div>'
          ).join("") +
          '<div style="grid-column:span 2;border-radius:16px;border:1px solid rgba(255,255,255,0.09);background:#0c0f18;padding:18px;">' +
            '<div style="display:flex;justify-content:space-between;margin-bottom:14px;font-family:var(--font-mono);font-size:0.7rem;color:#94a3b8;"><span>WEEKLY MOMENTUM</span><span>28.4 HRS</span></div>' +
            '<div style="display:flex;align-items:flex-end;gap:10px;height:120px;">' +
              [42,68,54,88,76,95,62].map((h, i) => '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;"><div style="width:100%;height:' + h + '%;border-radius:7px;background:linear-gradient(180deg,#22d3ee,#6366f1);"></div><span style="font-family:var(--font-mono);font-size:0.65rem;color:#64748b;">' + "MTWTFSS"[i] + '</span></div>').join("") +
            '</div>' +
          '</div>' +
          '<div style="border-radius:16px;border:1px solid rgba(255,255,255,0.09);background:#0c0f18;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#71717a;">NEXT SESSION</span>' +
            '<div><strong style="font-size:1rem;">Indirect Tax Drill</strong><p style="font-size:0.78rem;color:#94a3b8;margin-top:4px;">Exemptions &amp; Circulars</p></div>' +
            '<button data-tb="Focus Queue" style="padding:8px 12px;border-radius:8px;border:none;background:#22d3ee;color:#05080f;font-weight:800;font-size:0.76rem;cursor:pointer;">Open Queue →</button>' +
          '</div>' +
        '</div>' :
      tab === "Focus Queue" ?
        '<div style="border-radius:16px;border:1px solid rgba(255,255,255,0.09);background:#0c0f18;padding:18px;display:flex;flex-direction:column;gap:12px;">' +
          '<div style="display:flex;gap:8px;"><input data-role="inp" placeholder="Add study task and press Enter..." style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#050507;color:#fff;outline:none;font-size:0.84rem;"/><button data-role="add" style="padding:10px 16px;border-radius:10px;border:none;background:#f8fafc;color:#050507;font-weight:800;cursor:pointer;">Add</button></div>' +
          tasks.map((t, i) =>
            '<div data-tsk="' + i + '" style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.07);cursor:pointer;">' +
              '<span style="width:16px;height:16px;border-radius:5px;border:1.5px solid ' + (t.done ? "#34d399" : "#64748b") + ';background:' + (t.done ? "#34d399" : "transparent") + ';display:grid;place-items:center;color:#05080f;font-size:0.65rem;font-weight:900;">' + (t.done ? "✓" : "") + '</span>' +
              '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#71717a;">' + t.id + '</span>' +
              '<span style="font-size:0.84rem;' + (t.done ? "text-decoration:line-through;color:#64748b;" : "") + '">' + t.txt + '</span>' +
            '</div>'
          ).join("") +
        '</div>' :
        '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">' +
          '<div style="border-radius:16px;border:1px solid rgba(255,255,255,0.09);background:#0c0f18;padding:22px;"><span style="font-family:var(--font-mono);font-size:0.7rem;color:#71717a;">DEEP WORK RATIO</span><div style="font-size:2.4rem;font-weight:900;color:#22d3ee;font-variant-numeric:tabular-nums;margin:8px 0;">78.4%</div><p style="font-size:0.82rem;color:#94a3b8;">Zero context switching during morning blocks.</p></div>' +
          '<div style="border-radius:16px;border:1px solid rgba(255,255,255,0.09);background:#0c0f18;padding:22px;"><span style="font-family:var(--font-mono);font-size:0.7rem;color:#71717a;">RECALL VELOCITY</span><div style="font-size:2.4rem;font-weight:900;color:#34d399;font-variant-numeric:tabular-nums;margin:8px 0;">4.1s</div><p style="font-size:0.82rem;color:#94a3b8;">Average answer speed across Entry drills.</p></div>' +
        '</div>');

    // Sliding pill positioning
    const bar = wrap.querySelector('[data-role="tabbar"]');
    const pill = wrap.querySelector('[data-role="tpill"]');
    const actBtn = bar.querySelector('[data-tb="' + tab + '"]');
    if (actBtn && pill) {
      pill.style.width = actBtn.offsetWidth + "px";
      pill.style.transform = "translateX(" + actBtn.offsetLeft + "px)";
    }
    wrap.querySelectorAll("[data-tb]").forEach(b => b.onclick = () => { tab = b.dataset.tb; render(); });
    const sgrid = wrap.querySelector('[data-role="sgrid"]');
    if (sgrid) {
      const scards = Array.from(sgrid.querySelectorAll(".spot-card"));
      sgrid.onpointermove = (e) => scards.forEach(c => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    }
    wrap.querySelectorAll("[data-tsk]").forEach(el => el.onclick = () => { tasks[Number(el.dataset.tsk)].done = !tasks[Number(el.dataset.tsk)].done; render(); });
    const addBtn = wrap.querySelector('[data-role="add"]');
    const inp = wrap.querySelector('[data-role="inp"]');
    if (addBtn && inp) {
      const doAdd = () => {
        const val = inp.value.trim();
        if (!val) return;
        tasks.unshift({ id: "STD-" + (115 + tasks.length), txt: val, done: false });
        render();
      };
      addBtn.onclick = doAdd;
      inp.onkeydown = (e) => { if (e.key === "Enter") doAdd(); };
    }
  }
  render();
  const timer = setInterval(() => {
    seconds++;
    const clk = wrap.querySelector('[data-role="clk"]');
    if (clk) clk.textContent = "● " + fmt(seconds);
  }, 1000);
  return () => clearInterval(timer);
};

/* --------------------------------------------------------------------------
   34. Editorial magazine vibe — ATELIER NO. 09 Swiss Journal
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["power-editorial-magazine"] = function (container, ctx) {
  const { scroller, meter, hint, getP } = makeScrollStage(container, "340%",
    '<div style="position:relative;width:100%;height:100%;background:#f4f0e8;color:#141414;overflow:hidden;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div class="grain-layer" style="opacity:0.2;"></div>' +
      '<div style="position:relative;z-index:2;display:flex;justify-content:space-between;border-bottom:1px solid #141414;padding-bottom:10px;font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.14em;">' +
        '<span>ATELIER NO. 09</span><span>CONCRETE &amp; LIGHT</span><span style="color:#c83e2b;">MONOGRAPH</span>' +
      '</div>' +
      '<div style="position:relative;z-index:2;overflow:hidden;padding:8px 0;">' +
        '<div data-role="kin" style="font-family:var(--font-serif);font-size:clamp(2.4rem,6vw,4.8rem);font-weight:900;white-space:nowrap;letter-spacing:-0.04em;line-height:0.95;">Form Follows Daylight &nbsp;—&nbsp; Brutalist Quiet</div>' +
      '</div>' +
      '<div style="position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;height:250px;">' +
        '<div style="position:relative;height:100%;border:1px solid #141414;overflow:hidden;background:#e4dfd4;">' +
          '<div data-role="pl1" style="position:absolute;inset:0;background:linear-gradient(160deg,#1c1917 0%,#78716c 55%,#d6d3d1 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:18px;color:#fff;">' +
            '<span style="font-family:var(--font-mono);font-size:0.68rem;">PLATE 01</span><strong style="font-family:var(--font-serif);font-size:1.35rem;">Cast Shadow Atrium</strong>' +
          '</div>' +
        '</div>' +
        '<div style="position:relative;height:100%;border:1px solid #141414;overflow:hidden;background:#e4dfd4;">' +
          '<div data-role="pl2" style="position:absolute;inset:0;background:linear-gradient(145deg,#c83e2b 0%,#451a03 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:18px;color:#fff;">' +
            '<span style="font-family:var(--font-mono);font-size:0.68rem;">PLATE 02</span><strong style="font-family:var(--font-serif);font-size:1.35rem;">Vermilion Stairwell</strong>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="position:relative;z-index:2;border-top:1px solid #141414;padding-top:10px;display:flex;justify-content:space-between;font-size:0.78rem;color:#44403c;">' +
        '<span>Scroll to glide headline &amp; slice open plates via clip-path.</span>' +
        '<span style="font-family:var(--font-mono);">PP. 14—29</span>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const kin = scroller.querySelector('[data-role="kin"]');
  const pl1 = scroller.querySelector('[data-role="pl1"]');
  const pl2 = scroller.querySelector('[data-role="pl2"]');

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = Math.max(0, Math.min(1, 1 - p * 4));
    kin.style.transform = "translateX(" + (-p * 280) + "px)";
    const s1 = Math.min(1, p * 2.1);
    const s2 = Math.max(0, Math.min(1, (p - 0.35) * 2.1));
    pl1.style.clipPath = "inset(" + ((1 - s1) * 100) + "% 0 0 0)";
    pl2.style.clipPath = "circle(" + (s2 * 95) + "% at 50% 50%)";
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};

/* --------------------------------------------------------------------------
   35. Playful interactive showcase — ZEST! Neo-Brutalist Studio
   -------------------------------------------------------------------------- */
window.ATLAS_RENDERERS["power-playful-showcase"] = function (container, ctx) {
  let answered = false;
  const { scroller, meter, hint, getP } = makeScrollStage(container, "260%",
    '<div style="width:100%;height:100%;background:#fff8e7;color:#111;padding:22px;display:flex;flex-direction:column;justify-content:center;gap:16px;overflow:hidden;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
        '<div style="background:#ffde59;border:3px solid #111;box-shadow:5px 5px 0 #111;padding:6px 14px;border-radius:10px;font-weight:900;font-size:1.15rem;transform:rotate(-1.5deg);">ZEST! FEST 2026</div>' +
        '<button data-role="zmag" style="background:#ff5c5c;color:#111;border:3px solid #111;box-shadow:5px 5px 0 #111;padding:9px 18px;border-radius:999px;font-weight:900;cursor:pointer;transition:transform 0.16s cubic-bezier(0.22,1.6,0.36,1);">GET PASSES ★</button>' +
      '</div>' +
      '<div style="overflow:hidden;padding:6px 0;">' +
        '<div data-role="zstrip" style="display:flex;gap:16px;will-change:transform;">' +
          [
            ["#a3e635", "01 • BRAND", "Electric Soda"],
            ["#67e8f9", "02 • MOTION", "Skate Park 3D"],
            ["#c084fc", "03 • TYPE", "Poster Riot"],
            ["#fb923c", "04 • WEB", "Arcade Zine"]
          ].map((c, i) =>
            '<div style="flex:0 0 210px;background:' + c[0] + ';border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:14px;padding:16px;animation:cascadeIn 0.45s cubic-bezier(0.22,1.3,0.36,1) ' + (i * 75) + 'ms both;">' +
              '<span style="font-family:var(--font-mono);font-size:0.68rem;font-weight:800;">' + c[1] + '</span>' +
              '<h3 style="font-size:1.2rem;font-weight:900;margin-top:8px;">' + c[2] + '</h3>' +
            '</div>'
          ).join("") +
        '</div>' +
      '</div>' +
      '<div style="background:#fff;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:16px;padding:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '<div style="font-weight:800;font-size:0.9rem;">Quick Vibe Check: Which shadow says Neo-Brutalism?</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button data-q="0" style="padding:7px 12px;border:2.5px solid #111;border-radius:8px;background:#fff;font-weight:800;font-size:0.78rem;cursor:pointer;">0 20px 60px blur</button>' +
          '<button data-q="1" style="padding:7px 12px;border:2.5px solid #111;border-radius:8px;background:#ffde59;font-weight:800;font-size:0.78rem;cursor:pointer;">6px 6px 0 #111</button>' +
        '</div>' +
        '<div data-role="qfb" style="width:100%;font-family:var(--font-mono);font-size:0.76rem;color:#374151;">Tap an option for instant feedback!</div>' +
      '</div>' +
    '</div>'
  );
  ctx.registerScroller(scroller);
  const strip = scroller.querySelector('[data-role="zstrip"]');
  const zmag = scroller.querySelector('[data-role="zmag"]');
  const qfb = scroller.querySelector('[data-role="qfb"]');

  zmag.onpointermove = (e) => {
    const r = zmag.getBoundingClientRect();
    zmag.style.transform = "translate(" + ((e.clientX - (r.left + r.width / 2)) * 0.25) + "px," + ((e.clientY - (r.top + r.height / 2)) * 0.25) + "px)";
  };
  zmag.onpointerleave = () => { zmag.style.transform = "translate(0,0)"; };

  scroller.querySelectorAll("[data-q]").forEach(btn => btn.onclick = () => {
    if (answered) return;
    answered = true;
    if (btn.dataset.q === "1") {
      btn.style.background = "#a3e635";
      qfb.textContent = "🎉 YES! Hard solid offset shadows with zero blur = Neo-Brutalism!";
      qfb.style.color = "#15803d";
    } else {
      btn.style.background = "#fca5a5";
      qfb.textContent = "Nope — soft blur is glass/modern elevation. Neo-Brutalism uses crisp 6px 6px 0 #111!";
      qfb.style.color = "#b91c1c";
    }
  });

  function update() {
    const p = getP();
    meter.style.width = (p * 100) + "%";
    hint.style.opacity = Math.max(0, Math.min(1, 1 - p * 4));
    const maxShift = Math.max(0, strip.scrollWidth - scroller.clientWidth + 44);
    strip.style.transform = "translateX(" + (-p * maxShift) + "px)";
  }
  scroller.addEventListener("scroll", update, { passive: true });
  update();
  return () => scroller.removeEventListener("scroll", update);
};
