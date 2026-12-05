// Every raster asset the site uses. Landscape plates are 2400x1500; portrait plates 1200x2100.
import { welcomeBg, courtyardBg, invitationBg, templeBg } from './scenes-a.mjs';
import { venueBg, coupleBg, saveDateBg, closingBg } from './scenes-b.mjs';
import { doorLeaf, pillar } from './architecture.mjs';
import { hangingLamp, bell, standingLamp, jasmineStrand, toran, bananaLeaf, lotus, curtain } from './props.mjs';
import { couple } from './couple.mjs';
import { blossoms } from './lib.mjs';

const plates = {
  welcome: welcomeBg,
  courtyard: courtyardBg,
  invitation: invitationBg,
  temple: templeBg,
  venue: venueBg,
  couple: coupleBg,
  'save-the-date': saveDateBg,
  closing: closingBg,
};

const bgs = Object.entries(plates).flatMap(([name, fn]) => [
  { out: `backgrounds/${name}-landscape.webp`, W: 2400, H: 1500, body: fn, quality: 80 },
  { out: `backgrounds/${name}-portrait.webp`, W: 1200, H: 2100, body: fn, quality: 80 },
]);

const sprite = (out, W, H, body, quality = 85) => ({ out, W, H, body: () => body, transparent: true, quality });

export const assets = [
  ...bgs,
  sprite('sprites/door-left.webp', 900, 2000, doorLeaf(900, 2000, 'left')),
  sprite('sprites/door-right.webp', 900, 2000, doorLeaf(900, 2000, 'right')),
  sprite('sprites/door-left-wide.webp', 1200, 1500, doorLeaf(1200, 1500, 'left')),
  sprite('sprites/door-right-wide.webp', 1200, 1500, doorLeaf(1200, 1500, 'right')),
  sprite('sprites/pillar-stone.webp', 420, 2000, pillar(420, 2000, 'stone')),
  sprite('sprites/pillar-wood.webp', 420, 2000, pillar(420, 2000, 'wood')),
  sprite('sprites/lamp-hanging.webp', 300, 900, hangingLamp()),
  sprite('sprites/bell.webp', 200, 600, bell()),
  sprite('sprites/lamp-standing.webp', 260, 760, standingLamp()),
  sprite('sprites/jasmine-strand.webp', 120, 1400, jasmineStrand()),
  sprite('sprites/toran.webp', 2400, 360, toran()),
  sprite('sprites/banana-leaf.webp', 900, 1400, bananaLeaf()),
  sprite('sprites/lotus.webp', 700, 520, lotus()),
  sprite('sprites/curtain-left.webp', 700, 1600, curtain(700, 1600, 'left')),
  sprite('sprites/curtain-right.webp', 700, 1600, curtain(700, 1600, 'right')),
  sprite('sprites/couple.webp', 1400, 2000, couple(), 88),
  sprite('sprites/blossom-cluster.webp', 900, 700, blossoms(450, 350, 820, 600, 91, 260)),
];
