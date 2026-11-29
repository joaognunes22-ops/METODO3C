# Push-in lento e suave sobre a foto original (sem IA: só reenquadramento com reamostragem Lanczos sub-pixel)
import sys, math, subprocess
from PIL import Image
src = Image.open(sys.argv[1]).convert('RGB'); out = sys.argv[2]
W, H = src.size; OW, OH = int(sys.argv[3]), int(sys.argv[4]); FPS, DUR = 30, 9.0
Z1 = 2.05                     # termina com o celular ocupando a tela
C0 = (W / 2, H / 2); C1 = (433 / 900 * W, 803 / 1600 * H)   # centro da capa do celular
N = int(FPS * DUR)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-',
    '-vf', 'unsharp=5:5:0.35:5:5:0,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '12', '-profile:v', 'high', '-level', '5.2',
    '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for i in range(N):
    u = i / (N - 1)
    e = 0.5 - 0.5 * math.cos(math.pi * u)          # começa e termina macio
    e = 0.35 * u + 0.65 * e                         # nunca fica parado: movimento contínuo
    z = Z1 ** e                                     # escala exponencial: velocidade de aproximação constante ao olho
    cw, ch = W / z, H / z
    cx = C0[0] + (C1[0] - C0[0]) * e; cy = C0[1] + (C1[1] - C0[1]) * e
    cx = min(max(cx, cw / 2), W - cw / 2); cy = min(max(cy, ch / 2), H - ch / 2)
    fr = src.resize((OW, OH), Image.LANCZOS, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait(); print('ok', N)
