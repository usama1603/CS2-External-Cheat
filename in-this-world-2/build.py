import re
src = open('in-this-world/animation.html').read()
head = src.split('// ---------- captions ----------')[0]
def rep(a, b):
    global head
    assert head.count(a) == 1, a[:60]
    head = head.replace(a, b)
rep("const W = 720, H = 1280, GY = 1010, DUR = 65;", "const W = 720, H = 1280, GY = 1010, DUR = 70;")
rep("if (o.style === 'alex' || o.style === 'luna') {\n    c.fillStyle = o.hood;", "if (o.style === 'alex' || o.style === 'luna' || o.style === 'ray') {\n    c.fillStyle = o.hood;")
rep("  // arms\n  const aL", """  if (o.star) { c.fillStyle = '#ff7ab8'; star(0, -100, 15); }
  if (o.trim) { c.fillStyle = o.trim; c.fillRect(-30, -130, 3, 62); c.fillRect(27, -130, 3, 62); }
  if (o.hpNeck) { c.strokeStyle = '#111'; c.lineWidth = 7; c.beginPath(); c.arc(0, -138, 24, .1 * Math.PI, .9 * Math.PI); c.stroke(); for (const sg of [-1, 1]) { c.fillStyle = '#111'; rr(sg * 26 - 9, -134, 18, 24, 7); c.fill(); c.save(); c.shadowColor = o.hpNeck; c.shadowBlur = 14; c.strokeStyle = o.hpNeck; c.lineWidth = 3; rr(sg * 26 - 5, -130, 10, 16, 4); c.stroke(); c.restore(); } }
  // arms
  const aL""")
rep("  if (o.style === 'alex') {\n    c.beginPath();", "  if (o.style === 'alex' || o.style === 'ray') {\n    c.beginPath();")
rep("  // face\n", """  if (o.hpEar) { c.strokeStyle = '#f5f5f8'; c.lineWidth = 6; c.beginPath(); c.arc(0, -160, 34, Math.PI, 2 * Math.PI); c.stroke(); for (const sg of [-1, 1]) { c.fillStyle = '#f5f5f8'; rr(sg * 34 - 8, -174, 16, 28, 7); c.fill(); c.fillStyle = '#ff9ac8'; rr(sg * 34 - 4, -168, 8, 16, 4); c.fill(); } }
  if (o.goggles) { c.fillStyle = '#ff5fa2'; c.fillRect(-31, -184, 62, 6); for (const sg of [-1, 1]) { c.fillStyle = '#ff5fa2'; rr(sg * 13 - 12, -198, 24, 18, 7); c.fill(); c.fillStyle = '#9fe6ff'; rr(sg * 13 - 8, -195, 16, 11, 5); c.fill(); } }
  // face
""")
rep("else if (m === 'red' || m === 'r') { c.save(); c.shadowColor = '#f22'; c.shadowBlur = 26; c.fillStyle = '#ff2a2a';", "else if (m === 'red' || m === 'r' || m === 'blue') { c.save(); c.shadowColor = m === 'blue' ? '#3cf' : '#f22'; c.shadowBlur = 26; c.fillStyle = m === 'blue' ? '#7ef' : '#ff2a2a';")
rep("else { c.beginPath(); c.moveTo(-7, -142); c.lineTo(7, -142); c.stroke(); }\n  c.restore();", "else { c.beginPath(); c.moveTo(-7, -142); c.lineTo(7, -142); c.stroke(); }\n  if (o.mask) { c.fillStyle = '#0c0e14'; rr(-28, -152, 56, 20, 6); c.fill(); }\n  if (o.scar) { c.strokeStyle = '#d8323c'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-21, -178); c.lineTo(-8, -158); c.moveTo(-9, -177); c.lineTo(-21, -160); c.stroke(); }\n  c.restore();")
rep("c.save(); c.shadowColor = '#3cf'; c.shadowBlur = 28 * o.eyeGlow; c.fillStyle = `rgba(110,225,255,${o.eyeGlow})`;", "c.save(); c.shadowColor = o.ec ? '#f22' : '#3cf'; c.shadowBlur = 28 * o.eyeGlow; c.fillStyle = o.ec ? `rgba(255,50,60,${o.eyeGlow})` : `rgba(110,225,255,${o.eyeGlow})`;")
tail = open('in-this-world-2/tail.js').read()
tail = tail.replace("  if (!(i === 9 && lt > 4)) caption(i, lt, dur); else if (i === 9) caption(i, lt < 4.6 ? 0.2 : lt, dur);\n", "  caption(i, lt, dur);\n")
open('in-this-world-2/animation.html', 'w').write(head + tail)
print('built')
