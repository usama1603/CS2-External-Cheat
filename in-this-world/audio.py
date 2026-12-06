import numpy as np, wave
SR = 32000; DUR = 65
n = SR * DUR; t = np.arange(n) / SR
rng = np.random.default_rng(3)
out = np.zeros(n)

def add(start, sig, gain=1.0):
    i = int(start * SR); j = min(n, i + len(sig))
    if i < n: out[i:j] += sig[: j - i] * gain

pad = 0.5 * np.sin(2*np.pi*55*t) + 0.3 * np.sin(2*np.pi*82.4*t + 1) + 0.15 * np.sin(2*np.pi*110*t)
pad *= 0.55 + 0.45 * np.sin(2*np.pi*0.12*t)
after = np.clip((t - 45) / 3, 0, 1)
pad += after * (0.35 * np.sin(2*np.pi*58.3*t) + 0.25 * np.sin(2*np.pi*77.8*t))
env = np.minimum(1, t / 2) * (1 - np.clip((t - 63.4) / 0.1, 0, 1))
out += pad * 0.16 * env

def note(f, dur=2.4):
    tt = np.arange(int(dur * SR)) / SR
    s = (np.sin(2*np.pi*f*tt) + .4*np.sin(2*np.pi*2*f*tt) + .15*np.sin(2*np.pi*3*f*tt)) * np.exp(-tt * 1.8)
    s[:200] *= np.linspace(0, 1, 200); return s
seq = [220, 261.6, 329.6, 261.6]
k = 0; tm = 0.5
while tm < 40:
    add(tm, note(seq[k % 4]), 0.10); k += 1; tm += 1.25
for tm, f in [(46, 110), (49, 98), (53, 87.3), (56.5, 82.4), (59.5, 73.4)]:
    add(tm, note(f, 4), 0.2)

def tick(f=1900, d=.03):
    tt = np.arange(int(d * SR)) / SR
    return np.sin(2*np.pi*f*tt) * np.exp(-tt * 140) + rng.normal(0, .15, len(tt)) * np.exp(-tt * 200)
tm = 0.3
while tm < 40.4:
    prog = tm / 40.4
    add(tm, tick(1700 + 600 * prog), 0.28 + 0.25 * prog)
    tm += max(0.22, 1.0 - 0.78 * prog ** 1.6)

tr = np.arange(int(1.1 * SR)) / SR
fr = 200 * np.exp(tr * 2.4)
riser = np.sin(2*np.pi*np.cumsum(fr) / SR) * (tr / 1.1) ** 2 * .5
add(40.45, riser, 0.5)
tb = np.arange(int(3 * SR)) / SR
boom = (np.sin(2*np.pi*42*tb) + .5 * rng.normal(0, 1, len(tb)) * np.exp(-tb * 6)) * np.exp(-tb * 1.4)
add(41.5, boom, 0.9)
sh = np.arange(int(3 * SR)) / SR
add(41.6, (np.sin(2*np.pi*2093*sh) + np.sin(2*np.pi*3136*sh)) * np.exp(-sh * 1.2) * .5, 0.08)
add(61.5, boom[: int(1.5 * SR)] * np.linspace(.3, 1, int(1.5 * SR)), 0.5)
th = np.arange(int(1.3 * SR)) / SR
add(63.4, np.sin(2*np.pi*36*th) * np.exp(-th * 3) * 1.4, 0.9)
out[int(63.4 * SR) + int(1.3 * SR):] = 0

out = np.tanh(out * 1.3); out /= max(1e-9, np.abs(out).max()); out *= .85
with wave.open('audio.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok')
