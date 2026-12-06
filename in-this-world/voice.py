import subprocess, wave, numpy as np, os, sys
MODEL = sys.argv[1]; OUT = 'vo'; os.makedirs(OUT, exist_ok=True)
LINES = [
 (0.3, "In this world, everyone is born with a timer above their head."),
 (5.3, "Nobody knows what happens when it reaches zero."),
 (10.4, "But one morning, I woke up with only one minute left."),
 (15.3, "I tried asking for help, but everyone walked away."),
 (20.3, "Everyone... except my best friend."),
 (25.3, "Then a stranger told me the truth about the timers."),
 (30.3, "They don't count down to your death. They count down to your next world."),
 (35.3, "But I wasn't ready to leave her behind."),
 (42.0, "And then... everything disappeared."),
 (45.6, "When I opened my eyes, I was somewhere completely different."),
 (52.4, "But somehow, she had been here before me."),
 (58.4, "And that's when I realized... she was never human."),
]
SR = 32000; out = np.zeros(SR * 65)
for i, (st, txt) in enumerate(LINES):
    raw = f'{OUT}/{i:02d}_raw.wav'; fin = f'{OUT}/{i:02d}.wav'
    subprocess.run(['python3', '-W', 'ignore', '-m', 'piper', '-m', MODEL, '--length-scale', '1.12', '-f', raw, '--', txt], check=True, capture_output=True)
    # slightly deeper, then 32k mono
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', 'highpass=f=70,acompressor=threshold=-18dB:ratio=3,aecho=0.8:0.5:60:0.18,volume=1.6', '-ar', str(SR), '-ac', '1', fin], check=True)
    with wave.open(fin) as w: x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    end = st + len(x) / SR
    print(i, f'{st:.1f}s -> {end:.1f}s', 'OK' if end <= [5,10,15,20,25,30,35,40,45,52,58,65][i] + .1 or i in (8,) else 'TOO LONG')
    a = int(st * SR); out[a:a + len(x)] += x[: len(out) - a]
np.save('voice_track.npy', out)
