// Renders the link-preview card shown when the site is shared (public/og.png, 1200×630).
// Run `npm run og` after changing the name or eyebrow, then commit the PNG.
// It is generated locally, not in CI, so the result does not depend on CI fonts.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const profileSource = readFileSync(new URL('../src/data/profile.ts', import.meta.url), 'utf8');
const field = (key) => profileSource.match(new RegExp(`${key}:\\s*'([^']*)'`))?.[1] ?? '';
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const name = escape(field('name'));
const eyebrow = escape(field('eyebrow'));
const domain = 'sushilkhatri.com';

// A static Bloch sphere, matching the one on the home page.
const R = 135;
const cx = 985;
const cy = 315;
const AZ = (-28 * Math.PI) / 180;
const EL = (20 * Math.PI) / 180;
const project = (x, y, z) => {
  const xr = x * Math.cos(AZ) - y * Math.sin(AZ);
  const yr = x * Math.sin(AZ) + y * Math.cos(AZ);
  return [cx + R * xr, cy + R * (yr * Math.sin(EL) - z * Math.cos(EL))];
};
const theta = Math.PI / 3;
const phi = 0.9;
const [tx, ty] = project(Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta));
const [nx, ny] = project(0, 0, 1);
const [sx, sy] = project(0, 0, -1);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="fill" cx="38%" cy="32%" r="75%">
      <stop offset="0%" stop-color="#0d9aa5" stop-opacity="0.22"/>
      <stop offset="60%" stop-color="#3540c4" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#3540c4" stop-opacity="0.02"/>
    </radialGradient>
    <linearGradient id="vec" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3540c4"/>
      <stop offset="100%" stop-color="#0d9aa5"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#fbfaf7"/>
  <rect x="0" y="0" width="1200" height="10" fill="#3540c4"/>

  <text x="80" y="230" font-family="Helvetica, Arial, sans-serif" font-size="21" letter-spacing="2" fill="#3540c4">${eyebrow.toUpperCase()}</text>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="bold" fill="#1b1e24">${name}</text>
  <text x="80" y="400" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-style="italic" fill="#5a6170">iℏ ∂<tspan font-size="22" dy="8">t</tspan><tspan dy="-8"> |ψ⟩ = Ĥ |ψ⟩</tspan></text>
  <text x="80" y="540" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#5a6170">${domain}</text>

  <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#fill)" stroke="#3540c4" stroke-opacity="0.55" stroke-width="2"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${(R * Math.sin(EL)).toFixed(1)}" fill="none" stroke="#3540c4" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="4 7"/>
  <line x1="${sx}" y1="${sy}" x2="${nx}" y2="${ny}" stroke="#5a6170" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="${nx}" y="${ny - 18}" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#5a6170">|0⟩</text>
  <text x="${sx}" y="${sy + 38}" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#5a6170">|1⟩</text>
  <line x1="${cx}" y1="${cy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="url(#vec)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" fill="#0d9aa5"/>
  <circle cx="${cx}" cy="${cy}" r="4.5" fill="#3540c4"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('Wrote public/og.png');
