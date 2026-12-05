// Architectural elements: carved doors, pillars, arches, gopuram, mandapam.
import { f, rng, flame, dome } from './lib.mjs';

function bevelRect(x, y, w, h, light = '#9A6438', dark = '#2A140A', fill = '#5A3219', rx = 6) {
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}"/>
  <path d="M ${f(x)} ${f(y + h)} V ${f(y)} H ${f(x + w)}" stroke="${light}" stroke-width="6" fill="none"/>
  <path d="M ${f(x + w)} ${f(y)} V ${f(y + h)} H ${f(x)}" stroke="${dark}" stroke-width="6" fill="none"/>`;
}

function rosette(cx, cy, r, petals = 8, col = '#7A4A26', hi = '#B07A45') {
  let s = '';
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * 360;
    s += `<ellipse cx="${f(cx)}" cy="${f(cy - r * 0.55)}" rx="${f(r * 0.22)}" ry="${f(r * 0.48)}" fill="${col}" stroke="${hi}" stroke-width="2" transform="rotate(${a} ${f(cx)} ${f(cy)})"/>`;
  }
  return s + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.25)}" fill="url(#goldMetal)"/>`;
}

function stud(x, y, r = 11) {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#goldMetal)"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.3)}" fill="#FFF2C4" opacity="0.8"/>`;
}

/** One carved door leaf. Canvas W x H. side: which leaf (hinge on outer edge). */
export function doorLeaf(W = 900, H = 2000, side = 'left') {
  let s = `<linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A2713"/><stop offset="0.5" stop-color="#6E3F1F"/><stop offset="1" stop-color="#4A2713"/></linearGradient>`;
  s += `<rect width="${W}" height="${H}" fill="url(#wd)"/>`;
  // wood grain
  const r = rng(side === 'left' ? 3 : 5);
  for (let i = 0; i < 60; i++) {
    const x = r() * W;
    s += `<path d="M ${f(x)} 0 Q ${f(x + (r() - 0.5) * 40)} ${H / 2} ${f(x + (r() - 0.5) * 20)} ${H}" stroke="#2E170A" stroke-width="${f(1 + r() * 2)}" opacity="0.25" fill="none"/>`;
  }
  const k = H / 2000;
  const m = 70, pw = W - m * 2;
  const rows = [[110, 380], [540, 520], [1110, 420], [1580, 330]].map(([y, h]) => [y * k, h * k]);
  for (const [y, h] of rows) {
    s += bevelRect(m, y, pw, h);
    s += `<rect x="${m + 26}" y="${y + 26}" width="${pw - 52}" height="${h - 52}" rx="40" fill="none" stroke="#9A6438" stroke-width="4" opacity="0.8"/>`;
    s += rosette(W / 2, y + h / 2, Math.min(pw, h) * 0.32, 12);
    // corner leaf scrolls
    for (const [cx, cy] of [[m + 70, y + 70], [W - m - 70, y + 70], [m + 70, y + h - 70], [W - m - 70, y + h - 70]]) s += rosette(cx, cy, 34, 6);
  }
  // rails with studs
  for (const y of [60, 455, 1065, 1535, 1940].map((v) => v * k)) {
    s += `<rect x="0" y="${y - 22}" width="${W}" height="44" fill="#3B1F10"/>`;
    for (let x = 40; x < W; x += 72) s += stud(x, y, 13);
  }
  for (let y = 120; y < H - 60; y += 90) { s += stud(30, y, 10); s += stud(W - 30, y, 10); }
  // brass corner plates on hinge side
  const hx = side === 'left' ? 0 : W;
  const dir = side === 'left' ? 1 : -1;
  for (const y of [180 * k, H - 260 * k]) s += `<path d="M ${hx} ${y} h ${dir * 240} l ${dir * -40} 40 l ${dir * 40} 40 h ${dir * -240} Z" fill="url(#goldMetal)" stroke="#6E4E18" stroke-width="3"/>`;
  // knocker on meeting edge
  const kx = side === 'left' ? W - 130 : 130;
  s += `<circle cx="${kx}" cy="${H * 0.5}" r="38" fill="url(#goldMetal)"/><circle cx="${kx}" cy="${H * 0.5 + 95}" r="70" fill="none" stroke="url(#goldMetal)" stroke-width="18"/>`;
  s += `<path d="M ${kx - 40} ${H * 0.5 - 10} q 40 -50 80 0" stroke="#7C5A1E" stroke-width="6" fill="none"/>`;
  // inner edge shadow (for depth when opening)
  const ex = side === 'left' ? W - 40 : 0;
  s += `<rect x="${ex}" y="0" width="40" height="${H}" fill="#1C0D05" opacity="0.45"/>`;
  return s;
}

/** Carved stone pillar with lotus capital and bracket. Canvas W x H. */
export function pillar(W = 420, H = 2000, tone = 'stone') {
  const base = tone === 'wood' ? ['#5A3219', '#8A5530', '#3B1F10'] : ['#C89A66', '#E7C796', '#8E6439'];
  const cx = W / 2;
  let s = `<linearGradient id="pg${tone}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${base[2]}"/><stop offset="0.35" stop-color="${base[1]}"/><stop offset="0.7" stop-color="${base[0]}"/><stop offset="1" stop-color="${base[2]}"/></linearGradient>`;
  const g = `url(#pg${tone})`;
  const sw = W * 0.42;
  // shaft
  s += `<rect x="${f(cx - sw / 2)}" y="${f(H * 0.18)}" width="${f(sw)}" height="${f(H * 0.68)}" fill="${g}"/>`;
  // bands
  for (const yy of [0.3, 0.48, 0.66]) {
    const y = H * yy;
    s += `<rect x="${f(cx - sw * 0.62)}" y="${f(y)}" width="${f(sw * 1.24)}" height="${f(H * 0.05)}" rx="8" fill="${g}"/>`;
    for (let i = 0; i < 7; i++) {
      const px = cx - sw * 0.55 + (i + 0.5) * (sw * 1.1 / 7);
      s += `<path d="M ${f(px)} ${f(y + H * 0.05)} q ${f(-sw * 0.07)} ${f(H * 0.03)} 0 ${f(H * 0.05)} q ${f(sw * 0.07)} ${f(-H * 0.02)} 0 ${f(-H * 0.05)}" fill="${base[2]}" opacity="0.5"/>`;
      s += `<path d="M ${f(px)} ${f(y)} q ${f(-sw * 0.07)} ${f(-H * 0.025)} 0 ${f(-H * 0.045)} q ${f(sw * 0.07)} ${f(H * 0.02)} 0 ${f(H * 0.045)}" fill="${base[2]}" opacity="0.45"/>`;
    }
  }
  // carved panel motifs
  for (const yy of [0.39, 0.57, 0.75]) {
    const y = H * yy;
    s += `<rect x="${f(cx - sw * 0.32)}" y="${f(y - H * 0.03)}" width="${f(sw * 0.64)}" height="${f(H * 0.06)}" rx="6" fill="none" stroke="${base[2]}" stroke-width="5" opacity="0.6"/>`;
    s += `<circle cx="${f(cx)}" cy="${f(y)}" r="${f(sw * 0.16)}" fill="none" stroke="${base[2]}" stroke-width="5" opacity="0.6"/>`;
  }
  // base
  s += `<path d="M ${f(cx - sw * 0.85)} ${H} V ${f(H * 0.9)} H ${f(cx + sw * 0.85)} V ${H} Z" fill="${g}"/>`;
  s += `<path d="M ${f(cx - sw * 0.7)} ${f(H * 0.9)} Q ${f(cx)} ${f(H * 0.83)} ${f(cx + sw * 0.7)} ${f(H * 0.9)} Z" fill="${g}"/>`;
  // capital: lotus bulb + bracket (pothigai)
  s += `<path d="M ${f(cx - sw * 0.5)} ${f(H * 0.18)} Q ${f(cx - sw * 0.95)} ${f(H * 0.13)} ${f(cx - sw * 0.6)} ${f(H * 0.09)} H ${f(cx + sw * 0.6)} Q ${f(cx + sw * 0.95)} ${f(H * 0.13)} ${f(cx + sw * 0.5)} ${f(H * 0.18)} Z" fill="${g}"/>`;
  s += `<rect x="${f(cx - sw * 0.9)}" y="${f(H * 0.07)}" width="${f(sw * 1.8)}" height="${f(H * 0.025)}" fill="${base[2]}"/>`;
  for (const sd of [-1, 1]) {
    const bx = cx + sd * sw * 0.9;
    s += `<path d="M ${f(cx)} ${f(H * 0.07)} H ${f(bx + sd * W * 0.1)} Q ${f(bx + sd * W * 0.12)} ${f(H * 0.035)} ${f(bx)} ${f(H * 0.04)} H ${f(cx)} Z" fill="${g}"/>`;
    s += `<path d="M ${f(bx + sd * W * 0.08)} ${f(H * 0.07)} q ${f(sd * 8)} ${f(H * 0.02)} 0 ${f(H * 0.035)} q ${f(-sd * 10)} ${f(-H * 0.01)} 0 ${f(-H * 0.035)}" fill="${base[1]}"/>`;
  }
  s += `<rect x="0" y="0" width="${W}" height="${f(H * 0.04)}" fill="${g}"/>`;
  // ambient occlusion
  s += `<rect x="${f(cx + sw * 0.15)}" y="${f(H * 0.18)}" width="${f(sw * 0.35)}" height="${f(H * 0.68)}" fill="#3a1e0a" opacity="0.18"/>`;
  return `<g filter="url(#wcSoft)">${s}</g>`;
}

/** South Indian gopuram (temple gateway tower). */
export function gopuram(cx, baseY, w, h, { tiers = 7, seed = 4, light = '#E9C58F', mid = '#D2A26A', dark = '#9C6E40' } = {}) {
  const r = rng(seed);
  let s = '';
  const baseH = h * 0.2;
  // stone base with entrance
  s += `<rect x="${f(cx - w / 2)}" y="${f(baseY - baseH)}" width="${f(w)}" height="${f(baseH)}" fill="${mid}"/>`;
  s += `<rect x="${f(cx + w * 0.1)}" y="${f(baseY - baseH)}" width="${f(w * 0.4)}" height="${f(baseH)}" fill="${dark}" opacity="0.35"/>`;
  s += `<rect x="${f(cx - w * 0.09)}" y="${f(baseY - baseH * 0.8)}" width="${f(w * 0.18)}" height="${f(baseH * 0.8)}" fill="#5A3A22"/>`;
  s += `<rect x="${f(cx - w * 0.06)}" y="${f(baseY - baseH * 0.7)}" width="${f(w * 0.12)}" height="${f(baseH * 0.7)}" fill="#FFC86E" opacity="0.7"/>`;
  const towerH = h * 0.68;
  const tH = towerH / tiers;
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers, t1 = (i + 1) / tiers;
    const w0 = w * (0.92 - t0 * 0.5), w1 = w * (0.92 - t1 * 0.5);
    const y0 = baseY - baseH - i * tH, y1 = y0 - tH;
    s += `<path d="M ${f(cx - w0 / 2)} ${f(y0)} L ${f(cx - w1 / 2)} ${f(y1)} H ${f(cx + w1 / 2)} L ${f(cx + w0 / 2)} ${f(y0)} Z" fill="${light}"/>`;
    s += `<path d="M ${f(cx + w0 * 0.12)} ${f(y0)} L ${f(cx + w1 * 0.12)} ${f(y1)} H ${f(cx + w1 / 2)} L ${f(cx + w0 / 2)} ${f(y0)} Z" fill="${dark}" opacity="0.35"/>`;
    // cornice
    s += `<rect x="${f(cx - w0 / 2 - 4)}" y="${f(y0 - tH * 0.16)}" width="${f(w0 + 8)}" height="${f(tH * 0.16)}" fill="${mid}"/>`;
    // pavilions (shala/kuta) along cornice
    const n = Math.max(3, Math.round(w0 / (tH * 0.9)));
    for (let k = 0; k < n; k++) {
      const px = cx - w0 / 2 + (k + 0.5) * (w0 / n);
      const ph = tH * 0.34;
      s += `<path d="M ${f(px - ph * 0.45)} ${f(y0 - tH * 0.16)} v ${f(-ph * 0.6)} q ${f(ph * 0.45)} ${f(-ph * 0.7)} ${f(ph * 0.9)} 0 v ${f(ph * 0.6)} Z" fill="${mid}"/>`;
      s += `<circle cx="${f(px)}" cy="${f(y0 - tH * 0.16 - ph * 1.1)}" r="${f(ph * 0.1)}" fill="${dark}"/>`;
      // figure niche
      s += `<path d="M ${f(px - ph * 0.22)} ${f(y0 - tH * 0.22)} v ${f(-tH * 0.3)} q ${f(ph * 0.22)} ${f(-ph * 0.2)} ${f(ph * 0.44)} 0 v ${f(tH * 0.3)} Z" fill="${r() > 0.5 ? dark : '#B9895A'}" opacity="0.55"/>`;
    }
  }
  // crowning shala with kalasams
  const topY = baseY - baseH - towerH;
  const sw = w * 0.4;
  s += `<path d="M ${f(cx - sw / 2)} ${f(topY)} V ${f(topY - h * 0.05)} Q ${f(cx)} ${f(topY - h * 0.15)} ${f(cx + sw / 2)} ${f(topY - h * 0.05)} V ${f(topY)} Z" fill="${mid}"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(topY - h * 0.06)}" r="${f(sw * 0.12)}" fill="${dark}" opacity="0.5"/>`;
  for (let k = 0; k < 5; k++) {
    const kx = cx - sw * 0.4 + k * (sw * 0.2);
    const ky = topY - h * 0.05 - Math.sin((k / 4) * Math.PI) * h * 0.08;
    s += `<path d="M ${f(kx - 7)} ${f(ky)} q 7 -18 14 0 Z" fill="url(#goldMetal)"/><line x1="${f(kx)}" y1="${f(ky - 12)}" x2="${f(kx)}" y2="${f(ky - 30)}" stroke="#D4A94F" stroke-width="3"/>`;
  }
  return `<g filter="url(#wcSoft)">${s}</g>`;
}

/** Wedding mandapam with Kerala-style tiered roof. cx/baseY = centre of platform base. S = scale. */
export function mandapam(cx, baseY, S = 1, seed = 6) {
  const u = (v) => v * S;
  const r = rng(seed);
  let s = '';
  // inner glow
  s += `<circle cx="${f(cx)}" cy="${f(baseY - u(160))}" r="${f(u(330))}" fill="url(#glow)" opacity="0.9"/>`;
  // platform + steps
  s += `<path d="M ${f(cx - u(380))} ${f(baseY)} L ${f(cx - u(340))} ${f(baseY - u(40))} H ${f(cx + u(340))} L ${f(cx + u(380))} ${f(baseY)} Z" fill="#E8D2AA"/>`;
  for (let k = 0; k < 3; k++) s += `<rect x="${f(cx - u(120 - k * 15))}" y="${f(baseY + k * u(12))}" width="${f(u(240 - k * 30) + k * u(60))}" height="${f(u(12))}" fill="${k % 2 ? '#E2C795' : '#F0DDB8'}" transform="translate(${f(-k * u(15))} 0)"/>`;
  // back wall glow + seat
  s += `<rect x="${f(cx - u(260))}" y="${f(baseY - u(330))}" width="${f(u(520))}" height="${f(u(290))}" fill="#F7D79A" opacity="0.65"/>`;
  s += `<rect x="${f(cx - u(90))}" y="${f(baseY - u(115))}" width="${f(u(180))}" height="${f(u(75))}" rx="${f(u(10))}" fill="#8E1F2E"/>`;
  s += `<rect x="${f(cx - u(90))}" y="${f(baseY - u(115))}" width="${f(u(180))}" height="${f(u(14))}" fill="#D9B45C"/>`;
  // pillars
  for (const px of [-300, -150, 150, 300]) {
    const x = cx + u(px), front = Math.abs(px) === 300;
    const pw = front ? u(30) : u(22);
    const top = baseY - u(340);
    s += `<rect x="${f(x - pw / 2)}" y="${f(top)}" width="${f(pw)}" height="${f(u(300))}" fill="${front ? '#7A4A26' : '#8F5D33'}"/>`;
    s += `<rect x="${f(x - pw / 2)}" y="${f(top)}" width="${f(pw * 0.35)}" height="${f(u(300))}" fill="#C08552" opacity="0.6"/>`;
    for (const by of [0.15, 0.5, 0.85]) s += `<rect x="${f(x - pw * 0.75)}" y="${f(top + u(300) * by)}" width="${f(pw * 1.5)}" height="${f(u(12))}" rx="4" fill="url(#goldMetal)"/>`;
    s += `<rect x="${f(x - pw)}" y="${f(baseY - u(48))}" width="${f(pw * 2)}" height="${f(u(14))}" fill="#6B3F22"/>`;
    // banana stems tied to front pillars
    if (front) s += `<path d="M ${f(x + (px < 0 ? -pw : pw))} ${f(baseY - u(40))} q ${f((px < 0 ? -1 : 1) * u(60))} ${f(-u(160))} ${f((px < 0 ? -1 : 1) * u(30))} ${f(-u(300))}" stroke="#6E9A45" stroke-width="${f(u(16))}" fill="none"/>`;
  }
  // roof: lower tier
  const ry = baseY - u(340);
  s += `<path d="M ${f(cx - u(430))} ${f(ry + u(10))} L ${f(cx - u(290))} ${f(ry - u(120))} H ${f(cx + u(290))} L ${f(cx + u(430))} ${f(ry + u(10))} Z" fill="#9A3D22"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M ${f(cx - u(420) + k * u(8))} ${f(ry + u(5) - k * u(14))} H ${f(cx + u(420) - k * u(8))}" stroke="#6E2814" stroke-width="${f(u(2.5))}" opacity="0.55"/>`;
  s += `<rect x="${f(cx - u(440))}" y="${f(ry + u(6))}" width="${f(u(880))}" height="${f(u(14))}" fill="#5A2412"/>`;
  // upper tier with gable
  s += `<path d="M ${f(cx - u(300))} ${f(ry - u(110))} L ${f(cx - u(150))} ${f(ry - u(250))} H ${f(cx + u(150))} L ${f(cx + u(300))} ${f(ry - u(110))} Z" fill="#B04A28"/>`;
  for (let k = 0; k < 8; k++) s += `<path d="M ${f(cx - u(290) + k * u(17))} ${f(ry - u(118) - k * u(17))} H ${f(cx + u(290) - k * u(17))}" stroke="#6E2814" stroke-width="${f(u(2.5))}" opacity="0.5"/>`;
  s += `<path d="M ${f(cx - u(140))} ${f(ry - u(110))} L ${f(cx)} ${f(ry - u(300))} L ${f(cx + u(140))} ${f(ry - u(110))} Z" fill="#7A4A26"/>`;
  for (let k = 1; k < 7; k++) s += `<line x1="${f(cx - u(140) + k * u(40))}" y1="${f(ry - u(110))}" x2="${f(cx)}" y2="${f(ry - u(300))}" stroke="#D2A061" stroke-width="${f(u(3))}" opacity="0.7"/>`;
  s += `<path d="M ${f(cx - u(150))} ${f(ry - u(104))} L ${f(cx)} ${f(ry - u(310))} L ${f(cx + u(150))} ${f(ry - u(104))}" stroke="url(#goldMetal)" stroke-width="${f(u(10))}" fill="none"/>`;
  s += `<path d="M ${f(cx - u(12))} ${f(ry - u(300))} q ${f(u(12))} ${f(-u(50))} ${f(u(24))} 0 Z" fill="url(#goldMetal)"/>`;
  s += `<line x1="${f(cx)}" y1="${f(ry - u(340))}" x2="${f(cx)}" y2="${f(ry - u(380))}" stroke="#D4A94F" stroke-width="${f(u(5))}"/>`;
  // jasmine strands hanging from eaves + marigold swags
  for (let x = cx - u(420); x <= cx + u(420); x += u(14)) {
    const len = u(70 + r() * 50);
    s += `<line x1="${f(x)}" y1="${f(ry + u(20))}" x2="${f(x)}" y2="${f(ry + u(20) + len)}" stroke="#FFFBEF" stroke-width="${f(u(5))}" stroke-dasharray="${f(u(4))} ${f(u(3))}" stroke-linecap="round"/>`;
  }
  for (const [a, b] of [[-300, -150], [-150, 150], [150, 300]]) {
    const x0 = cx + u(a), x1 = cx + u(b), mx = (x0 + x1) / 2;
    s += `<path d="M ${f(x0)} ${f(ry + u(30))} Q ${f(mx)} ${f(ry + u(150))} ${f(x1)} ${f(ry + u(30))}" stroke="#EE9A1E" stroke-width="${f(u(14))}" stroke-dasharray="${f(u(2))} ${f(u(8))}" stroke-linecap="round" fill="none"/>`;
  }
  // flames on platform corners
  for (const px of [-220, 220]) s += flame(cx + u(px), baseY - u(52), S * 1.2);
  return `<g filter="url(#wcSoft)">${s}</g>`;
}

export { dome };
