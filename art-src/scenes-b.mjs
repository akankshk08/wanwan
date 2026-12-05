// Background plates for scenes 5-8.
import { f, rng, sky, palace, palm, foliage, blossoms, grainOverlay, vignette } from './lib.mjs';
import { gopuram, mandapam } from './architecture.mjs';
import { petalsOnGround } from './scenes-a.mjs';
import { standingLamp } from './props.mjs';

const isPortrait = (W, H) => H > W;

/** Scene 5: decorated mandapam in a palace garden. */
export function venueBg(W, H) {
  const P = isPortrait(W, H);
  const S = P ? W / 1100 : Math.min(W / 2200, H / 1350);
  const hz = H * (P ? 0.52 : 0.58);
  let s = sky(W, H, { id: 's5', top: '#F0B98A', mid: '#F9D7AA', low: '#FCE9CB', sunY: 0.35, seed: 51 });
  const r = rng(5);
  s += `<g opacity="0.6">${palace(W / 2, hz - 10, S * 0.55, { seed: 15, lit: 0.5, haze: 0.35 })}</g>`;
  for (let i = 0; i < 12; i++) s += palm(W * (r() < 0.5 ? r() * 0.3 : 0.7 + r() * 0.3), hz + 10, Math.min(H, W) * (0.2 + r() * 0.15), (r() - 0.5) * 0.4, '#55704A', r);
  s += foliage(W * 0.15, hz + 30, W * 0.4, H * 0.2, undefined, 25, 34) + foliage(W * 0.85, hz + 30, W * 0.4, H * 0.2, undefined, 26, 34);
  s += `<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DAE6E"/><stop offset="1" stop-color="#5E7A45"/></linearGradient>`;
  s += `<rect x="0" y="${f(hz)}" width="${W}" height="${f(H - hz)}" fill="url(#lawn)"/>`;
  // stone path
  s += `<path d="M ${f(W / 2 - 90 * S)} ${f(hz + 140 * S)} L ${f(W / 2 + 90 * S)} ${f(hz + 140 * S)} L ${f(W / 2 + W * 0.26)} ${H} L ${f(W / 2 - W * 0.26)} ${H} Z" fill="#E9D3AA"/>`;
  for (let k = 1; k < 12; k++) {
    const y = hz + 140 * S + (H - hz - 140 * S) * Math.pow(k / 12, 1.8);
    const tt = (y - hz - 140 * S) / (H - hz - 140 * S), half = 90 * S + tt * (W * 0.26 - 90 * S);
    s += `<line x1="${f(W / 2 - half)}" y1="${f(y)}" x2="${f(W / 2 + half)}" y2="${f(y)}" stroke="#C7A877" stroke-width="2" opacity="0.5"/>`;
  }
  s += `<path d="M 0 ${f(hz)} H ${W} V ${f(hz + 140 * S)} H 0 Z" fill="#8FA463" opacity="0.6"/>`;
  s += mandapam(W / 2, hz + 140 * S, S * 1.05);
  // lamps flanking the path
  for (let i = 0; i < 4; i++) {
    const t = (i + 1) / 4.5, y = hz + 140 * S + (H - hz - 140 * S) * Math.pow(t, 1.6), sc = (0.1 + t * 0.32) * (P ? 0.9 : 1);
    for (const sd of [-1, 1]) {
      const x = W / 2 + sd * (W * 0.1 + t * W * (P ? 0.3 : 0.25));
      s += `<g transform="translate(${f(x - 130 * sc)} ${f(y - 760 * sc)}) scale(${f(sc)})">${standingLamp()}</g>`;
    }
  }
  s += petalsOnGround(W, H, hz + 150 * S, H, 520, 9, W / 2, 0.25);
  s += vignette(W, H, 'v5', 0.4);
  s += grainOverlay(W, H);
  return s;
}

/** Scene 6: dusk landscape with temple and palace across a lotus pond. */
export function coupleBg(W, H) {
  const P = isPortrait(W, H);
  const hz = H * (P ? 0.5 : 0.58);
  const S = P ? W / 1600 : Math.min(W / 2400, H / 1500);
  let s = sky(W, H, { id: 's6', top: '#D99A9A', mid: '#F2B98F', low: '#FBDDB4', sunX: 0.5, sunY: 0.5, seed: 61, clouds: 9 });
  const r = rng(6);
  s += `<path d="M 0 ${f(hz - H * 0.08)} Q ${f(W * 0.2)} ${f(hz - H * 0.16)} ${f(W * 0.45)} ${f(hz - H * 0.07)} T ${W} ${f(hz - H * 0.1)} V ${f(hz)} H 0 Z" fill="#B99A9A" opacity="0.45" filter="url(#wc)"/>`;
  s += `<g opacity="0.85">${gopuram(P ? W * 0.78 : W * 0.72, hz - 4, P ? W * 0.22 : W * 0.1, H * 0.34, { seed: 12, light: '#E7BE94', mid: '#CC9B70', dark: '#996848' })}</g>`;
  s += `<g opacity="0.9">${palace(P ? W * 0.3 : W * 0.3, hz - 2, S * 0.7, { seed: 22, lit: 0.85, haze: 0.15 })}</g>`;
  for (let i = 0; i < (P ? 6 : 12); i++) s += palm(W * r(), hz + 8, Math.min(H, W) * (0.14 + r() * 0.18), (r() - 0.5) * 0.4, '#4C5A3F', r);
  s += `<linearGradient id="w6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1C9A4"/><stop offset="0.5" stop-color="#C79A92"/><stop offset="1" stop-color="#7E7B78"/></linearGradient>`;
  s += `<rect x="0" y="${f(hz)}" width="${W}" height="${f(H - hz)}" fill="url(#w6)"/>`;
  s += `<g transform="translate(0 ${f(2 * hz)}) scale(1 -1)" opacity="0.22" filter="url(#blur6)">${palace(P ? W * 0.3 : W * 0.3, hz - 2, S * 0.7, { seed: 22, lit: 0.85 })}</g>`;
  for (let i = 0; i < 50; i++) {
    const y = hz + 10 + r() * (H - hz), x = r() * W;
    s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + 30 + r() * 100)}" y2="${f(y)}" stroke="#FFE9CB" stroke-width="2" opacity="0.35"/>`;
  }
  // floating diyas on the water
  for (let i = 0; i < 18; i++) {
    const t = r(), y = hz + 30 + t * (H - hz - 60), x = r() * W, sc = 0.3 + t;
    s += `<circle cx="${f(x)}" cy="${f(y - 6 * sc)}" r="${f(30 * sc)}" fill="url(#glow)"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(10 * sc)}" ry="${f(4 * sc)}" fill="#A0562A"/><ellipse cx="${f(x)}" cy="${f(y - 6 * sc)}" rx="${f(2.5 * sc)}" ry="${f(6 * sc)}" fill="#FFE7A0"/>`;
  }
  // near bank / terrace where the couple stands
  s += `<path d="M 0 ${f(H * 0.86)} Q ${f(W * 0.5)} ${f(H * 0.82)} ${W} ${f(H * 0.86)} V ${H} H 0 Z" fill="#D7B58A"/>`;
  s += `<path d="M 0 ${f(H * 0.86)} Q ${f(W * 0.5)} ${f(H * 0.82)} ${W} ${f(H * 0.86)}" stroke="#B48D5E" stroke-width="10" fill="none"/>`;
  s += petalsOnGround(W, H, H * 0.86, H, 200, 17, W / 2, 0.6);
  s += vignette(W, H, 'v6', 0.4, '#2a1020');
  s += grainOverlay(W, H);
  return s;
}

/** Scene 7: soft watercolour landscape, palace at the bottom. */
export function saveDateBg(W, H) {
  const P = isPortrait(W, H);
  const S = P ? W / 1700 : Math.min(W / 3000, H / 1900);
  const hz = H * (P ? 0.74 : 0.78);
  let s = sky(W, H, { id: 's7', top: '#F6D7B0', mid: '#FBE7CB', low: '#FDF1DE', sunY: 0.62, seed: 71, clouds: 10 });
  s += `<path d="M 0 ${f(hz - H * 0.12)} C ${f(W * 0.2)} ${f(hz - H * 0.22)} ${f(W * 0.35)} ${f(hz - H * 0.08)} ${f(W * 0.55)} ${f(hz - H * 0.16)} S ${f(W * 0.85)} ${f(hz - H * 0.1)} ${W} ${f(hz - H * 0.18)} V ${f(hz)} H 0 Z" fill="#D8B7A6" opacity="0.6" filter="url(#wc)"/>`;
  s += `<path d="M 0 ${f(hz - H * 0.05)} C ${f(W * 0.25)} ${f(hz - H * 0.12)} ${f(W * 0.5)} ${f(hz - H * 0.02)} ${f(W * 0.7)} ${f(hz - H * 0.09)} S ${W} ${f(hz - H * 0.04)} ${W} ${f(hz - H * 0.04)} V ${f(hz)} H 0 Z" fill="#B7B094" opacity="0.65" filter="url(#wc)"/>`;
  s += `<g opacity="0.95">${palace(W / 2, hz, S, { seed: 31, lit: 0.5, haze: 0.22 })}</g>`;
  const r = rng(7);
  for (let i = 0; i < (P ? 5 : 9); i++) {
    const x = r() < 0.5 ? W * r() * 0.3 : W * (0.7 + r() * 0.3);
    s += palm(x, hz + 10, Math.min(H, W) * (0.22 + r() * 0.16), (r() - 0.5) * 0.4, '#5A6B49', r);
  }
  s += `<linearGradient id="w7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAD9BE"/><stop offset="1" stop-color="#93A794"/></linearGradient>`;
  s += `<rect x="0" y="${f(hz + 6)}" width="${W}" height="${f(H - hz)}" fill="url(#w7)" filter="url(#wcSoft)"/>`;
  for (let i = 0; i < 22; i++) {
    const t = r(), y = hz + 20 + t * (H - hz - 20), x = r() * W, rx = 16 + t * 60;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.3)}" fill="#6C9650" opacity="0.85"/>`;
  }
  s += grainOverlay(W, H, 0.9);
  return s;
}

/** Scene 8: deep green silk backdrop with a gold damask. */
export function closingBg(W, H) {
  let s = `<radialGradient id="gr" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stop-color="#2F5A40"/><stop offset="0.6" stop-color="#1E3D2B"/><stop offset="1" stop-color="#0F2318"/></radialGradient>`;
  s += `<rect width="${W}" height="${H}" fill="url(#gr)"/>`;
  let m = '';
  const step = 120;
  for (let y = 0; y < H + step; y += step) {
    for (let x = ((y / step) % 2) * (step / 2); x < W + step; x += step) {
      m += `<path d="M ${x} ${y - 34} C ${x + 22} ${y - 14} ${x + 22} ${y + 14} ${x} ${y + 34} C ${x - 22} ${y + 14} ${x - 22} ${y - 14} ${x} ${y - 34} Z" fill="none" stroke="#C9A24A" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4" fill="#C9A24A"/>`;
    }
  }
  s += `<g opacity="0.12">${m}</g>`;
  s += `<circle cx="${W / 2}" cy="${H * 0.42}" r="${f(Math.min(W, H) * 0.5)}" fill="url(#glow)" opacity="0.18"/>`;
  s += `<g opacity="0.45">${blossoms(W * 0.02, H * 0.05, W * 0.2, H * 0.12, 81, 60)}${blossoms(W * 0.98, H * 0.05, W * 0.2, H * 0.12, 82, 60)}</g>`;
  s += vignette(W, H, 'v8', 0.55, '#000');
  s += grainOverlay(W, H, 0.6);
  return s;
}

export { foliage };
