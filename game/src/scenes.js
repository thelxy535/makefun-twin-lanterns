// The three scenes of The Twin Lanterns, in rising difficulty.
// Each difference knows where it sits in the 600x520 picture, how
// generous its click target is, and a name revealed once it is found.

import { drawBookshop } from './art-bookshop.js';
import { drawHarbour } from './art-harbor.js';
import { drawGarden } from './art-garden.js';

export const SCENE_W = 600;
export const SCENE_H = 520;

export const LEVELS = [
  {
    id: 'bookshop',
    title: 'The Lantern Bookshop',
    subtitle: 'A cosy evening among the shelves',
    difficulty: 'Gentle',
    parSeconds: 150,
    accent: '#e8a15c',
    draw: drawBookshop,
    differences: [
      { id: 'clock', x: 300, y: 56, r: 36, name: 'The clock tells another time' },
      { id: 'bird', x: 262, y: 214, r: 32, name: 'The window bird has flown' },
      { id: 'sign', x: 300, y: 255, r: 40, name: 'The hanging sign changed its word' },
      { id: 'redbook', x: 492, y: 196, r: 36, name: 'The crimson book was taken' },
      { id: 'lamp', x: 150, y: 288, r: 42, name: 'The lampshade changed colour' },
      { id: 'cushion', x: 268, y: 433, r: 32, name: 'The cushion flower bloomed teal' },
      { id: 'cup', x: 410, y: 388, r: 30, name: 'A second teacup appeared' },
      { id: 'plant', x: 506, y: 352, r: 32, name: 'The plant flower turned gold' },
      { id: 'cat', x: 364, y: 425, r: 44, name: 'The shop cat woke up' },
      { id: 'rug', x: 300, y: 486, r: 36, name: 'The rug star became a moon' },
    ],
  },
  {
    id: 'harbour',
    title: 'Harbour Lights at Dusk',
    subtitle: 'Sunset over the fishing fleet',
    difficulty: 'Tricky',
    parSeconds: 180,
    accent: '#f28a5f',
    draw: drawHarbour,
    differences: [
      { id: 'star', x: 150, y: 57, r: 30, name: 'The early star winked out' },
      { id: 'gull', x: 258, y: 92, r: 34, name: 'One gull left the flock' },
      { id: 'window', x: 86, y: 268, r: 28, name: 'A cottage window went dark' },
      { id: 'sail', x: 316, y: 298, r: 42, name: 'The sail emblem: sun to moon' },
      { id: 'flag', x: 284, y: 205, r: 30, name: 'The pennant changed colour' },
      { id: 'stripe', x: 512, y: 220, r: 38, name: 'A lighthouse band turned teal' },
      { id: 'sign', x: 81, y: 419, r: 38, name: 'The stall now sells crab' },
      { id: 'lantern', x: 318, y: 392, r: 36, name: 'The dock lantern glows green' },
      { id: 'buoy', x: 412, y: 432, r: 38, name: 'The buoy changed colour' },
      { id: 'crate', x: 492, y: 438, r: 42, name: 'The crate star was painted over' },
    ],
  },
  {
    id: 'garden',
    title: 'The Glasshouse Tea Party',
    subtitle: 'Cake, sunflowers and one proud tulip',
    difficulty: 'Fiendish',
    parSeconds: 210,
    accent: '#7fc86e',
    draw: drawGarden,
    differences: [
      { id: 'butterfly', x: 356, y: 150, r: 44, name: 'The butterfly turned amber' },
      { id: 'apple', x: 112, y: 258, r: 34, name: 'The ripest apple was picked' },
      { id: 'bow', x: 196, y: 352, r: 28, name: "The rabbit's bow changed colour" },
      { id: 'birdhouse', x: 256, y: 282, r: 38, name: 'The birdhouse roof turned blue' },
      { id: 'cherry', x: 404, y: 252, r: 30, name: 'The top cherry was eaten' },
      { id: 'bee', x: 470, y: 228, r: 36, name: 'The bee buzzed away' },
      { id: 'sunflower', x: 548, y: 252, r: 46, name: 'A sunflower blushed pink' },
      { id: 'tulip', x: 150, y: 452, r: 36, name: 'The proud tulip turned violet' },
      { id: 'mushroom', x: 224, y: 468, r: 38, name: 'The toadstool lost two spots' },
      { id: 'can', x: 352, y: 478, r: 44, name: 'The watering can turned red' },
    ],
  },
];
