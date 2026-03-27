import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Syne:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C; --gold-light: #E8C87D; --gold-dark: #8B6914;
    --obsidian: #080810; --deep: #0C0C18; --surface: #10101E;
    --surface2: #171728; --white: #F0EDE8; --muted: #6A6A7E;
    --green: #34d399; --red: #f87171; --blue: #60a5fa;
  }

  html { scroll-behavior: smooth; }
  body {
    font-family: 'Syne', sans-serif;
    background: var(--obsidian); color: var(--white);
    overflow-x: hidden; cursor: none;
  }
  body.loading { overflow: hidden; }

  /* ── CURSOR ── */
  .cursor {
    width: 10px; height: 10px; background: var(--gold); border-radius: 50%;
    position: fixed; pointer-events: none; z-index: 99999;
    transform: translate(-50%,-50%);
    transition: width .2s, height .2s, background .2s, opacity .3s;
    mix-blend-mode: difference;
  }
  .cursor-ring {
    width: 38px; height: 38px; border: 1.5px solid rgba(201,168,76,.6);
    border-radius: 50%; position: fixed; pointer-events: none; z-index: 99998;
    transform: translate(-50%,-50%);
    transition: width .15s ease, height .15s ease, border-color .2s, opacity .3s;
  }
  .cursor.big { width: 18px; height: 18px; }
  .cursor-ring.big { width: 56px; height: 56px; border-color: var(--gold); }
  .cursor.hidden, .cursor-ring.hidden { opacity: 0; }

  /* ── LOADER ── */
  .loader {
    position: fixed; inset: 0; z-index: 100000;
    background: var(--obsidian);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    transition: opacity .8s ease, transform .8s ease;
  }
  .loader.out { opacity: 0; pointer-events: none; transform: translateY(-20px); }

  .loader-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 3.5rem; font-weight: 700;
    color: var(--gold); letter-spacing: .15em;
    margin-bottom: 60px;
    opacity: 0; animation: loaderLogoIn .6s ease .3s forwards;
  }
  .loader-logo span { color: var(--white); }
  @keyframes loaderLogoIn {
    from { opacity:0; transform:translateY(20px); }
    to { opacity:1; transform:translateY(0); }
  }

  .loader-bar-wrap {
    width: 260px; height: 1px; background: rgba(201,168,76,.12); position: relative;
    margin-bottom: 24px;
    opacity: 0; animation: loaderLogoIn .4s ease .6s forwards;
  }
  .loader-bar {
    position: absolute; left: 0; top: 0; height: 100%;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    transition: width .05s linear;
  }
  .loader-bar::after {
    content:''; position:absolute; right:0; top:-3px;
    width:6px; height:6px; border-radius:50%; background:var(--gold);
    box-shadow: 0 0 12px var(--gold);
  }
  .loader-pct {
    font-size: .65rem; font-weight:700; letter-spacing:.3em; color:var(--muted);
    text-transform:uppercase;
    opacity: 0; animation: loaderLogoIn .4s ease .7s forwards;
  }
  .loader-status {
    position:absolute; bottom:60px;
    font-size:.6rem; letter-spacing:.2em; text-transform:uppercase;
    color:var(--muted);
  }

  /* particles in loader */
  .loader-particle {
    position:absolute; border-radius:50%;
    background:var(--gold); pointer-events:none;
    animation: floatPart linear infinite;
  }
  @keyframes floatPart {
    from { transform: translateY(100vh) rotate(0); opacity:0; }
    10%  { opacity:1; }
    90%  { opacity:1; }
    to   { transform: translateY(-100px) rotate(720deg); opacity:0; }
  }

  /* ── NAV ── */
  nav {
    position:fixed; top:0; left:0; right:0; z-index:1000;
    display:flex; align-items:center; justify-content:space-between;
    padding:0 60px; height:76px;
    transition: background .4s, box-shadow .4s;
  }
  nav.scrolled {
    background:rgba(8,8,16,.92); backdrop-filter:blur(20px);
    box-shadow:0 1px 0 rgba(201,168,76,.08);
  }
  .nav-logo {
    font-family:'Cormorant Garamond',serif; font-size:1.5rem; font-weight:700;
    letter-spacing:.12em; color:var(--gold); text-decoration:none;
    display:flex; align-items:center; gap:10px;
  }
  .nav-logo span { color:var(--white); }
  .nav-logo-dot { width:6px; height:6px; border-radius:50%; background:var(--gold); box-shadow:0 0 8px var(--gold); animation:pulse 2s ease infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
  .nav-links { display:flex; gap:36px; list-style:none; }
  .nav-links a {
    color:var(--muted); text-decoration:none; font-size:.72rem;
    font-weight:600; letter-spacing:.16em; text-transform:uppercase;
    transition:color .25s; position:relative;
  }
  .nav-links a::after {
    content:''; position:absolute; bottom:-4px; left:0;
    width:0; height:1px; background:var(--gold); transition:width .3s;
  }
  .nav-links a:hover { color:var(--gold); }
  .nav-links a:hover::after { width:100%; }
  .nav-right { display:flex; align-items:center; gap:20px; }
  .nav-cta {
    background:transparent; border:1px solid rgba(201,168,76,.5);
    color:var(--gold); padding:9px 26px;
    font-family:'Syne',sans-serif; font-size:.7rem; font-weight:600;
    letter-spacing:.14em; text-transform:uppercase; cursor:none;
    transition:all .3s;
  }
  .nav-cta:hover { background:var(--gold); color:var(--obsidian); border-color:var(--gold); }

  /* ── HERO ── */
  .hero {
    position:relative; min-height:100vh;
    display:flex; align-items:center; overflow:hidden; padding:0 60px;
  }
  .hero-bg {
    position:absolute; inset:0;
    background:
      radial-gradient(ellipse 70% 60% at 70% 50%, rgba(74,144,217,.05) 0%, transparent 65%),
      radial-gradient(ellipse 40% 60% at 15% 70%, rgba(201,168,76,.04) 0%, transparent 60%);
  }
  .grid-bg {
    position:absolute; inset:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(201,168,76,.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,.025) 1px, transparent 1px);
    background-size:90px 90px;
    mask-image:radial-gradient(ellipse 80% 80% at 60% 50%, black 30%, transparent 80%);
  }
  /* Parallax grid */
  .grid-parallax {
    position:absolute; inset:-10%; width:120%; height:120%;
    background-image:
      linear-gradient(rgba(201,168,76,.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,.04) 1px, transparent 1px);
    background-size:60px 60px;
    will-change:transform;
  }

  .hero-content { position:relative; z-index:2; max-width:660px; }

  .live-badge {
    display:inline-flex; align-items:center; gap:8px;
    padding:7px 14px; background:rgba(52,211,153,.08);
    border:1px solid rgba(52,211,153,.2); margin-bottom:28px;
    font-size:.62rem; font-weight:700; letter-spacing:.18em;
    text-transform:uppercase; color:var(--green);
  }
  .live-dot { width:6px; height:6px; border-radius:50%; background:var(--green); animation:pulse 1.4s ease infinite; }

  .hero-eyebrow {
    font-size:.68rem; font-weight:700; letter-spacing:.28em;
    text-transform:uppercase; color:var(--gold); margin-bottom:20px;
    display:flex; align-items:center; gap:14px;
  }
  .hero-eyebrow::before { content:''; width:36px; height:1px; background:var(--gold); }

  .hero-title {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(3.4rem,6.5vw,6.8rem);
    font-weight:300; line-height:1.04; letter-spacing:-.02em;
    margin-bottom:28px; color:var(--white);
  }
  .hero-title em { font-style:italic; color:var(--gold); display:block; }

  .hero-sub {
    font-size:.95rem; color:var(--muted); line-height:1.85;
    max-width:460px; margin-bottom:44px;
  }

  .hero-btns { display:flex; gap:18px; align-items:center; }
  .btn-primary {
    background:linear-gradient(135deg,var(--gold),var(--gold-dark));
    color:var(--obsidian); border:none; padding:15px 38px;
    font-family:'Syne',sans-serif; font-size:.75rem; font-weight:700;
    letter-spacing:.14em; text-transform:uppercase; cursor:none;
    clip-path:polygon(0 0,calc(100% - 11px) 0,100% 11px,100% 100%,11px 100%,0 calc(100% - 11px));
    transition:all .3s; position:relative; overflow:hidden;
  }
  .btn-primary::after {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);
    opacity:0; transition:opacity .3s;
  }
  .btn-primary:hover { transform:translateY(-3px); box-shadow:0 20px 50px rgba(201,168,76,.35); }
  .btn-primary:hover::after { opacity:1; }
  .btn-primary:active { transform:translateY(0); }

  .btn-ghost {
    background:transparent; color:var(--white); border:none;
    padding:15px 0; font-family:'Syne',sans-serif; font-size:.75rem;
    font-weight:600; letter-spacing:.1em; text-transform:uppercase;
    cursor:none; display:flex; align-items:center; gap:10px;
    transition:color .3s;
  }
  .btn-ghost:hover { color:var(--gold); }
  .btn-ghost .arr { transition:transform .3s; }
  .btn-ghost:hover .arr { transform:translateX(6px); }

  /* ── HERO 3D ── */
  .hero-3d {
    position:absolute; right:0; top:0; bottom:0;
    width:55%; pointer-events:none;
    display:flex; align-items:center; justify-content:center;
  }
  .scene { position:relative; width:420px; height:420px; }
  .orb {
    position:absolute; top:50%; left:50%;
    transform:translate(-50%,-50%);
    width:280px; height:280px; border-radius:50%;
    background:radial-gradient(ellipse, rgba(201,168,76,.08) 0%, rgba(74,144,217,.04) 50%, transparent 70%);
    filter:blur(30px);
    animation:orbBreath 5s ease-in-out infinite;
  }
  @keyframes orbBreath {
    0%,100%{transform:translate(-50%,-50%) scale(1)} 50%{transform:translate(-50%,-50%) scale(1.15)}
  }
  .css-cube { width:160px; height:160px; position:absolute; top:50%; left:50%; transform-style:preserve-3d; transform:translate(-50%,-50%); }
  .css-cube .face {
    position:absolute; width:160px; height:160px;
    border:1px solid rgba(201,168,76,.25);
    background:rgba(201,168,76,.02);
    backdrop-filter:blur(2px);
    box-shadow:inset 0 0 30px rgba(201,168,76,.05);
  }
  .css-cube .front  { transform:translateZ(80px); }
  .css-cube .back   { transform:translateZ(-80px) rotateY(180deg); }
  .css-cube .left   { transform:translateX(-80px) rotateY(-90deg); }
  .css-cube .right  { transform:translateX(80px) rotateY(90deg); }
  .css-cube .top    { transform:translateY(-80px) rotateX(90deg); }
  .css-cube .bottom { transform:translateY(80px) rotateX(-90deg); }

  .ring {
    position:absolute; top:50%; left:50%; border-radius:50%;
    border:1px solid rgba(201,168,76,.12); transform-style:preserve-3d;
  }
  @keyframes spin1 { to{transform:translate(-50%,-50%) rotateX(75deg) rotateZ(360deg)} }
  @keyframes spin2 { to{transform:translate(-50%,-50%) rotateX(55deg) rotateZ(-360deg)} }
  @keyframes spin3 { to{transform:translate(-50%,-50%) rotateX(65deg) rotateZ(360deg)} }

  /* Floating data cards */
  .float-card {
    position:absolute; background:rgba(10,10,20,.88); backdrop-filter:blur(20px);
    border:1px solid rgba(201,168,76,.12); padding:16px 22px;
    animation:floatCard 6s ease-in-out infinite;
  }
  @keyframes floatCard {
    0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)}
  }
  .float-card2 { animation-delay:-3s; animation-duration:7s; }
  .float-card3 { animation-delay:-1.5s; animation-duration:5s; }

  /* ── SCROLL INDICATOR ── */
  .scroll-ind {
    position:absolute; bottom:44px; left:60px;
    display:flex; flex-direction:column; align-items:center; gap:10px;
    color:var(--muted); font-size:.6rem; letter-spacing:.22em; text-transform:uppercase;
  }
  .scroll-line { width:1px; height:56px; background:linear-gradient(to bottom,var(--gold),transparent); animation:scrollGrow 2s ease-in-out infinite; }
  @keyframes scrollGrow { 0%,100%{opacity:1} 50%{opacity:.2} }

  /* ── TICKER ── */
  .ticker-bar {
    background:var(--surface); border-top:1px solid rgba(201,168,76,.08);
    border-bottom:1px solid rgba(201,168,76,.08); padding:13px 0; overflow:hidden;
    position:relative; z-index:10;
  }
  .ticker-bar::before,.ticker-bar::after {
    content:''; position:absolute; top:0; bottom:0; width:100px; z-index:2; pointer-events:none;
  }
  .ticker-bar::before { left:0; background:linear-gradient(to right,var(--surface),transparent); }
  .ticker-bar::after  { right:0; background:linear-gradient(to left,var(--surface),transparent); }
  .ticker-track { display:flex; gap:72px; animation:ticker 28s linear infinite; width:max-content; }
  @keyframes ticker { to{transform:translateX(-50%)} }
  .ticker-track:hover { animation-play-state:paused; }
  .tick-item { display:flex; align-items:center; gap:10px; font-size:.72rem; font-weight:600; letter-spacing:.07em; white-space:nowrap; }
  .tick-sym { color:var(--white); }
  .tick-val { color:rgba(240,237,232,.7); font-variant-numeric:tabular-nums; }
  .tick-up { color:var(--green); } .tick-down { color:var(--red); }
  .tick-sparkline { display:flex; align-items:flex-end; gap:1px; height:16px; }
  .tick-spark-bar { width:3px; border-radius:1px; background:rgba(255,255,255,.1); }

  /* ── STATS ── */
  .stats-row {
    display:grid; grid-template-columns:repeat(4,1fr);
    margin:70px 60px; position:relative;
    border:1px solid rgba(201,168,76,.07);
  }
  .stats-row::before {
    content:''; position:absolute; top:-1px; left:80px; right:80px; height:1px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
  }
  .stat-item { padding:50px 48px; border-right:1px solid rgba(201,168,76,.07); position:relative; overflow:hidden; }
  .stat-item:last-child { border-right:none; }
  .stat-item::before {
    content:''; position:absolute; top:0; left:0; right:0; height:2px;
    background:linear-gradient(to right,transparent,rgba(201,168,76,.2),transparent);
    transform:scaleX(0); transition:transform .6s ease;
  }
  .stat-item.in-view::before { transform:scaleX(1); }
  .stat-num {
    font-family:'Cormorant Garamond',serif; font-size:3.4rem; font-weight:700;
    color:var(--gold); line-height:1; margin-bottom:8px;
    font-variant-numeric:tabular-nums;
  }
  .stat-label { font-size:.65rem; font-weight:600; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); }

  /* ── SERVICES ── */
  .section { padding:130px 60px; }
  .section-head { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:72px; }
  .eyebrow {
    font-size:.62rem; font-weight:700; letter-spacing:.28em; text-transform:uppercase;
    color:var(--gold); margin-bottom:14px; display:flex; align-items:center; gap:12px;
  }
  .eyebrow::before { content:''; width:28px; height:1px; background:var(--gold); }
  .sec-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.4rem,3.8vw,3.8rem); font-weight:300; line-height:1.1; }
  .sec-title strong { color:var(--gold); font-weight:600; }
  .sec-desc { font-size:.88rem; color:var(--muted); max-width:280px; line-height:1.85; }

  .svc-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:2px; }
  .svc-card {
    background:var(--surface); padding:44px 38px;
    border:1px solid rgba(201,168,76,.05); position:relative; overflow:hidden; cursor:none;
    transition:border-color .35s, transform .35s;
  }
  .svc-card::before {
    content:''; position:absolute; bottom:0; left:0; right:0; height:2px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
    transform:scaleX(0); transition:transform .4s;
  }
  .svc-card:hover { border-color:rgba(201,168,76,.18); transform:translateY(-4px); }
  .svc-card:hover::before { transform:scaleX(1); }
  .svc-num { font-family:'Cormorant Garamond',serif; font-size:3.8rem; font-weight:700; color:rgba(201,168,76,.06); position:absolute; top:20px; right:28px; line-height:1; }
  .svc-ico {
    width:48px; height:48px; border:1px solid rgba(201,168,76,.28);
    display:flex; align-items:center; justify-content:center;
    font-size:1.2rem; color:var(--gold); margin-bottom:28px;
    transition:all .35s;
  }
  .svc-card:hover .svc-ico { background:var(--gold); color:var(--obsidian); border-color:var(--gold); }
  .svc-name { font-family:'Cormorant Garamond',serif; font-size:1.45rem; font-weight:600; color:var(--white); margin-bottom:14px; }
  .svc-text { font-size:.82rem; color:var(--muted); line-height:1.85; }
  .svc-arrow {
    margin-top:28px; font-size:.7rem; font-weight:700; letter-spacing:.14em;
    text-transform:uppercase; color:rgba(201,168,76,0); display:flex; align-items:center; gap:8px;
    transition:all .35s;
  }
  .svc-card:hover .svc-arrow { color:var(--gold); }

  /* ── CHART ── */
  .chart-section {
    margin:0 60px 100px; background:var(--surface);
    border:1px solid rgba(201,168,76,.07); padding:56px;
    position:relative; overflow:hidden;
  }
  .chart-section::before {
    content:''; position:absolute; top:0; left:0; right:0; height:1px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
  }
  .chart-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:44px; }
  .chart-title-area {}
  .chart-title { font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:600; color:var(--white); margin-bottom:6px; }
  .chart-current { font-size:2.4rem; font-weight:700; color:var(--gold); font-variant-numeric:tabular-nums; }
  .chart-change { font-size:.8rem; font-weight:600; color:var(--green); margin-left:10px; }
  .chart-tabs { display:flex; gap:8px; }
  .tab-btn {
    padding:6px 16px; background:transparent;
    border:1px solid rgba(201,168,76,.15); font-family:'Syne',sans-serif;
    font-size:.62rem; font-weight:600; letter-spacing:.14em; text-transform:uppercase;
    color:var(--muted); cursor:none; transition:all .25s;
  }
  .tab-btn.active,.tab-btn:hover { border-color:var(--gold); color:var(--gold); background:rgba(201,168,76,.05); }
  .chart-canvas-wrap { position:relative; }
  .chart-tooltip {
    position:absolute; background:rgba(8,8,16,.92); backdrop-filter:blur(14px);
    border:1px solid rgba(201,168,76,.2); padding:12px 16px; pointer-events:none;
    transform:translateX(-50%); z-index:10;
    min-width:120px; text-align:center;
  }
  .chart-tooltip-val { font-family:'Cormorant Garamond',serif; font-size:1.3rem; color:var(--gold); font-weight:600; }
  .chart-tooltip-dt { font-size:.6rem; color:var(--muted); letter-spacing:.1em; margin-top:2px; }
  .crosshair { position:absolute; pointer-events:none; opacity:0; transition:opacity .2s; }
  .crosshair-v { position:absolute; width:1px; background:rgba(201,168,76,.3); top:0; bottom:0; }
  .crosshair-h { position:absolute; height:1px; background:rgba(201,168,76,.2); left:0; right:0; }
  .chart-canvas-wrap:hover .crosshair { opacity:1; }

  /* ── LIVE ORDERS ── */
  .orders-section { margin:0 60px 100px; display:grid; grid-template-columns:1fr 1fr; gap:2px; }
  .order-panel { background:var(--surface); border:1px solid rgba(201,168,76,.07); padding:36px; }
  .order-panel-title {
    font-size:.62rem; font-weight:700; letter-spacing:.24em; text-transform:uppercase;
    color:var(--muted); margin-bottom:24px; display:flex; align-items:center; gap:10px;
  }
  .order-panel-title span { color:var(--green); } .order-panel-title span.red { color:var(--red); }
  .order-row {
    display:grid; grid-template-columns:1fr 1fr 1fr; padding:9px 0;
    border-bottom:1px solid rgba(201,168,76,.04); font-size:.74rem;
    font-variant-numeric:tabular-nums; transition:background .2s;
    animation:orderIn .3s ease;
  }
  @keyframes orderIn { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
  .order-row:hover { background:rgba(201,168,76,.03); }
  .order-price-buy { color:var(--green); } .order-price-sell { color:var(--red); }
  .order-vol { color:var(--muted); text-align:right; }
  .order-bar-wrap { text-align:center; }
  .order-bar { height:2px; background:rgba(52,211,153,.25); display:inline-block; max-width:80px; min-width:10px; border-radius:1px; }
  .order-bar.sell { background:rgba(248,113,113,.25); }
  .order-header { display:grid; grid-template-columns:1fr 1fr 1fr; padding:0 0 12px; border-bottom:1px solid rgba(201,168,76,.08); margin-bottom:4px; }
  .order-header span { font-size:.6rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); }
  .order-header span:last-child { text-align:right; }
  .order-header span:nth-child(2) { text-align:center; }

  /* ── TESTIMONIALS ── */
  .testi-section { padding:130px 60px; background:var(--surface); position:relative; overflow:hidden; }
  .testi-section::before {
    content:'"'; position:absolute; top:-60px; left:30px;
    font-family:'Cormorant Garamond',serif; font-size:18rem;
    color:rgba(201,168,76,.03); line-height:1; pointer-events:none;
  }
  .testi-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-top:72px; }
  .testi-card {
    background:var(--surface2); border:1px solid rgba(201,168,76,.07);
    padding:36px 32px; transition:all .4s; cursor:none; position:relative;
  }
  .testi-card:hover { border-color:rgba(201,168,76,.2); transform:translateY(-5px); box-shadow:0 24px 60px rgba(0,0,0,.4); }
  .testi-card::after {
    content:''; position:absolute; bottom:0; left:32px; right:32px; height:1px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
    transform:scaleX(0); transition:transform .4s;
  }
  .testi-card:hover::after { transform:scaleX(1); }
  .stars { color:var(--gold); font-size:.72rem; letter-spacing:3px; margin-bottom:18px; }
  .testi-q { font-family:'Cormorant Garamond',serif; font-size:1.05rem; font-style:italic; color:var(--white); line-height:1.75; margin-bottom:28px; }
  .testi-author { display:flex; align-items:center; gap:14px; }
  .testi-av {
    width:42px; height:42px; border-radius:50%;
    background:linear-gradient(135deg,var(--gold-dark),var(--gold));
    display:flex; align-items:center; justify-content:center;
    font-family:'Cormorant Garamond',serif; font-size:1rem; font-weight:700; color:var(--obsidian);
  }
  .testi-name { font-size:.82rem; font-weight:600; color:var(--white); }
  .testi-role { font-size:.68rem; color:var(--muted); margin-top:2px; }

  /* ── CTA ── */
  .cta-section {
    margin:0 60px 120px; padding:100px 80px; text-align:center;
    background:linear-gradient(135deg,rgba(201,168,76,.05),rgba(74,144,217,.03));
    border:1px solid rgba(201,168,76,.12); position:relative; overflow:hidden;
  }
  .cta-section::before {
    content:''; position:absolute; top:-50%; left:-50%; width:200%; height:200%;
    background:radial-gradient(ellipse at center,rgba(201,168,76,.04) 0%,transparent 60%);
    pointer-events:none;
  }
  .cta-section::after {
    content:''; position:absolute; bottom:0; left:20%; right:20%; height:1px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
  }
  .cta-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.6rem,5vw,5.2rem); font-weight:300; color:var(--white); line-height:1.08; margin-bottom:18px; }
  .cta-title span { color:var(--gold); font-style:italic; }
  .cta-sub { font-size:.92rem; color:var(--muted); margin-bottom:44px; }
  .cta-btns { display:flex; gap:18px; justify-content:center; align-items:center; }

  /* ── MODAL ── */
  .modal-overlay {
    position:fixed; inset:0; z-index:50000;
    background:rgba(4,4,12,.85); backdrop-filter:blur(12px);
    display:flex; align-items:center; justify-content:center;
    animation:modalBgIn .3s ease;
  }
  @keyframes modalBgIn { from{opacity:0} to{opacity:1} }
  .modal-box {
    background:var(--surface); border:1px solid rgba(201,168,76,.15);
    padding:56px 60px; max-width:520px; width:90%; position:relative;
    animation:modalBoxIn .35s ease;
  }
  @keyframes modalBoxIn { from{opacity:0;transform:scale(.95) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
  .modal-box::before {
    content:''; position:absolute; top:0; left:20%; right:20%; height:1px;
    background:linear-gradient(to right,transparent,var(--gold),transparent);
  }
  .modal-close {
    position:absolute; top:20px; right:20px; background:transparent;
    border:1px solid rgba(201,168,76,.2); color:var(--muted); width:36px; height:36px;
    display:flex; align-items:center; justify-content:center;
    font-size:.9rem; cursor:none; transition:all .25s;
  }
  .modal-close:hover { border-color:var(--gold); color:var(--gold); }
  .modal-title { font-family:'Cormorant Garamond',serif; font-size:2.2rem; color:var(--white); margin-bottom:8px; }
  .modal-sub { font-size:.82rem; color:var(--muted); margin-bottom:36px; }
  .form-group { margin-bottom:20px; }
  .form-label { font-size:.62rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); display:block; margin-bottom:8px; }
  .form-input {
    width:100%; background:rgba(201,168,76,.04); border:1px solid rgba(201,168,76,.12);
    color:var(--white); padding:13px 16px; font-family:'Syne',sans-serif;
    font-size:.85rem; outline:none; cursor:text;
    transition:border-color .25s;
  }
  .form-input:focus { border-color:rgba(201,168,76,.5); }
  .form-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .form-submit {
    width:100%; margin-top:8px; background:linear-gradient(135deg,var(--gold),var(--gold-dark));
    color:var(--obsidian); border:none; padding:16px;
    font-family:'Syne',sans-serif; font-size:.78rem; font-weight:700;
    letter-spacing:.15em; text-transform:uppercase; cursor:none; transition:all .3s;
  }
  .form-submit:hover { box-shadow:0 12px 40px rgba(201,168,76,.3); transform:translateY(-2px); }

  /* ── FOOTER ── */
  footer {
    border-top:1px solid rgba(201,168,76,.08); padding:72px 60px 40px;
    display:grid; grid-template-columns:2.2fr 1fr 1fr 1fr; gap:56px;
  }
  .footer-logo { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:700; color:var(--gold); display:block; margin-bottom:18px; letter-spacing:.1em; }
  .footer-logo span { color:var(--white); }
  .footer-desc { font-size:.8rem; color:var(--muted); line-height:1.85; max-width:270px; margin-bottom:28px; }
  .footer-social { display:flex; gap:12px; }
  .footer-soc-btn {
    width:36px; height:36px; border:1px solid rgba(201,168,76,.18);
    display:flex; align-items:center; justify-content:center;
    color:var(--muted); font-size:.8rem; cursor:none; transition:all .25s;
    text-decoration:none;
  }
  .footer-soc-btn:hover { border-color:var(--gold); color:var(--gold); background:rgba(201,168,76,.05); }
  .footer-col h4 { font-size:.6rem; font-weight:700; letter-spacing:.24em; text-transform:uppercase; color:var(--gold); margin-bottom:20px; }
  .footer-col ul { list-style:none; }
  .footer-col li { margin-bottom:10px; }
  .footer-col a { font-size:.8rem; color:var(--muted); text-decoration:none; transition:color .25s; }
  .footer-col a:hover { color:var(--white); }
  .footer-bottom {
    border-top:1px solid rgba(201,168,76,.05); margin:0 60px;
    padding:24px 0; display:flex; justify-content:space-between; align-items:center;
  }
  .footer-bottom p { font-size:.68rem; color:var(--muted); }

  /* ── SCROLL ANIMATIONS ── */
  .reveal { opacity:0; transform:translateY(32px); transition:opacity .7s ease, transform .7s ease; }
  .reveal.in { opacity:1; transform:translateY(0); }
  .reveal-l { opacity:0; transform:translateX(-28px); transition:opacity .7s ease, transform .7s ease; }
  .reveal-l.in { opacity:1; transform:translateX(0); }
  .reveal-r { opacity:0; transform:translateX(28px); transition:opacity .7s ease, transform .7s ease; }
  .reveal-r.in { opacity:1; transform:translateX(0); }

  .delay-1 { transition-delay:.1s !important; }
  .delay-2 { transition-delay:.2s !important; }
  .delay-3 { transition-delay:.3s !important; }
  .delay-4 { transition-delay:.4s !important; }
  .delay-5 { transition-delay:.5s !important; }
  .delay-6 { transition-delay:.6s !important; }

  /* ── MISC ── */
  .gold-line { width:100%; height:1px; background:linear-gradient(to right,transparent,rgba(201,168,76,.2),transparent); margin:10px 0; }
  ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-track { background:var(--obsidian); }
  ::-webkit-scrollbar-thumb { background:rgba(201,168,76,.2); border-radius:2px; }
  ::-webkit-scrollbar-thumb:hover { background:rgba(201,168,76,.4); }

  input:-webkit-autofill { -webkit-box-shadow:0 0 0 100px var(--surface) inset; -webkit-text-fill-color:var(--white); }
`;

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const TICKERS_INIT = [
  { sym:"AAPL",   val:189.84, base:189.84, up:true,  chg:"+2.34" },
  { sym:"TSLA",   val:248.12, base:248.12, up:true,  chg:"+5.60" },
  { sym:"BTC/USD",val:67420,  base:67420,  up:true,  chg:"+1.2%" },
  { sym:"ETH/USD",val:3512,   base:3512,   up:false, chg:"-0.8%" },
  { sym:"NVDA",   val:875.40, base:875.40, up:true,  chg:"+12.80"},
  { sym:"MSFT",   val:421.90, base:421.90, up:true,  chg:"+3.21" },
  { sym:"AMZN",   val:183.75, base:183.75, up:false, chg:"-1.40" },
  { sym:"GOLD",   val:2043,   base:2043,   up:true,  chg:"+8.20" },
  { sym:"OIL",    val:78.34,  base:78.34,  up:false, chg:"-0.56" },
  { sym:"S&P500", val:5248,   base:5248,   up:true,  chg:"+28.4" },
];

const SERVICES = [
  { num:"01", icon:"◈", name:"Equity Trading",     text:"Sophisticated access to global equity markets with real-time analytics and automated execution strategies tailored to your portfolio." },
  { num:"02", icon:"⬡", name:"Forex & Derivatives",text:"Navigate complex currency markets and derivative instruments with precision tools built for institutional-grade performance." },
  { num:"03", icon:"◎", name:"Portfolio Management",text:"AI-driven portfolio construction and continuous rebalancing aligned to your risk tolerance and long-term financial goals." },
  { num:"04", icon:"▣", name:"Digital Assets",      text:"Secure, regulated access to the complete digital asset universe — from Bitcoin to emerging DeFi protocols and tokenized securities." },
  { num:"05", icon:"◇", name:"Risk Analytics",      text:"Advanced quantitative risk models delivering real-time exposure monitoring, scenario analysis, and drawdown protection." },
  { num:"06", icon:"⊕", name:"Private Markets",     text:"Exclusive access to pre-IPO equity, private credit, and alternative investments reserved for accredited investors." },
];

const TESTIMONIALS = [
  { q:"Apex transformed how we approach institutional capital allocation. The analytical depth and execution quality are unmatched in the industry.", name:"Jonathan Harwick", role:"CIO, Meridian Capital Partners", init:"JH" },
  { q:"The platform's real-time risk framework gave us the confidence to scale our derivatives book to unprecedented levels with complete clarity.", name:"Sophia Rienner",  role:"Head of Trading, Valence Asset Mgmt", init:"SR" },
  { q:"In 15 years of trading, I've never seen an interface this intuitive married to such powerful underlying technology. Truly transformative.", name:"Marcus Chen",    role:"Proprietary Trader, Blackthorn Group",init:"MC" },
];

/* ═══════════════════════════════════════════════════════════
   LOADER
═══════════════════════════════════════════════════════════ */
function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [status, setStatus] = useState("Initializing markets...");
  const statuses = ["Initializing markets...","Loading asset data...","Connecting to exchanges...","Calibrating analytics...","Ready."];

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 3.5 + 0.5;
      if (p >= 100) { p = 100; clearInterval(iv); setTimeout(onDone, 600); }
      setPct(Math.min(Math.floor(p), 100));
      setStatus(statuses[Math.min(Math.floor(p / 25), statuses.length - 1)]);
    }, 50);
    return () => clearInterval(iv);
  }, []);

  const particles = Array.from({length:14}, (_,i) => ({
    id:i, size:Math.random()*4+2,
    left:Math.random()*100, dur:Math.random()*8+6, delay:Math.random()*6,
    opacity:Math.random()*.4+.1
  }));

  return (
    <div className="loader">
      {particles.map(p => (
        <div key={p.id} className="loader-particle" style={{
          width:p.size, height:p.size, left:`${p.left}%`,
          opacity:p.opacity, animationDuration:`${p.dur}s`, animationDelay:`${p.delay}s`
        }}/>
      ))}
      <div className="loader-logo">APEX<span>TRADE</span></div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" style={{width:`${pct}%`}}/>
      </div>
      <div className="loader-pct">{pct}%</div>
      <div className="loader-status">{status}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ANIMATED CHART
═══════════════════════════════════════════════════════════ */
function generateData(tab) {
  const seed = tab.charCodeAt(0);
  const base = [180,190,175,210,200,240,225,260,250,280,270,300,285,310,295,330,315,345,330,360];
  return base.map((v,i) => v + Math.sin(i*seed*.3)*15 + Math.random()*10);
}

function AnimatedChart() {
  const [tab, setTab] = useState("1Y");
  const [data, setData] = useState(() => generateData("1Y"));
  const [tooltip, setTooltip] = useState(null);
  const [hoverIdx, setHoverIdx] = useState(null);
  const svgRef = useRef(null);
  const W = 900; const H = 220;
  const MONTHS = ["Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep"];

  useEffect(() => {
    setData(generateData(tab));
  }, [tab]);

  // Animated price (live-ish)
  const [livePrice, setLivePrice] = useState(5248.49);
  useEffect(() => {
    const iv = setInterval(() => {
      setLivePrice(p => +(p + (Math.random()-0.48)*3).toFixed(2));
    }, 900);
    return () => clearInterval(iv);
  }, []);

  const max = Math.max(...data); const min = Math.min(...data);
  const pad = (max-min)*0.1;
  const toY = v => H - ((v - (min-pad)) / ((max+pad) - (min-pad))) * H;
  const pts = data.map((v,i) => `${(i/(data.length-1))*W},${toY(v)}`).join(" ");
  const areaPath = `M0,${H} L${pts.replace(/,/g,' L').split(" L").map((s,i) => i===0 ? `0,${toY(data[0])}` : s).join(" L")} L${W},${H} Z`;

  const handleMouseMove = e => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const idx = Math.round((x / rect.width) * (data.length-1));
    if (idx < 0 || idx >= data.length) return;
    setHoverIdx(idx);
    const svgX = (idx/(data.length-1))*W;
    const svgY = toY(data[idx]);
    const pxX = (svgX/W)*rect.width;
    const pxY = (svgY/H)*rect.height;
    setTooltip({ x: pxX, y: pxY, val: data[idx].toFixed(2), label: MONTHS[idx] });
  };

  return (
    <div className="chart-section reveal">
      <div className="chart-header">
        <div className="chart-title-area">
          <div className="chart-title">S&P 500 Index</div>
          <div style={{display:"flex",alignItems:"baseline"}}>
            <span className="chart-current">{livePrice.toLocaleString('en-US', {minimumFractionDigits:2})}</span>
            <span className="chart-change">▲ +28.4 (+0.54%)</span>
          </div>
        </div>
        <div className="chart-tabs">
          {["1D","1W","1M","3M","6M","1Y"].map(t => (
            <button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div className="chart-canvas-wrap" onMouseMove={handleMouseMove} onMouseLeave={() => { setTooltip(null); setHoverIdx(null); }}>
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{width:"100%",height:240,overflow:"visible"}} preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(201,168,76,.18)"/>
              <stop offset="100%" stopColor="rgba(201,168,76,0)"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {/* Grid */}
          {[0,.25,.5,.75,1].map(v => (
            <line key={v} x1="0" y1={H*v} x2={W} y2={H*v} stroke="rgba(201,168,76,.04)" strokeWidth="1"/>
          ))}
          {/* Price labels */}
          {[0,.25,.5,.75,1].map((v,i) => {
            const price = ((max+pad) - v*((max+pad)-(min-pad))).toFixed(0);
            return <text key={i} x={W+8} y={H*v+4} fill="rgba(122,122,140,.5)" fontSize="11" fontFamily="Syne,sans-serif">{price}</text>;
          })}
          {/* Area */}
          <path d={areaPath} fill="url(#grad)"/>
          {/* Line */}
          <polyline points={pts} fill="none" stroke="var(--gold)" strokeWidth="2" filter="url(#glow)"/>
          {/* Hover line */}
          {hoverIdx !== null && (
            <>
              <line x1={(hoverIdx/(data.length-1))*W} y1={0} x2={(hoverIdx/(data.length-1))*W} y2={H} stroke="rgba(201,168,76,.25)" strokeWidth="1" strokeDasharray="4,3"/>
              <circle cx={(hoverIdx/(data.length-1))*W} cy={toY(data[hoverIdx])} r="5" fill="var(--gold)" filter="url(#glow)"/>
              <circle cx={(hoverIdx/(data.length-1))*W} cy={toY(data[hoverIdx])} r="9" fill="none" stroke="rgba(201,168,76,.4)" strokeWidth="1"/>
            </>
          )}
        </svg>
        {tooltip && (
          <div className="chart-tooltip" style={{left:tooltip.x, top: tooltip.y - 70}}>
            <div className="chart-tooltip-val">{tooltip.val}</div>
            <div className="chart-tooltip-dt">{tooltip.label}</div>
          </div>
        )}
      </div>
      {/* X labels */}
      <div style={{display:"flex",justifyContent:"space-between",marginTop:12}}>
        {data.map((_,i) => i % 4 === 0 ? <span key={i} style={{fontSize:".6rem",color:"var(--muted)"}}>{MONTHS[i]}</span> : <span key={i}/>).filter((_,i)=>i%4===0)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LIVE ORDER BOOK
═══════════════════════════════════════════════════════════ */
function genOrders(side, basePrice) {
  return Array.from({length:8}, (_,i) => ({
    price: side === "buy" ? (basePrice - i*0.12 - Math.random()*0.05).toFixed(2) : (basePrice + i*0.12 + Math.random()*0.05).toFixed(2),
    vol: (Math.random()*800+50).toFixed(0),
    size: Math.random()*80+10
  }));
}

function LiveOrderBook() {
  const [buys, setBuys] = useState(() => genOrders("buy", 67420));
  const [sells, setSells] = useState(() => genOrders("sell", 67420));

  useEffect(() => {
    const iv = setInterval(() => {
      const base = 67420 + (Math.random()-0.5)*20;
      setBuys(genOrders("buy", base));
      setSells(genOrders("sell", base));
    }, 1400);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="orders-section reveal">
      <div className="order-panel">
        <div className="order-panel-title">Bids <span>● Live</span></div>
        <div className="order-header"><span>Price (USD)</span><span style={{textAlign:"center"}}>Size</span><span style={{textAlign:"right"}}>Volume</span></div>
        {buys.map((o,i) => (
          <div key={i} className="order-row" style={{animationDelay:`${i*30}ms`}}>
            <div className="order-price-buy">{o.price}</div>
            <div className="order-bar-wrap"><div className="order-bar" style={{width:o.size}}/></div>
            <div className="order-vol">{Number(o.vol).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="order-panel">
        <div className="order-panel-title">Asks <span className="red">● Live</span></div>
        <div className="order-header"><span>Price (USD)</span><span style={{textAlign:"center"}}>Size</span><span style={{textAlign:"right"}}>Volume</span></div>
        {sells.map((o,i) => (
          <div key={i} className="order-row" style={{animationDelay:`${i*30}ms`}}>
            <div className="order-price-sell">{o.price}</div>
            <div className="order-bar-wrap"><div className="order-bar sell" style={{width:o.size}}/></div>
            <div className="order-vol">{Number(o.vol).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   3D HERO SCENE
═══════════════════════════════════════════════════════════ */
function HeroScene() {
  const cubeRef = useRef(null);
  useEffect(() => {
    let r = 0, frame;
    const tick = () => {
      r += 0.25;
      if (cubeRef.current) cubeRef.current.style.transform = `rotateX(${r*.6}deg) rotateY(${r}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="hero-3d">
      <div className="scene">
        <div className="orb"/>
        {/* Rings */}
        {[{size:220,anim:"spin1",dur:"9s"},{size:280,anim:"spin2",dur:"13s"},{size:340,anim:"spin3",dur:"17s"}].map((r,i)=>(
          <div key={i} className="ring" style={{width:r.size,height:r.size,marginLeft:-r.size/2,marginTop:-r.size/2,animation:`${r.anim} ${r.dur} linear infinite`,borderColor:`rgba(201,168,76,${.12-i*.03})`}}/>
        ))}
        {/* Cube */}
        <div style={{position:"absolute",top:"50%",left:"50%",width:160,height:160,marginLeft:-80,marginTop:-80,perspective:600}}>
          <div className="css-cube" ref={cubeRef}>
            <div className="face front"/><div className="face back"/>
            <div className="face left"/><div className="face right"/>
            <div className="face top"/><div className="face bottom"/>
          </div>
        </div>
        {/* Floating data cards */}
        <div className="float-card" style={{top:"10%",right:"-5%",minWidth:180}}>
          <div style={{fontSize:".58rem",color:"var(--muted)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:6}}>Portfolio Value</div>
          <div style={{fontFamily:"Cormorant Garamond,serif",fontSize:"1.6rem",fontWeight:700,color:"var(--gold)"}}>$2.84M</div>
          <div style={{color:"var(--green)",fontSize:".72rem",fontWeight:600,marginTop:4}}>▲ +18.4% YTD</div>
        </div>
        <div className="float-card float-card2" style={{bottom:"18%",right:"5%",minWidth:160}}>
          <div style={{fontSize:".58rem",color:"var(--muted)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:6}}>BTC/USD</div>
          <div style={{fontFamily:"Cormorant Garamond,serif",fontSize:"1.4rem",fontWeight:700,color:"var(--white)"}}>67,420</div>
          <div style={{color:"var(--green)",fontSize:".7rem",fontWeight:600,marginTop:4}}>▲ +1.24%</div>
        </div>
        <div className="float-card float-card3" style={{top:"35%",right:"-8%",minWidth:140}}>
          <div style={{fontSize:".58rem",color:"var(--muted)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:4}}>Execution</div>
          <div style={{fontFamily:"Cormorant Garamond,serif",fontSize:"1.2rem",fontWeight:700,color:"var(--white)"}}>14ms</div>
          <div style={{color:"var(--muted)",fontSize:".68rem",marginTop:2}}>avg latency</div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LIVE TICKER
═══════════════════════════════════════════════════════════ */
function useLiveTickers() {
  const [tickers, setTickers] = useState(TICKERS_INIT);
  useEffect(() => {
    const iv = setInterval(() => {
      setTickers(prev => prev.map(t => {
        const delta = (Math.random()-0.48) * t.base * 0.002;
        const newVal = +(t.val + delta).toFixed(t.val > 1000 ? 0 : 2);
        return { ...t, val: newVal, up: delta >= 0 };
      }));
    }, 1200);
    return () => clearInterval(iv);
  }, []);
  return tickers;
}

/* ═══════════════════════════════════════════════════════════
   MODAL
═══════════════════════════════════════════════════════════ */
function Modal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ first:"", last:"", email:"", phone:"" });
  const set = k => e => setForm(f => ({...f,[k]:e.target.value}));

  return (
    <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        {submitted ? (
          <div style={{textAlign:"center",padding:"20px 0"}}>
            <div style={{fontSize:"2.5rem",marginBottom:16}}>✦</div>
            <div className="modal-title" style={{marginBottom:12}}>Welcome to ApexTrade</div>
            <div style={{color:"var(--muted)",fontSize:".88rem",lineHeight:1.8}}>Your application has been received. Our private client team will reach out within 24 hours.</div>
            <div style={{marginTop:32}}>
              <button className="btn-primary" onClick={onClose} style={{width:"100%",clipPath:"none"}}>Close</button>
            </div>
          </div>
        ) : (
          <>
            <div className="eyebrow" style={{marginBottom:10}}>Open Account</div>
            <div className="modal-title">Begin Your<br/><em style={{fontStyle:"italic",color:"var(--gold)"}}>Journey</em></div>
            <div className="modal-sub">Private client onboarding — takes 2 minutes.</div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="Jonathan" value={form.first} onChange={set("first")}/></div>
              <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Harwick" value={form.last} onChange={set("last")}/></div>
            </div>
            <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" placeholder="j.harwick@fund.com" value={form.email} onChange={set("email")}/></div>
            <div className="form-group"><label className="form-label">Phone</label><input className="form-input" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set("phone")}/></div>
            <button className="form-submit" onClick={() => setSubmitted(true)}>Open Live Account →</button>
          </>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [loaderOut, setLoaderOut] = useState(false);
  const [cursor, setCursor]   = useState({x:-100,y:-100});
  const [ring, setRing]       = useState({x:-100,y:-100});
  const [bigCursor, setBig]   = useState(false);
  const [navScrolled, setNav] = useState(false);
  const [showModal, setModal] = useState(false);
  const [parallaxY, setPY]    = useState(0);
  const tickers = useLiveTickers();
  const ringPos = useRef({x:-100,y:-100});
  const frameRef = useRef();

  const handleLoaderDone = useCallback(() => {
    setLoaderOut(true);
    setTimeout(() => setLoading(false), 900);
    document.body.classList.remove("loading");
  }, []);

  useEffect(() => { document.body.classList.add("loading"); }, []);

  // Smooth ring follow
  useEffect(() => {
    const smooth = () => {
      ringPos.current.x += (cursor.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (cursor.y - ringPos.current.y) * 0.12;
      setRing({x: ringPos.current.x, y: ringPos.current.y});
      frameRef.current = requestAnimationFrame(smooth);
    };
    frameRef.current = requestAnimationFrame(smooth);
    return () => cancelAnimationFrame(frameRef.current);
  }, [cursor]);

  useEffect(() => {
    const onMouse = e => setCursor({x:e.clientX, y:e.clientY});
    const onScroll = () => {
      setNav(window.scrollY > 60);
      setPY(window.scrollY * 0.25);
    };
    const onOver = e => { if(e.target.closest("button,a,.svc-card,.testi-card")) setBig(true); };
    const onOut  = () => setBig(false);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("scroll", onScroll, {passive:true});
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    // Reveal observer
    const obs = new IntersectionObserver(entries => {
      entries.forEach(el => { if(el.isIntersecting) el.target.classList.add("in"); });
    }, {threshold:0.12});
    document.querySelectorAll(".reveal,.reveal-l,.reveal-r,.stat-item").forEach(el => {
      obs.observe(el);
      if(el.classList.contains("stat-item")) el.classList.add("in-view");
    });

    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      obs.disconnect();
    };
  }, [loading]);

  return (
    <>
      <style>{CSS}</style>
      <style>{`
        @keyframes spin1 { to{transform:translate(-50%,-50%) rotateX(75deg) rotateZ(360deg)} }
        @keyframes spin2 { to{transform:translate(-50%,-50%) rotateX(55deg) rotateZ(-360deg)} }
        @keyframes spin3 { to{transform:translate(-50%,-50%) rotateX(65deg) rotateZ(360deg)} }
      `}</style>

      {/* CURSOR */}
      <div className={`cursor${bigCursor?" big":""}`} style={{left:cursor.x,top:cursor.y}}/>
      <div className={`cursor-ring${bigCursor?" big":""}`} style={{left:ring.x,top:ring.y}}/>

      {/* LOADER */}
      {loading && <Loader onDone={handleLoaderDone}/>}
      {loaderOut && loading && (
        <div className="loader out"/>
      )}

      {/* MODAL */}
      {showModal && <Modal onClose={() => setModal(false)}/>}

      {/* NAV */}
      <nav className={navScrolled?"scrolled":""}>
        <a className="nav-logo" href="#">
          <div className="nav-logo-dot"/>APEX<span>TRADE</span>
        </a>
        <ul className="nav-links">
          <li><a href="#">Markets</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Analytics</a></li>
          <li><a href="#">Research</a></li>
          <li><a href="#">About</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-cta" onClick={() => setModal(true)}>Open Account</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"/>
        <div className="grid-bg"/>
        <div className="grid-parallax" style={{transform:`translateY(${parallaxY*0.3}px)`}}/>
        <div className="hero-content">
          <div className="live-badge"><div className="live-dot"/>Markets Open — Live Data</div>
          <div className="hero-eyebrow">Global Trading Platform</div>
          <h1 className="hero-title">
            Where Capital<em>Meets Precision</em>
          </h1>
          <p className="hero-sub">Institutional-grade trading infrastructure powered by AI analytics and real-time market intelligence. Execute with absolute confidence.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setModal(true)}>Start Trading</button>
            <button className="btn-ghost">Watch Demo <span className="arr">→</span></button>
          </div>
        </div>
        <HeroScene/>
        <div className="scroll-ind"><div className="scroll-line"/>Scroll</div>
      </section>

      {/* LIVE TICKER */}
      <div className="ticker-bar">
        <div className="ticker-track">
          {[...tickers,...tickers].map((t,i) => (
            <div key={i} className="tick-item">
              <span className="tick-sym">{t.sym}</span>
              <span className="tick-val">{t.val.toLocaleString()}</span>
              <span className={t.up?"tick-up":"tick-down"}>{t.up?"▲":"▼"} {Math.abs((t.val-t.base)/t.base*100).toFixed(2)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div className="stats-row">
        {[
          {num:"$2.4T", label:"Assets Under Management"},
          {num:"180+",  label:"Global Markets"},
          {num:"99.98%",label:"Platform Uptime"},
          {num:"14ms",  label:"Avg Execution Speed"},
        ].map((s,i) => (
          <div key={i} className="stat-item reveal" style={{transitionDelay:`${i*0.1}s`}}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section className="section">
        <div className="section-head">
          <div className="reveal-l">
            <div className="eyebrow">What We Offer</div>
            <h2 className="sec-title">Trading Solutions<br/>Built for the <strong>Elite</strong></h2>
          </div>
          <div className="sec-desc reveal-r">Every tool, every asset class, every strategy — unified in one elegant platform designed for the modern investor.</div>
        </div>
        <div className="svc-grid">
          {SERVICES.map((s,i) => (
            <div key={i} className={`svc-card reveal delay-${i%3+1}`}>
              <div className="svc-num">{s.num}</div>
              <div className="svc-ico">{s.icon}</div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-text">{s.text}</div>
              <div className="svc-arrow">Learn more <span>→</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* CHART */}
      <AnimatedChart/>

      {/* LIVE ORDER BOOK */}
      <LiveOrderBook/>

      {/* TESTIMONIALS */}
      <div className="testi-section">
        <div className="eyebrow reveal">Client Stories</div>
        <h2 className="sec-title reveal delay-1">Trusted by the World's<br/><strong>Most Sophisticated Investors</strong></h2>
        <div className="testi-grid">
          {TESTIMONIALS.map((t,i) => (
            <div key={i} className={`testi-card reveal delay-${i+1}`}>
              <div className="stars">★★★★★</div>
              <div className="testi-q">"{t.q}"</div>
              <div className="testi-author">
                <div className="testi-av">{t.init}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section reveal">
        <div className="eyebrow" style={{justifyContent:"center",marginBottom:20}}>Begin Your Journey</div>
        <h2 className="cta-title">Ready to Trade at the<br/><span>Highest Level?</span></h2>
        <p className="cta-sub">Join over 48,000 institutional traders who trust ApexTrade to execute their most ambitious strategies.</p>
        <div className="cta-btns">
          <button className="btn-primary" onClick={() => setModal(true)}>Open Live Account</button>
          <button className="btn-ghost">Schedule a Demo <span className="arr">→</span></button>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div>
          <span className="footer-logo">APEX<span>TRADE</span></span>
          <p className="footer-desc">The world's most sophisticated trading platform. Built for institutions. Refined for individuals who demand excellence.</p>
          <div className="footer-social">
            {["𝕏","in","▶","◉"].map((s,i) => <a key={i} className="footer-soc-btn" href="#">{s}</a>)}
          </div>
        </div>
        <div className="footer-col"><h4>Platform</h4><ul>{["Equities","Forex","Derivatives","Digital Assets","ETFs","Commodities"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul></div>
        <div className="footer-col"><h4>Company</h4><ul>{["About Us","Careers","Press","Partners","Compliance","Blog"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul></div>
        <div className="footer-col"><h4>Support</h4><ul>{["Help Center","API Docs","Status","Contact","Legal","Privacy"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul></div>
      </footer>
      <div className="footer-bottom">
        <p>© 2026 ApexTrade Global Markets Ltd. All rights reserved.</p>
        <p>Trading involves substantial risk. Capital at risk. Regulated by FCA & SEC.</p>
      </div>
    </>
  );
}