import subprocess, wave, numpy as np, os, sys
MODEL = sys.argv[1]; os.makedirs('vo', exist_ok=True)
L = [
 (.4, "It was just another day on Roblox. Me, Luna and Ray... playing like always.", 1.1),
 (7.5, "Then a strange invite popped up. In This World. Play now?", 1.1),
 (14.6, "We clicked play. And the world pulled us in.", 1.1),
 (21.5, "Every challenge earned us a key. Every mistake could cost us everything.", 1.1),
 (28.5, "We weren't alone. Some players were allies. Others wanted us gone.", 1.1),
 (35.5, "Then we found the truth. This world is a test... and we were the test subjects.", 1.12),
 (42.5, "One last key. One way home.", 1.15),
 (49.4, "But someone we trusted... wanted that key for himself.", 1.12),
 (56.4, "At the core of the world, we finally faced its creator.", 1.1),
 (63.5, "We made it back... or so we thought. Round 2 will begin soon.", 1.0),
]
SR = 32000; out = np.zeros(SR * 70); ends = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70]
for i, (st, txt, ls) in enumerate(L):
    raw, fin = f'vo/{i:02d}_raw.wav', f'vo/{i:02d}.wav'
    subprocess.run(['python3', '-W', 'ignore', '-m', 'piper', '-m', MODEL, '--length-scale', str(ls), '-f', raw, '--', txt], check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', 'highpass=f=70,acompressor=threshold=-18dB:ratio=3,aecho=0.8:0.5:60:0.18,volume=1.6', '-ar', str(SR), '-ac', '1', fin], check=True)
    with wave.open(fin) as w: x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    e = st + len(x) / SR; print(i, f'{st:.1f}->{e:.1f}', 'OK' if e <= ends[i] - .1 else 'TOO LONG')
    a = int(st * SR); out[a:a + len(x)] += x[: len(out) - a]
np.save('voice_track.npy', out)
