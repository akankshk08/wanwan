// Shared helpers for the procedural illustration sources.
// Every asset is an SVG string; scripts/build-art.mjs rasterises them to WebP.

export const C = {
  gold: '#C9A24A',
  goldLight: '#F1D58A',
  goldDeep: '#8C6A26',
  ivory: '#F7EDD8',
  ivoryDeep: '#E9D6AE',
  maroon: '#7A1626',
  maroonDeep: '#4C0C17',
  green: '#3E5C3A',
  greenDeep: '#22381F',
  sage: '#7E9466',
  pink: '#E3A2AC',
  pinkDeep: '#C45D74',
  sky1: '#FBE6C2',
  sky2: '#F6C68A',
  sky3: '#EE9F6B',
  stone: '#D9B58A',
  stoneDeep: '#A57A4D',
  wood: '#6B3F22',
  woodDeep: '#3B1F10',
};

export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const f = (n) => Math.round(n * 10) / 10;

/** Common filters: watercolour edge wobble, soft blurs, paper grain. */
export function defs(extra = '') {
  return `<defs>
  <filter id="wc" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="3" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="wcSoft" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="blur6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur18" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  <filter id="blur40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.10 0"/>
  </filter>
  <filter id="bloom" x="-30%" y="-30%" width="160%" height="160%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="21" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="30" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="3"/>
  </filter>
  <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FCE9A8"/><stop offset="0.35" stop-color="#D8AF55"/>
    <stop offset="0.6" stop-color="#9C7428"/><stop offset="0.8" stop-color="#E6C36F"/>
    <stop offset="1" stop-color="#7C5A1E"/>
  </linearGradient>
  <linearGradient id="goldV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#F8E2A0"/><stop offset="0.5" stop-color="#C69A45"/><stop offset="1" stop-color="#7A581E"/>
  </linearGradient>
  <radialGradient id="flame" cx="0.5" cy="0.7" r="0.6">
    <stop offset="0" stop-color="#FFFBEA"/><stop offset="0.4" stop-color="#FFD36B"/><stop offset="1" stop-color="#F08A24" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#FFE7A8" stop-opacity="0.95"/><stop offset="0.45" stop-color="#FFC768" stop-opacity="0.35"/><stop offset="1" stop-color="#FFB050" stop-opacity="0"/>
  </radialGradient>
  ${extra}
</defs>`;
}

export function svg(W, H, body, extraDefs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(extraDefs)}${body}</svg>`;
}

export function grainOverlay(W, H, opacity = 1) {
  return `<rect width="${W}" height="${H}" filter="url(#grain)" opacity="${opacity}" style="mix-blend-mode:multiply"/>`;
}

export function vignette(W, H, id = 'vig', strength = 0.45, color = '#3a1a08') {
  return `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="${color}" stop-opacity="0"/><stop offset="1" stop-color="${color}" stop-opacity="${strength}"/></radialGradient>
  <rect width="${W}" height="${H}" fill="url(#${id})"/>`;
}

/** Golden-hour sky with sun glow and soft watercolour clouds. */
export function sky(W, H, { id = 'sky', top = '#F3C98F', mid = '#F9DDB0', low = '#FBEBD0', sunX = 0.5, sunY = 0.55, seed = 4, clouds = 7 } = {}) {
  const r = rng(seed);
  let cl = '';
  for (let i = 0; i < clouds; i++) {
    const cx = r() * W, cy = H * (0.08 + r() * 0.3), rx = W * (0.08 + r() * 0.16), ry = rx * (0.18 + r() * 0.12);
    cl += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${r() > 0.5 ? '#FFF3DE' : '#F7C9A6'}" opacity="${f(0.35 + r() * 0.35)}"/>`;
  }
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${low}"/></linearGradient>
  <rect width="${W}" height="${H}" fill="url(#${id})"/>
  <g filter="url(#blur18)">${cl}</g>
  <circle cx="${f(W * sunX)}" cy="${f(H * sunY)}" r="${f(Math.min(W, H) * 0.42)}" fill="url(#glow)"/>
  <circle cx="${f(W * sunX)}" cy="${f(H * sunY)}" r="${f(Math.min(W, H) * 0.05)}" fill="#FFF6DA" opacity="0.9" filter="url(#blur6)"/>`;
}

/** Onion dome with finial. (x, y) = centre of base. */
export function dome(x, y, w, h, fill = '#F2DDB4', shade = '#C99C62') {
  const p = `M ${f(x - w / 2)} ${f(y)} C ${f(x - w * 0.78)} ${f(y - h * 0.35)} ${f(x - w * 0.42)} ${f(y - h * 0.78)} ${f(x)} ${f(y - h)} C ${f(x + w * 0.42)} ${f(y - h * 0.78)} ${f(x + w * 0.78)} ${f(y - h * 0.35)} ${f(x + w / 2)} ${f(y)} Z`;
  const s = `M ${f(x + w * 0.05)} ${f(y)} C ${f(x + w * 0.5)} ${f(y - h * 0.3)} ${f(x + w * 0.3)} ${f(y - h * 0.75)} ${f(x)} ${f(y - h)} C ${f(x + w * 0.42)} ${f(y - h * 0.78)} ${f(x + w * 0.78)} ${f(y - h * 0.35)} ${f(x + w / 2)} ${f(y)} Z`;
  return `<path d="${p}" fill="${fill}"/><path d="${s}" fill="${shade}" opacity="0.45"/>
  <line x1="${f(x)}" y1="${f(y - h)}" x2="${f(x)}" y2="${f(y - h - h * 0.28)}" stroke="#B88A3A" stroke-width="${f(Math.max(1.5, w * 0.03))}"/>
  <circle cx="${f(x)}" cy="${f(y - h - h * 0.12)}" r="${f(Math.max(2, w * 0.045))}" fill="#D4A94F"/>
  <rect x="${f(x - w * 0.55)}" y="${f(y - 2)}" width="${f(w * 1.1)}" height="${f(Math.max(3, h * 0.07))}" fill="${shade}"/>`;
}

/** Row of arched windows; lit = warm interior glow. */
export function archRow(x, y, w, h, n, { lit = 0.6, fill = '#E7CB9C', frame = '#B98E58', seed = 2 } = {}) {
  const r = rng(seed);
  const gap = w / n;
  const ww = gap * 0.56;
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = x + gap * (i + 0.5);
    const glow = r() < lit;
    const col = glow ? '#FFD47A' : '#7A5638';
    s += `<path d="M ${f(cx - ww / 2)} ${f(y + h)} V ${f(y + ww / 2)} A ${f(ww / 2)} ${f(ww / 2)} 0 0 1 ${f(cx + ww / 2)} ${f(y + ww / 2)} V ${f(y + h)} Z" fill="${col}" stroke="${frame}" stroke-width="${f(Math.max(1, ww * 0.12))}"/>`;
    if (glow) s += `<circle cx="${f(cx)}" cy="${f(y + h * 0.6)}" r="${f(ww * 1.3)}" fill="url(#glow)" opacity="0.5"/>`;
  }
  return `<rect x="${f(x)}" y="${f(y - h * 0.08)}" width="${f(w)}" height="${f(h * 1.16)}" fill="${fill}"/>${s}`;
}

/** Indo-Saracenic palace inspired by South Indian royal architecture. */
export function palace(cx, baseY, S = 1, { seed = 5, lit = 0.6, haze = 0 } = {}) {
  const u = (v) => v * S;
  const wall = '#F0D9AE', shade = '#C9A06A', trim = '#A8774A';
  const domeFill = '#EDC3A4', domeShade = '#B9785E';
  let s = '';
  // side wings
  for (const side of [-1, 1]) {
    const wx = cx + side * u(330);
    s += `<rect x="${f(wx - u(170))}" y="${f(baseY - u(150))}" width="${f(u(340))}" height="${f(u(150))}" fill="${wall}"/>`;
    s += archRow(wx - u(160), baseY - u(130), u(320), u(50), 7, { lit, seed: seed + side + 3, fill: wall });
    s += archRow(wx - u(160), baseY - u(66), u(320), u(56), 7, { lit, seed: seed + side + 9, fill: wall });
    s += `<rect x="${f(wx - u(175))}" y="${f(baseY - u(158))}" width="${f(u(350))}" height="${f(u(10))}" fill="${trim}"/>`;
    // corner towers
    const tx = cx + side * u(510);
    s += `<rect x="${f(tx - u(34))}" y="${f(baseY - u(230))}" width="${f(u(68))}" height="${f(u(230))}" fill="${wall}"/>`;
    s += `<rect x="${f(tx + (side > 0 ? 0 : -u(34)))}" y="${f(baseY - u(230))}" width="${f(u(34))}" height="${f(u(230))}" fill="${shade}" opacity="0.35"/>`;
    s += archRow(tx - u(30), baseY - u(205), u(60), u(40), 1, { lit, seed: seed + 30 + side, fill: wall });
    s += dome(tx, baseY - u(230), u(80), u(80), domeFill, domeShade);
    // chhatris on wings
    for (const k of [-1, 1]) {
      const kx = wx + k * u(95);
      s += `<rect x="${f(kx - u(22))}" y="${f(baseY - u(195))}" width="${f(u(44))}" height="${f(u(37))}" fill="${wall}" stroke="${trim}" stroke-width="${f(u(2))}"/>`;
      s += dome(kx, baseY - u(195), u(46), u(40), wall, shade);
    }
  }
  // central block
  s += `<rect x="${f(cx - u(165))}" y="${f(baseY - u(260))}" width="${f(u(330))}" height="${f(u(260))}" fill="${wall}"/>`;
  s += `<rect x="${f(cx + u(40))}" y="${f(baseY - u(260))}" width="${f(u(125))}" height="${f(u(260))}" fill="${shade}" opacity="0.25"/>`;
  s += archRow(cx - u(150), baseY - u(240), u(300), u(48), 5, { lit, seed: seed + 50, fill: wall });
  s += archRow(cx - u(150), baseY - u(170), u(300), u(58), 5, { lit, seed: seed + 51, fill: wall });
  // grand entrance arch
  s += `<path d="M ${f(cx - u(55))} ${f(baseY)} V ${f(baseY - u(70))} A ${f(u(55))} ${f(u(55))} 0 0 1 ${f(cx + u(55))} ${f(baseY - u(70))} V ${f(baseY)} Z" fill="#FFCF78" stroke="${trim}" stroke-width="${f(u(5))}"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(baseY - u(60))}" r="${f(u(110))}" fill="url(#glow)" opacity="0.6"/>`;
  s += `<rect x="${f(cx - u(175))}" y="${f(baseY - u(272))}" width="${f(u(350))}" height="${f(u(14))}" fill="${trim}"/>`;
  // central drum + great dome + side minarets
  s += `<rect x="${f(cx - u(85))}" y="${f(baseY - u(320))}" width="${f(u(170))}" height="${f(u(50))}" fill="${wall}"/>`;
  s += archRow(cx - u(80), baseY - u(314), u(160), u(36), 4, { lit, seed: seed + 60, fill: wall });
  s += dome(cx, baseY - u(320), u(190), u(170), domeFill, domeShade);
  for (const side of [-1, 1]) {
    const mx = cx + side * u(150);
    s += `<rect x="${f(mx - u(20))}" y="${f(baseY - u(340))}" width="${f(u(40))}" height="${f(u(70))}" fill="${wall}"/>`;
    s += dome(mx, baseY - u(340), u(52), u(56), domeFill, domeShade);
  }
  // plinth
  s += `<rect x="${f(cx - u(560))}" y="${f(baseY - u(6))}" width="${f(u(1120))}" height="${f(u(14))}" fill="${trim}"/>`;
  const hz = haze ? `<rect x="${f(cx - u(600))}" y="${f(baseY - u(520))}" width="${f(u(1200))}" height="${f(u(540))}" fill="#FBE3C2" opacity="${haze}"/>` : '';
  return `<g filter="url(#wcSoft)">${s}</g>${hz}`;
}

/** Palm tree (coconut) with arching fronds and drooping leaflets. */
export function palm(x, baseY, h, lean, color = '#3C5233', r = rng(1)) {
  const topX = x + lean * h, topY = baseY - h;
  const ctrlX = x + lean * h * 0.2;
  const tw = Math.max(3, h * 0.022);
  let s = `<path d="M ${f(x - tw)} ${f(baseY)} Q ${f(ctrlX - tw * 0.6)} ${f(baseY - h * 0.5)} ${f(topX - tw * 0.5)} ${f(topY)} L ${f(topX + tw * 0.5)} ${f(topY)} Q ${f(ctrlX + tw * 0.6)} ${f(baseY - h * 0.5)} ${f(x + tw)} ${f(baseY)} Z" fill="${color}" opacity="0.95"/>`;
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * Math.PI * 1.7 + (r() - 0.5) * 0.25;
    const len = h * (0.26 + r() * 0.1);
    const dx = Math.cos(a), up = Math.sin(a);
    const ex = topX + dx * len, ey = topY + up * len * 0.35 + len * 0.42;
    const mx = topX + dx * len * 0.55, my = topY + up * len * 0.6 - len * 0.05;
    let d = `M ${f(topX)} ${f(topY)} Q ${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
    s += `<path d="${d}" stroke="${color}" stroke-width="${f(tw * 0.55)}" fill="none" stroke-linecap="round"/>`;
    for (let k = 1; k < 14; k++) {
      const t = k / 14;
      const px = (1 - t) * (1 - t) * topX + 2 * (1 - t) * t * mx + t * t * ex;
      const py = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * my + t * t * ey;
      const tx = 2 * (1 - t) * (mx - topX) + 2 * t * (ex - mx), ty = 2 * (1 - t) * (my - topY) + 2 * t * (ey - my);
      const ta = Math.atan2(ty, tx);
      const ll = len * 0.17 * Math.sin(Math.PI * (0.15 + t * 0.85)) + len * 0.02;
      for (const sd of [-1, 1]) {
        const la = ta + sd * 0.75;
        const lx = px + Math.cos(la) * ll, ly = py + Math.sin(la) * ll + ll * 0.55;
        s += `<path d="M ${f(px)} ${f(py)} Q ${f((px + lx) / 2)} ${f((py + ly) / 2 - ll * 0.15)} ${f(lx)} ${f(ly)}" stroke="${color}" stroke-width="${f(tw * 0.32)}" fill="none" stroke-linecap="round"/>`;
      }
    }
  }
  s += `<circle cx="${f(topX)}" cy="${f(topY + tw)}" r="${f(tw * 1.4)}" fill="${color}"/>`;
  return s;
}

/** Clump of foliage made of overlapping watercolour blobs. */
export function foliage(x, y, w, h, palette = ['#4F6B3F', '#647F4C', '#3A5232', '#7C935C'], seed = 9, count = 26) {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const cx = x + (r() - 0.5) * w, cy = y - r() * h * (1 - Math.abs(cx - x) / w);
    const rad = (0.08 + r() * 0.12) * w;
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rad)}" fill="${palette[Math.floor(r() * palette.length)]}" opacity="${f(0.75 + r() * 0.25)}"/>`;
  }
  return `<g filter="url(#wc)">${s}</g>`;
}

/** Clusters of bougainvillea-like blossoms with small leaves. */
export function blossoms(x, y, w, h, seed = 3, count = 60, cols = ['#E58FA6', '#D9667F', '#F3B6C3', '#C64B6A', '#FBD9DF']) {
  const r = rng(seed);
  let leaves = '', flowers = '';
  for (let i = 0; i < count; i++) {
    const cx = x + (r() - 0.5) * w, cy = y + (r() - 0.5) * h;
    const rad = 7 + r() * 13;
    const col = cols[Math.floor(r() * cols.length)];
    if (r() < 0.35) {
      const a = r() * 360;
      leaves += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rad * 0.7)}" ry="${f(rad * 1.6)}" fill="${r() > 0.5 ? '#5E7D45' : '#7C9A57'}" transform="rotate(${f(a)} ${f(cx)} ${f(cy)})" opacity="0.9"/>`;
    }
    const rot = r() * 120;
    for (let k = 0; k < 3; k++) {
      flowers += `<ellipse cx="${f(cx)}" cy="${f(cy - rad * 0.55)}" rx="${f(rad * 0.62)}" ry="${f(rad * 0.62)}" fill="${col}" opacity="0.92" transform="rotate(${f(rot + k * 120)} ${f(cx)} ${f(cy)})"/>`;
    }
    flowers += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rad * 0.16)}" fill="#FFF2D6"/>`;
  }
  return `<g filter="url(#wcSoft)">${leaves}${flowers}</g>`;
}

/** Flame with glow. */
export function flame(x, y, s = 1, glow = true) {
  const p = `M ${f(x)} ${f(y - 22 * s)} C ${f(x + 8 * s)} ${f(y - 10 * s)} ${f(x + 7 * s)} ${f(y)} ${f(x)} ${f(y + 2 * s)} C ${f(x - 7 * s)} ${f(y)} ${f(x - 8 * s)} ${f(y - 10 * s)} ${f(x)} ${f(y - 22 * s)} Z`;
  return `${glow ? `<circle cx="${f(x)}" cy="${f(y - 8 * s)}" r="${f(48 * s)}" fill="url(#glow)" opacity="0.85"/>` : ''}<path d="${p}" fill="url(#flame)"/><path d="${p}" fill="#FFF4C8" transform="translate(${f(x * 0.4)} ${f(y * 0.4 + 4 * s)}) scale(0.6)"/>`;
}
