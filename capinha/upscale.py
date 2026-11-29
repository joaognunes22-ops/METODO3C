# Ampliação x4 com Real-ESRGAN (ONNX, CPU), em blocos com sobreposição
import sys, numpy as np, onnxruntime as ort
from PIL import Image
model, src, out = sys.argv[1:4]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255
H, W, _ = im.shape; T, P, S = 256, 16, 4
sess = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
res = np.zeros((H * S, W * S, 3), np.float32)
for y in range(0, H, T):
    for x in range(0, W, T):
        y0, x0 = max(0, y - P), max(0, x - P); y1, x1 = min(H, y + T + P), min(W, x + T + P)
        tile = im[y0:y1, x0:x1].transpose(2, 0, 1)[None]
        o = sess.run(None, {'input': tile})[0][0].transpose(1, 2, 0)
        oy, ox = (y - y0) * S, (x - x0) * S; h, w = min(T, H - y) * S, min(T, W - x) * S
        res[y * S:y * S + h, x * S:x * S + w] = o[oy:oy + h, ox:ox + w]
    print('linha', y, flush=True)
Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out)
