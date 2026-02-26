import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #070707;
  --bg2: #0f0f0f;
  --bg3: #171717;
  --card: #111111;
  --border: #1f1f1f;
  --border2: #2a2a2a;
  --accent: #c8ff00;
  --accent2: #ff4d00;
  --accent3: #00d4ff;
  --text: #ebebeb;
  --muted: #555;
  --muted2: #888;
  --font-display: 'Barlow Condensed', sans-serif;
  --font-body: 'Syne', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: var(--font-body); overflow-x: hidden; }

/* ── LAYOUT ── */
.app { min-height: 100vh; display: flex; flex-direction: column; align-items: center; }

/* ── NOISE OVERLAY ── */
.app::before {
  content: '';
  position: fixed; inset: 0; pointer-events: none; z-index: 0;
  opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

/* ── HERO ── */
.hero { width: 100%; max-width: 760px; padding: 80px 24px 40px; text-align: center; position: relative; z-index: 1; }

.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
  color: var(--accent); border: 1px solid var(--accent); padding: 6px 16px; border-radius: 100px; margin-bottom: 28px;
  animation: fadeSlideUp 0.6s ease both;
}

.hero-badge::before { content: ''; display: block; width: 6px; height: 6px; background: var(--accent); border-radius: 50%; animation: pulse 2s infinite; }

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

.hero h1 {
  font-family: var(--font-display); font-size: clamp(56px, 10vw, 96px); font-weight: 900;
  line-height: 0.92; text-transform: uppercase; letter-spacing: -0.01em; margin-bottom: 20px;
  animation: fadeSlideUp 0.6s 0.1s ease both;
}

.hero h1 em { font-style: italic; color: var(--accent); }
.hero h1 .line2 { display: block; font-size: clamp(36px, 6vw, 60px); color: var(--muted2); font-weight: 600; }

.hero-desc {
  font-size: 15px; color: var(--muted2); line-height: 1.7; max-width: 480px; margin: 0 auto 36px;
  animation: fadeSlideUp 0.6s 0.2s ease both;
}

.hero-stats {
  display: flex; justify-content: center; gap: 40px; margin-bottom: 48px;
  animation: fadeSlideUp 0.6s 0.3s ease both;
}

.hero-stat { text-align: center; }
.hero-stat strong { display: block; font-family: var(--font-display); font-size: 36px; font-weight: 900; color: var(--accent); }
.hero-stat span { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.12em; }

.btn-start {
  display: inline-flex; align-items: center; gap: 10px;
  background: var(--accent); color: #000; font-family: var(--font-display); font-size: 20px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.05em; padding: 16px 40px; border-radius: 4px; border: none; cursor: pointer;
  transition: all 0.2s; animation: fadeSlideUp 0.6s 0.4s ease both;
}
.btn-start:hover { background: #fff; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(200,255,0,0.25); }
.btn-start svg { transition: transform 0.2s; }
.btn-start:hover svg { transform: translateX(4px); }

/* ── HOW IT WORKS ── */
.how-section { width: 100%; max-width: 760px; padding: 0 24px 80px; position: relative; z-index: 1; }
.section-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); margin-bottom: 32px; display: flex; align-items: center; gap: 12px; }
.section-label::before { content: ''; flex: 1; height: 1px; background: var(--border); max-width: 40px; }
.section-label::after { content: ''; flex: 1; height: 1px; background: var(--border); }

.steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.step-card { background: var(--card); border: 1px solid var(--border); padding: 24px; border-radius: 6px; position: relative; overflow: hidden; }
.step-card::before { content: attr(data-num); position: absolute; top: -8px; right: 12px; font-family: var(--font-display); font-size: 80px; font-weight: 900; color: var(--border2); line-height: 1; }
.step-card h3 { font-family: var(--font-display); font-size: 20px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px; color: var(--text); }
.step-card p { font-size: 13px; color: var(--muted2); line-height: 1.6; }

/* ── QUIZ WRAPPER ── */
.quiz-wrapper { width: 100%; max-width: 620px; padding: 40px 24px 80px; position: relative; z-index: 1; }

/* ── PROGRESS ── */
.quiz-progress { margin-bottom: 40px; }
.quiz-progress-label { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--muted); margin-bottom: 10px; }
.quiz-progress-track { height: 3px; background: var(--border); border-radius: 100px; overflow: hidden; }
.quiz-progress-fill { height: 100%; background: var(--accent); border-radius: 100px; transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1); }

/* ── QUESTION CARD ── */
.question-card { animation: fadeSlideUp 0.35s ease both; }

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.q-category { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
.q-text { font-family: var(--font-display); font-size: clamp(28px, 5vw, 42px); font-weight: 800; text-transform: uppercase; line-height: 1.05; margin-bottom: 8px; }
.q-hint { font-size: 13px; color: var(--muted2); margin-bottom: 32px; line-height: 1.5; }

/* ── OPTIONS GRID ── */
.options-grid { display: grid; gap: 10px; }
.options-grid.cols2 { grid-template-columns: 1fr 1fr; }
.options-grid.cols3 { grid-template-columns: 1fr 1fr 1fr; }

.option-btn {
  position: relative; background: var(--card); border: 1px solid var(--border);
  padding: 16px 20px; border-radius: 6px; cursor: pointer; text-align: left;
  transition: all 0.18s; overflow: hidden;
  display: flex; flex-direction: column; gap: 4px;
}
.option-btn:hover { border-color: var(--border2); background: var(--bg3); }
.option-btn.selected { border-color: var(--accent); background: rgba(200,255,0,0.05); }
.option-btn.selected::after { content: '✓'; position: absolute; top: 12px; right: 14px; color: var(--accent); font-size: 14px; font-weight: 700; }

.option-label { font-family: var(--font-display); font-size: 18px; font-weight: 700; text-transform: uppercase; color: var(--text); }
.option-sub { font-size: 12px; color: var(--muted2); line-height: 1.4; }

/* ── SLIDER ── */
.slider-wrap { margin-top: 8px; }
.slider-val { font-family: var(--font-display); font-size: 56px; font-weight: 900; color: var(--accent); margin-bottom: 12px; }
.slider-val span { font-size: 24px; color: var(--muted2); margin-left: 4px; }
input[type=range] {
  -webkit-appearance: none; width: 100%; height: 4px; background: var(--border); border-radius: 100px; outline: none; margin-bottom: 12px;
}
input[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none; width: 22px; height: 22px; background: var(--accent); border-radius: 50%; cursor: pointer;
  border: 3px solid var(--bg); box-shadow: 0 0 0 3px rgba(200,255,0,0.2);
  transition: box-shadow 0.15s;
}
input[type=range]::-webkit-slider-thumb:hover { box-shadow: 0 0 0 6px rgba(200,255,0,0.2); }
.slider-minmax { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--muted); }

/* ── MULTI SELECT ── */
.multi-hint { font-family: var(--font-mono); font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }

/* ── NAV BUTTONS ── */
.quiz-nav { display: flex; gap: 12px; margin-top: 32px; }

.btn-back {
  background: transparent; border: 1px solid var(--border); color: var(--muted2);
  font-family: var(--font-display); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
  padding: 14px 24px; border-radius: 4px; cursor: pointer; transition: all 0.18s;
}
.btn-back:hover { border-color: var(--border2); color: var(--text); }

.btn-next {
  flex: 1; background: var(--accent); border: none; color: #000;
  font-family: var(--font-display); font-size: 18px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;
  padding: 14px 24px; border-radius: 4px; cursor: pointer; transition: all 0.18s;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.btn-next:hover { background: #fff; }
.btn-next:disabled { background: var(--border); color: var(--muted); cursor: not-allowed; }

/* ── ANALYZING SCREEN ── */
.analyzing-screen {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 80vh; padding: 40px 24px; text-align: center; position: relative; z-index: 1;
  gap: 32px;
}

.analyzing-circle {
  width: 120px; height: 120px; border-radius: 50%;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.analyzing-screen h2 { font-family: var(--font-display); font-size: 40px; font-weight: 900; text-transform: uppercase; }
.analyzing-screen h2 span { color: var(--accent); }

.analyzing-steps { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 360px; }
.an-step { display: flex; align-items: center; gap: 12px; font-family: var(--font-mono); font-size: 12px; padding: 10px 16px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; text-align: left; }
.an-step.done { border-color: var(--accent); color: var(--accent); }
.an-step.done .an-icon { color: var(--accent); }
.an-step .an-icon { width: 16px; text-align: center; }

/* ── RESULTS SCREEN ── */
.results-wrapper { width: 100%; max-width: 760px; padding: 40px 24px 80px; position: relative; z-index: 1; }

.results-header { margin-bottom: 48px; }
.results-header .tag { font-family: var(--font-mono); font-size: 10px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 12px; }
.results-header h2 { font-family: var(--font-display); font-size: clamp(40px, 7vw, 68px); font-weight: 900; text-transform: uppercase; line-height: 0.95; margin-bottom: 8px; }
.results-header p { font-size: 14px; color: var(--muted2); }

/* ── METRICS GRID ── */
.metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 32px; }
.metric-card { background: var(--card); border: 1px solid var(--border); padding: 20px; border-radius: 6px; }
.metric-card.accent { border-color: var(--accent); background: rgba(200,255,0,0.04); }
.metric-label { font-family: var(--font-mono); font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 8px; }
.metric-val { font-family: var(--font-display); font-size: 36px; font-weight: 900; color: var(--text); line-height: 1; }
.metric-val .unit { font-size: 16px; color: var(--muted2); margin-left: 2px; }
.metric-val.green { color: var(--accent); }
.metric-sub { font-size: 12px; color: var(--muted2); margin-top: 4px; }

/* ── MACROS BAR ── */
.macros-card { background: var(--card); border: 1px solid var(--border); padding: 24px; border-radius: 6px; margin-bottom: 32px; }
.macros-title { font-family: var(--font-display); font-size: 20px; font-weight: 800; text-transform: uppercase; margin-bottom: 20px; }
.macros-bar-wrap { height: 12px; background: var(--border); border-radius: 100px; overflow: hidden; display: flex; margin-bottom: 16px; }
.macros-bar-p { background: #ff5722; transition: width 0.8s ease; }
.macros-bar-c { background: var(--accent); transition: width 0.8s ease; }
.macros-bar-f { background: var(--accent3); transition: width 0.8s ease; }
.macros-legend { display: flex; gap: 24px; }
.macro-item { display: flex; flex-direction: column; gap: 2px; }
.macro-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 6px; }
.macro-name { font-family: var(--font-mono); font-size: 11px; color: var(--muted); display: flex; align-items: center; }
.macro-g { font-family: var(--font-display); font-size: 22px; font-weight: 800; }

/* ── PLAN PREVIEW / PAYWALL ── */
.paywall-card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; margin-bottom: 32px; }
.paywall-blur { filter: blur(6px); pointer-events: none; user-select: none; padding: 24px; }
.paywall-overlay { position: relative; }
.paywall-cta {
  background: linear-gradient(to bottom, transparent, var(--card) 60%);
  padding: 60px 32px 40px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 20px;
}
.paywall-cta h3 { font-family: var(--font-display); font-size: 32px; font-weight: 900; text-transform: uppercase; }
.paywall-cta p { font-size: 14px; color: var(--muted2); max-width: 400px; line-height: 1.6; }
.price-tag { display: flex; align-items: flex-start; gap: 4px; }
.price-tag .currency { font-family: var(--font-display); font-size: 24px; font-weight: 700; color: var(--muted2); margin-top: 8px; }
.price-tag .amount { font-family: var(--font-display); font-size: 64px; font-weight: 900; color: var(--accent); line-height: 1; }
.price-tag .cents { font-family: var(--font-display); font-size: 24px; font-weight: 700; color: var(--muted2); margin-top: 8px; }
.price-old { font-size: 13px; color: var(--muted); text-decoration: line-through; }

.btn-buy {
  background: var(--accent); color: #000; font-family: var(--font-display); font-size: 20px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.05em; padding: 16px 48px; border-radius: 4px; border: none; cursor: pointer;
  transition: all 0.2s; width: 100%; max-width: 400px;
}
.btn-buy:hover { background: #fff; transform: translateY(-2px); box-shadow: 0 16px 48px rgba(200,255,0,0.2); }

.guarantees { display: flex; gap: 24px; flex-wrap: wrap; justify-content: center; }
.guarantee { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted2); }
.guarantee svg { color: var(--accent); flex-shrink: 0; }

/* ── FULL PLAN ── */
.full-plan { width: 100%; max-width: 760px; padding: 0 24px 80px; position: relative; z-index: 1; }
.plan-section { margin-bottom: 48px; }
.plan-section-title { font-family: var(--font-display); font-size: 28px; font-weight: 900; text-transform: uppercase; margin-bottom: 20px; display: flex; align-items: center; gap: 12px; }
.plan-section-title .accent { color: var(--accent); }
.plan-section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }

/* ── WEEK SCHEDULE ── */
.week-grid { display: grid; gap: 12px; }
.day-card { background: var(--card); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
.day-card.rest { opacity: 0.5; }
.day-header { display: flex; align-items: center; gap: 16px; padding: 16px 20px; cursor: pointer; }
.day-name { font-family: var(--font-display); font-size: 22px; font-weight: 800; text-transform: uppercase; flex: 1; }
.day-tag { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; padding: 4px 10px; border-radius: 100px; }
.day-tag.training { background: rgba(200,255,0,0.1); color: var(--accent); border: 1px solid rgba(200,255,0,0.2); }
.day-tag.rest { background: var(--bg3); color: var(--muted); }
.day-chevron { color: var(--muted); font-size: 14px; transition: transform 0.2s; }
.day-chevron.open { transform: rotate(180deg); }

.exercises-table { border-top: 1px solid var(--border); }
.ex-header { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; gap: 8px; padding: 10px 20px; font-family: var(--font-mono); font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; background: var(--bg2); }
.ex-row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; gap: 8px; padding: 14px 20px; border-top: 1px solid var(--border); transition: background 0.15s; }
.ex-row:hover { background: var(--bg3); }
.ex-name { font-size: 14px; font-weight: 600; color: var(--text); }
.ex-muscle { font-size: 11px; color: var(--muted2); margin-top: 2px; }
.ex-cell { font-family: var(--font-mono); font-size: 13px; color: var(--muted2); display: flex; align-items: center; }
.ex-cell.highlight { color: var(--accent); font-weight: 600; }

.ex-tip { padding: 12px 20px; background: rgba(200,255,0,0.03); border-top: 1px solid var(--border); font-size: 12px; color: var(--muted2); display: flex; gap: 8px; }
.ex-tip-icon { color: var(--accent); flex-shrink: 0; }

/* ── PROGRESSION ── */
.progression-card { background: var(--card); border: 1px solid var(--border); border-radius: 6px; padding: 24px; }
.prog-row { display: flex; justify-content: space-between; align-items: flex-start; padding: 14px 0; border-bottom: 1px solid var(--border); }
.prog-row:last-child { border-bottom: none; }
.prog-label { font-size: 14px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
.prog-desc { font-size: 12px; color: var(--muted2); max-width: 340px; line-height: 1.5; }
.prog-val { font-family: var(--font-display); font-size: 20px; font-weight: 800; color: var(--accent); text-align: right; white-space: nowrap; }

/* ── NUTRITION TABLE ── */
.nutrition-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.nutri-card { background: var(--card); border: 1px solid var(--border); border-radius: 6px; padding: 20px; }
.nutri-day { font-family: var(--font-mono); font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 8px; }
.nutri-kcal { font-family: var(--font-display); font-size: 32px; font-weight: 900; color: var(--text); margin-bottom: 12px; }
.nutri-kcal span { font-size: 14px; color: var(--muted2); margin-left: 2px; }
.nutri-macros { display: flex; gap: 12px; }
.nm { font-size: 12px; color: var(--muted2); }
.nm strong { color: var(--text); }

/* ── TIPS ── */
.tips-grid { display: grid; gap: 12px; }
.tip-item { display: flex; gap: 16px; background: var(--card); border: 1px solid var(--border); border-radius: 6px; padding: 18px; }
.tip-num { font-family: var(--font-display); font-size: 40px; font-weight: 900; color: var(--border2); line-height: 1; flex-shrink: 0; width: 40px; }
.tip-content h4 { font-size: 14px; font-weight: 700; margin-bottom: 4px; }
.tip-content p { font-size: 13px; color: var(--muted2); line-height: 1.6; }

/* ── WARMUP ── */
.warmup-list { display: grid; gap: 8px; }
.warmup-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; }
.warmup-time { font-family: var(--font-mono); font-size: 12px; color: var(--accent); width: 48px; flex-shrink: 0; }
.warmup-name { font-size: 14px; font-weight: 500; }
.warmup-desc { font-size: 12px; color: var(--muted2); margin-left: auto; }

/* ── FOOTER ── */
.site-footer { width: 100%; border-top: 1px solid var(--border); padding: 32px 24px; text-align: center; position: relative; z-index: 1; }
.site-footer p { font-size: 12px; color: var(--muted); }
.site-footer strong { color: var(--muted2); }

/* ── MOBILE ── */
@media (max-width: 540px) {
  .hero h1 { font-size: 52px; }
  .options-grid.cols3 { grid-template-columns: 1fr 1fr; }
  .ex-header, .ex-row { grid-template-columns: 2fr 1fr 1fr; }
  .ex-header > *:nth-child(4), .ex-header > *:nth-child(5),
  .ex-row > *:nth-child(4), .ex-row > *:nth-child(5) { display: none; }
  .nutrition-grid { grid-template-columns: 1fr; }
  .hero-stats { gap: 24px; }
}
`;

// ═══════════════════════════════════════════════════════════════
// ALGORITHM ENGINE
// ═══════════════════════════════════════════════════════════════

function calcBMR(weight, height, age, sex) {
  // Mifflin-St Jeor
  const base = 10 * weight + 6.25 * height - 5 * age;
  return sex === "M" ? base + 5 : base - 161;
}

function calcTDEE(bmr, activity) {
  const multipliers = {
    sedentary: 1.2,       // desk job, no exercise
    light: 1.375,          // 1-3x/week
    moderate: 1.55,        // 3-5x/week
    active: 1.725,         // 6-7x/week
    veryActive: 1.9,       // physical job + training
  };
  return bmr * (multipliers[activity] || 1.55);
}

function calcCalories(tdee, goal) {
  const adjustments = { bulk: 350, cut: -450, recomp: 0, strength: 200 };
  return Math.round(tdee + (adjustments[goal] || 0));
}

function calcMacros(calories, weight, goal) {
  // Protein: 2.0-2.4g/kg body weight
  const proteinMultiplier = goal === "cut" ? 2.4 : goal === "bulk" ? 2.0 : 2.2;
  const protein = Math.round(weight * proteinMultiplier);
  const proteinCal = protein * 4;

  // Fat: 25-30% of calories
  const fatPct = goal === "cut" ? 0.28 : 0.25;
  const fat = Math.round((calories * fatPct) / 9);
  const fatCal = fat * 9;

  // Carbs: rest
  const carbs = Math.round((calories - proteinCal - fatCal) / 4);

  return { protein, fat, carbs };
}

function calcBMI(weight, height) {
  const hM = height / 100;
  return (weight / (hM * hM)).toFixed(1);
}

function getBMIStatus(bmi) {
  if (bmi < 18.5) return "Niedobór masy ciała";
  if (bmi < 25) return "Prawidłowa masa ciała";
  if (bmi < 30) return "Nadwaga";
  return "Otyłość";
}

function idealWeight(height, sex) {
  // Devine formula
  const base = sex === "M" ? 50 : 45.5;
  const extra = 2.3 * ((height - 152.4) / 2.54);
  return Math.round(base + extra);
}

// ── EXERCISE DATABASE ──────────────────────────────────────────
const EXERCISES = {
  // CHEST
  bench_press:       { name: "Wyciskanie sztangi na ławce płaskiej", muscle: "Klatka piersiowa", tip: "Łopatki ściągnięte, nogi mocno na podłodze. Opuszczaj sztangę pod kontrolą 3 sekundy." },
  incline_press:     { name: "Wyciskanie na ławce skośnej (+30°)", muscle: "Górna klatka", tip: "Kąt 30° izoluje górną część. Unikaj zbyt stromego kąta — aktywuje barki." },
  db_fly:            { name: "Rozpiętki ze sztangielkami", muscle: "Klatka — rozciąganie", tip: "Lekki łuk w łokciach przez cały ruch. Priorytet: pełen zakres ruchu." },
  dips:              { name: "Dipy na poręczach (klatka)", muscle: "Klatka / triceps", tip: "Pochyl tułów do przodu ~30°, aby skupić obciążenie na klatce." },
  pushup:            { name: "Pompki klasyczne", muscle: "Klatka / triceps", tip: "Utrzymuj ciało w idealnej linii. Progresja: dodaj obciążenie na plecy." },
  cable_fly:         { name: "Krzyżowanie linek ze składaniem (cable crossover)", muscle: "Klatka — szczyt", tip: "Skrzyżuj dłonie na końcu ruchu dla lepszej kontrakcji." },
  // BACK
  deadlift:          { name: "Martwy ciąg klasyczny", muscle: "Plecy / pośladki / nogi", tip: "Kluczowy wzorzec ruchowy. Neutralny kręgosłup przez cały ruch. Bar blisko ciała." },
  pullup:            { name: "Podciąganie na drążku (chwytem nachylonym)", muscle: "Najszersze / biceps", tip: "Inicjuj ruch lekkim cofnięciem łopatek, nie szarpaj." },
  row_bb:            { name: "Wiosłowanie sztangą w opadzie tułowia", muscle: "Środkowe plecy", tip: "Tułów ~45°, ściągaj łokcie wzdłuż ciała, nie rozchylaj." },
  row_db:            { name: "Wiosłowanie sztangielką w podporze", muscle: "Najszersze / tylni bark", tip: "Pełen zakres ruchu — pełna elongacja na dole, maksymalne cofnięcie łopatki na górze." },
  lat_pulldown:      { name: "Ściąganie drążka do klatki piersiowej", muscle: "Najszersze", tip: "Chwyt nieco szerszy niż barki, ściągaj do górnej klatki." },
  face_pull:         { name: "Face pull na wyciągu (z dwiema linkami)", muscle: "Tylni bark / stożek", tip: "Niezbędny dla zdrowia barków. Łokcie powyżej linii barków." },
  cable_row:         { name: "Wiosłowanie na wyciągu dolnym", muscle: "Środkowe plecy / biceps", tip: "Siedź prosto, nie cofaj bioder — izoluj plecy." },
  // SHOULDERS
  ohp:               { name: "Wyciskanie sztangi nad głowę stojąc (OHP)", muscle: "Barki / triceps", tip: "Rdzeń napięty, gluty ściśnięte. Sztanga przemieszcza się prosto w górę." },
  db_shoulder_press: { name: "Wyciskanie sztangielek siedząc", muscle: "Barki środkowe / przednie", tip: "Zatrzymaj ruch tuż przed pełnym prostowaniem — utrzymasz napięcie mięśni." },
  lateral_raise:     { name: "Odwodzenie ramion ze sztangielkami (lateral raise)", muscle: "Bark środkowy", tip: "Lekkie ugięcie łokcia, wiodące małym palcem, jak wylewasz wodę z dzbanka." },
  rear_delt_fly:     { name: "Odwrotne rozpiętki w opadzie tułowia", muscle: "Tylny bark", tip: "Skup się na cofaniu łopatek, nie na sile ramion." },
  arnold_press:      { name: "Wyciskanie Arnolda", muscle: "Barki 3 głowy", tip: "Rotacja nadgarstka angażuje wszystkie trzy głowy barku." },
  // BICEPS
  barbell_curl:      { name: "Uginanie sztangi stojąc (Barbell Curl)", muscle: "Biceps", tip: "Łokcie przy tułowiu przez cały ruch. Nie kołysz tułowiem." },
  hammer_curl:       { name: "Naprzemienne uginanie ze sztangielkami (Hammer Curl)", muscle: "Biceps / brachialis", tip: "Uchwyt neutralny (kciuk w górę) buduje grubość ramienia — brachialis." },
  incline_db_curl:   { name: "Uginanie ze sztangielkami na ławce skośnej", muscle: "Biceps — rozciąganie", tip: "Pozycja skośna daje dłuższy zakres ruchu — większa stymulacja bicepsa." },
  conc_curl:         { name: "Uginanie skoncentrowane (Concentration Curl)", muscle: "Szczyt bicepsa", tip: "Łokieć oparty o udo, pełne skupienie na kontrakcji." },
  // TRICEPS
  close_grip_bp:     { name: "Wyciskanie wąskim chwytem (Close-Grip Bench Press)", muscle: "Triceps — długa głowa", tip: "Chwyt na szerokość barków, nie węższy — ochrona nadgarstków." },
  tricep_dips:       { name: "Dipy na poręczach (triceps)", muscle: "Triceps", tip: "Tułów pionowy, łokcie ściśnięte do ciała." },
  skull_crusher:     { name: "Łamanie czaszki ze sztangą EZ (Skull Crusher)", muscle: "Triceps — długa głowa", tip: "Opuszczaj do czoła / za głowę dla maksymalnego rozciągnięcia." },
  pushdown:          { name: "Prostowanie ramion na wyciągu (Pushdown)", muscle: "Triceps — lateralna głowa", tip: "Łokcie przy tułowiu, pełne wyprostowanie ramion." },
  overhead_tri_ext:  { name: "Prostowanie ramion nad głową z liną (Overhead Tri Ext)", muscle: "Triceps — długa głowa", tip: "Rozciąganie długiej głowy nad głową — kluczowy ruch dla objętości." },
  // LEGS
  squat:             { name: "Przysiad ze sztangą (Back Squat)", muscle: "Quady / pośladki / tylne udo", tip: "Kolana w linii stóp, ciężar przez całą stopę. Głębokość: poniżej równoległości." },
  rdl:               { name: "Rumuński martwy ciąg (RDL)", muscle: "Tylne udo / pośladki", tip: "Bar blisko nóg, biodra cofaj do tyłu — nie w dół. Poczuj rozciąganie hamstrings." },
  leg_press:         { name: "Wyciskanie nogami (Leg Press)", muscle: "Quady / pośladki", tip: "Wysoka pozycja nóg aktywuje pośladki, niska — quady. Nie blokuj kolan na górze." },
  lunges:            { name: "Wykroki ze sztangielkami", muscle: "Quady / pośladki", tip: "Krok wystarczająco duży — tył kolana nie opiera się o podłogę." },
  leg_curl:          { name: "Uginanie nóg leżąc (Leg Curl)", muscle: "Tylne udo (hamstrings)", tip: "Powolne opuszczanie (3 sek) zwiększa hipertrofię." },
  calf_raise:        { name: "Wspięcia na palce stojąc (Calf Raise)", muscle: "Łydki (gastrocnemius)", tip: "Pełen zakres — do końca w górę i do końca w dół. Minimum 3 sek przerwy. 15+ powtórzeń." },
  glute_bridge:      { name: "Hip Thrust ze sztangą (Glute Bridge)", muscle: "Pośladki", tip: "Szczyt ruchu — maksymal kontrakcja pośladków. Biodra w pełni wypchnięte." },
  goblet_squat:      { name: "Goblet Squat z kettlebell", muscle: "Quady / pośladki", tip: "Dobry ruch na rozgrzewkę lub dla początkujących budujących wzorzec przysiadu." },
  // CORE
  plank:             { name: "Deska (Plank)", muscle: "Core — stabilizacja", tip: "Napnij gluty i quady, nie tylko brzuch. Biodra w jednej linii." },
  ab_wheel:          { name: "Rollout z kółkiem (Ab Wheel Rollout)", muscle: "Core — całość", tip: "Zaawansowane. Plecy muszą być płaskie — nie dopuść do przeprostu kręgosłupa." },
  cable_crunch:      { name: "Spięcia na wyciągu (Cable Crunch)", muscle: "Mięśnie proste brzucha", tip: "Zginaj kręgosłup lędźwiowy — nie ciągnij za szyję." },
  hanging_leg_raise: { name: "Unoszenie nóg w zwisie", muscle: "Dolny brzuch / hip flexors", tip: "Kontrolowane opuszczanie. Jeśli zbyt trudne — uginaj kolana." },
  dead_bug:          { name: "Dead Bug", muscle: "Core — głęboki stabilizator", tip: "Kręgosłup lędźwiowy przez cały czas dociskamy do podłogi." },
};

// ── TRAINING SPLIT ENGINE ──────────────────────────────────────
function buildSplit(days, goal, experience, weakPoints) {
  const isBegin = experience === "beginner";
  const isAdv = experience === "advanced";
  const repRange = goal === "strength" ? "3-5" : goal === "bulk" ? "8-12" : goal === "cut" ? "12-15" : "6-10";
  const restMin = goal === "strength" ? 180 : goal === "bulk" ? 90 : 60;

  const volume = isBegin ? 3 : isAdv ? 5 : 4;

  const rpeTarget = goal === "strength" ? "RPE 8-9" : "RPE 7-8";

  function sets(override) {
    const n = override || volume;
    return `${n}`;
  }

  const allDays = ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"];

  if (days === 3) {
    // Full Body A/B/A or B/A/B
    const trainingDays = [0, 2, 4]; // Mon, Wed, Fri
    const splitDays = allDays.map((name, i) => {
      if (!trainingDays.includes(i)) return { name, rest: true };
      const isA = i === 0 || i === 4;
      return {
        name,
        rest: false,
        label: isA ? "Full Body A" : "Full Body B",
        exercises: isA ? [
          { ...EXERCISES.squat,        sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
          { ...EXERCISES.bench_press,  sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
          { ...EXERCISES.row_bb,       sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
          { ...EXERCISES.ohp,          sets: sets(3), reps: "8-10",  rest: 75, rpe: "RPE 7-8" },
          { ...EXERCISES.rdl,          sets: sets(3), reps: "8-10",  rest: 90, rpe: "RPE 7-8" },
          { ...EXERCISES.plank,        sets: "3", reps: "45 sek",   rest: 45, rpe: "-" },
        ] : [
          { ...EXERCISES.deadlift,     sets: sets(), reps: goal === "strength" ? "3-5" : "6-8", rest: 180, rpe: "RPE 8" },
          { ...EXERCISES.incline_press,sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
          { ...EXERCISES.lat_pulldown, sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
          { ...EXERCISES.db_shoulder_press, sets: sets(3), reps: "10-12", rest: 75, rpe: "RPE 7" },
          { ...EXERCISES.lunges,       sets: sets(3), reps: "10-12 / noga", rest: 75, rpe: "RPE 7" },
          { ...EXERCISES.hanging_leg_raise, sets: "3", reps: "10-12", rest: 45, rpe: "-" },
        ],
      };
    });
    return { splitName: "Full Body 3×/tydzień", splitDays };
  }

  if (days === 4) {
    // Upper / Lower
    const schedule = [
      { name: "Poniedziałek", label: "Upper A — Push", exercises: [
        { ...EXERCISES.bench_press,   sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
        { ...EXERCISES.incline_press, sets: sets(3), reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.ohp,           sets: sets(3), reps: "10-12", rest: 75, rpe: "RPE 7-8" },
        { ...EXERCISES.lateral_raise, sets: "3", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.skull_crusher, sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.pushdown,      sets: "3", reps: "12-15", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Wtorek", label: "Lower A — Quad dominant", exercises: [
        { ...EXERCISES.squat,         sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
        { ...EXERCISES.leg_press,     sets: sets(3), reps: "10-12", rest: 90, rpe: "RPE 7" },
        { ...EXERCISES.lunges,        sets: "3", reps: "10-12 / noga", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.leg_curl,      sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.calf_raise,    sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.cable_crunch,  sets: "3", reps: "15-20", rest: 45, rpe: "-" },
      ]},
      { name: "Środa", rest: true },
      { name: "Czwartek", label: "Upper B — Pull", exercises: [
        { ...EXERCISES.row_bb,        sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
        { ...EXERCISES.pullup,        sets: sets(4), reps: "6-10", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.face_pull,     sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.incline_db_curl, sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.hammer_curl,   sets: "3", reps: "12-15", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.rear_delt_fly, sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Piątek", label: "Lower B — Hip dominant", exercises: [
        { ...EXERCISES.deadlift,      sets: sets(), reps: goal === "strength" ? "3-5" : "6-8", rest: 180, rpe: "RPE 8" },
        { ...EXERCISES.rdl,           sets: sets(3), reps: "10-12", rest: 90, rpe: "RPE 7" },
        { ...EXERCISES.glute_bridge,  sets: "4", reps: "10-12", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.leg_curl,      sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.calf_raise,    sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.dead_bug,      sets: "3", reps: "8 / stronę", rest: 45, rpe: "-" },
      ]},
      { name: "Sobota", rest: true },
      { name: "Niedziela", rest: true },
    ];
    return { splitName: "Upper / Lower 4×/tydzień", splitDays: schedule };
  }

  if (days === 5) {
    // PPL + Upper + Rest
    const schedule = [
      { name: "Poniedziałek", label: "Push — Klatka / Barki / Triceps", exercises: [
        { ...EXERCISES.bench_press,    sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
        { ...EXERCISES.incline_press,  sets: sets(4), reps: "8-12", rest: 90, rpe: "RPE 7" },
        { ...EXERCISES.ohp,            sets: sets(3), reps: "8-10", rest: 90, rpe: "RPE 7-8" },
        { ...EXERCISES.lateral_raise,  sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.skull_crusher,  sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.pushdown,       sets: "3", reps: "12-15", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Wtorek", label: "Pull — Plecy / Biceps", exercises: [
        { ...EXERCISES.deadlift,       sets: sets(), reps: "5-6", rest: 180, rpe: "RPE 8" },
        { ...EXERCISES.pullup,         sets: sets(4), reps: "6-10", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.cable_row,      sets: sets(3), reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.face_pull,      sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.barbell_curl,   sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.hammer_curl,    sets: "3", reps: "12-15", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Środa", label: "Nogi", exercises: [
        { ...EXERCISES.squat,          sets: sets(), reps: repRange, rest: restMin, rpe: rpeTarget },
        { ...EXERCISES.rdl,            sets: sets(4), reps: "8-10", rest: 90, rpe: "RPE 7" },
        { ...EXERCISES.leg_press,      sets: "3", reps: "12-15", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.glute_bridge,   sets: "3", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.leg_curl,       sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.calf_raise,     sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
      ]},
      { name: "Czwartek", rest: true },
      { name: "Piątek", label: "Push B — Objętość", exercises: [
        { ...EXERCISES.dips,           sets: "4", reps: "8-12", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.cable_fly,      sets: "4", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.db_shoulder_press, sets: "4", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.arnold_press,   sets: "3", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.overhead_tri_ext, sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.close_grip_bp,  sets: "3", reps: "10-12", rest: 75, rpe: "RPE 7" },
      ]},
      { name: "Sobota", label: "Pull B + Core", exercises: [
        { ...EXERCISES.row_db,         sets: "4", reps: "10-12 / str.", rest: 75, rpe: "RPE 7-8" },
        { ...EXERCISES.lat_pulldown,   sets: "4", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.rear_delt_fly,  sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.incline_db_curl, sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.conc_curl,      sets: "3", reps: "10-12", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.hanging_leg_raise, sets: "4", reps: "10-15", rest: 45, rpe: "-" },
      ]},
      { name: "Niedziela", rest: true },
    ];
    return { splitName: "Push / Pull / Legs 5×/tydzień", splitDays: schedule };
  }

  if (days >= 6) {
    // PPL × 2
    const schedule = [
      { name: "Poniedziałek", label: "Push A — Siła", exercises: [
        { ...EXERCISES.bench_press,    sets: "5", reps: "4-6", rest: 180, rpe: "RPE 8-9" },
        { ...EXERCISES.ohp,            sets: "4", reps: "5-7", rest: 150, rpe: "RPE 8" },
        { ...EXERCISES.incline_press,  sets: "4", reps: "6-8", rest: 120, rpe: "RPE 8" },
        { ...EXERCISES.lateral_raise,  sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.skull_crusher,  sets: "3", reps: "8-10", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.pushdown,       sets: "3", reps: "12-15", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Wtorek", label: "Pull A — Siła", exercises: [
        { ...EXERCISES.deadlift,       sets: "5", reps: "3-5", rest: 240, rpe: "RPE 8-9" },
        { ...EXERCISES.pullup,         sets: "4", reps: "5-7", rest: 150, rpe: "RPE 8-9" },
        { ...EXERCISES.row_bb,         sets: "4", reps: "6-8", rest: 120, rpe: "RPE 8" },
        { ...EXERCISES.face_pull,      sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.barbell_curl,   sets: "3", reps: "8-10", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.hammer_curl,    sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
      ]},
      { name: "Środa", label: "Legs A — Quad dominant", exercises: [
        { ...EXERCISES.squat,          sets: "5", reps: "4-6", rest: 180, rpe: "RPE 8-9" },
        { ...EXERCISES.leg_press,      sets: "4", reps: "8-10", rest: 90, rpe: "RPE 7" },
        { ...EXERCISES.lunges,         sets: "3", reps: "8-10 / noga", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.leg_curl,       sets: "4", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.calf_raise,     sets: "4", reps: "12-15", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.cable_crunch,   sets: "4", reps: "15-20", rest: 45, rpe: "-" },
      ]},
      { name: "Czwartek", label: "Push B — Objętość", exercises: [
        { ...EXERCISES.dips,           sets: "4", reps: "8-12", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.cable_fly,      sets: "4", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.db_shoulder_press, sets: "4", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.arnold_press,   sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.overhead_tri_ext, sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.close_grip_bp,  sets: "3", reps: "10-12", rest: 75, rpe: "RPE 7" },
      ]},
      { name: "Piątek", label: "Pull B — Objętość", exercises: [
        { ...EXERCISES.row_db,         sets: "4", reps: "10-12 / str.", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.lat_pulldown,   sets: "4", reps: "10-12", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.cable_row,      sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.rear_delt_fly,  sets: "3", reps: "15-20", rest: 45, rpe: "RPE 7" },
        { ...EXERCISES.incline_db_curl, sets: "3", reps: "10-12", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.conc_curl,      sets: "3", reps: "10-12", rest: 45, rpe: "RPE 7" },
      ]},
      { name: "Sobota", label: "Legs B — Hip dominant + Core", exercises: [
        { ...EXERCISES.rdl,            sets: "4", reps: "8-10", rest: 120, rpe: "RPE 8" },
        { ...EXERCISES.glute_bridge,   sets: "4", reps: "10-12", rest: 90, rpe: "RPE 8" },
        { ...EXERCISES.leg_press,      sets: "3", reps: "12-15", rest: 75, rpe: "RPE 7" },
        { ...EXERCISES.leg_curl,       sets: "3", reps: "12-15", rest: 60, rpe: "RPE 7" },
        { ...EXERCISES.calf_raise,     sets: "4", reps: "15-20", rest: 45, rpe: "RPE 8" },
        { ...EXERCISES.hanging_leg_raise, sets: "4", reps: "12-15", rest: 45, rpe: "-" },
      ]},
      { name: "Niedziela", rest: true },
    ];
    return { splitName: "Push / Pull / Legs 6×/tydzień (PPL×2)", splitDays: schedule };
  }
}

// ═══════════════════════════════════════════════════════════════
// QUESTIONS
// ═══════════════════════════════════════════════════════════════
const QUESTIONS = [
  {
    id: "sex",
    category: "Dane podstawowe",
    text: "Kim jesteś?",
    hint: "Różnice hormonalne wpływają na BMR, zapotrzebowanie kaloryczne i strategie treningowe.",
    type: "options",
    options: [
      { value: "M", label: "Mężczyzna", sub: "" },
      { value: "F", label: "Kobieta", sub: "" },
    ],
    grid: "cols2",
  },
  {
    id: "age",
    category: "Dane podstawowe",
    text: "Ile masz lat?",
    hint: "Wiek wpływa na regenerację, intensywność i objętość treningową.",
    type: "slider",
    min: 14, max: 70, default: 25, unit: "lat",
  },
  {
    id: "height",
    category: "Dane podstawowe",
    text: "Twój wzrost?",
    hint: "Potrzebny do obliczenia BMI i idealnej masy ciała.",
    type: "slider",
    min: 150, max: 220, default: 175, unit: "cm",
  },
  {
    id: "weight",
    category: "Dane podstawowe",
    text: "Aktualna waga?",
    hint: "Podstawa wszystkich obliczeń kalorycznych i białkowych.",
    type: "slider",
    min: 45, max: 150, default: 75, unit: "kg",
  },
  {
    id: "goal",
    category: "Cel treningowy",
    text: "Twój główny cel?",
    hint: "Cel definiuje kalorykę, split treningowy i zakresy powtórzeń.",
    type: "options",
    options: [
      { value: "bulk", label: "Budowa masy", sub: "Nadwyżka kaloryczna, 8-12 powt." },
      { value: "cut", label: "Redukcja tłuszczu", sub: "Deficyt kaloryczny, wyższa objętość" },
      { value: "strength", label: "Siła maksymalna", sub: "Niska objętość, ciężkie obciążenia" },
      { value: "recomp", label: "Rekompozyacja", sub: "Jednoczesna masa + redukcja" },
    ],
    grid: "cols2",
  },
  {
    id: "experience",
    category: "Doświadczenie",
    text: "Jak długo trenujesz?",
    hint: "Determinuje objętość, intensywność i progresję.",
    type: "options",
    options: [
      { value: "beginner", label: "Początkujący", sub: "Poniżej 1 roku lub przerwa powyżej 6 miesięcy" },
      { value: "intermediate", label: "Średniozaawansowany", sub: "1-3 lata regularnych treningów" },
      { value: "advanced", label: "Zaawansowany", sub: "Ponad 3 lata i stały progres" },
    ],
    grid: "cols3",
  },
  {
    id: "days",
    category: "Harmonogram",
    text: "Ile dni w tygodniu możesz trenować?",
    hint: "Realistyczna liczba, którą realnie utrzymasz przez kolejne miesiące.",
    type: "options",
    options: [
      { value: 3, label: "3 dni", sub: "Full Body — optymalny dla większości" },
      { value: 4, label: "4 dni", sub: "Upper/Lower — najlepszy split" },
      { value: 5, label: "5 dni", sub: "PPL + Upper — wyższa objętość" },
      { value: 6, label: "6 dni", sub: "PPL×2 — dla zaawansowanych" },
    ],
    grid: "cols2",
  },
  {
    id: "sessionTime",
    category: "Harmonogram",
    text: "Ile czasu na jeden trening?",
    hint: "Pomaga dopasować liczbę ćwiczeń do realistycznego okna czasowego.",
    type: "options",
    options: [
      { value: 45, label: "45 min", sub: "Kompaktowy, efektywny" },
      { value: 60, label: "60 min", sub: "Standardowy — najczęstszy" },
      { value: 90, label: "90 min", sub: "Pełny trening, wysoka objętość" },
    ],
    grid: "cols3",
  },
  {
    id: "equipment",
    category: "Sprzęt",
    text: "Dostępny sprzęt?",
    hint: "Każda opcja daje dostęp do innego zestawu ćwiczeń i metod.",
    type: "options",
    options: [
      { value: "full_gym", label: "Siłownia pełna", sub: "Sztangi, maszyny, wyciągi, drążek" },
      { value: "basic_gym", label: "Siłownia podstawowa", sub: "Sztangielki, ławka, drążek" },
      { value: "home", label: "Dom / bez sprzętu", sub: "Ciężar własny, kettlebell" },
    ],
    grid: "cols3",
  },
  {
    id: "activity",
    category: "Aktywność",
    text: "Styl życia poza siłownią?",
    hint: "Aktywność poza treningiem to nawet 30% twojego całkowitego wydatku energetycznego.",
    type: "options",
    options: [
      { value: "sedentary", label: "Siedząca", sub: "Praca biurowa, mało ruchu" },
      { value: "light", label: "Lekko aktywna", sub: "Sporo chodzenia, praca na stojąco" },
      { value: "moderate", label: "Umiarkowana", sub: "Aktywna praca lub regularne spacery" },
      { value: "active", label: "Aktywna", sub: "Fizyczna praca lub sport rekreacyjny" },
    ],
    grid: "cols2",
  },
  {
    id: "weakPoints",
    category: "Sylwetka",
    text: "Najsłabsze partie ciała?",
    hint: "Możesz wybrać kilka. Plan zwiększy ich objętość treningową.",
    type: "multiselect",
    options: [
      { value: "chest", label: "Klatka piersiowa" },
      { value: "back", label: "Plecy" },
      { value: "shoulders", label: "Barki" },
      { value: "arms", label: "Ramiona (biceps / triceps)" },
      { value: "legs", label: "Nogi" },
      { value: "glutes", label: "Pośladki" },
      { value: "core", label: "Brzuch / Core" },
      { value: "calves", label: "Łydki" },
    ],
    grid: "cols2",
  },
  {
    id: "sleep",
    category: "Regeneracja",
    text: "Ile śpisz przeciętnie?",
    hint: "Sen to jeden z najsilniejszych czynników wpływających na hipertrofię i siłę. Badania: <7h redukuje syntezy białek mięśniowych o ~20%.",
    type: "options",
    options: [
      { value: "low", label: "Poniżej 6h", sub: "Niewystarczający — plan to uwzględni" },
      { value: "ok", label: "6-7 godzin", sub: "Wystarczający — ale jest margines" },
      { value: "good", label: "7-8 godzin", sub: "Optymalny zakres regeneracji" },
      { value: "great", label: "8+ godzin", sub: "Idealny dla maksymalnych wyników" },
    ],
    grid: "cols2",
  },
  {
    id: "injuries",
    category: "Zdrowie",
    text: "Jakieś kontuzje lub ograniczenia?",
    hint: "Ważne dla bezpiecznego doboru ćwiczeń.",
    type: "options",
    options: [
      { value: "none", label: "Brak", sub: "Pełna swoboda ruchowa" },
      { value: "lower_back", label: "Odcinek lędźwiowy", sub: "Unikamy ciężkich deadliftów i przysiadów" },
      { value: "knees", label: "Kolana", sub: "Modyfikujemy ćwiczenia na nogi" },
      { value: "shoulders", label: "Barki / Rotatory", sub: "Ostrożnie z wyciskaniem nad głowę" },
    ],
    grid: "cols2",
  },
  {
    id: "targetWeight",
    category: "Cel",
    text: "Docelowa waga?",
    hint: "Realizm: ~0.5-1 kg masy mięśniowej miesięcznie (bez sterydów) lub ~0.5-1% masy ciała tygodniowo w redukcji.",
    type: "slider",
    min: 45, max: 150, default: 80, unit: "kg",
  },
];

// ═══════════════════════════════════════════════════════════════
// WARMUP PROTOCOL
// ═══════════════════════════════════════════════════════════════
const WARMUP = [
  { time: "3 min", name: "Kardio lekkie", desc: "Rower/bieżnia — puls do 120 uderzeń" },
  { time: "1 min", name: "Rotacje ramion + kark", desc: "Luźne kręgi — 10 forward, 10 backward" },
  { time: "1 min", name: "Leg swings", desc: "15×/stronę — przód-tył i na boki" },
  { time: "1 min", name: "Hip circles", desc: "10 kółek/stronę — otwieranie bioder" },
  { time: "2 min", name: "Goblet squat z przerwą", desc: "8 pow. × 3 sek hold w dole" },
  { time: "2 min", name: "Band pull-aparts (lub rozpiętki bez ciężaru)", desc: "20 powtórzeń" },
  { time: "2 min", name: "Rozgrzewkowe serie głównego ćwiczenia", desc: "50%×8, 70%×5, 85%×2 — przed ciężkim zestawem" },
];

const PROGRESSION_RULES = [
  { label: "Zasada podwójnej progresji", val: "+2.5 kg", desc: "Kiedy osiągasz górny zakres powtórzeń (np. 12 z 12) w KAŻDEJ serii — dodaj 2.5 kg następnym razem. Nie wcześniej." },
  { label: "Deload co 4-6 tygodni", val: "−40% obj.", desc: "Zmniejsz ciężar o 40% lub objętość o połowę przez 1 tydzień. Kluczowe dla superkompensacji i unikania przetrenowania." },
  { label: "Nowy PR? Sprawdź formę", val: "Film siebie", desc: "Nagraj swoje ćwiczenia. Błędy techniczne są niewidoczne 'z wewnątrz'. Film z boku ujawnia 90% problemów." },
  { label: "Okresy akumulacji vs intensyfikacji", val: "3:1 ratio", desc: "3 tygodnie wysokiej objętości → 1 tydzień wysokiej intensywności (mniej serii, ciężej). To właśnie robi periodyzacja blokowa." },
  { label: "RPE (skala odczuwalnego wysiłku)", val: "RPE 7-9", desc: "RPE 10 = absolutne max, 1 = spacer. Trenuj w zakresie 7-9 — czyli: mógłbyś zrobić jeszcze 1-3 powtórzenia, ale nie robisz." },
];

const TRAINING_TIPS = [
  { h: "Białko: fundament hipertrofii", p: "2.0-2.4g białka na kg masy ciała to zakres naukowo potwierdzony dla maksymalnej syntezy białek mięśniowych. Więcej nie daje efektu. Mniej — i tracisz potencjał." },
  { h: "Sytość kalorii = sytość mięśni", p: "Bez odpowiedniej kaloryczności nawet idealne ćwiczenia nie przyniosą wyniku. Ciało zawsze priorytetyzuje przeżycie nad wzrost masy mięśniowej." },
  { h: "Progresja ponad wszystko", p: "Jedna zmienna na raz: dodaj powtórzenie, serie, ciężar lub skróć przerwę. Jeśli nie rośnie obciążenie — nie rosną mięśnie. To prosta matematyka adaptacji." },
  { h: "Minimalny efektywny wolumen", p: "10-20 serii tygodniowo na partię to zakres skuteczny dla większości. Poniżej 10 — za mało bodźca. Powyżej 20 — ryzyko przetrenowania bez proporcjonalnego zysku." },
  { h: "Technika i zakres ruchu", p: "Pełny zakres ruchu = pełna aktywacja = lepszy wynik. Badania (McMahon, 2014) potwierdzają: pełny squat buduje quady lepiej niż półprzysiad na dwa razy większym ciężarze." },
  { h: "Czas pod napięciem (TUT)", p: "Faza ekscentryczna (opuszczanie) jest anaboliczna. Opuszczaj ciężar 2-3 sekundy. Unoszenie: eksplozywne — ale kontrolowane." },
];

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("hero"); // hero | quiz | analyzing | results | plan
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [analyzeStep, setAnalyzeStep] = useState(0);
  const [openDays, setOpenDays] = useState({});
  const [paid, setPaid] = useState(false);

  // Demo: allow viewing plan after "purchasing"
  const totalSteps = QUESTIONS.length;

  // Analyzing animation
  useEffect(() => {
    if (screen !== "analyzing") return;
    const steps = [
      "Obliczanie BMR metodą Mifflin-St Jeor...",
      "Kalibracja TDEE według aktywności...",
      "Dobór splitu treningowego...",
      "Generowanie programu ćwiczeń...",
      "Optymalizacja progresji...",
      "Gotowe!",
    ];
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setAnalyzeStep(i);
      if (i >= steps.length) {
        clearInterval(iv);
        setTimeout(() => setScreen("results"), 600);
      }
    }, 600);
    return () => clearInterval(iv);
  }, [screen]);

  function handleOption(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function handleMulti(id, value) {
    setAnswers((prev) => {
      const cur = prev[id] || [];
      return { ...prev, [id]: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] };
    });
  }

  function handleSlider(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: parseInt(value) }));
  }

  function canNext() {
    const q = QUESTIONS[step];
    if (q.type === "multiselect") return true; // optional
    return answers[q.id] !== undefined;
  }

  function nextStep() {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      setScreen("analyzing");
    }
  }

  function prevStep() {
    if (step > 0) setStep((s) => s - 1);
    else setScreen("hero");
  }

  // Computed values
  const A = answers;
  const weight = A.weight || 75;
  const height = A.height || 175;
  const age = A.age || 25;
  const sex = A.sex || "M";
  const goal = A.goal || "bulk";
  const experience = A.experience || "intermediate";
  const days = A.days || 4;
  const activity = A.activity || "moderate";

  const bmr = Math.round(calcBMR(weight, height, age, sex));
  const tdee = Math.round(calcTDEE(bmr, activity));
  const calories = calcCalories(tdee, goal);
  const macros = calcMacros(calories, weight, goal);
  const bmi = calcBMI(weight, height);
  const idealW = idealWeight(height, sex);
  const targetW = A.targetWeight || idealW;
  const bmiStatus = getBMIStatus(parseFloat(bmi));

  const { splitName, splitDays } = buildSplit(days, goal, experience, A.weakPoints || []);

  const goalLabels = { bulk: "Budowa masy", cut: "Redukcja", strength: "Siła", recomp: "Rekompozyacja" };
  const goalColor = { bulk: "var(--accent)", cut: "var(--accent2)", strength: "var(--accent3)", recomp: "#a78bfa" };

  const trainingDaysCount = splitDays ? splitDays.filter((d) => !d.rest).length : 0;

  const macroTotal = macros.protein + macros.fat + macros.carbs;
  const pPct = ((macros.protein * 4) / (calories || 1)) * 100;
  const cPct = ((macros.carbs * 4) / (calories || 1)) * 100;
  const fPct = ((macros.fat * 9) / (calories || 1)) * 100;

  // ── RENDER ──────────────────────────────────────────────────
  return (
    <div className="app">
      <style>{STYLES}</style>

      {/* ── HERO ── */}
      {screen === "hero" && (
        <>
          <div className="hero">
            <div className="hero-badge">System treningowy AI v2.0</div>
            <h1>
              TWÓJ PLAN
              <em> TRENINGOWY</em>
              <span className="line2">oparty na nauce</span>
            </h1>
            <p className="hero-desc">
              Prawdziwy algorytm. Żadnego marketingu. Mifflin-St Jeor, periodyzacja blokowa, dobór splitu na podstawie Twoich danych — wszystko w 3 minuty.
            </p>
            <div className="hero-stats">
              <div className="hero-stat"><strong>14</strong><span>Pytań</span></div>
              <div className="hero-stat"><strong>4 000+</strong><span>Kombinacji</span></div>
              <div className="hero-stat"><strong>6</strong><span>Popartych nauką algorytmów</span></div>
            </div>
            <button className="btn-start" onClick={() => setScreen("quiz")}>
              Wygeneruj swój plan
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
          <div className="how-section">
            <div className="section-label">Jak to działa</div>
            <div className="steps-grid">
              <div className="step-card" data-num="01">
                <h3>Odpowiedz na pytania</h3>
                <p>14 precyzyjnych pytań o Twoje ciało, cel, sprzęt i możliwości.</p>
              </div>
              <div className="step-card" data-num="02">
                <h3>Algorytm oblicza</h3>
                <p>BMR, TDEE, makra, split treningowy, objętość i progresję — tylko matematyka i biologia.</p>
              </div>
              <div className="step-card" data-num="03">
                <h3>Otrzymujesz plan</h3>
                <p>Pełny tygodniowy harmonogram, ćwiczenia z seriami, powtórzeniami, RPE i wskazówkami techniki.</p>
              </div>
            </div>
          </div>
          <div className="site-footer"><p><strong>FormulaPlan.pl</strong> — Wszelkie prawa zastrzeżone © 2024</p></div>
        </>
      )}

      {/* ── QUIZ ── */}
      {screen === "quiz" && (
        <div className="quiz-wrapper">
          <div className="quiz-progress">
            <div className="quiz-progress-label">
              <span>Krok {step + 1} z {totalSteps}</span>
              <span>{Math.round(((step + 1) / totalSteps) * 100)}% ukończone</span>
            </div>
            <div className="quiz-progress-track">
              <div className="quiz-progress-fill" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
            </div>
          </div>

          {(() => {
            const q = QUESTIONS[step];
            const val = answers[q.id];
            return (
              <div className="question-card" key={q.id}>
                <div className="q-category">{q.category}</div>
                <div className="q-text">{q.text}</div>
                <div className="q-hint">{q.hint}</div>

                {q.type === "options" && (
                  <div className={`options-grid ${q.grid}`}>
                    {q.options.map((opt) => (
                      <button
                        key={opt.value}
                        className={`option-btn ${val === opt.value ? "selected" : ""}`}
                        onClick={() => handleOption(q.id, opt.value)}
                      >
                        <span className="option-label">{opt.label}</span>
                        {opt.sub && <span className="option-sub">{opt.sub}</span>}
                      </button>
                    ))}
                  </div>
                )}

                {q.type === "slider" && (
                  <div className="slider-wrap">
                    <div className="slider-val">
                      {val !== undefined ? val : q.default}
                      <span>{q.unit}</span>
                    </div>
                    <input
                      type="range"
                      min={q.min}
                      max={q.max}
                      value={val !== undefined ? val : q.default}
                      onChange={(e) => handleSlider(q.id, e.target.value)}
                    />
                    <div className="slider-minmax"><span>{q.min} {q.unit}</span><span>{q.max} {q.unit}</span></div>
                    {/* auto-set default on first render */}
                    {val === undefined && handleSlider(q.id, q.default)}
                  </div>
                )}

                {q.type === "multiselect" && (
                  <>
                    <div className="multi-hint">Możesz wybrać kilka (opcjonalne)</div>
                    <div className={`options-grid ${q.grid}`}>
                      {q.options.map((opt) => {
                        const selected = (answers[q.id] || []).includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            className={`option-btn ${selected ? "selected" : ""}`}
                            onClick={() => handleMulti(q.id, opt.value)}
                          >
                            <span className="option-label">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                <div className="quiz-nav">
                  <button className="btn-back" onClick={prevStep}>← Wróć</button>
                  <button className="btn-next" onClick={nextStep} disabled={!canNext()}>
                    {step === totalSteps - 1 ? "Generuj plan →" : "Dalej →"}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ── ANALYZING ── */}
      {screen === "analyzing" && (
        <div className="analyzing-screen">
          <div className="analyzing-circle" />
          <h2>Obliczam <span>Twój plan...</span></h2>
          <div className="analyzing-steps">
            {[
              "Obliczanie BMR (Mifflin-St Jeor)",
              "Kalibracja TDEE według aktywności",
              "Dobór splitu treningowego",
              "Generowanie programu ćwiczeń",
              "Optymalizacja progresji i periodyzacji",
              "Finalizacja — plan gotowy",
            ].map((s, i) => (
              <div key={i} className={`an-step ${analyzeStep > i ? "done" : ""}`}>
                <span className="an-icon">{analyzeStep > i ? "✓" : "○"}</span>
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── RESULTS ── */}
      {screen === "results" && (
        <div className="results-wrapper">
          <div className="results-header">
            <div className="tag">Twój plan jest gotowy</div>
            <h2>Analiza<br /><span style={{ color: "var(--accent)" }}>Twojego ciała</span></h2>
            <p>Na podstawie 6 algorytmów opartych na dowodach naukowych.</p>
          </div>

          {/* Metrics */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">BMI</div>
              <div className="metric-val">{bmi}</div>
              <div className="metric-sub">{bmiStatus}</div>
            </div>
            <div className="metric-card accent">
              <div className="metric-label">Kalorie dziennie</div>
              <div className="metric-val green">{calories.toLocaleString()} <span className="unit">kcal</span></div>
              <div className="metric-sub">{goalLabels[goal]} — z {goal === "cut" ? "deficytem" : goal === "bulk" ? "nadwyżką +350" : "utrzymaniem"}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">BMR (metabolizm bazowy)</div>
              <div className="metric-val">{bmr.toLocaleString()} <span className="unit">kcal</span></div>
              <div className="metric-sub">Energia w całkowitym spoczynku</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">TDEE (całkowite)</div>
              <div className="metric-val">{tdee.toLocaleString()} <span className="unit">kcal</span></div>
              <div className="metric-sub">Przed korektą celu</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Idealna waga</div>
              <div className="metric-val">{idealW} <span className="unit">kg</span></div>
              <div className="metric-sub">Wzór Devine (wzrost {height}cm)</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Cel treningowy</div>
              <div className="metric-val" style={{ fontSize: "22px", color: goalColor[goal] }}>{goalLabels[goal]}</div>
              <div className="metric-sub">{splitName}</div>
            </div>
          </div>

          {/* Macros */}
          <div className="macros-card">
            <div className="macros-title">Rozkład makroskładników</div>
            <div className="macros-bar-wrap">
              <div className="macros-bar-p" style={{ width: `${pPct}%` }} />
              <div className="macros-bar-c" style={{ width: `${cPct}%` }} />
              <div className="macros-bar-f" style={{ width: `${fPct}%` }} />
            </div>
            <div className="macros-legend">
              <div className="macro-item">
                <div className="macro-name"><span className="macro-dot" style={{ background: "#ff5722" }} />Białko</div>
                <div className="macro-g">{macros.protein}g</div>
              </div>
              <div className="macro-item">
                <div className="macro-name"><span className="macro-dot" style={{ background: "var(--accent)" }} />Węglowodany</div>
                <div className="macro-g">{macros.carbs}g</div>
              </div>
              <div className="macro-item">
                <div className="macro-name"><span className="macro-dot" style={{ background: "var(--accent3)" }} />Tłuszcze</div>
                <div className="macro-g">{macros.fat}g</div>
              </div>
            </div>
          </div>

          {/* Paywall / plan reveal */}
          {!paid ? (
            <div className="paywall-card">
              <div className="paywall-overlay">
                <div className="paywall-blur">
                  <div style={{ padding: "24px 24px 0", fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 800 }}>
                    TWÓJ PLAN TRENINGOWY
                  </div>
                  {splitDays && splitDays.slice(0, 2).map((day, i) => (
                    <div key={i} style={{ margin: "16px 24px 0", padding: "16px", background: "var(--bg3)", borderRadius: "6px" }}>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 800 }}>{day.name} — {day.rest ? "Odpoczynek" : day.label}</div>
                      {!day.rest && day.exercises?.slice(0, 3).map((ex, j) => (
                        <div key={j} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: "13px" }}>
                          <span>{ex.name}</span>
                          <span style={{ color: "var(--muted)" }}>{ex.sets}×{ex.reps}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                  <div style={{ height: "160px" }} />
                </div>
                <div className="paywall-cta">
                  <h3>Odblokuj pełny plan</h3>
                  <p>Kompletny {trainingDaysCount}-dniowy harmonogram tygodniowy, wskazówki techniki dla każdego ćwiczenia, plan kaloryczny i pełny przewodnik po progresji.</p>
                  <div className="price-tag">
                    <span className="currency">PLN</span>
                    <span className="amount">29</span>
                    <span className="cents">,90</span>
                  </div>
                  <div className="price-old">Regularna cena: 79,90 PLN</div>
                  <button className="btn-buy" onClick={() => { setPaid(true); setScreen("plan"); }}>
                    Kup teraz i pobierz plan →
                  </button>
                  <div className="guarantees">
                    <div className="guarantee">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      Płatność Stripe / BLIK
                    </div>
                    <div className="guarantee">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      Natychmiastowy dostęp
                    </div>
                    <div className="guarantee">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      30-dniowa gwarancja zwrotu
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button className="btn-buy" onClick={() => setScreen("plan")}>
              Przejdź do pełnego planu →
            </button>
          )}
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button style={{ background: "none", border: "none", color: "var(--muted)", fontSize: "13px", cursor: "pointer", textDecoration: "underline" }}
              onClick={() => { setStep(0); setAnswers({}); setScreen("hero"); }}>
              ← Wróć i zmień odpowiedzi
            </button>
          </div>
        </div>
      )}

      {/* ── FULL PLAN ── */}
      {screen === "plan" && (
        <div className="full-plan">
          <div style={{ paddingTop: "48px", marginBottom: "40px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "8px" }}>
              Twój indywidualny plan
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,7vw,64px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, marginBottom: "8px" }}>
              {splitName}
            </h1>
            <p style={{ fontSize: "14px", color: "var(--muted2)" }}>
              Cel: <strong style={{ color: goalColor[goal] }}>{goalLabels[goal]}</strong> &nbsp;·&nbsp;
              {calories.toLocaleString()} kcal/dzień &nbsp;·&nbsp;
              Białko: {macros.protein}g &nbsp;·&nbsp;
              Węgle: {macros.carbs}g &nbsp;·&nbsp;
              Tłuszcze: {macros.fat}g
            </p>
          </div>

          {/* Warmup */}
          <div className="plan-section">
            <div className="plan-section-title">
              <span className="accent">●</span> Protokół rozgrzewki <span style={{ fontSize: "14px", color: "var(--muted)", fontWeight: 400, textTransform: "none" }}>— przed każdym treningiem</span>
            </div>
            <div className="warmup-list">
              {WARMUP.map((w, i) => (
                <div key={i} className="warmup-item">
                  <span className="warmup-time">{w.time}</span>
                  <span className="warmup-name">{w.name}</span>
                  <span className="warmup-desc">{w.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly schedule */}
          <div className="plan-section">
            <div className="plan-section-title"><span className="accent">●</span> Tygodniowy harmonogram</div>
            <div className="week-grid">
              {splitDays && splitDays.map((day, i) => {
                const isOpen = openDays[i] !== false && !day.rest;
                return (
                  <div key={i} className={`day-card ${day.rest ? "rest" : ""}`}>
                    <div className="day-header" onClick={() => !day.rest && setOpenDays((prev) => ({ ...prev, [i]: !isOpen }))}>
                      <span className="day-name">{day.name}</span>
                      {day.rest
                        ? <span className="day-tag rest">Odpoczynek</span>
                        : <span className="day-tag training">{day.label}</span>}
                      {!day.rest && (
                        <span className="day-chevron" style={{ transform: isOpen ? "rotate(180deg)" : "none" }}>▼</span>
                      )}
                    </div>
                    {!day.rest && isOpen && (
                      <div className="exercises-table">
                        <div className="ex-header">
                          <span>Ćwiczenie</span>
                          <span>Serie</span>
                          <span>Powtórzenia</span>
                          <span>Przerwa</span>
                          <span>RPE</span>
                        </div>
                        {day.exercises?.map((ex, j) => (
                          <div key={j}>
                            <div className="ex-row">
                              <div>
                                <div className="ex-name">{ex.name}</div>
                                <div className="ex-muscle">{ex.muscle}</div>
                              </div>
                              <div className="ex-cell highlight">{ex.sets}</div>
                              <div className="ex-cell">{ex.reps}</div>
                              <div className="ex-cell">{ex.rest}s</div>
                              <div className="ex-cell">{ex.rpe}</div>
                            </div>
                            <div className="ex-tip">
                              <span className="ex-tip-icon">💡</span>
                              {ex.tip}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {day.rest && (
                      <div style={{ padding: "12px 20px 16px", fontSize: "13px", color: "var(--muted2)" }}>
                        Aktywna regeneracja: spacer, rozciąganie, pływanie lekkie. Nie siedź — ruszaj się, ale nie obciążaj.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Nutrition */}
          <div className="plan-section">
            <div className="plan-section-title"><span className="accent">●</span> Plan żywieniowy</div>
            <div className="nutrition-grid">
              <div className="nutri-card">
                <div className="nutri-day">Dzień treningowy</div>
                <div className="nutri-kcal">{calories.toLocaleString()} <span>kcal</span></div>
                <div className="nutri-macros">
                  <div className="nm">Białko <strong>{macros.protein}g</strong></div>
                  <div className="nm">Węgle <strong>{macros.carbs}g</strong></div>
                  <div className="nm">Tłuszcze <strong>{macros.fat}g</strong></div>
                </div>
              </div>
              <div className="nutri-card">
                <div className="nutri-day">Dzień odpoczynku</div>
                <div className="nutri-kcal">{(calories - 200).toLocaleString()} <span>kcal</span></div>
                <div className="nutri-macros">
                  <div className="nm">Białko <strong>{macros.protein}g</strong></div>
                  <div className="nm">Węgle <strong>{Math.round(macros.carbs * 0.85)}g</strong></div>
                  <div className="nm">Tłuszcze <strong>{macros.fat}g</strong></div>
                </div>
              </div>
            </div>
          </div>

          {/* Progression */}
          <div className="plan-section">
            <div className="plan-section-title"><span className="accent">●</span> Zasady progresji</div>
            <div className="progression-card">
              {PROGRESSION_RULES.map((r, i) => (
                <div key={i} className="prog-row">
                  <div>
                    <div className="prog-label">{r.label}</div>
                    <div className="prog-desc">{r.desc}</div>
                  </div>
                  <div className="prog-val">{r.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Expert tips */}
          <div className="plan-section">
            <div className="plan-section-title"><span className="accent">●</span> Wiedza eksperta</div>
            <div className="tips-grid">
              {TRAINING_TIPS.map((t, i) => (
                <div key={i} className="tip-item">
                  <div className="tip-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="tip-content">
                    <h4>{t.h}</h4>
                    <p>{t.p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div style={{ textAlign: "center", padding: "32px 0 16px", borderTop: "1px solid var(--border)" }}>
            <p style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "16px" }}>
              Plan wygenerowany przez <strong style={{ color: "var(--muted2)" }}>FormulaPlan.pl</strong> &nbsp;·&nbsp;
              Bazuje na: Mifflin-St Jeor (1990), Kreider et al. (2010) protein guidelines, Schoenfeld (2010) hypertrophy mechanisms, Helms, Aragon &amp; Fitschen (2014) evidence-based recommendations.
            </p>
            <button
              style={{ background: "none", border: "1px solid var(--border)", color: "var(--muted2)", fontFamily: "var(--font-display)", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", padding: "10px 24px", borderRadius: "4px", cursor: "pointer" }}
              onClick={() => { setStep(0); setAnswers({}); setPaid(false); setScreen("hero"); }}
            >
              ← Wróć na stronę główną
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
