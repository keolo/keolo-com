import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'public');
const assetsDir = path.join(publicDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// 16x16 micro-optimized master: heavier relative stroke weight, integer pixel-snapped pillar, clear gap
const svg16 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none">
  <rect x="0.5" y="0.5" width="15" height="15" rx="3.5" fill="#232634" stroke="#414559" stroke-width="1" />
  <rect x="3" y="3" width="3" height="10" rx="0.4" fill="#c6d0f5" />
  <path d="M10 3H13L9.8 8L13 13H10L7 8L10 3Z" fill="#8caaee" />
</svg>`;

// 32x32 small-optimized master: integer pixel-snapped pillar, matches public/favicon.svg
const svg32 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none">
  <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7.5" fill="#232634" stroke="#414559" stroke-width="1.5" />
  <rect x="7" y="6" width="4" height="20" rx="1" fill="#c6d0f5" />
  <path d="M19.4 6.7Q19.9 6 20.75 6H24.65Q25.5 6 25 6.7L18.55 15.55Q18.2 16 18.55 16.45L25 25.3Q25.5 26 24.65 26H20.75Q19.9 26 19.4 25.3L13.15 16.7Q12.6 16 13.15 15.3Z" fill="#8caaee" />
</svg>`;

// 48x48 medium-optimized master for multi-res ICO
const svg48 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" fill="none">
  <rect x="1" y="1" width="46" height="46" rx="11" fill="#232634" stroke="#414559" stroke-width="1.75" />
  <rect x="10" y="10" width="6.5" height="28" rx="1.5" fill="#c6d0f5" />
  <path d="M28.8 11.05Q29.55 10 30.8 10H36.8Q38.05 10 37.3 11.05L27.7 23.3Q27.2 24 27.7 24.7L37.3 36.95Q38.05 38 36.8 38H30.8Q29.55 38 28.8 36.95L19.55 25.05Q18.8 24 19.55 22.95Z" fill="#8caaee" />
</svg>`;

// 180x180 Apple Touch Icon master: full-bleed opaque background (iOS applies its own squircle mask)
// with generous safe-zone padding (~22% vertical, ~24% horizontal)
const svg180 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#303446" />
      <stop offset="100%" stop-color="#232634" />
    </linearGradient>
    <linearGradient id="accent" x1="110" y1="40" x2="110" y2="140" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#babbf1" />
      <stop offset="100%" stop-color="#8caaee" />
    </linearGradient>
  </defs>
  <rect width="180" height="180" fill="url(#bg)" />
  <rect x="44" y="40" width="21" height="100" rx="4.5" fill="#c6d0f5" />
  <path d="M107.2 43.2Q109.4 40 113.2 40H131.6Q135.4 40 133.2 43.2L101.8 87.9Q100.4 90 101.8 92.1L133.2 136.8Q135.4 140 131.6 140H113.2Q109.4 140 107.2 136.8L76.4 93.1Q74.2 90 76.4 86.9Z" fill="url(#accent)" />
</svg>`;

const MAGICK_BIN =
  process.env.MAGICK_BIN ||
  (fs.existsSync('/opt/homebrew/bin/magick') ? '/opt/homebrew/bin/magick' : 'magick');

const tmpDir = fs.mkdtempSync(path.join('/tmp', 'keolo-mark-'));

function renderSvgToPng(svgContent, size, outPath, opaque = false) {
  const svgPath = path.join(tmpDir, `mark-${size}.svg`);
  fs.writeFileSync(svgPath, svgContent, 'utf8');
  // Render at 4x density and downsample with Lanczos for crisp anti-aliasing
  const density = 96 * 4;
  const args = [
    '-background',
    opaque ? '#232634' : 'none',
    '-density',
    String(density),
    svgPath,
    '-filter',
    'Lanczos',
    '-resize',
    `${size}x${size}`,
    ...(opaque ? ['-alpha', 'off'] : []),
    `PNG32:${outPath}`,
  ];
  if (opaque) {
    args[args.length - 1] = `PNG24:${outPath}`;
  }
  execFileSync(MAGICK_BIN, args, { stdio: 'inherit' });
}

try {
  const png16 = path.join(assetsDir, 'favicon-16x16.png');
  const png32 = path.join(assetsDir, 'favicon-32x32.png');
  const png48 = path.join(tmpDir, 'favicon-48x48.png');
  const png180 = path.join(assetsDir, 'apple-touch-icon.png');
  const icoPath = path.join(publicDir, 'favicon.ico');

  renderSvgToPng(svg16, 16, png16, false);
  renderSvgToPng(svg32, 32, png32, false);
  renderSvgToPng(svg48, 48, png48, false);
  renderSvgToPng(svg180, 180, png180, true);

  // Build multi-resolution ICO from individually optically-tuned PNG frames
  execFileSync(MAGICK_BIN, [png16, png32, png48, icoPath], { stdio: 'inherit' });

  console.log('Generated brand assets:');
  console.log(`  - ${path.relative(rootDir, png16)}`);
  console.log(`  - ${path.relative(rootDir, png32)}`);
  console.log(`  - ${path.relative(rootDir, png180)}`);
  console.log(`  - ${path.relative(rootDir, icoPath)} (16, 32, 48)`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
