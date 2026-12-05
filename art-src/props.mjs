// Foreground props rendered as transparent sprites.
import { C, f, rng, flame } from './lib.mjs';

/** Hanging brass lamp (thooku vilakku) with chain. Canvas 300 x 900. */
export function hangingLamp(W = 300, H = 900) {
  const cx = W / 2;
  let s = '';
  for (let y = 0; y < H * 0.58; y += 26) {
    s += `<ellipse cx="${cx}" cy="${y + 12}" rx="7" ry="12" fill="none" stroke="url(#goldV)" stroke-width="4"/>`;
  }
  const by = H * 0.62;
  // tiers
  s += `<path d="M ${cx - 26} ${by} Q ${cx} ${by - 40} ${cx + 26} ${by} Z" fill="url(#goldMetal)"/>`;
  s += `<ellipse cx="${cx}" cy="${by + 6}" rx="40" ry="10" fill="url(#goldMetal)"/>`;
  s += `<path d="M ${cx - 8} ${by + 10} L ${cx - 12} ${by + 90} L ${cx + 12} ${by + 90} L ${cx + 8} ${by + 10} Z" fill="url(#goldV)"/>`;
  for (const k of [30, 55, 75]) s += `<ellipse cx="${cx}" cy="${by + k}" rx="16" ry="6" fill="url(#goldMetal)"/>`;
  // bowl
  const bw = 120, bwy = by + 120;
  s += `<path d="M ${cx - bw} ${bwy} Q ${cx} ${bwy + 110} ${cx + bw} ${bwy} Z" fill="url(#goldMetal)"/>`;
  s += `<ellipse cx="${cx}" cy="${bwy}" rx="${bw}" ry="16" fill="#E8C46F"/><ellipse cx="${cx}" cy="${bwy}" rx="${bw - 8}" ry="11" fill="#8C6A26"/>`;
  s += `<path d="M ${cx - 10} ${bwy + 52} Q ${cx} ${bwy + 90} ${cx + 10} ${bwy + 52} Z" fill="url(#goldV)"/>`;
  s += `<circle cx="${cx}" cy="${bwy + 92}" r="8" fill="url(#goldMetal)"/>`;
  // wicks
  for (const dx of [-bw + 10, -bw / 2, 0, bw / 2, bw - 10]) s += flame(cx + dx, bwy - 6, 1.05);
  return s;
}

/** Brass temple bell. Canvas 200 x 600. */
export function bell(W = 200, H = 600) {
  const cx = W / 2;
  let s = '';
  for (let y = 0; y < H * 0.55; y += 22) s += `<ellipse cx="${cx}" cy="${y + 10}" rx="6" ry="10" fill="none" stroke="url(#goldV)" stroke-width="3.5"/>`;
  const y0 = H * 0.58;
  s += `<circle cx="${cx}" cy="${y0}" r="14" fill="url(#goldMetal)"/>`;
  s += `<path d="M ${cx - 20} ${y0 + 10} C ${cx - 30} ${y0 + 70} ${cx - 60} ${y0 + 140} ${cx - 72} ${y0 + 170} L ${cx + 72} ${y0 + 170} C ${cx + 60} ${y0 + 140} ${cx + 30} ${y0 + 70} ${cx + 20} ${y0 + 10} Z" fill="url(#goldMetal)"/>`;
  s += `<path d="M ${cx - 74} ${y0 + 166} h 148 v 12 h -148 Z" fill="#B8913F"/>`;
  s += `<path d="M ${cx - 46} ${y0 + 120} h 92" stroke="#8C6A26" stroke-width="3"/><path d="M ${cx - 36} ${y0 + 90} h 72" stroke="#F6DE98" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${y0 + 192}" r="12" fill="url(#goldMetal)"/>`;
  return s;
}

/** Standing brass lamp (kuthuvilakku). Canvas 260 x 760. */
export function standingLamp(W = 260, H = 760) {
  const cx = W / 2, by = H - 10;
  let s = `<ellipse cx="${cx}" cy="${by - 4}" rx="110" ry="16" fill="#3a2410" opacity="0.35"/>`;
  s += `<path d="M ${cx - 105} ${by - 8} Q ${cx} ${by - 120} ${cx + 105} ${by - 8} Z" fill="url(#goldMetal)"/>`;
  s += `<ellipse cx="${cx}" cy="${by - 8}" rx="105" ry="14" fill="#9C7428"/>`;
  s += `<rect x="${cx - 9}" y="${by - 560}" width="18" height="500" fill="url(#goldV)"/>`;
  for (const k of [110, 200, 300, 400, 480]) s += `<ellipse cx="${cx}" cy="${by - k}" rx="${k === 300 ? 34 : 22}" ry="9" fill="url(#goldMetal)"/>`;
  const ty = by - 560;
  s += `<path d="M ${cx - 95} ${ty} Q ${cx} ${ty + 70} ${cx + 95} ${ty} Z" fill="url(#goldMetal)"/>`;
  s += `<ellipse cx="${cx}" cy="${ty}" rx="95" ry="13" fill="#E8C46F"/>`;
  // finial (stylised peacock silhouette)
  s += `<rect x="${cx - 5}" y="${ty - 110}" width="10" height="110" fill="url(#goldV)"/>`;
  s += `<path d="M ${cx} ${ty - 170} C ${cx + 30} ${ty - 150} ${cx + 24} ${ty - 120} ${cx} ${ty - 105} C ${cx - 24} ${ty - 120} ${cx - 30} ${ty - 150} ${cx} ${ty - 170} Z" fill="url(#goldMetal)"/>`;
  for (const dx of [-80, -40, 40, 80]) s += flame(cx + dx, ty - 4, 1.15);
  return s;
}

/** Vertical jasmine strand with marigold + rose accents. Canvas 120 x H. */
export function jasmineStrand(W = 120, H = 1400, seed = 4) {
  const r = rng(seed);
  const cx = W / 2;
  let s = `<line x1="${cx}" y1="0" x2="${cx}" y2="${H}" stroke="#6F7F4A" stroke-width="2"/>`;
  for (let y = 4; y < H - 10; y += 11) {
    const off = Math.sin(y / 18) * 6;
    if (y % 220 < 40) {
      // marigold knot
      s += `<circle cx="${f(cx + off)}" cy="${y}" r="${f(18 + r() * 4)}" fill="#E88A1A"/><circle cx="${f(cx + off)}" cy="${y}" r="11" fill="#F5B031"/><circle cx="${f(cx + off - 4)}" cy="${y - 4}" r="5" fill="#FFD25E"/>`;
      continue;
    }
    if (y % 220 < 54) {
      s += `<circle cx="${f(cx + off)}" cy="${y}" r="12" fill="#B3243C"/><circle cx="${f(cx + off)}" cy="${y}" r="6" fill="#D8435D"/>`;
      continue;
    }
    for (const sd of [-1, 1]) {
      const bx = cx + off + sd * (6 + r() * 6);
      s += `<ellipse cx="${f(bx)}" cy="${f(y + r() * 4)}" rx="${f(5 + r() * 2)}" ry="${f(8 + r() * 3)}" fill="${r() > 0.2 ? '#FBF8EE' : '#EFE8D2'}" stroke="#D9D2B8" stroke-width="0.8" transform="rotate(${f(sd * 30 + (r() - 0.5) * 20)} ${f(bx)} ${f(y)})"/>`;
    }
  }
  return s;
}

/** Thoranam: swag garland of mango leaves + marigolds across top. Canvas 2400 x 360. */
export function toran(W = 2400, H = 360, seed = 7) {
  const r = rng(seed);
  let s = `<rect x="0" y="0" width="${W}" height="18" fill="#7a4a20"/>`;
  // mango leaves
  const n = Math.round(W / 46);
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * (W / n);
    const len = 120 + r() * 30;
    const g = ['#3E6B2F', '#4E7D37', '#2F5626'][i % 3];
    s += `<path d="M ${f(x)} 14 C ${f(x - 22)} ${f(len * 0.4)} ${f(x - 10)} ${f(len * 0.85)} ${f(x)} ${f(len)} C ${f(x + 10)} ${f(len * 0.85)} ${f(x + 22)} ${f(len * 0.4)} ${f(x)} 14 Z" fill="${g}"/>`;
    s += `<line x1="${f(x)}" y1="14" x2="${f(x)}" y2="${f(len - 6)}" stroke="#9DBB6C" stroke-width="1.6" opacity="0.7"/>`;
  }
  // marigold swags
  const swags = Math.round(W / 400);
  for (let k = 0; k < swags; k++) {
    const x0 = k * (W / swags), x1 = (k + 1) * (W / swags), mx = (x0 + x1) / 2;
    for (let t = 0; t <= 1; t += 0.018) {
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
      const y = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * (H - 40) + t * t * 26;
      const col = t > 0.47 && t < 0.53 ? '#B3243C' : r() > 0.5 ? '#E88A1A' : '#F2A91F';
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(14 + r() * 4)}" fill="${col}"/><circle cx="${f(x - 3)}" cy="${f(y - 3)}" r="5" fill="#FFD25E" opacity="0.8"/>`;
    }
  }
  return s;
}

/** Banana leaf. Canvas 900 x 1400; stem at bottom-left, leaf arching up-right. */
export function bananaLeaf(W = 900, H = 1400, seed = 2) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    pts.push([80 + t * 620 + Math.sin(t * 2.6) * 120, H - 40 - t * (H - 140)]);
  }
  const norm = (i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(40, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    return [-dy / l, dx / l];
  };
  const widthAt = (t) => 300 * Math.pow(Math.sin(Math.min(1, t * 1.02) * Math.PI), 0.45) * (t < 0.06 ? t / 0.06 : 1);
  let left = '', right = '', tears = '';
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, [nx, ny] = norm(i), w = widthAt(t);
    left += `${i ? 'L' : 'M'} ${f(pts[i][0] + nx * w)} ${f(pts[i][1] + ny * w)} `;
    right = `L ${f(pts[i][0] - nx * w * 0.85)} ${f(pts[i][1] - ny * w * 0.85)} ` + right;
  }
  let s = `<linearGradient id="bl${seed}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#3D6B2C"/><stop offset="0.5" stop-color="#6E9A45"/><stop offset="1" stop-color="#8DB35A"/></linearGradient>`;
  s += `<g filter="url(#wcSoft)" mask="url(#bm${seed})"><path d="${left}${right}Z" fill="url(#bl${seed})"/>`;
  // veins and tears
  for (let i = 2; i < 40; i += 1) {
    const [nx, ny] = norm(i), w = widthAt(i / 40);
    const [px, py] = pts[i];
    s += `<line x1="${f(px)}" y1="${f(py)}" x2="${f(px + nx * w * 0.98 - ny * 30)}" y2="${f(py + ny * w * 0.98 + nx * 30)}" stroke="#2F5223" stroke-width="1.4" opacity="0.35"/>`;
    s += `<line x1="${f(px)}" y1="${f(py)}" x2="${f(px - nx * w * 0.83 - ny * 30)}" y2="${f(py - ny * w * 0.83 + nx * 30)}" stroke="#A9C97A" stroke-width="1.2" opacity="0.35"/>`;
    if (r() < 0.28) {
      tears += `<line x1="${f(px + nx * w * 0.45)}" y1="${f(py + ny * w * 0.45)}" x2="${f(px + nx * w * 1.05 - ny * 30)}" y2="${f(py + ny * w * 1.05 + nx * 30)}" stroke="#000" stroke-width="5"/>`;
    }
  }
  s += `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'} ${f(p[0])} ${f(p[1])}`).join(' ')}" stroke="#C9DB8F" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M 60 ${H} L ${f(pts[0][0])} ${f(pts[0][1])}" stroke="#5D7F3A" stroke-width="22" stroke-linecap="round"/></g>`;
  return `<mask id="bm${seed}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${tears}</mask>` + s;
}

/** Lotus flower with pads. Canvas 700 x 520. */
export function lotus(W = 700, H = 520, open = 1) {
  const cx = W / 2, by = H * 0.78;
  let s = `<radialGradient id="lp" cx="0.5" cy="1" r="1"><stop offset="0" stop-color="#FCE3E8"/><stop offset="0.55" stop-color="#EFA2B4"/><stop offset="1" stop-color="#C9577A"/></radialGradient>`;
  s += `<g filter="url(#wcSoft)"><ellipse cx="${cx}" cy="${by + 40}" rx="300" ry="54" fill="#4E7A3E"/><ellipse cx="${cx - 20}" cy="${by + 34}" rx="250" ry="38" fill="#6C9650"/>`;
  s += `<path d="M ${cx} ${by + 40} L ${cx + 240} ${by + 20}" stroke="#3E6331" stroke-width="3"/>`;
  const petal = (ang, len, wid) => `<path d="M ${cx} ${by} C ${f(cx - wid)} ${f(by - len * 0.45)} ${f(cx - wid * 0.4)} ${f(by - len * 0.92)} ${cx} ${f(by - len)} C ${f(cx + wid * 0.4)} ${f(by - len * 0.92)} ${f(cx + wid)} ${f(by - len * 0.45)} ${cx} ${by} Z" fill="url(#lp)" stroke="#B4486B" stroke-width="1.2" stroke-opacity="0.5" transform="rotate(${ang} ${cx} ${by})"/>`;
  for (const a of [-78, 78, -62, 62]) s += petal(a * open, 150, 60);
  for (const a of [-44, 44, -24, 24]) s += petal(a * open, 210, 70);
  s += petal(0, 240, 74);
  s += `<ellipse cx="${cx}" cy="${by - 30}" rx="28" ry="14" fill="#F2C443" opacity="0.9"/></g>`;
  return s;
}

/** Ivory silk curtain drape, tied back. Canvas 700 x 1600. side = 'left'|'right' */
export function curtain(W = 700, H = 1600, side = 'left') {
  let s = `<linearGradient id="cu" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#F6EBD3"/><stop offset="0.2" stop-color="#E5D2AE"/><stop offset="0.35" stop-color="#FFF7E6"/>
    <stop offset="0.55" stop-color="#E2CDA5"/><stop offset="0.7" stop-color="#FBF1DC"/><stop offset="0.9" stop-color="#D8C092"/><stop offset="1" stop-color="#F3E5C6"/></linearGradient>`;
  const tie = H * 0.58;
  s += `<path d="M 0 0 L ${W * 0.95} 0 C ${W * 0.7} ${H * 0.25} ${W * 0.28} ${tie - 80} ${W * 0.24} ${tie} C ${W * 0.3} ${tie + 120} ${W * 0.55} ${H * 0.85} ${W * 0.62} ${H} L 0 ${H} Z" fill="url(#cu)"/>`;
  s += `<path d="M ${W * 0.95} 0 C ${W * 0.7} ${H * 0.25} ${W * 0.28} ${tie - 80} ${W * 0.24} ${tie} C ${W * 0.3} ${tie + 120} ${W * 0.55} ${H * 0.85} ${W * 0.62} ${H}" fill="none" stroke="#C9A24A" stroke-width="14"/>`;
  s += `<path d="M ${W * 0.1} ${tie - 30} Q ${W * 0.3} ${tie + 20} ${W * 0.34} ${tie - 20}" stroke="#C9A24A" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  s += `<circle cx="${W * 0.34}" cy="${tie - 16}" r="22" fill="url(#goldMetal)"/>`;
  s += `<path d="M ${W * 0.34} ${tie} l -12 90 M ${W * 0.34} ${tie} l 12 92" stroke="#C9A24A" stroke-width="6"/>`;
  return side === 'right' ? `<g transform="translate(${W} 0) scale(-1 1)">${s}</g>` : s;
}

export { C };
