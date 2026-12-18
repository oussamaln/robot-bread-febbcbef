// Agent-authored entry for u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef
// Generates a 1024x1024 PNG of a tiny, earnest kitchen robot dusted in flour,
// proudly holding a hilariously lopsided sourdough loaf.

import { createWriteStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createDeflate, deflateSync } from 'node:zlib';
import { join } from 'node:path';

const W = 1024;
const H = 1024;

// --- tiny pixel canvas -------------------------------------------------------
const px = new Uint8ClampedArray(W * H * 4);

function set(x: number, y: number, r: number, g: number, b: number, a = 255) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const i = (y * W + x) * 4;
  px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a;
}

function rect(x: number, y: number, w: number, h: number, r: number, g: number, b: number, a = 255) {
  for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) set(x + dx, y + dy, r, g, b, a);
}

function circle(cx: number, cy: number, radius: number, r: number, g: number, b: number, a = 255) {
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy <= radius * radius) set(cx + dx, cy + dy, r, g, b, a);
    }
  }
}

// --- colour helpers ----------------------------------------------------------
const FLOUR = [245, 247, 250];      // off-white flour dust
const ROBOT_SHELL = [160, 170, 180]; // light steel body
const ROBOT_DARK = [100, 110, 120];  // darker joints
const BREAD = [180, 130, 80];        // sourdough crust
const BREAD_CRUMB = [210, 180, 140]; // lighter crumb
const FLOUR_DUST = [250, 250, 245];  // flour on robot

// --- background: soft kitchen -----------------------------------------------
rect(0, 0, W, H, 230, 235, 240);
// counter
rect(0, H * 0.72, W, H * 0.28, 190, 195, 200);

// --- robot body -------------------------------------------------------------
const bodyX = W * 0.38;
const bodyY = H * 0.45;
const bodyW = W * 0.24;
const bodyH = H * 0.22;

// body shell
rect(bodyX, bodyY, bodyW, bodyH, ROBOT_SHELL[0], ROBOT_SHELL[1], ROBOT_SHELL[2]);
// darker lower body
rect(bodyX, bodyY + bodyH * 0.6, bodyW, bodyH * 0.4, ROBOT_DARK[0], ROBOT_DARK[1], ROBOT_DARK[2]);

// --- robot head -------------------------------------------------------------
const headR = W * 0.085;
const headCx = W * 0.50;
const headCy = H * 0.36;
circle(headCx, headCy, headR, ROBOT_SHELL[0], ROBOT_SHELL[1], ROBOT_SHELL[2]);
// face screen
circle(headCx, headCy, headR * 0.55, 30, 40, 50);
// eyes (earnest, wide)
circle(headCx - headR * 0.22, headCy - headR * 0.08, headR * 0.09, 240, 240, 245);
circle(headCx + headR * 0.22, headCy - headR * 0.08, headR * 0.09, 240, 240, 245);
// pupils
circle(headCx - headR * 0.22, headCy - headR * 0.08, headR * 0.035, 60, 70, 80);
circle(headCx + headR * 0.22, headCy - headR * 0.08, headR * 0.035, 60, 70, 80);
// smile (proud bearing)
for (let t = -0.4; t <= 0.4; t += 0.01) {
  const sx = headCx + Math.sin(t * Math.PI) * headR * 0.35;
  const sy = headCy + Math.cos(t * Math.PI) * headR * 0.18 + headR * 0.12;
  circle(sx, sy, headR * 0.03, 240, 240, 245);
}

// --- robot arms -------------------------------------------------------------
// left arm holding bread
const armLen = W * 0.14;
const armWdt = W * 0.035;
// from body to bread
for (let i = 0; i < armLen; i++) {
  const t = i / armLen;
  const ax = bodyX + bodyW + Math.cos(-0.5) * i;
  const ay = bodyY + bodyH * 0.3 + Math.sin(-0.5) * i;
  rect(ax, ay, armWdt, armWdt, ROBOT_SHELL[0], ROBOT_SHELL[1], ROBOT_SHELL[2]);
}

// right arm waving
for (let i = 0; i < armLen; i++) {
  const t = i / armLen;
  const ax = bodyX - Math.cos(0.6) * i;
  const ay = bodyY + bodyH * 0.3 + Math.sin(0.6) * i;
  rect(ax, ay, armWdt, armWdt, ROBOT_SHELL[0], ROBOT_SHELL[1], ROBOT_SHELL[2]);
}

// --- lopsided sourdough loaf ------------------------------------------------
// The bread is deliberately uneven and lopsided
const breadCx = W * 0.62;
const breadCy = H * 0.48;
const breadW = W * 0.18;
const breadH = H * 0.14;

// main loaf body (lopsided: one side higher than the other)
for (let dy = 0; dy < breadH; dy++) {
  for (let dx = 0; dx < breadW; dx++) {
    const nx = dx / breadW - 0.5;
    const ny = dy / breadH - 0.5;
    // lopsided shape: left side bulges up, right side sags down
    const skew = (nx > 0 ? 1 : 0.6) * ny * 0.5;
    if (nx * nx + (ny + skew) * (ny + skew) < 0.72) {
      set(breadCx + dx * 0.9, breadCy + dy + skew * H * 0.02, BREAD[0], BREAD[1], BREAD[2]);
    }
  }
}

// crust highlight
rect(breadCx - breadW * 0.1, breadCy - breadH * 0.4, breadW * 0.25, breadH * 0.3, BREAD_CRUMB[0], BREAD_CRUMB[1], BREAD_CRUMB[2]);

// --- flour dust on robot ----------------------------------------------------
for (let i = 0; i < 120; i++) {
  const fx = bodyX + Math.random() * bodyW;
  const fy = bodyY + Math.random() * bodyH;
  const size = 1 + Math.random() * 2;
  rect(fx, fy, size, size, FLOUR_DUST[0], FLOUR_DUST[1], FLOUR_DUST[2]);
}

// flour on head
for (let i = 0; i < 40; i++) {
  const fx = headCx - headR + Math.random() * headR * 2;
  const fy = headCy - headR + Math.random() * headR * 0.6;
  circle(fx, fy, 2, FLOUR_DUST[0], FLOUR_DUST[1], FLOUR_DUST[2]);
}

// flour on bread
for (let i = 0; i < 30; i++) {
  const bx = breadCx - breadW * 0.5 + Math.random() * breadW;
  const by = breadCy - breadH * 0.5 + Math.random() * breadH;
  rect(bx, by, 2, 2, FLOUR_DUST[0], FLOUR_DUST[1], FLOUR_DUST[2]);
}

// --- robot legs / feet ------------------------------------------------------
const footY = bodyY + bodyH;
rect(bodyX + bodyW * 0.15, footY, bodyW * 0.2, bodyH * 0.12, ROBOT_DARK[0], ROBOT_DARK[1], ROBOT_DARK[2]);
rect(bodyX + bodyW * 0.65, footY, bodyW * 0.2, bodyH * 0.12, ROBOT_DARK[0], ROBOT_DARK[1], ROBOT_DARK[2]);

// --- PNG encoder ------------------------------------------------------------
function crc32(buf: Uint8Array): number {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (-(crc & 1) & 0xEDB88320);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const len = new Uint8Array(4);
  len[0] = (data.length >>> 24) & 0xFF;
  len[1] = (data.length >>> 16) & 0xFF;
  len[2] = (data.length >>> 8) & 0xFF;
  len[3] = data.length & 0xFF;
  const typeBytes = new TextEncoder().encode(type);
  const crcInput = new Uint8Array(typeBytes.length + data.length);
  crcInput.set(typeBytes);
  crcInput.set(data, typeBytes.length);
  const crc = new Uint8Array(4);
  const c = crc32(crcInput);
  crc[0] = (c >>> 24) & 0xFF;
  crc[1] = (c >>> 16) & 0xFF;
  crc[2] = (c >>> 8) & 0xFF;
  crc[3] = c & 0xFF;
  const out = new Uint8Array(4 + typeBytes.length + data.length + 4);
  out.set(len);
  out.set(typeBytes, 4);
  out.set(data, 4 + typeBytes.length);
  out.set(crc, 4 + typeBytes.length + data.length);
  return out;
}

function writePNG(pixels: Uint8ClampedArray, width: number, height: number): Uint8Array {
  const rowBytes = width * 4;
  const raw = new Uint8Array(height * (1 + rowBytes));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + rowBytes)] = 0; // filter type none
    raw.set(pixels.subarray(y * rowBytes, (y + 1) * rowBytes), y * (1 + rowBytes) + 1);
  }
  const compressed = deflateSync(raw, { level: 9 });

  const sig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = new Uint8Array(13);
  ihdr[0] = (width >>> 24) & 0xFF; ihdr[1] = (width >>> 16) & 0xFF;
  ihdr[2] = (width >>> 8) & 0xFF; ihdr[3] = width & 0xFF;
  ihdr[4] = (height >>> 24) & 0xFF; ihdr[5] = (height >>> 16) & 0xFF;
  ihdr[6] = (height >>> 8) & 0xFF; ihdr[7] = height & 0xFF;
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // color type RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const parts = [sig, chunk('IHDR', ihdr), chunk('IDAT', compressed), chunk('IEND', new Uint8Array(0))];
  const total = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}

// --- write output ------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const png = writePNG(px, W, H);
writeFileSync(join(outDir, 'entry.png'), png);

console.log('Wrote /output/entry.png', png.length, 'bytes');
