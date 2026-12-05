// Background plates for scenes 1-4. Each takes (W, H) so portrait and landscape crops are composed separately.
import { f, rng, sky, palace, palm, foliage, blossoms, grainOverlay, vignette, flame, archRow } from './lib.mjs';
import { gopuram } from './architecture.mjs';
import { standingLamp } from './props.mjs';

const isPortrait = (W, H) => H > W;
const scaleFor = (W, H) => (isPortrait(W, H) ? W / 1500 : Math.min(W / 2400, H / 1500));

export function petalsOnGround(W, H, y0, y1, n, seed = 3, cx = W / 2, spread = 0.5) {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = r();
    const y = y0 + (y1 - y0) * t * t;
    const half = (W * spread) * (0.15 + t);
    const x = cx + (r() - 0.5) * 2 * half;
    const sz = 3 + t * 10;
    const col = ['#C8334E', '#E06A83', '#F09AAE', '#B3243C', '#F5B031'][Math.floor(r() * 5)];
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sz)}" ry="${f(sz * 0.55)}" fill="${col}" opacity="${f(0.7 + r() * 0.3)}" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})"/>`;
  }
  return s;
}

function perspectiveFloor(W, H, horizon, vx, { a = '#E9CFA4', b = '#D7B485', lines = 22, seed = 1 } = {}) {
  let s = `<linearGradient id="floor${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  s += `<rect x="0" y="${f(horizon)}" width="${W}" height="${f(H - horizon)}" fill="url(#floor${seed})"/>`;
  for (let i = -lines; i <= lines; i++) {
    s += `<line x1="${f(vx)}" y1="${f(horizon)}" x2="${f(vx + i * W * 0.12)}" y2="${H}" stroke="#B89466" stroke-width="2" opacity="0.35"/>`;
  }
  for (let k = 1; k < 14; k++) {
    const y = horizon + (H - horizon) * Math.pow(k / 14, 2.2);
    s += `<line x1="0" y1="${f(y)}" x2="${W}" y2="${f(y)}" stroke="#B89466" stroke-width="2" opacity="0.3"/>`;
  }
  return s;
}

function lampRow(W, H, horizon, vx, count, spreadX) {
  let s = '';
  for (let i = 0; i < count; i++) {
    const t = (i + 1) / (count + 0.5);
    const y = horizon + (H - horizon) * Math.pow(t, 1.8);
    const sc = 0.06 + t * 0.3;
    for (const sd of [-1, 1]) {
      const x = vx + sd * spreadX * (0.12 + t);
      s += `<g transform="translate(${f(x - 130 * sc)} ${f(y - 760 * sc)}) scale(${f(sc)})">${standingLamp()}</g>`;
    }
  }
  return s;
}

/** Scene 1: palace courtyard, golden hour. */
export function welcomeBg(W, H) {
  const S = scaleFor(W, H);
  const hz = H * (isPortrait(W, H) ? 0.6 : 0.64);
  let s = sky(W, H, { id: 's1', sunY: 0.42, seed: 11 });
  s += `<g opacity="0.75">${foliage(W * 0.1, hz + 10, W * 0.35, H * 0.25, undefined, 3, 30)}${foliage(W * 0.9, hz + 10, W * 0.35, H * 0.25, undefined, 4, 30)}</g>`;
  const r = rng(7);
  const np = isPortrait(W, H) ? 3 : 6;
  for (let i = 0; i < np; i++) s += palm(W * (0.03 + r() * 0.2), hz + 20, Math.min(H, W) * (0.25 + r() * 0.12), (r() - 0.5) * 0.3, '#5D6E45', r);
  for (let i = 0; i < np; i++) s += palm(W * (0.77 + r() * 0.2), hz + 20, Math.min(H, W) * (0.25 + r() * 0.12), (r() - 0.5) * 0.3, '#5D6E45', r);
  s += palace(W / 2, hz, S * 0.82, { seed: 5, lit: 0.7, haze: 0.2 });
  s += perspectiveFloor(W, H, hz, W / 2, { seed: 1 });
  // central runner path
  s += `<path d="M ${f(W / 2 - 30 * S)} ${f(hz)} L ${f(W / 2 + 30 * S)} ${f(hz)} L ${f(W / 2 + W * 0.22)} ${H} L ${f(W / 2 - W * 0.22)} ${H} Z" fill="#F4E0BC" opacity="0.7"/>`;
  // side colonnades receding
  for (const sd of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      const t = k / 6;
      const x = W / 2 + sd * (W * 0.18 + t * t * W * 0.4);
      const hgt = H * (0.08 + t * t * 0.45);
      const w = 14 + t * t * 70;
      s += `<rect x="${f(x - w / 2)}" y="${f(hz + t * t * H * 0.15 - hgt)}" width="${f(w)}" height="${f(hgt)}" fill="#D7B07C"/>`;
      s += `<rect x="${f(x - w / 2)}" y="${f(hz + t * t * H * 0.15 - hgt)}" width="${f(w * 0.4)}" height="${f(hgt)}" fill="#F2D7A8" opacity="0.6"/>`;
      const capY = hz + t * t * H * 0.15 - hgt;
      s += `<rect x="${f(x - w * 0.85)}" y="${f(capY - w * 0.35)}" width="${f(w * 1.7)}" height="${f(w * 0.35)}" fill="#C79E6B"/><rect x="${f(x - w * 0.7)}" y="${f(capY + hgt - w * 0.3)}" width="${f(w * 1.4)}" height="${f(w * 0.3)}" fill="#C79E6B"/>`;
      if (k < 5) {
        const t2 = (k + 1) / 6, x2 = W / 2 + sd * (W * 0.18 + t2 * t2 * W * 0.4), y2 = hz + t2 * t2 * H * 0.15 - H * (0.08 + t2 * t2 * 0.45);
        s += `<path d="M ${f(x)} ${f(capY)} Q ${f((x + x2) / 2)} ${f(Math.min(capY, y2) - Math.abs(x2 - x) * 0.35)} ${f(x2)} ${f(y2)}" stroke="#D7B07C" stroke-width="${f(6 + t * t * 24)}" fill="none"/>`;
      }
    }
  }
  s += petalsOnGround(W, H, hz + 20, H, 420, 3);
  s += vignette(W, H, 'v1', 0.4);
  s += grainOverlay(W, H);
  return s;
}

/** Scene 2: view beyond the doors, illuminated courtyard with lamps. */
export function courtyardBg(W, H) {
  const S = scaleFor(W, H);
  const hz = H * 0.6;
  let s = sky(W, H, { id: 's2', top: '#EEB27E', mid: '#F8D2A0', low: '#FCE7C6', sunY: 0.36, seed: 21 });
  // light rays
  for (let i = 0; i < 9; i++) {
    const a = -0.9 + i * 0.22;
    s += `<path d="M ${f(W / 2)} ${f(H * 0.3)} L ${f(W / 2 + Math.cos(a + Math.PI / 2) * W)} ${H} L ${f(W / 2 + Math.cos(a + 0.08 + Math.PI / 2) * W)} ${H} Z" fill="#FFF3D0" opacity="0.13" filter="url(#blur18)"/>`;
  }
  s += `<g opacity="0.85">${foliage(W * 0.15, hz + 10, W * 0.4, H * 0.3, undefined, 13, 36)}${foliage(W * 0.85, hz + 10, W * 0.4, H * 0.3, undefined, 14, 36)}</g>`;
  s += palace(W / 2, hz, S * 1.5, { seed: 9, lit: 0.9 });
  s += perspectiveFloor(W, H, hz, W / 2, { seed: 2, a: '#F1D8AE', b: '#DDB886' });
  s += `<path d="M ${f(W / 2 - 60 * S)} ${f(hz)} L ${f(W / 2 + 60 * S)} ${f(hz)} L ${f(W / 2 + W * 0.3)} ${H} L ${f(W / 2 - W * 0.3)} ${H} Z" fill="#F7E6C6" opacity="0.8"/>`;
  s += lampRow(W, H, hz, W / 2, 5, W * 0.32);
  s += petalsOnGround(W, H, hz + 10, H, 700, 5, W / 2, 0.32);
  s += vignette(W, H, 'v2', 0.35);
  s += grainOverlay(W, H);
  return s;
}

/** Scene 3: ivory hall wall with painted mural motifs, soft focus. */
export function invitationBg(W, H) {
  let s = `<radialGradient id="iv" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stop-color="#FBF3E1"/><stop offset="0.6" stop-color="#F1E0BE"/><stop offset="1" stop-color="#D9BE8E"/></radialGradient>`;
  s += `<rect width="${W}" height="${H}" fill="url(#iv)"/>`;
  // faint mural lattice
  const step = 140;
  let m = '';
  for (let y = 0; y < H + step; y += step) {
    for (let x = ((y / step) % 2) * (step / 2); x < W + step; x += step) {
      m += `<path d="M ${x} ${y - 30} q 18 30 0 60 q -18 -30 0 -60 Z" fill="#C9A24A"/><circle cx="${x}" cy="${y}" r="5" fill="#B5485F"/>`;
    }
  }
  s += `<g opacity="0.11">${m}</g>`;
  // painted arch niche behind the card
  const cx = W / 2, aw = Math.min(W * 0.7, 1300), top = H * 0.08;
  s += `<path d="M ${f(cx - aw / 2)} ${H} V ${f(top + aw * 0.45)} Q ${f(cx - aw / 2)} ${f(top)} ${f(cx)} ${f(top)} Q ${f(cx + aw / 2)} ${f(top)} ${f(cx + aw / 2)} ${f(top + aw * 0.45)} V ${H} Z" fill="#F8EAD0" stroke="#D4B37A" stroke-width="10" opacity="0.8"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(H * 0.45)}" r="${f(Math.max(W, H) * 0.35)}" fill="url(#glow)" opacity="0.35"/>`;
  s += `<g opacity="0.55">${blossoms(W * 0.08, H * 0.12, W * 0.25, H * 0.2, 31, 90)}${blossoms(W * 0.92, H * 0.1, W * 0.25, H * 0.2, 32, 90)}</g>`;
  s += vignette(W, H, 'v3', 0.35, '#5a3a12');
  s += grainOverlay(W, H, 0.8);
  return s;
}

/** Scene 4: temple gopuram beside a lotus tank. */
export function templeBg(W, H) {
  const P = isPortrait(W, H);
  const hz = H * (P ? 0.5 : 0.6);
  const gx = P ? W * 0.5 : W * 0.27;
  const gw = P ? W * 0.42 : W * 0.2;
  let s = sky(W, H, { id: 's4', top: '#F1BE8C', mid: '#F8D9B0', low: '#FBEAD0', sunX: P ? 0.75 : 0.62, sunY: 0.4, seed: 41 });
  const r = rng(4);
  // temple wall with red & white stripes
  s += `<rect x="0" y="${f(hz - H * 0.07)}" width="${W}" height="${f(H * 0.07)}" fill="#E9D3AD"/>`;
  for (let x = 0; x < W; x += 36) s += `<rect x="${x}" y="${f(hz - H * 0.065)}" width="18" height="${f(H * 0.055)}" fill="#B5483A" opacity="0.8"/>`;
  s += gopuram(gx, hz - H * 0.02, gw, H * (P ? 0.42 : 0.55), { seed: 3 });
  s += gopuram(P ? W * 0.12 : W * 0.6, hz - H * 0.05, gw * 0.45, H * 0.22, { seed: 8, light: '#E3C49A', mid: '#CFA878', dark: '#A27A52' });
  for (let i = 0; i < 10; i++) {
    let px = W * r();
    if (Math.abs(px - gx) < gw * 0.7) px = px < gx ? px - gw * 0.8 : px + gw * 0.8;
    s += palm(px, hz + 10, Math.min(H, W) * (0.18 + r() * 0.16), (r() - 0.5) * 0.4, '#4E6640', r);
  }
  s += foliage(W * 0.05, hz + 20, W * 0.3, H * 0.16, undefined, 15, 26) + foliage(W * 0.95, hz + 20, W * 0.3, H * 0.16, undefined, 16, 26);
  // tank (water) with reflection
  s += `<linearGradient id="w4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9C9A0"/><stop offset="0.4" stop-color="#9FAE9A"/><stop offset="1" stop-color="#5F7D72"/></linearGradient>`;
  s += `<rect x="0" y="${f(hz + 10)}" width="${W}" height="${f(H - hz)}" fill="url(#w4)"/>`;
  s += `<g transform="translate(0 ${f(2 * hz + 20)}) scale(1 -1)" opacity="0.25" filter="url(#blur6)">${gopuram(gx, hz - H * 0.02, gw, H * (P ? 0.42 : 0.55), { seed: 3 })}</g>`;
  for (let i = 0; i < 40; i++) {
    const y = hz + 20 + r() * (H - hz), x = r() * W;
    s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + 40 + r() * 120)}" y2="${f(y)}" stroke="#FFF4DC" stroke-width="2" opacity="0.35"/>`;
  }
  // steps of the tank
  for (let k = 0; k < 4; k++) s += `<rect x="0" y="${f(hz + 10 + k * 10)}" width="${W}" height="6" fill="#D9BC8E" opacity="${0.6 - k * 0.12}"/>`;
  // lily pads
  for (let i = 0; i < 26; i++) {
    const t = r(), y = hz + 40 + t * (H - hz - 40), x = r() * W, rx = 20 + t * 70;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.3)}" fill="${r() > 0.5 ? '#4F7A3D' : '#6C9650'}" opacity="0.9"/>`;
    if (r() > 0.7) s += `<ellipse cx="${f(x)}" cy="${f(y - rx * 0.25)}" rx="${f(rx * 0.22)}" ry="${f(rx * 0.3)}" fill="#EFA2B4"/>`;
  }
  s += vignette(W, H, 'v4', 0.35);
  s += grainOverlay(W, H);
  return s;
}

export { flame, archRow };
