import numpy as np, wave
SR = 32000; DUR = 70; n = SR * DUR
rng = np.random.default_rng(5); out = np.zeros(n)
def add(st, sig, g=1.0):
    i = int(st * SR); j = min(n, i + len(sig))
    if 0 <= i < n: out[i:j] += sig[: j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def tone(f, d, dec=3, harm=(1, .4, .15)):
    x = tt(d); s = sum(h * np.sin(2*np.pi*f*(k+1)*x) for k, h in enumerate(harm)) * np.exp(-x * dec); s[:150] *= np.linspace(0, 1, 150); return s
def noise(d, dec=4): x = tt(d); return rng.normal(0, 1, len(x)) * np.exp(-x * dec)
def whoosh(d):
    x = tt(d); nz = rng.normal(0, 1, len(x)); env = np.sin(np.pi * np.clip(x / d, 0, 1)) ** 1.5
    return np.convolve(nz, np.ones(8) / 8, 'same') * env
def boom(d=2.5, f=45): x = tt(d); return (np.sin(2*np.pi*f*x) + .5 * rng.normal(0, 1, len(x)) * np.exp(-x * 7)) * np.exp(-x * 1.5)
def kick(): x = tt(.25); return np.sin(2*np.pi*(120 * np.exp(-x * 25) + 40) * x) * np.exp(-x * 12)
chords = [[220, 261.6, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [164.8, 207.7, 246.9], [146.8, 174.6, 220], [130.8, 155.6, 196], [196, 246.9, 392], [123.5, 146.8, 185], [110, 130.8, 164.8], [220, 277.2, 329.6]]
for s in range(10):
    d = 7.3; x = tt(d); env = np.minimum(1, x / 1.2) * np.minimum(1, (d - x) / 1.2)
    for f in chords[s]: add(s * 7, np.sin(2*np.pi*f*x) * env * (.5 + .3 * np.sin(2*np.pi*.2*x + f)), .05)
    add(s * 7, np.sin(2*np.pi*chords[s][0] / 2 * x) * env, .09)
for i, tm in enumerate(np.arange(.5, 13, .7)): add(tm, tone([523, 659, 784, 659][i % 4], 1.5, 2.5), .05)
add(11.5, noise(.05, 70) + tone(1500, .05, 60), .6); add(11.2, tone(880, .6, 4), .08)
add(14, whoosh(2.4), .5); add(16.3, boom(3, 50), .9); add(16.4, tone(1568, 3, 1.5), .06)
for k, f in enumerate([392, 523, 659, 784]): add(17.2 + k * .2, tone(f, 3, 1.1), .06)
bt = 21.0
while bt < 35: add(bt, kick(), .45); bt += .5
bt = 21.25
while bt < 28: add(bt, tone(110 if int((bt - 21) * 2) % 4 else 82.4, .2, 9, (1, .6, .3)), .18); bt += .5
for tm in np.arange(28, 35, 1.0): add(tm, boom(1.5, 38), .35)
add(30.4, whoosh(1.2), .3); add(32.6, whoosh(1.6), .35)
for tm in np.arange(35.2, 41.5, .45): add(tm + rng.uniform(0, .1), tone(rng.choice([1200, 1500, 1800, 900]), .06, 40, (1,)), .09)
add(39.6, tone(110, 2.5, .8), .15); add(39.6, tone(116.5, 2.5, .8), .12)
add(44.4, whoosh(1.4), .3)
for k in range(10): add(44.6 + k * .12, tone(880 * 1.25 ** (k % 5), .8, 4), .05)
add(45.1, whoosh(.8), .3); add(45.8, tone(1318, 2.5, 1.5), .1)
add(51.9, boom(2.5, 60), 1.0); add(51.9, noise(.4, 8), .5); add(51.9, tone(160, 1.5, 1.2, (1, .8, .6, .4)), .2); add(52.6, whoosh(.9), .5)
for tm in np.arange(52.5, 56, .25): add(tm, kick(), .35)
for tm in np.arange(56, 61.3, .5): add(tm, kick(), .5)
add(56, tone(55, 6, .2, (1, .7, .5, .3)), .25)
for tm in np.arange(58.0, 61.3, .22): add(tm, noise(.12, 25) * rng.uniform(.4, 1), .35)
add(60.3, whoosh(1.1), .45); add(61.3, boom(3.5, 40), 1.1); add(61.3, noise(1.6, 3), .5)
add(63.1, whoosh(2.9), .5)
for k, f in enumerate([330, 440, 554, 659, 880]): add(63.4 + k * .5, tone(f, 3, .8), .06)
add(66.05, boom(1.5, 70), .6)
for tm in [67.5, 67.62, 67.8, 68.0]: add(tm, noise(.08, 20) + tone(float(rng.choice([300, 600, 90])), .08, 15, (1, 1, 1)), .45)
add(68.4, boom(1.6, 36) * 1.3, 1.0); add(68.4, tone(110, 1.6, 2.5, (1, .8, .6, .5)), .25)
k = int(69.9 * SR); out[k:] *= np.linspace(1, 0, n - k)
out = np.tanh(out * 1.35); out /= max(1e-9, np.abs(out).max()); out *= .88
with wave.open('audio.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok')
