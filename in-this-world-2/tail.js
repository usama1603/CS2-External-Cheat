// ---------- series 2 presets ----------
const ALEX2 = { hair: '#4a2d1c', shirt: '#15151b', hood: '#0c0c11', scar: true, hpNeck: '#ff3b4a' };
const LUNA2 = { style: 'luna', hair: '#5a3a24', shirt: '#f7e8ef', hood: '#ead3e2', pants: '#2f3a5c', star: true, hpEar: true, goggles: true };
const RAY = { style: 'ray', hair: '#eceff6', shirt: '#14171f', hood: '#0b0d12', pants: '#12151c', mask: true, trim: '#3ad0ff', skin: '#e9cfae' };
const JAX = { style: 'alex', hair: '#1e1e24', shirt: '#9c1c2c', hood: '#6d1220', pants: '#1b1b22', skin: '#d9a273' };
const SIL = { style: 'npc', skin: '#08080d', hair: '#08080d', shirt: '#0b0b12', hood: '#0b0b12', pants: '#08080d', shoes: '#0b0b12' };
const shk = (t, a) => c.translate(Math.sin(t * 93) * a, Math.cos(t * 71) * a);
function star(x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } c.closePath(); c.fill(); }
function drawKey(x, y, s, rot, g = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.shadowColor = '#ffcc33'; c.shadowBlur = 34 * g; c.fillStyle = '#ffc933'; c.beginPath(); c.arc(0, -34, 22, 0, 7); c.fill(); c.fillStyle = '#3a2305'; c.beginPath(); c.arc(0, -34, 9, 0, 7); c.fill(); c.fillStyle = '#ffc933'; c.fillRect(-6, -14, 12, 64); c.fillRect(6, 28, 18, 9); c.fillRect(6, 42, 13, 9); c.restore(); }
function sparks(t, x, y, n, col, spread, up) { c.save(); const r = rng(33); for (let i = 0; i < n; i++) { const ph = (t * (.4 + r() * .8) + r()) % 1, ax = x + (r() - .5) * spread + Math.sin(t * 3 + i) * 12, ay = y - ph * up; c.globalAlpha = (1 - ph) * .9; c.fillStyle = col; c.beginPath(); c.arc(ax, ay, 1.5 + r() * 3, 0, 7); c.fill(); } c.restore(); }
function island(x, y, w, h) { c.fillStyle = '#7a4d2c'; c.beginPath(); c.moveTo(x - w / 2 + 8, y + 4); c.lineTo(x + w / 2 - 8, y + 4); c.lineTo(x + w * .14, y + h); c.lineTo(x - w * .1, y + h * .82); c.closePath(); c.fill(); c.fillStyle = '#62c24e'; rr(x - w / 2, y - 12, w, 26, 12); c.fill(); c.fillStyle = '#2f8a3a'; for (let i = 0; i < 3; i++) { const tx = x - w * .3 + i * w * .3; c.beginPath(); c.moveTo(tx - 10, y - 10); c.lineTo(tx, y - 40); c.lineTo(tx + 10, y - 10); c.fill(); } }
function miniFace(cx, cy, r, preset, bg) { c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); c.fillStyle = bg; c.fillRect(cx - r, cy - r, r * 2, r * 2); const s = r / 36; drawChar(cx, cy + 164 * s, s, { ...preset, eyes: 'n', mouth: 'smile' }); c.restore(); c.strokeStyle = '#8e7bff'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); }

// ---------- scenes ----------
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1038'); g.addColorStop(1, '#0d0820'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 3; i++) { c.fillStyle = `hsl(${(t * 40 + i * 70) % 360},90%,60%)`; c.globalAlpha = .8; c.fillRect(0, 160 + i * 6, W, 3); } c.globalAlpha = 1;
  const mons = [[20, 330, 200, 140, '#7a3cff'], [260, 270, 200, 130, '#ff4a8a'], [500, 330, 200, 140, '#3ad0ff']];
  mons.forEach((m, i) => { const [x, y, w, h, col] = m; c.fillStyle = '#05050a'; rr(x - 6, y - 6, w + 12, h + 12, 8); c.fill(); const sg = c.createLinearGradient(x, y, x + w, y + h); sg.addColorStop(0, col); sg.addColorStop(1, '#10052a'); c.fillStyle = sg; c.globalAlpha = .7 + .15 * Math.sin(t * 4 + i); c.fillRect(x, y, w, h); c.globalAlpha = 1; c.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 4; k++) c.fillRect(x + 14 + ((k * 37 + t * 20 * (i + 1)) % (w - 50)), y + 18 + k * 28, 28 + k * 6, 10); });
}
function deskFront() { c.fillStyle = '#1b1432'; c.fillRect(0, 905, W, 400); c.fillStyle = '#3b2c6e'; c.fillRect(0, 900, W, 8); c.fillStyle = 'rgba(122,60,255,.25)'; c.fillRect(0, 908, W, 14); }
function scene0(lt, t) { // normal day
  room(t);
  const bob = Math.sin(t * 14) * .06;
  drawChar(130, GY, 1.7, { ...LUNA2, armL: -.5 + bob, armR: lt > 3.6 && lt < 5.4 ? -2.6 + Math.sin(t * 10) * .3 : .5 - bob, mouth: 'smile', look: 1 });
  drawChar(360, GY, 1.7, { ...ALEX2, armL: -.5 + bob, armR: .5 - bob, mouth: 'smile', look: Math.sin(t) });
  drawChar(590, GY, 1.7, { ...RAY, armL: -.5 - bob, armR: .5 + bob, look: -1 });
  deskFront();
  c.fillStyle = '#9ea4b8'; rr(300, 790, 120, 92, 6); c.fill(); c.fillStyle = '#d6d9e6'; c.save(); c.translate(360, 836); c.rotate(.35); rr(-13, -13, 26, 26, 5); c.fill(); c.restore();
  c.fillStyle = '#2a2f40'; rr(520, 800, 140, 86, 6); c.fill(); c.fillStyle = '#4dffa0'; for (let k = 0; k < 5; k++) c.fillRect(532, 812 + k * 14, 30 + ((k * 31 + t * 40) % 80), 5);
  c.fillStyle = '#2a2f40'; rr(60, 806, 140, 80, 6); c.fill(); c.fillStyle = '#ff7ab8'; c.fillRect(70, 816, 120, 6); c.fillStyle = '#7ad0ff'; c.fillRect(70, 832, 80, 6);
  c.save(); c.globalCompositeOperation = 'screen'; const gl = c.createRadialGradient(360, 760, 0, 360, 760, 520); gl.addColorStop(0, 'rgba(120,80,255,.22)'); gl.addColorStop(1, 'rgba(120,80,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H); c.restore();
  vignette('10,0,30', .55);
}
function scene1(lt, t) { // invite
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#08051a'); bg.addColorStop(1, '#1a0a3a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(140,100,255,.15)'; c.lineWidth = 1; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(0, i * 70); c.lineTo(W, i * 70); c.stroke(); c.beginPath(); c.moveTo(i * 40, 0); c.lineTo(i * 40, H); c.stroke(); }
  miniFace(120, 150, 52, ALEX2, '#2a1a5a'); miniFace(360, 150, 52, LUNA2, '#2a1a5a'); miniFace(600, 150, 52, RAY, '#2a1a5a');
  c.font = `700 22px ${SANS}`; c.textAlign = 'center'; c.fillStyle = '#c9bfff'; c.fillText('Alex', 120, 232); c.fillText('Luna', 360, 232); c.fillText('Ray', 600, 232);
  const chat = [[1.4, 360, 'who sent this??'], [2.4, 600, 'looks legit lol'], [3.3, 120, "...let's try it"]];
  for (const [at, x, m] of chat) { const a = seg(lt, at, at + .3) * (1 - seg(lt, 5, 5.4)); if (a > 0) { c.save(); c.globalAlpha = a; bubble(x, 300, m, 24); c.restore(); } }
  const zin = ease(seg(lt, 5, 6.8)); const k = 1 + zin * 3; c.save(); c.translate(360, 700); c.scale(k, k); c.rotate(-.06 + Math.sin(t) * .02); c.translate(0, Math.sin(t * 2) * 6);
  c.shadowColor = '#8a5bff'; c.shadowBlur = 50; c.fillStyle = '#140a30'; rr(-260, -180, 520, 360, 26); c.fill(); c.shadowBlur = 0; c.strokeStyle = '#8a5bff'; c.lineWidth = 4; c.stroke();
  c.save(); c.translate(0, -90); c.rotate(.35); c.fillStyle = '#b36bff'; rr(-30, -30, 60, 60, 10); c.fill(); c.fillStyle = '#140a30'; rr(-11, -11, 22, 22, 4); c.fill(); c.restore();
  c.fillStyle = '#fff'; c.font = `italic 800 46px ${SANS}`; c.textAlign = 'center'; c.fillText('IN THIS WORLD', 0, 0);
  const hit = lt > 4.5; c.fillStyle = hit ? '#6dff8b' : '#23c255'; c.shadowColor = '#3f6'; c.shadowBlur = hit ? 40 : 14; rr(-200, 50, 220, 70, 14); c.fill(); c.shadowBlur = 0; c.fillStyle = '#04200c'; c.font = `800 30px ${SANS}`; c.fillText('Play Now?', -90, 94);
  c.fillStyle = '#2b2f55'; rr(40, 50, 160, 70, 14); c.fill(); c.fillStyle = '#9aa0d8'; c.font = `700 26px ${SANS}`; c.fillText('Decline', 120, 94);
  c.restore();
  if (zin < .01) { const u = ease(seg(lt, 3.4, 4.5)); const cx = lerp(600, 360 - 90 + 20, u), cy = lerp(980, 700 + 84 + 18, u); c.save(); c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2; c.translate(cx, cy); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 34); c.lineTo(9, 26); c.lineTo(16, 40); c.lineTo(22, 37); c.lineTo(15, 24); c.lineTo(26, 24); c.closePath(); c.fill(); c.stroke(); c.restore(); if (lt > 4.5 && lt < 5.1) { c.strokeStyle = `rgba(255,255,255,${1 - (lt - 4.5) / .6})`; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, (lt - 4.5) * 160, 0, 7); c.stroke(); } }
  c.fillStyle = `rgba(255,255,255,${seg(lt, 6.3, 7)})`; c.fillRect(0, 0, W, H);
  vignette('10,0,30', .5);
}
function wonder(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24124f'); g.addColorStop(.5, '#8b3fb5'); g.addColorStop(1, '#ff9ac4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; const r = rng(2); for (let i = 0; i < 70; i++) { c.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * 2 + i)); c.fillRect(r() * W, r() * 600, 2, 2); } c.globalAlpha = 1;
  c.save(); c.translate(360, 400); c.shadowColor = '#5ff'; c.shadowBlur = 40; c.lineWidth = 8; for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(120,240,255,${.9 - i * .25})`; c.beginPath(); c.arc(0, 0, 230 - i * 14, t * (i % 2 ? -1 : 1) * .6, t * (i % 2 ? -1 : 1) * .6 + 4.4); c.stroke(); } c.restore();
  [[90, 330, 150, 90], [620, 300, 170, 100], [130, 640, 190, 110], [610, 700, 200, 110]].forEach((p, i) => island(p[0], p[1] + Math.sin(t * 1.2 + i * 2) * 10, p[2], p[3]));
  const wy = Math.sin(t) * 6; const wg = c.createLinearGradient(0, 590 + wy, 0, 820); wg.addColorStop(0, 'rgba(255,255,255,.85)'); wg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = wg; c.fillRect(348, 590 + wy, 24, 230);
  island(360, 560 + wy, 330, 150);
  c.fillStyle = '#d4cdf0'; c.fillRect(330, 420 + wy, 60, 130); c.fillRect(270, 470 + wy, 40, 80); c.fillRect(410, 470 + wy, 40, 80); c.fillStyle = '#ff6fae';
  [[360, 420, 40, 70], [290, 470, 28, 50], [430, 470, 28, 50]].forEach(q => { c.beginPath(); c.moveTo(q[0] - q[2], q[1] + wy); c.lineTo(q[0], q[1] - q[3] + wy); c.lineTo(q[0] + q[2], q[1] + wy); c.fill(); });
  c.fillStyle = '#ffe28a'; [[352, 450], [352, 490], [282, 500], [424, 500]].forEach(q => c.fillRect(q[0], q[1] + wy, 10, 14));
  // ground
  c.fillStyle = '#7a4d2c'; c.beginPath(); c.moveTo(-20, 1010); c.lineTo(740, 1010); c.lineTo(600, 1280); c.lineTo(120, 1280); c.closePath(); c.fill(); c.fillStyle = '#62c24e'; rr(-20, 990, 760, 40, 14); c.fill();
}
function scene2(lt, t) { // pulled in
  if (lt < 3.1) {
    const p = ease(seg(lt, 0, 2.3)); c.save(); c.translate(360, 540); const z = 1 + p * 5; c.scale(z, z); c.translate(-360, -540); room(t); c.restore();
    const px = [[130, LUNA2], [360, ALEX2], [590, RAY]];
    px.forEach(([x, pr], i) => { const q = ease(seg(lt, .2 + i * .1, 2.2)); drawChar(lerp(x, 360, q), lerp(GY, 560, q), lerp(1.7, .05, q), { ...pr, rot: q * 9, eyes: 'wide', mouth: 'o' }); });
    c.save(); c.strokeStyle = `rgba(150,200,255,${.7 * p})`; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = i * .157 + t, r1 = 80 + p * 100, r2 = r1 + 120 + p * 700; c.beginPath(); c.moveTo(360 + Math.cos(a) * r1, 540 + Math.sin(a) * r1); c.lineTo(360 + Math.cos(a) * r2, 540 + Math.sin(a) * r2); c.stroke(); } c.restore();
    const rg = c.createRadialGradient(360, 540, 0, 360, 540, 100 + p * 900); rg.addColorStop(0, `rgba(255,255,255,${p})`); rg.addColorStop(1, 'rgba(120,160,255,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H);
    if (lt > 2.2) { c.fillStyle = `rgba(255,255,255,${seg(lt, 2.2, 3)})`; c.fillRect(0, 0, W, H); }
  } else {
    const lw = lt - 3.1; wonder(t);
    drawChar(190, GY, 1.5, { ...ALEX2, eyes: 'wide', mouth: 'o', look: 0 }); drawChar(360, GY, 1.5, { ...LUNA2, eyes: 'wide', mouth: 'o' }); drawChar(530, GY, 1.5, { ...RAY, eyes: 'wide', look: 0 });
    c.fillStyle = `rgba(255,255,255,${1 - seg(lw, 0, 1)})`; c.fillRect(0, 0, W, H); vignette('20,0,40', .4);
  }
}
function scene3(lt, t) { // first challenge: obby over lava
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a24'); g.addColorStop(.55, '#b02a22'); g.addColorStop(1, '#ff9a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(30,5,20,.7)'; for (let i = 0; i < 6; i++) { const x = ((i * 190 - lt * 40) % 1200 + 1200) % 1200 - 240; c.fillRect(x, 400 + (i % 3) * 60, 80, 600); c.fillRect(x, 400 + (i % 3) * 60, 260, 40); }
  const ax = 40 + lt * 175, S = 290;
  const yoff = xw => { const m = ((xw % S) + S) % S; return m > 120 ? -150 * Math.sin(Math.PI * (m - 120) / 170) : 0; };
  const sx = w => w - ax + 450;
  for (let i = -2; i < 8; i++) { const x = sx(i * S); if (x > W + 50 || x + 170 < -50) continue; c.fillStyle = '#4a4d5c'; c.beginPath(); c.moveTo(x, 880); c.lineTo(x + 170, 880); c.lineTo(x + 140, 980); c.lineTo(x + 30, 980); c.closePath(); c.fill(); c.fillStyle = '#9096a8'; rr(x - 4, 872, 178, 26, 6); c.fill(); c.fillStyle = '#ff7a1a'; c.globalAlpha = .6 + .3 * Math.sin(t * 4 + i); c.fillRect(x + 20, 940, 40, 4); c.fillRect(x + 90, 920, 50, 4); c.globalAlpha = 1; }
  const lg = c.createLinearGradient(0, 985, 0, H); lg.addColorStop(0, '#ffd23a'); lg.addColorStop(.3, '#ff6a14'); lg.addColorStop(1, '#8a1408'); c.fillStyle = lg; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, 1000 + Math.sin(x * .03 + t * 3) * 9); c.lineTo(W, H); c.closePath(); c.fill();
  sparks(t, 360, 1000, 40, '#ffb347', 700, 260);
  [[2, 220, RAY, 1.35], [1, 220, LUNA2, 1.4], [0, 0, ALEX2, 1.6]].forEach(([k, d, pr, s]) => { const xw = ax - 230 * k, j = yoff(xw); drawChar(sx(xw), 880 + j, s, { ...pr, walk: t * 12, armL: .5 + Math.sin(t * 12) * .5, armR: -.5 - Math.sin(t * 12) * .5, eyes: 'n', mouth: j < -20 ? 'o' : 'smile', look: 1 }); });
  c.fillStyle = 'rgba(8,4,20,.85)'; rr(60, 90, 600, 90, 18); c.fill(); c.strokeStyle = '#ffb347'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#ffe28a'; c.font = `800 28px ${SANS}`; c.textAlign = 'center'; c.fillText('COMPLETE THE CHALLENGE', 400, 128); c.fillStyle = '#fff'; c.font = `700 24px ${SANS}`; c.fillText('EARN KEYS TO MOVE FORWARD', 400, 160); drawKey(110, 160, .6, .5, .6);
  if (lt > 5.4) { const a = seg(lt, 5.4, 6.2); c.save(); c.globalAlpha = a; drawKey(640, 760 + Math.sin(t * 4) * 8, 1.1, Math.sin(t * 2) * .3, 1); timerTag(640, 650, 'KEY 1 / 3', '#ffd23a', 20); c.restore(); }
  vignette('40,0,0', .5);
}
function scene4(lt, t) { // hidden threat
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0510'); g.addColorStop(1, '#4a0f1c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .55 * seg(lt, 0, 1.5); drawGuardian(360, 780, 3.3, { eyeGlow: 1, ec: true, t }); c.restore();
  c.fillStyle = '#1b0710'; c.fillRect(0, 960, W, 320);
  const crowdS = [[70, 0], [160, 1], [250, 0], [440, 1], [530, 0], [630, 1], [350, 1]];
  crowdS.forEach(([x, enemy], i) => { const adv = enemy ? ease(seg(lt, 3.6, 5.6)) * 40 : 0; const sh = enemy ? 1 : 0; drawChar(x, 910 + i % 2 * 25 + adv, 1.2, { ...SIL, eyes: enemy && lt > 2.4 ? 'red' : (lt > 1.4 ? 'blue' : 'closed'), walk: enemy && lt > 3.6 ? t * 6 : 0 }); if (lt > 2.8) { c.save(); c.globalAlpha = seg(lt, 2.8, 3.3); timerTag(x, 910 + i % 2 * 25 + adv - 290, enemy ? 'ENEMY' : 'ALLY', enemy ? '#ff4a5a' : '#5cf', 15); c.restore(); } });
  const hs = 1 + Math.sin(t * 6) * .01;
  drawChar(130, 1050, 1.6, { ...LUNA2, eyes: 'wide', mouth: 'flat', brow: 1, look: 1 }); drawChar(300, 1050, 1.6, { ...ALEX2, eyes: 'wide', mouth: 'flat', brow: 1, look: 1 }); drawChar(470, 1050, 1.6, { ...RAY, eyes: 'wide', look: 1 });
  c.fillStyle = `rgba(255,0,40,${.1 + .1 * Math.sin(t * 4)})`; c.fillRect(0, 0, W, H); vignette('50,0,10', .65);
}
function scene5(lt, t) { // truth: control room
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04101c'); g.addColorStop(1, '#02060c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const zoom = 1 + 1.2 * ease(seg(lt, 3.4, 6)); c.save(); c.translate(360, 430); c.scale(zoom, zoom); c.translate(-360, -430);
  const sc = [[1, 0], [2, 1], [3, 2]];
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) {
    const x = 30 + q * 225, y = 130 + r * 175, mid = r === 1 && q === 1; c.fillStyle = '#071723'; rr(x - 5, y - 5, 200, 150, 8); c.fill();
    c.save(); rr(x, y, 190, 140, 6); c.clip(); const sg = c.createLinearGradient(x, y, x, y + 140); sg.addColorStop(0, mid ? '#0d4a66' : '#0a2a40'); sg.addColorStop(1, '#05121c'); c.fillStyle = sg; c.fillRect(x, y, 190, 140);
    const pr = [ALEX2, LUNA2, RAY][(r * 3 + q) % 3]; drawChar(x + 95, y + 135, .6, { ...pr, eyes: 'n', mouth: 'flat', look: Math.sin(t + q) });
    c.fillStyle = 'rgba(0,255,200,.12)'; for (let k = 0; k < 14; k++) c.fillRect(x, y + k * 10 + (t * 30) % 10, 190, 2); c.restore();
    c.fillStyle = '#4dffd0'; c.font = `700 13px ${MONO}`; c.textAlign = 'left'; c.fillText(`SUBJECT 0${r * 3 + q + 1}`, x + 6, y + 16);
  }
  c.restore();
  drawGuardian(360, 1180, 2.4, { eyeGlow: 0, t });
  c.fillStyle = '#071b2a'; c.fillRect(0, 1060, W, 220); c.fillStyle = '#16e0b0'; for (let k = 0; k < 14; k++) { c.globalAlpha = .4 + .4 * Math.sin(t * 6 + k); c.fillRect(40 + k * 48, 1100, 34, 8); } c.globalAlpha = 1;
  if (lt > 4.6) { const a = seg(lt, 4.6, 5.2); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,10,20,.8)'; rr(60, 300, 600, 150, 16); c.fill(); c.strokeStyle = '#4dffd0'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#4dffd0'; c.font = `800 32px ${MONO}`; c.textAlign = 'center'; c.fillText('SIMULATION: ACTIVE', 360, 360); c.fillStyle = '#ff6a7a'; c.font = `700 26px ${MONO}`; c.fillText('TEST SUBJECTS: 3 / 3', 360, 410); c.restore(); }
  vignette('0,10,20', .6);
}
function scene6(lt, t) { // final key
  const g = c.createRadialGradient(360, 600, 20, 360, 600, 900); g.addColorStop(0, '#5a3d10'); g.addColorStop(.5, '#1c1a2e'); g.addColorStop(1, '#05060e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1c1a2e'; c.fillRect(0, 1010, W, 270); c.fillStyle = '#322b50'; c.beginPath(); c.ellipse(500, 1010, 110, 22, 0, 0, 7); c.fill(); c.fillStyle = '#4a4070'; c.fillRect(440, 930, 120, 80);
  const rise = ease(seg(lt, .4, 3)), grab = ease(seg(lt, 3, 3.8));
  drawChar(110, GY, 1.5, { ...LUNA2, eyes: 'n', mouth: 'smile', look: 1 }); drawChar(650, GY, 1.5, { ...RAY, look: -1 });
  drawChar(300, GY, 2.2, { ...ALEX2, armR: lerp(-.3, -2.7 + Math.sin(t * 6) * (lt > 4 ? .1 : 0), grab), eyes: 'wide', mouth: lt > 3.8 ? 'open' : 'o', look: 1 });
  const kx = lerp(500, lerp(430, 472, grab), rise), ky = lerp(930, lerp(430, 560, grab), rise); drawKey(kx, ky, 1.4, Math.sin(t * 2) * .2 + (1 - grab) * t * 1.5, 1.2);
  sparks(t, kx, ky + 60, 40, '#ffd86a', 140, 220);
  c.save(); c.globalCompositeOperation = 'screen'; const rg = c.createRadialGradient(kx, ky, 0, kx, ky, 360); rg.addColorStop(0, `rgba(255,200,70,${.3 * rise})`); rg.addColorStop(1, 'rgba(255,200,70,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H); c.restore();
  if (lt > 4.4) { const a = seg(lt, 4.4, 5); c.save(); c.globalAlpha = a; timerTag(380, 300, 'KEY 3 / 3', '#ffd23a', 26); c.restore(); }
  vignette('0,0,10', .55);
}
function scene7(lt, t) { // betrayal
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a24'); g.addColorStop(.7, '#8a1f2a'); g.addColorStop(1, '#2a0a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1a0610'; c.fillRect(0, 1010, W, 270);
  const turn = lt > 2.9, snatch = ease(seg(lt, 3.6, 4.6)), f = turn && lt < 3.4 ? 1 : 0;
  c.save(); if (turn && lt < 5.4) shk(t, 6 * (1 - seg(lt, 3, 5.4)));
  drawChar(90, GY, 1.5, { ...LUNA2, eyes: turn ? 'wide' : 'n', mouth: turn ? 'o' : 'smile', brow: turn ? 1 : 0, look: 1 });
  drawChar(260, GY, 1.5, { ...ALEX2, eyes: turn ? 'wide' : 'n', mouth: turn ? 'o' : 'smile', brow: turn ? 1 : 0, armR: lt < 3.6 ? -1.6 : -.3, look: 1 });
  drawChar(430, GY, 1.5, { ...RAY, eyes: 'wide', look: 1 });
  drawChar(610, GY, 1.5, { ...JAX, eyes: turn ? 'red' : 'n', mouth: turn ? 'open' : 'smile', brow: turn ? 2 : 0, armL: turn ? lerp(.4, 1.3, snatch) : .08, look: -1 });
  const kx = lt < 3.6 ? 312 : lerp(312, 560, snatch), ky = lt < 3.6 ? 770 : lerp(770, 790, snatch) - Math.sin(Math.PI * snatch) * 80;
  drawKey(kx, ky, .8, lt < 3.6 ? .3 : t * 8 * (1 - snatch * .8), 1);
  c.restore();
  if (f) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, 0, W, H); }
  if (turn) { c.fillStyle = `rgba(255,0,30,${.18 + .12 * Math.sin(t * 14)})`; c.fillRect(0, 0, W, H); }
  vignette('40,0,10', .65);
}
function scene8(lt, t) { // final showdown
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0420'); g.addColorStop(.6, '#3b1068'); g.addColorStop(1, '#14082e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(12); for (let i = 0; i < 16; i++) { const x = r() * W, y = ((r() * 1100 + t * (10 + r() * 20)) % 1100), s = 20 + r() * 40, a = t * (.3 + r()); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgba(${120 + r() * 100 | 0},60,${200 + r() * 55 | 0},.5)`; c.fillRect(-s / 2, -s / 2, s, s); c.restore(); }
  c.save(); c.translate(0, 0); shk(t, lt > 2 ? 5 : 1.5);
  const gl = c.createRadialGradient(360, 330, 20, 360, 330, 420); gl.addColorStop(0, 'rgba(180,60,255,.55)'); gl.addColorStop(1, 'rgba(180,60,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, 800);
  drawGuardian(360, 800, 3.6, { eyeGlow: 1, ec: true, t, arm: 0 });
  c.fillStyle = '#120828'; c.fillRect(0, 1030, W, 250);
  const hs = [[160, LUNA2], [360, ALEX2], [560, RAY]];
  hs.forEach(([x, pr]) => drawChar(x, 1060, 1.3, { ...pr, armR: -2.4, armL: 2.4, eyes: 'n', mouth: 'open', brow: 2, look: 0 }));
  const hot = lt > 2 && lt < 5.4;
  if (hot) { for (let k = 0; k < 3; k++) { const x0 = hs[k][0], y0 = 790; c.save(); c.shadowColor = '#5ff'; c.shadowBlur = 24; c.strokeStyle = k === 1 ? '#fff' : '#5ff'; c.lineWidth = k === 1 ? 8 : 5; c.beginPath(); c.moveTo(x0, y0); const n = 8; for (let i = 1; i <= n; i++) { const u = i / n; c.lineTo(lerp(x0, 360, u) + (i < n ? Math.sin(t * 60 + i + k) * 14 : 0), lerp(y0, 340, u) + (i < n ? Math.cos(t * 55 + i) * 10 : 0)); } c.stroke(); c.restore(); }
    c.save(); c.shadowColor = '#f35'; c.shadowBlur = 20; c.strokeStyle = '#ff4a6a'; c.lineWidth = 4; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(360, 360); for (let i = 1; i <= 7; i++) { const u = i / 7; c.lineTo(lerp(360, hs[k][0], u) + Math.sin(t * 50 + i + k * 3) * 22, lerp(360, 790, u)); } c.stroke(); } c.restore(); }
  c.restore();
  const wf = seg(lt, 5.3, 6.3); c.fillStyle = `rgba(255,255,255,${wf})`; c.fillRect(0, 0, W, H); vignette('10,0,30', .5);
}
function scene9(lt, t) { // back to reality + round 2
  if (lt < 4) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1670'); g.addColorStop(.6, '#ff8a5a'); g.addColorStop(1, '#ffd29a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const open = ease(seg(lt, .2, 1.8)); portal(360, 520, open * 240, t); c.fillStyle = '#2a1850'; c.fillRect(0, 1010, W, 270); c.fillStyle = '#4a2f80'; c.fillRect(0, 1004, W, 10);
    const walk = ease(seg(lt, 1.8, 3.4));
    [[190, ALEX2], [360, LUNA2], [530, RAY]].forEach(([x, pr], i) => { const yy = lerp(GY, 560, walk), xx = lerp(x, 360, walk), s = lerp(1.5, .15, walk); if (s > .16) drawChar(xx, yy, s, { ...pr, eyes: 'n', mouth: 'smile', look: 0, walk: walk > 0 && walk < 1 ? t * 8 : 0 }); });
    c.fillStyle = `rgba(255,255,255,${seg(lt, 3, 3.9)})`; c.fillRect(0, 0, W, H);
  } else {
    const lw = lt - 4; c.fillStyle = '#04040a'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0b1220'; rr(60, 300, 600, 380, 12); c.fill(); c.fillStyle = '#0e1a30'; c.fillRect(70, 310, 580, 360);
    c.save(); c.globalAlpha = seg(lw, .2, .6); c.fillStyle = 'rgba(8,4,20,.92)'; rr(100, 410, 520, 170, 16); c.fill(); c.strokeStyle = '#ff4a5a'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#ff6a7a'; c.font = `800 34px ${MONO}`; c.textAlign = 'center'; c.fillText('ROUND 2', 360, 478); c.fillStyle = '#fff'; c.font = `700 26px ${MONO}`; c.fillText('WILL BEGIN SOON...', 360, 530); c.restore();
    if (Math.sin(lw * 40) > .85 && lw > .6) { c.fillStyle = 'rgba(255,60,90,.3)'; c.fillRect(0, 380 + Math.sin(lw * 90) * 80, W, 14); }
    const bk = seg(lw, 1.4, 1.7); if (bk > 0) { c.save(); const k = lerp(2.4, 1, eo(bk)); c.translate(360, 860); c.rotate(-.06); c.scale(k, k); c.globalAlpha = bk; c.shadowColor = '#f22'; c.shadowBlur = 30; c.fillStyle = '#c9102a'; c.beginPath(); c.moveTo(-220, -50); c.lineTo(230, -66); c.lineTo(210, 56); c.lineTo(-240, 66); c.closePath(); c.fill(); c.shadowBlur = 0; c.fillStyle = '#fff'; c.font = `italic 900 84px ${SANS}`; c.textAlign = 'center'; c.fillText('PART 2?', 0, 28); c.restore(); }
  }
  vignette('0,0,10', .45);
}

const CAP2 = [
  ['It was just another day on Roblox. Me, Luna and Ray... playing like always.', ['another day']],
  ['Then a strange invite popped up. "In This World. Play now?"', ['Play now?']],
  ['We clicked play. And the world pulled us in.', ['pulled us in']],
  ['Every challenge earned us a key. Every mistake could cost us everything.', ['key']],
  ["We weren't alone. Some players were allies. Others wanted us gone.", ['allies', 'wanted us gone']],
  ['Then we found the truth. This world is a test, and we were the test subjects.', ['truth', 'test subjects']],
  ['One last key. One way home.', ['One last key']],
  ['But someone we trusted wanted that key for himself.', ['trusted']],
  ['At the core of the world, we finally faced its creator.', ['creator']],
  ['We made it back... or so we thought. Round 2 will begin soon.', ['Round 2']]
];
const SC = [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70];
function caption(i, lt, dur) {
  const [txt, hl] = CAP2[i]; const a = Math.min(seg(lt, .15, .6), 1 - seg(lt, dur - .45, dur - .1)); if (a <= 0) return;
  const hlCol = (i === 7 || i === 4) ? '#ff6a7a' : '#6fe0ff';
  const marks = new Array(txt.length).fill(false);
  for (const h of hl) { const k = txt.toLowerCase().indexOf(h.toLowerCase()); if (k >= 0) for (let j = k; j < k + h.length; j++) marks[j] = true; }
  c.save(); c.font = `800 41px ${SANS}`; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = 'rgba(0,0,0,.92)';
  const words = []; let pos = 0; for (const w of txt.split(' ')) { words.push({ w, s: pos }); pos += w.length + 1; }
  const lines = [[]]; let lw = 0; const sp = c.measureText(' ').width;
  for (const wd of words) { const ww = c.measureText(wd.w).width; if (lw + ww > 660 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(wd); lw += ww + sp; }
  const lh = 52, y0 = 1175 - (lines.length - 1) * lh / 2 + (1 - a) * 14; c.globalAlpha = a;
  lines.forEach((ln, li) => { let tw = ln.reduce((s, w) => s + c.measureText(w.w).width, 0) + sp * (ln.length - 1), x = W / 2 - tw / 2; c.textAlign = 'left'; for (const wd of ln) { c.strokeText(wd.w, x, y0 + li * lh); c.fillStyle = marks[wd.s] ? hlCol : '#fff'; c.fillText(wd.w, x, y0 + li * lh); x += c.measureText(wd.w).width + sp; } });
  c.restore();
}
const SCENES = [scene0, scene1, scene2, scene3, scene4, scene5, scene6, scene7, scene8, scene9];
function draw(t) {
  t = clamp(t, 0, DUR - .001); let i = 0; while (i < 9 && t >= SC[i + 1]) i++;
  const lt = t - SC[i], dur = SC[i + 1] - SC[i];
  c.save(); c.clearRect(0, 0, W, H); SCENES[i](lt, t);
  if (!(i === 9 && lt > 4)) caption(i, lt, dur); else if (i === 9) caption(i, lt < 4.6 ? 0.2 : lt, dur);
  for (const b of [21, 28, 35, 42, 49, 56]) { const d = Math.abs(t - b); if (d < .2) { c.fillStyle = `rgba(0,0,0,${1 - d / .2})`; c.fillRect(0, 0, W, H); } }
  if (t < .5) { c.fillStyle = `rgba(0,0,0,${1 - t / .5})`; c.fillRect(0, 0, W, H); }
  c.restore();
}
window.draw = draw; window.DUR = DUR; draw(0);
</script></body></html>
