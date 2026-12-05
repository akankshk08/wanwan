// Original illustration: South Indian bride and groom seen from behind. Canvas 1400 x 2000.
import { f, rng } from './lib.mjs';

const SKIN = '#B87A57', SKIN_D = '#8E5638', HAIR = '#1D120E';

function gradients() {
  return `
  <linearGradient id="saree" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4C0C17"/><stop offset="0.3" stop-color="#8A1C2E"/><stop offset="0.55" stop-color="#6E1423"/><stop offset="0.8" stop-color="#8F2133"/><stop offset="1" stop-color="#4C0C17"/></linearGradient>
  <linearGradient id="pallu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9A2536"/><stop offset="0.5" stop-color="#6E1423"/><stop offset="1" stop-color="#4C0C17"/></linearGradient>
  <linearGradient id="blouse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#143726"/><stop offset="0.45" stop-color="#2A6047"/><stop offset="1" stop-color="#143726"/></linearGradient>
  <linearGradient id="silk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9C9A6"/><stop offset="0.3" stop-color="#FBF4E3"/><stop offset="0.6" stop-color="#EFE2C4"/><stop offset="0.85" stop-color="#FFF9EC"/><stop offset="1" stop-color="#CDBB93"/></linearGradient>
  <linearGradient id="skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${SKIN_D}"/><stop offset="0.5" stop-color="${SKIN}"/><stop offset="1" stop-color="${SKIN_D}"/></linearGradient>
  <radialGradient id="hair" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#3C2A22"/><stop offset="0.6" stop-color="${HAIR}"/><stop offset="1" stop-color="#0E0806"/></radialGradient>`;
}

function zari(d, w = 22) {
  return `<path d="${d}" stroke="#C9A24A" stroke-width="${w}" fill="none"/><path d="${d}" stroke="#F3D98C" stroke-width="${w * 0.25}" fill="none" stroke-dasharray="3 7"/>`;
}

function groom() {
  let s = '';
  // veshti
  s += `<path d="M 790 960 L 760 1960 L 1110 1960 L 1080 960 Z" fill="url(#silk)"/>`;
  for (const x of [830, 900, 980, 1040]) s += `<path d="M ${x} 1000 Q ${x - 10} 1500 ${x + 6} 1950" stroke="#CDBB93" stroke-width="5" fill="none" opacity="0.7"/>`;
  s += `<rect x="760" y="1860" width="350" height="70" fill="#C9A24A"/><rect x="760" y="1872" width="350" height="10" fill="#F3D98C" opacity="0.8"/>`;
  s += `<path d="M 1080 960 L 1110 1960 L 1080 1960 L 1056 970 Z" fill="#C9A24A"/>`;
  // arms (sleeves)
  for (const [x0, dir] of [[790, -1], [1080, 1]]) {
    s += `<path d="M ${x0} 400 Q ${x0 + dir * 60} 430 ${x0 + dir * 62} 640 L ${x0 + dir * 56} 980 L ${x0 + dir * 4} 980 L ${x0 - dir * 4} 640 Z" fill="url(#silk)"/>`;
    s += `<ellipse cx="${x0 + dir * 30}" cy="1010" rx="30" ry="40" fill="url(#skin)"/>`;
  }
  // shirt back
  s += `<path d="M 790 380 Q 935 330 1080 380 L 1088 1000 Q 935 1020 782 1000 Z" fill="url(#silk)"/>`;
  s += `<path d="M 935 370 L 935 1000" stroke="#D8C7A2" stroke-width="4" opacity="0.6"/>`;
  s += `<path d="M 800 600 Q 935 640 1070 600" stroke="#D8C7A2" stroke-width="4" fill="none" opacity="0.5"/>`;
  // angavastram diagonal across back
  s += `<path d="M 790 380 L 880 360 L 1090 900 L 1088 1000 Z" fill="#FFF7E6" opacity="0.95"/>`;
  s += zari('M 792 386 L 1086 996', 20) + zari('M 880 362 L 1088 896', 18);
  // hanging end over left shoulder
  s += `<path d="M 780 380 L 850 372 L 860 1060 L 770 1050 Z" fill="#FFF4DE"/>`;
  s += zari('M 776 384 L 768 1046', 18) + zari('M 774 1040 L 858 1052', 22);
  // neck + head
  s += `<rect x="895" y="270" width="80" height="110" rx="30" fill="url(#skin)"/>`;
  s += `<ellipse cx="845" cy="215" rx="18" ry="30" fill="${SKIN}"/><ellipse cx="1025" cy="215" rx="18" ry="30" fill="${SKIN}"/>`;
  s += `<path d="M 840 240 Q 835 110 935 100 Q 1035 110 1030 240 Q 1020 300 935 300 Q 850 300 840 240 Z" fill="url(#hair)"/>`;
  const r = rng(9);
  for (let i = 0; i < 30; i++) {
    const x = 855 + r() * 160, y = 120 + r() * 150;
    s += `<path d="M ${f(x)} ${f(y)} q ${f(4 + r() * 6)} ${f(14 + r() * 10)} ${f(2)} ${f(28)}" stroke="#4A352B" stroke-width="2" fill="none" opacity="0.6"/>`;
  }
  return s;
}

function bride() {
  let s = '';
  // saree skirt with pleats
  s += `<path d="M 360 780 Q 340 1300 300 1965 L 650 1965 Q 610 1300 590 780 Z" fill="url(#saree)"/>`;
  for (const x of [400, 450, 500, 550]) s += `<path d="M ${x} 800 Q ${x - 6} 1400 ${x - 14 + (x - 470) * 0.2} 1940" stroke="#3E0912" stroke-width="5" fill="none" opacity="0.5"/>`;
  // butta motifs
  const r = rng(13);
  for (let i = 0; i < 70; i++) {
    const t = r(), y = 820 + t * 1000, half = 120 + t * 50;
    const x = 475 + (r() - 0.5) * 2 * half;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#D9B45C" opacity="0.85"/>`;
  }
  // border at hem: green inner band + gold zari
  s += `<path d="M 304 1830 L 646 1830 L 650 1965 L 300 1965 Z" fill="#C9A24A"/>`;
  s += `<path d="M 305 1846 L 645 1846 L 646 1890 L 304 1890 Z" fill="#1F5A3F"/>`;
  for (let x = 314; x < 640; x += 26) s += `<path d="M ${x} 1870 l 10 -14 l 10 14 l -10 14 Z" fill="#E9C46A"/>`;
  // arms
  s += `<path d="M 352 560 Q 312 700 318 860 Q 322 980 330 1040 L 368 1040 Q 364 900 372 720 Z" fill="url(#skin)"/>`;
  s += `<path d="M 588 560 Q 640 700 632 860 Q 628 980 618 1040 L 584 1040 Q 590 900 574 720 Z" fill="url(#skin)"/>`;
  for (const [x, y] of [[335, 990], [334, 1004], [602, 990], [603, 1004]]) s += `<ellipse cx="${x + 15}" cy="${y}" rx="24" ry="6" fill="none" stroke="#E2B95A" stroke-width="5"/>`;
  // waist skin
  s += `<path d="M 380 720 L 572 720 L 586 790 L 372 790 Z" fill="url(#skin)"/>`;
  // blouse
  s += `<path d="M 365 520 Q 470 480 575 520 Q 610 560 600 640 L 590 700 Q 590 730 572 735 L 380 735 Q 360 730 360 700 L 348 640 Q 335 560 365 520 Z" fill="url(#blouse)"/>`;
  s += zari('M 352 690 Q 470 712 598 690', 12) + zari('M 380 734 L 572 734', 12);
  s += `<path d="M 410 540 Q 470 600 530 540" stroke="#C9A24A" stroke-width="8" fill="#B87A57"/>`;
  // pallu over left shoulder down the back
  s += `<path d="M 340 520 Q 400 500 430 515 Q 470 800 520 1060 L 600 1340 L 410 1380 Q 360 1100 350 900 Q 335 700 340 520 Z" fill="url(#pallu)"/>`;
  s += zari('M 432 516 Q 476 800 524 1060 L 602 1336', 22) + zari('M 342 524 Q 336 700 352 900 Q 362 1100 412 1376', 18);
  s += `<path d="M 412 1376 L 600 1338 L 604 1360 L 416 1400 Z" fill="#C9A24A"/>`;
  for (let k = 0; k < 14; k++) s += `<line x1="${420 + k * 13.5}" y1="${1398 - k * 2.9}" x2="${418 + k * 13.5}" y2="${1428 - k * 2.9}" stroke="#E2B95A" stroke-width="3"/>`;
  for (let i = 0; i < 26; i++) {
    const y = 600 + r() * 700, x = 380 + (y - 520) * 0.18 + r() * 120;
    s += `<path d="M ${f(x)} ${f(y)} l 6 -9 l 6 9 l -6 9 Z" fill="#D9B45C" opacity="0.9"/>`;
  }
  // neck, necklace, earrings
  s += `<rect x="440" y="440" width="64" height="80" rx="24" fill="url(#skin)"/>`;
  s += `<path d="M 436 500 Q 472 528 508 500" stroke="#E2B95A" stroke-width="5" fill="none"/>`;
  for (const x of [384, 560]) s += `<path d="M ${x} 440 v 18" stroke="#D4A94F" stroke-width="3"/><path d="M ${x - 12} 474 q 12 -22 24 0 Z" fill="url(#goldMetal)"/><circle cx="${x}" cy="478" r="4" fill="#B3243C"/>`;
  // head
  s += `<path d="M 380 370 Q 372 262 472 250 Q 572 262 564 370 Q 556 450 472 462 Q 388 450 380 370 Z" fill="url(#hair)"/>`;
  for (let i = 0; i < 40; i++) {
    const a = -Math.PI + r() * Math.PI, x = 472 + Math.cos(a) * 70, y = 360 + Math.sin(a) * 90;
    s += `<path d="M ${f(x)} ${f(y)} Q 472 420 ${f(472 + (x - 472) * 0.2)} 460" stroke="#4A352B" stroke-width="1.6" fill="none" opacity="0.55"/>`;
  }
  // jasmine crescent at nape
  for (let a = 0.15; a <= 0.85; a += 0.035) {
    const x = 472 + Math.cos(Math.PI * a) * -86, y = 420 + Math.sin(Math.PI * a) * 40;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="13" fill="#FFFDF4" stroke="#DCD5BD" stroke-width="1"/>`;
  }
  // braid with jasmine strings and gold jadai
  let y = 470, w = 50;
  while (y < 1180) {
    const x = 472 + Math.sin(y / 120) * 6;
    s += `<ellipse cx="${f(x - w * 0.18)}" cy="${y}" rx="${f(w * 0.36)}" ry="20" fill="${HAIR}" transform="rotate(-24 ${f(x - w * 0.18)} ${y})"/>`;
    s += `<ellipse cx="${f(x + w * 0.18)}" cy="${y + 14}" rx="${f(w * 0.36)}" ry="20" fill="#2A1C16" transform="rotate(24 ${f(x + w * 0.18)} ${y + 14})"/>`;
    for (const sd of [-1, 1]) s += `<ellipse cx="${f(x + sd * (w * 0.55 + 6))}" cy="${y + 7}" rx="7" ry="11" fill="#FFFDF4" stroke="#DCD5BD" stroke-width="1" transform="rotate(${sd * 25} ${f(x + sd * (w * 0.55 + 6))} ${y + 7})"/>`;
    if ((y - 470) % 112 < 28) s += `<circle cx="${f(x)}" cy="${y + 8}" r="${f(w * 0.28)}" fill="url(#goldMetal)"/><circle cx="${f(x)}" cy="${y + 8}" r="${f(w * 0.1)}" fill="#B3243C"/>`;
    y += 28; w = Math.max(22, w - 0.95);
  }
  s += `<path d="M 460 1180 h 24 l 10 70 h -44 Z" fill="url(#goldMetal)"/>`;
  for (const dx of [-14, 0, 14]) s += `<line x1="${472 + dx}" y1="1250" x2="${472 + dx}" y2="1300" stroke="#B3243C" stroke-width="6" stroke-linecap="round"/><circle cx="${472 + dx}" cy="1304" r="7" fill="url(#goldMetal)"/>`;
  return s;
}

export function couple() {
  return `<defs>${gradients()}</defs>
  <ellipse cx="720" cy="1965" rx="440" ry="40" fill="#2a1408" opacity="0.28" filter="url(#blur18)"/>
  <g filter="url(#wcSoft)"><g transform="translate(-50 0)">${groom()}</g><g transform="translate(110 0)">${bride()}</g></g>`;
}
