import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const FONT_URL =
  'https://fonts.gstatic.com/s/splinesansmono/v13/R70BjzAei_CDNLfgZxrW6wrZOF2WX5KZmE-Z-lw.woff2';
const FONT_CACHE_PATH = '/tmp/spline.woff2.b64';

function loadFontBase64() {
  if (!fs.existsSync(FONT_CACHE_PATH)) {
    const tmpWoff = '/tmp/spline.woff2';
    execSync(`curl -s -L "${FONT_URL}" -o "${tmpWoff}"`, { stdio: 'pipe' });
    const b64 = fs.readFileSync(tmpWoff).toString('base64');
    fs.writeFileSync(FONT_CACHE_PATH, b64);
  }
  return fs.readFileSync(FONT_CACHE_PATH, 'utf-8').trim();
}

const fontB64 = loadFontBase64();

const DEFAULT_TAGLINE_HTML =
  'Turn your <span class="hl-ideas">roadmap</span> into <span class="hl-products">reliable releases</span>.';

// Spectral Catppuccin Macchiato order for smooth water-like color blending
const SPECTRAL_PALETTE = [
  [198, 160, 246], // Mauve (#c6a0f6)
  [183, 189, 248], // Lavender (#b7bdf8)
  [138, 173, 244], // Blue (#8aadf4)
  [125, 196, 228], // Sapphire (#7dc4e4)
  [145, 215, 227], // Sky (#91d7e3)
  [139, 213, 202], // Teal (#8bd5ca)
  [166, 218, 149], // Green (#a6da95)
  [238, 212, 159], // Yellow (#eed49f)
  [245, 169, 127], // Peach (#f5a97f)
  [237, 135, 150], // Red (#ed8796)
  [245, 189, 230], // Pink (#f5bde6)
];

const variants = [
  {
    name: 'profile-balanced',
    description:
      'Organic varied-size water ripples anchored in the lower-left with natural interference',
    seed: 137,
    palette: SPECTRAL_PALETTE,
    taglineHtml: DEFAULT_TAGLINE_HTML,
    simConfig: {
      totalFrames: 420,
      mode: 'lower-left-water',
      baseDecay: 0.58,
      colorBlend: 0.5,
      minEnergyFloor: 0.22,
      dropCount: 44,
    },
  },
  {
    name: 'profile-balanced-raindrops',
    description: 'Pond raindrop interference with tiny droplets, medium splashes, and wide swells',
    seed: 293,
    palette: SPECTRAL_PALETTE,
    taglineHtml: DEFAULT_TAGLINE_HTML,
    simConfig: {
      totalFrames: 420,
      mode: 'pond-raindrops',
      baseDecay: 0.64,
      colorBlend: 0.55,
      minEnergyFloor: 0.2,
      dropCount: 54,
    },
  },
  {
    name: 'profile-balanced-caustics',
    description: 'Deep, wavy liquid swells with higher organic distortion and shimmering crests',
    seed: 521,
    palette: SPECTRAL_PALETTE,
    taglineHtml: DEFAULT_TAGLINE_HTML,
    simConfig: {
      totalFrames: 440,
      mode: 'liquid-swells',
      baseDecay: 0.48,
      colorBlend: 0.44,
      minEnergyFloor: 0.25,
      dropCount: 38,
    },
  },
];

function buildHtml(v) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  @font-face {
    font-family: 'Spline Sans Mono';
    font-style: normal;
    font-weight: 300 700;
    src: url('data:font/woff2;base64,${fontB64}') format('woff2');
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    width: 1584px;
    height: 396px;
    overflow: hidden;
    background-color: #1e2030;
    position: relative;
    font-family: 'Spline Sans Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .hero-glow-origin {
    position: absolute;
    bottom: -150px;
    left: -60px;
    width: 680px;
    height: 460px;
    border-radius: 9999px;
    background: radial-gradient(ellipse at center, rgba(183, 189, 248, 0.13) 0%, rgba(125, 196, 228, 0.05) 45%, transparent 72%);
    pointer-events: none;
    z-index: 3;
    filter: blur(45px);
  }

  .hero-glow-accent {
    position: absolute;
    top: -130px;
    right: 120px;
    width: 700px;
    height: 400px;
    border-radius: 9999px;
    background: radial-gradient(ellipse at center, rgba(139, 213, 202, 0.055) 0%, rgba(198, 160, 246, 0.025) 50%, transparent 75%);
    pointer-events: none;
    z-index: 3;
    filter: blur(55px);
  }

  #ascii-canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 1584px;
    height: 396px;
    z-index: 2;
  }

  .banner-overlay {
    position: absolute;
    inset: 0;
    z-index: 10;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding-right: 130px;
    pointer-events: none;
  }

  .tagline-card {
    background: rgba(30, 32, 48, 0.78);
    border: 1px solid rgba(110, 115, 141, 0.42);
    border-radius: 20px;
    padding: 24px 40px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 18px 44px -8px rgba(24, 25, 38, 0.85), 0 0 28px 0 rgba(198, 160, 246, 0.12);
  }

  .tagline-text {
    font-size: 30px;
    line-height: 1.35;
    letter-spacing: -0.015em;
    color: #cad3f5;
    white-space: nowrap;
  }

  .hl-ideas {
    font-weight: 700;
    color: #eed49f;
    text-shadow: 0 0 20px rgba(238, 212, 159, 0.4);
  }

  .hl-products {
    font-weight: 700;
    color: #a6da95;
    text-shadow: 0 0 20px rgba(166, 218, 149, 0.4);
  }
</style>
</head>
<body>
  <canvas id="ascii-canvas" width="1584" height="396"></canvas>
  <div class="hero-glow-origin"></div>
  <div class="hero-glow-accent"></div>
  <div class="banner-overlay">
    <div class="tagline-card">
      <div class="tagline-text">
        ${v.taglineHtml}
      </div>
    </div>
  </div>

<script>
  const CONFIG = {
    cellW: 9,
    cellH: 10,
    fontSize: 10,
    bgColor: '#1e2030',
  };

  const CHARS_LIGHT = ['░', '▖', '▗', '▘', '▝'];
  const CHARS_MEDIUM = ['▒', '▀', '▄', '▌', '▐', '▞', '▚'];
  const CHARS_DENSE = ['█', '▓', '▛', '▜', '▙', '▟', '▀', '▄', '▌', '▐'];
  const CHARS_BG = ['░', '▒', '▖', '▗', '▘', '▝', '▚', '▞', '▀', '▄', '▌', '▐'];
  const CONTOUR_CHARS = ['~', '≈', '≡', '·', '░', '▒'];

  const PALETTE = ${JSON.stringify(v.palette)};
  const WHITE_HIGHLIGHT = [244, 219, 214];
  const BG_TEXT_BASE = [54, 58, 79];
  const SIM = ${JSON.stringify(v.simConfig)};

  const canvas = document.getElementById('ascii-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const width = 1584;
  const height = 396;
  const cols = Math.ceil(width / CONFIG.cellW) + 1;
  const rows = Math.ceil(height / CONFIG.cellH) + 1;

  ctx.font = '10px "Spline Sans Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let seed = ${v.seed} >>> 0;
  function rand() {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  function pick(arr) {
    return arr[Math.floor(rand() * arr.length)];
  }

  function bgShadeAt(col, row) {
    const wave = Math.sin(col * 0.17 + row * 0.09) * 0.5 + Math.cos(col * 0.08 - row * 0.21) * 0.5;
    const jitter = (rand() - 0.5) * 10;
    const v = Math.max(14, Math.min(34, Math.round(21 + wave * 4 + jitter)));
    return \`rgb(\${v}, \${v}, \${v + 2})\`;
  }

  function charForEnergy(energy) {
    const list = energy > 0.65 ? CHARS_DENSE : energy > 0.32 ? CHARS_MEDIUM : CHARS_LIGHT;
    return pick(list);
  }

  ctx.fillStyle = CONFIG.bgColor;
  ctx.fillRect(0, 0, width, height);

  for (let r = 0; r < rows; r++) {
    const cy = r * CONFIG.cellH + CONFIG.cellH * 0.5;
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = bgShadeAt(c, r);
      ctx.fillText(pick(CHARS_BG), c * CONFIG.cellW + CONFIG.cellW * 0.5, cy);
    }
  }

  const scheduledDrops = new Map();

  function addDrop(frame, drop) {
    const f = Math.max(0, Math.min(SIM.totalFrames - 4, Math.round(frame)));
    if (!scheduledDrops.has(f)) scheduledDrops.set(f, []);
    scheduledDrops.get(f).push(drop);
  }

  let paletteCursor = Math.floor(rand() * PALETTE.length);
  function nextWaterColor() {
    paletteCursor = (paletteCursor + (rand() < 0.72 ? 1 : 2)) % PALETTE.length;
    return PALETTE[paletteCursor];
  }

  for (let i = 0; i < SIM.dropCount; i++) {
    const progress = i / SIM.dropCount;
    const frame = progress * (SIM.totalFrames - 12) + randRange(-8, 8);
    const tierRoll = rand();

    let cx, cy, maxRadius, speed, decay, strength, amp1, amp2, freq1, freq2;

    if (SIM.mode === 'lower-left-water') {
      if (tierRoll < 0.42) {
        cx = cols * randRange(0.03, 0.19);
        cy = rows * randRange(0.68, 1.02);
        maxRadius = randRange(135, 220);
        speed = randRange(24, 34);
        decay = SIM.baseDecay * randRange(0.85, 1.1);
        strength = randRange(0.86, 1.0);
        amp1 = randRange(1.4, 2.8);
        amp2 = randRange(0.6, 1.4);
      } else if (tierRoll < 0.75) {
        cx = cols * randRange(0.05, 0.52);
        cy = rows * randRange(0.22, 0.96);
        maxRadius = randRange(42, 96);
        speed = randRange(18, 28);
        decay = SIM.baseDecay * randRange(0.95, 1.25);
        strength = randRange(0.82, 0.96);
        amp1 = randRange(1.0, 2.2);
        amp2 = randRange(0.4, 1.1);
      } else {
        cx = cols * randRange(0.06, 0.94);
        cy = rows * randRange(0.08, 0.92);
        maxRadius = randRange(14, 38);
        speed = randRange(14, 22);
        decay = SIM.baseDecay * randRange(1.1, 1.45);
        strength = randRange(0.88, 1.0);
        amp1 = randRange(0.5, 1.3);
        amp2 = randRange(0.2, 0.7);
      }
    } else if (SIM.mode === 'pond-raindrops') {
      if (tierRoll < 0.30) {
        cx = cols * randRange(0.02, 0.24);
        cy = rows * randRange(0.60, 1.02);
        maxRadius = randRange(125, 210);
        speed = randRange(23, 32);
        decay = SIM.baseDecay * randRange(0.85, 1.05);
        strength = randRange(0.85, 0.98);
        amp1 = randRange(1.2, 2.4);
        amp2 = randRange(0.5, 1.2);
      } else if (tierRoll < 0.65) {
        cx = cols * randRange(0.04, 0.95);
        cy = rows * randRange(0.08, 0.94);
        maxRadius = randRange(36, 84);
        speed = randRange(17, 26);
        decay = SIM.baseDecay * randRange(0.9, 1.2);
        strength = randRange(0.85, 1.0);
        amp1 = randRange(0.9, 2.0);
        amp2 = randRange(0.4, 1.0);
      } else {
        cx = cols * randRange(0.04, 0.96);
        cy = rows * randRange(0.06, 0.94);
        maxRadius = randRange(11, 32);
        speed = randRange(13, 21);
        decay = SIM.baseDecay * randRange(1.05, 1.4);
        strength = randRange(0.9, 1.0);
        amp1 = randRange(0.4, 1.1);
        amp2 = randRange(0.2, 0.6);
      }
    } else {
      if (tierRoll < 0.55) {
        cx = cols * randRange(0.02, 0.28);
        cy = rows * randRange(0.55, 1.05);
        maxRadius = randRange(130, 225);
        speed = randRange(22, 31);
        decay = SIM.baseDecay * randRange(0.82, 1.05);
        strength = randRange(0.84, 0.98);
        amp1 = randRange(2.0, 3.8);
        amp2 = randRange(0.9, 1.9);
      } else {
        cx = cols * randRange(0.12, 0.92);
        cy = rows * randRange(0.10, 0.92);
        maxRadius = randRange(28, 92);
        speed = randRange(15, 25);
        decay = SIM.baseDecay * randRange(0.9, 1.25);
        strength = randRange(0.82, 0.96);
        amp1 = randRange(1.4, 2.8);
        amp2 = randRange(0.6, 1.4);
      }
    }

    freq1 = randRange(1.8, 3.4);
    freq2 = randRange(3.8, 6.2);

    const baseColor = nextWaterColor();

    addDrop(frame, {
      cx,
      cy,
      radius: 0,
      maxRadius,
      speed,
      color: baseColor,
      strength,
      decay,
      freq1,
      freq2,
      phase1: randRange(0, Math.PI * 2),
      phase2: randRange(0, Math.PI * 2),
      amp1,
      amp2,
      thickness: randRange(1.0, 2.1),
    });

    if (rand() < 0.45 && maxRadius > 30) {
      addDrop(frame + randRange(7, 14), {
        cx: cx + randRange(-1.2, 1.2),
        cy: cy + randRange(-0.8, 0.8),
        radius: 0,
        maxRadius: maxRadius * randRange(0.65, 0.88),
        speed: speed * randRange(0.88, 0.98),
        color: nextWaterColor(),
        strength: strength * 0.85,
        decay: decay * 1.08,
        freq1: freq1 + randRange(-0.3, 0.3),
        freq2: freq2 + randRange(-0.5, 0.5),
        phase1: randRange(0, Math.PI * 2),
        phase2: randRange(0, Math.PI * 2),
        amp1: amp1 * 0.85,
        amp2: amp2 * 0.85,
        thickness: randRange(0.8, 1.5),
      });
    }
  }

  const activeCells = new Map();
  const activeRipples = [];

  function igniteCell(col, row, energy, decay, rgb, nowMs, isWhite = false, customChar) {
    if (col < 0 || col >= cols || row < 0 || row >= rows) return;
    const idx = row * cols + col;
    const existing = activeCells.get(idx);

    if (existing) {
      const w = SIM.colorBlend * Math.min(1, (energy / Math.max(0.15, existing.energy + energy)) * 1.45);
      existing.r = existing.r + (rgb[0] - existing.r) * w;
      existing.g = existing.g + (rgb[1] - existing.g) * w;
      existing.b = existing.b + (rgb[2] - existing.b) * w;

      if (energy >= existing.energy * 0.65) {
        existing.energy = Math.max(existing.energy, Math.min(1, energy));
        existing.decay = Math.min(existing.decay, decay);
        if (isWhite) existing.isWhite = true;
        existing.char = customChar || charForEnergy(existing.energy);
      } else {
        existing.energy = Math.min(1, existing.energy + energy * 0.24);
      }
    } else {
      activeCells.set(idx, {
        col,
        row,
        energy: Math.min(1, energy),
        decay,
        r: rgb[0],
        g: rgb[1],
        b: rgb[2],
        isWhite,
        char: customChar || charForEnergy(Math.min(1, energy)),
        nextMutate: nowMs + 75 + rand() * 140,
      });
    }
  }

  const aspect = CONFIG.cellW / CONFIG.cellH;
  const stepDt = 1 / 60;

  for (let frame = 0; frame <= SIM.totalFrames; frame++) {
    const nowMs = frame * (1000 / 60);

    const spawns = scheduledDrops.get(frame);
    if (spawns) {
      for (const drop of spawns) {
        activeRipples.push(drop);
      }
    }

    for (let i = activeRipples.length - 1; i >= 0; i--) {
      const rip = activeRipples[i];
      rip.radius += rip.speed * stepDt;
      if (rip.radius < 0) continue;
      if (rip.radius >= rip.maxRadius) {
        activeRipples.splice(i, 1);
        continue;
      }

      const progress = rip.radius / rip.maxRadius;
      const fade = Math.max(0.32, 1 - progress * 0.62);
      const perimeter = Math.max(18, Math.floor(2 * Math.PI * rip.radius * 1.65));
      const angleStep = (2 * Math.PI) / perimeter;

      for (let a = 0; a < perimeter; a++) {
        const theta = a * angleStep;
        const perturb =
          Math.sin(theta * rip.freq1 + rip.phase1) * rip.amp1 +
          Math.cos(theta * rip.freq2 + rip.phase2) * rip.amp2;
        const rPerturb = rip.radius + perturb;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const c = Math.round(rip.cx + cosT * rPerturb);
        const r = Math.round(rip.cy + sinT * rPerturb * aspect);

        if (c >= 0 && c < cols && r >= 0 && r < rows) {
          const energy = Math.min(1, rip.strength * fade);
          const isPeak = fade > 0.62 && (a % 7 === 0);
          const char = CONTOUR_CHARS[(a + Math.floor(rip.radius)) % CONTOUR_CHARS.length];
          igniteCell(c, r, energy, rip.decay, rip.color, nowMs, isPeak, char);
        }

        const rInner = rPerturb - rip.thickness;
        if (rInner > 0) {
          const ci = Math.round(rip.cx + cosT * rInner);
          const ri = Math.round(rip.cy + sinT * rInner * aspect);
          if (ci >= 0 && ci < cols && ri >= 0 && ri < rows) {
            const innerEnergy = Math.min(0.84, rip.strength * fade * 0.76);
            igniteCell(ci, ri, innerEnergy, rip.decay, rip.color, nowMs, false);
          }
        }
      }
    }

    if (frame < SIM.totalFrames) {
      for (const [idx, cell] of activeCells) {
        cell.energy -= cell.decay * stepDt;
        if (cell.energy < SIM.minEnergyFloor) {
          cell.energy = SIM.minEnergyFloor;
        }
        if (cell.isWhite && cell.energy < 0.86) {
          cell.isWhite = false;
        }
        if (nowMs >= cell.nextMutate) {
          cell.char = charForEnergy(cell.energy);
          cell.nextMutate = nowMs + 85 + rand() * 150;
        }
      }
    }
  }

  for (const [idx, cell] of activeCells) {
    const e = Math.pow(Math.min(1, cell.energy), 0.85);
    const srcR = cell.isWhite ? WHITE_HIGHLIGHT[0] : cell.r;
    const srcG = cell.isWhite ? WHITE_HIGHLIGHT[1] : cell.g;
    const srcB = cell.isWhite ? WHITE_HIGHLIGHT[2] : cell.b;

    const r = (BG_TEXT_BASE[0] + (srcR - BG_TEXT_BASE[0]) * e) | 0;
    const g = (BG_TEXT_BASE[1] + (srcG - BG_TEXT_BASE[1]) * e) | 0;
    const b = (BG_TEXT_BASE[2] + (srcB - BG_TEXT_BASE[2]) * e) | 0;

    const x = cell.col * CONFIG.cellW;
    const y = cell.row * CONFIG.cellH;

    ctx.fillStyle = CONFIG.bgColor;
    ctx.fillRect(x, y, CONFIG.cellW, CONFIG.cellH);
    ctx.fillStyle = \`rgb(\${r}, \${g}, \${b})\`;
    ctx.fillText(cell.char, x + CONFIG.cellW * 0.5, y + CONFIG.cellH * 0.5);
  }

  window.__RENDER_DONE__ = true;
</script>
</body>
</html>`;
}

const outDir = path.resolve('public/images/banners');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync('/tmp/chrome-data', { recursive: true });

for (const v of variants) {
  const htmlFile = `/tmp/banner-${v.name}.html`;
  const pngFile = path.join(outDir, `linkedin-banner-${v.name}.png`);

  fs.writeFileSync(htmlFile, buildHtml(v));
  console.log(`Wrote ${htmlFile}`);

  const chromeCmd = `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir=/tmp/chrome-data --no-sandbox --window-size=1584,396 --screenshot="${pngFile}" "file://${htmlFile}"`;

  try {
    execSync(chromeCmd, { stdio: 'pipe' });
    console.log(`Rendered: ${pngFile}`);
  } catch (err) {
    console.error(`Error rendering ${v.name}:`, err.message);
  }
}

const defaultSource = path.join(outDir, 'linkedin-banner-profile-balanced-raindrops.png');
const defaultTarget = path.resolve('public/images/linkedin-banner.png');
if (fs.existsSync(defaultSource)) {
  fs.copyFileSync(defaultSource, defaultTarget);
  console.log(`Copied ${defaultSource} -> ${defaultTarget}`);
}
