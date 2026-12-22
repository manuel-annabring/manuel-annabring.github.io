// POSTERS
// One entry per poster on the column. Placement is in column-local space:
// the origin is the center of the body, and the column's axis is the y axis.
//
// CONVENTIONS
// - angle: radians. 0 faces +z (toward the camera at start), increasing
//   toward +x. Write it as Math.PI * 2 * fraction of a full turn.
// - y: world units, measured from the body center (positive is up).
// - width, fontSize: world units.
//
// SHARED FIELDS
// - id:       unique string, used as the React key
// - type:     "image" | "text"
// - position: { angle, y }
// - layer:    whole number, 1 or more. Sets how far the poster sits above the
//             surface (radius = body radius + layer * layerStep).
// - url:      optional. Makes the poster clickable: opens in a new tab and
//             shows a pointer cursor on hover. Posters without it are inert.
//
// IMAGE FIELDS
// - width: width in world units. The height follows the image's aspect ratio.
// - path:  image file in /public, for example "/posters/ocean.webp"
//
// TEXT FIELDS
// - text:     the string to render
// - fontSize: glyph size in world units
//
// RULES
// - Higher layers sit above lower ones where posters overlap.
// - Never use layer 0: it sits exactly on the body and z-fights.
// - Text placed over a poster needs a layer above that poster.
// - Keep width below the circumference (2π × radius), or the poster
//   overlaps itself.
// - Posters are placed by hand: check that they don't run over the cap or base.

import { MathUtils } from "three";

type PosterBase = {
  id: string;
  position: { angle: number; y: number };
  layer: number;
  url?: string;
  label?: string; // accessible name for the link
};

export type ImagePosterData = PosterBase & {
  type: "image";
  width: number;
  path: string;
};

export type TextPosterData = PosterBase & {
  type: "text";
  text: string;
  fontSize: number;
};

export type PosterData = ImagePosterData | TextPosterData;

const posters: PosterData[] = [
  {
    id: "name",
    type: "image",
    width: 1.8,
    position: {
      angle: MathUtils.degToRad(30),
      y: 0.44,
    },
    path: "/posters/name.webp",
    layer: 1,
    label: "Manuel Annabring",
  },
  {
    id: "x",
    type: "image",
    width: 0.57,
    position: {
      angle: MathUtils.degToRad(-5.2),
      y: -1.28,
    },
    path: "/posters/x.webp",
    layer: 2,
    url: "https://x.com/manuelannabring",
    label: "Personal X account",
  },
  {
    id: "github",
    type: "image",
    width: 0.57,
    position: {
      angle: MathUtils.degToRad(30),
      y: -1.28,
    },
    path: "/posters/github.webp",
    layer: 1,
    url: "https://github.com/manuel-annabring",
    label: "Personal GitHub account",
  },
  {
    id: "linkedin",
    type: "image",
    width: 0.57,
    position: {
      angle: MathUtils.degToRad(65.2),
      y: -1.28,
    },
    path: "/posters/linkedin.webp",
    layer: 2,
    url: "https://linkedin.com/in/manuel-annabring",
    label: "Personal LinkedIn account",
  },
  {
    id: "mannabri",
    type: "image",
    width: 1.75,
    position: {
      angle: MathUtils.degToRad(135),
      y: 1.38,
    },
    path: "/posters/mannabri.webp",
    layer: 2,
    url: "https://mannabri.de",
    label: "Solo app development studio run by Manuel",
  },
  {
    id: "wheelie-tracker",
    type: "image",
    width: 1.75,
    position: {
      angle: MathUtils.degToRad(135),
      y: -0.37,
    },
    path: "/posters/wheelie-tracker.webp",
    layer: 2,
    url: "https://apps.apple.com/us/app/my-wheelie-tracker/id6781165193",
    label: "My Wheelie Tracker, an iOS app for tracking wheelie rides.",
  },
  {
    id: "what-is-this-thing",
    type: "image",
    width: 1.32,
    position: {
      angle: MathUtils.degToRad(226),
      y: 0.72,
    },
    path: "/posters/what-is-this-thing.webp",
    layer: 3,
    url: "https://en.wikipedia.org/wiki/Advertising_column",
    label: "Curious what a Litfaßsäule is? Read more on Wikipedia",
  },
  {
    id: "farted",
    type: "image",
    width: 1.32,
    position: {
      angle: MathUtils.degToRad(226),
      y: -1.01,
    },
    path: "/posters/farted.webp",
    layer: 3,
    url: "https://apps.apple.com/us/app/farted/id6806994447",
    label: "Farted, a fun iOS app for logging and tracking farts.",
  },
  {
    id: "tea-nook",
    type: "image",
    width: 1.2,
    position: {
      angle: MathUtils.degToRad(301),
      y: 0.81,
    },
    path: "/posters/tea-nook.webp",
    layer: 2,
    url: "https://manuel-annabring.github.io/tea-nook/",
    label: "Tea Nook, a cozy 3D tea corner in your browser",
  },
  {
    id: "typewriter",
    type: "image",
    width: 1.2,
    position: {
      angle: MathUtils.degToRad(301),
      y: -0.91,
    },
    path: "/posters/typewriter.webp",
    layer: 2,
    url: "https://manuel-annabring.github.io/typewriter/",
    label: "Typewriter, a 3D typewriter in your browser",
  },
  // {
  //   id: "medium-text",
  //   type: "text",
  //   position: {
  //     angle: Math.PI * 2 * 0.05,
  //     y: 0.7,
  //   },
  //   fontSize: 0.3,
  //   text: "Hello, there!",
  //   layer: 1,
  // },
];

export default posters;
