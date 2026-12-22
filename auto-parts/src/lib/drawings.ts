/**
 * One technical drawing per kind of part, on a 240 x 180 sheet.
 * Classes: p = part, b = shaded part, k = solid, n = line only, c = centre line (styled in global.css).
 * dims = dimension lines [x1, y1, x2, y2]. They receive the letters A, B, C in the order of the part's "specs".
 */
export type Drawing = { art: string; dims: [number, number, number, number][] };

const circle = (c: string, x: number, y: number, r: number) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const rect = (c: string, x: number, y: number, w: number, h: number, r = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const path = (c: string, d: string) => `<path class="${c}" d="${d}"/>`;
const at = (x: number, y: number, r: number, deg: number) => [x + r * Math.cos((deg * Math.PI) / 180), y + r * Math.sin((deg * Math.PI) / 180)].map((n) => Math.round(n * 10) / 10) as [number, number];
const ring = (n: number, x: number, y: number, r: number, draw: (px: number, py: number, deg: number) => string, start = 0) =>
  Array.from({ length: n }, (_, i) => start + (360 / n) * i).map((deg) => draw(...at(x, y, r, deg), deg)).join('');
const rays = (n: number, x: number, y: number, r1: number, r2: number, start = 0) =>
  path('n', Array.from({ length: n }, (_, i) => start + (360 / n) * i).map((d) => `M${at(x, y, r1, d)}L${at(x, y, r2, d)}`).join(''));
const lines = (n: number, draw: (i: number) => string) => path('n', Array.from({ length: n }, (_, i) => draw(i)).join(''));
/** A slice of ring, for brake shoes */
const arc = (c: string, x: number, y: number, r1: number, r2: number, from: number, to: number) =>
  path(c, `M${at(x, y, r2, from)}A${r2} ${r2} 0 0 1 ${at(x, y, r2, to)}L${at(x, y, r1, to)}A${r1} ${r1} 0 0 0 ${at(x, y, r1, from)}Z`);

export const drawings: Record<string, Drawing> = {
  disque: {
    art: circle('p', 98, 88, 62) + circle('n', 98, 88, 58) + rays(24, 98, 88, 38, 56) + circle('b', 98, 88, 34) + circle('p', 98, 88, 14) + ring(4, 98, 88, 24, (x, y) => circle('p', x, y, 3.6), 45)
      + path('p', 'M184 26h6v124h-6zM197 26h6v124h-6z') + path('b', 'M190 40h7v14h-7zM190 122h7v14h-7z') + path('p', 'M203 54h13v68h-13z') + path('c', 'M98 18v140M28 88h202'),
    dims: [[20, 26, 20, 150], [184, 14, 203, 14], [84, 168, 112, 168]],
  },
  plaquettes: {
    art: path('p', 'M34 62l14-6c36-20 76-20 112 0l14 6v18l-10 4-6 40c-34-18-74-18-108 0l-6-40-10-4z') + path('b', 'M52 66c32-17 72-17 104 0l-8 46c-28-13-60-13-88 0z') + path('n', 'M104 53v49') + circle('p', 44, 71, 3) + circle('p', 164, 71, 3)
      + path('p', 'M200 46h6v82h-6z') + path('b', 'M206 52h13v68h-13z'),
    dims: [[34, 150, 174, 150], [18, 46, 18, 126], [200, 32, 219, 32]],
  },
  machoires: {
    art: arc('b', 120, 86, 60, 68, 112, 248) + arc('p', 120, 86, 52, 60, 108, 252) + arc('b', 120, 86, 60, 68, -68, 68) + arc('p', 120, 86, 52, 60, -72, 72)
      + path('n', 'M104 48l4 5 4-10 4 10 4-10 4 10 4-10 4 10 4-5M102 122l5 5 5-10 4 10 4-10 4 10 5-10 4 10 5-5') + rect('p', 100, 28, 40, 13, 3) + circle('p', 66, 86, 4) + circle('p', 174, 86, 4) + path('c', 'M120 8v156M40 86h160'),
    dims: [[52, 166, 188, 166]],
  },
  bidon: {
    art: path('p', 'M72 52c0-10 6-14 14-14h34v-8h30v14c12 4 18 12 18 24v82c0 6-4 10-10 10H82c-6 0-10-4-10-10z') + rect('b', 117, 16, 36, 16, 2) + lines(6, (i) => `M${122 + i * 5.2} 18v12`) + path('p', 'M86 52h22c4 0 6 3 4 6l-10 16c-2 3-4 4-8 4h-8z') + rect('b', 84, 92, 72, 50) + path('n', 'M94 106h52M94 117h34M94 128h42'),
    dims: [],
  },
  'filtre-huile': {
    art: path('p', 'M78 44h84v88c0 10-6 16-16 16H94c-10 0-16-6-16-16z') + rect('b', 74, 34, 92, 12, 3) + lines(11, (i) => `M${85 + i * 7} 112v32`) + path('n', 'M78 110h84') + rect('n', 90, 60, 60, 34) + rect('p', 108, 22, 24, 12) + path('n', 'M108 26h24M108 30h24') + path('c', 'M120 8v152'),
    dims: [[78, 164, 162, 164], [54, 34, 54, 148], [108, 12, 132, 12]],
  },
  'filtre-air': {
    art: path('p', 'M36 78h128l44-36H80z') + lines(15, (i) => `M${44 + i * 8} 74l37-30`) + path('p', 'M36 78h128v44H36z') + path('p', 'M164 78l44-36v44l-44 36z') + lines(17, (i) => `M${42 + i * 7.2} 86v28`) + path('n', 'M36 86h128l44-36M36 114h128l44-36'),
    dims: [[36, 142, 164, 142], [178, 134, 222, 98], [20, 78, 20, 122]],
  },
  'filtre-gazole': {
    art: rect('p', 82, 48, 76, 88, 8) + path('b', 'M82 56c0-6 3-9 8-9h60c5 0 8 3 8 9v8H82z') + path('p', 'M98 47V22h9v25M133 47V32h34v-9h-26c-5 0-8 3-8 8') + path('n', 'M96 28h13M96 35h13M160 21v13M153 21v13') + rect('p', 112, 136, 16, 12) + rect('b', 106, 146, 28, 8, 2) + path('n', 'M92 84h56M92 94h40M92 104h48') + path('c', 'M120 40v122'),
    dims: [[82, 168, 158, 168], [58, 47, 58, 136], [98, 12, 107, 12]],
  },
  amortisseur: {
    art: rect('p', 120, 82, 76, 12) + rect('p', 196, 84, 20, 8) + path('n', 'M200 84v8M204 84v8M208 84v8M212 84v8') + rect('p', 42, 70, 86, 36, 5) + path('b', 'M122 66h8v44h-8z') + path('b', 'M92 54h8v68h-8z') + path('p', 'M40 62H22v52h18l8-8V70z') + circle('p', 31, 74, 4.5) + circle('p', 31, 102, 4.5) + rect('b', 180, 74, 8, 28, 2)
      + path('n', 'M106 56l12 64M118 56l12 64M130 56l12 64M142 56l12 64M154 56l12 64M166 56l12 64') + path('c', 'M10 88h222'),
    dims: [[22, 146, 216, 146], [226, 82, 226, 94]],
  },
  rotule: {
    art: path('p', 'M88 122h64c0 20-14 32-32 32s-32-12-32-32z') + path('p', 'M54 108h132c5 0 8 3 8 8s-3 8-8 8H54c-5 0-8-3-8-8s3-8 8-8z') + path('n', 'M62 108v16M74 108v16M166 108v16M178 108v16') + path('b', 'M108 72h24c4 8 18 14 20 26 1 6-2 10-6 10H94c-4 0-7-4-6-10 2-12 16-18 20-26z') + path('n', 'M100 84c12 5 28 5 40 0M92 95c17 6 39 6 56 0') + path('p', 'M112 46h16l4 26h-24z') + rect('p', 112, 20, 16, 26, 2) + lines(6, (i) => `M112 ${24 + i * 4}h16`) + path('h', 'M98 126a22 22 0 1 1 44 0a22 22 0 1 1-44 0') + path('c', 'M120 8v156M68 100v32M172 100v32'),
    dims: [[108, 60, 132, 60], [68, 170, 172, 170], [112, 10, 128, 10]],
  },
  biellette: {
    art: path('p', 'M52 84h136v12H52z') + circle('b', 46, 90, 17) + circle('b', 194, 90, 17) + path('p', 'M38 73h16l-3-14H41z') + path('p', 'M186 107h16l-3 14h-10z') + rect('p', 41, 34, 10, 25) + rect('p', 189, 121, 10, 25) + lines(5, (i) => `M41 ${38 + i * 4}h10M189 ${126 + i * 4}h10`) + circle('h', 46, 90, 9) + circle('h', 194, 90, 9) + path('c', 'M46 24v88M194 68v88'),
    dims: [[46, 166, 194, 166], [41, 22, 51, 22]],
  },
  triangle: {
    art: path('p', 'M34 90c0-10 8-16 18-18l110-46c14-6 30 0 30 16s-14 20-24 24c-20 8-20 40 0 48 10 4 24 8 24 24s-16 22-30 16L52 108c-10-2-18-8-18-18z') + path('b', 'M74 90l60-28c-10 18-10 38 0 56z') + circle('p', 50, 90, 11) + circle('k', 50, 90, 4) + circle('p', 176, 42, 13) + circle('b', 176, 42, 6) + circle('p', 176, 138, 13) + circle('b', 176, 138, 6) + path('c', 'M22 90h190M176 18v144'),
    dims: [[50, 168, 176, 168], [39, 60, 61, 60]],
  },
  roulement: {
    art: circle('p', 96, 88, 58) + circle('b', 96, 88, 46) + circle('p', 96, 88, 31) + circle('p', 96, 88, 25) + ring(11, 96, 88, 38.5, (x, y) => circle('p', x, y, 7), 8) + rect('p', 182, 30, 36, 116, 2) + path('n', 'M182 62h36M182 114h36') + circle('p', 192, 46, 7.500) + circle('p', 208, 46, 7.500) + circle('p', 192, 130, 7.500) + circle('p', 208, 130, 7.500) + path('c', 'M96 18v140M26 88h204'),
    dims: [[20, 30, 20, 146], [71, 166, 121, 166], [182, 16, 218, 16]],
  },
  distribution: {
    art: path('belt', 'M52 62A34 34 0 0 1 112 36L170 66A20 20 0 0 1 172 100L112 152A19 19 0 0 1 80 142Z') + circle('p', 82, 56, 29) + ring(5, 82, 56, 17, (x, y) => circle('b', x, y, 5)) + circle('b', 82, 56, 6) + circle('p', 98, 136, 15) + circle('b', 98, 136, 5) + circle('p', 162, 83, 15) + circle('b', 162, 83, 6) + circle('b', 128, 100, 9) + circle('k', 128, 100, 2.500),
    dims: [],
  },
  pompe: {
    art: path('p', 'M120 22c20 0 30 10 42 20s30 14 30 38-10 32-26 44-26 28-46 28-34-14-48-28-28-24-28-44 14-28 28-38 28-20 48-20z') + circle('b', 120, 87, 44) + circle('p', 120, 87, 34) + rays(7, 120, 87, 12, 32) + circle('p', 120, 87, 11) + circle('k', 120, 87, 3.500) + ring(5, 120, 87, 56, (x, y) => circle('p', x, y, 4.500), -90) + path('c', 'M120 10v154M34 87h172'),
    dims: [[86, 170, 154, 170]],
  },
  courroie: {
    art: path('p', 'M66 34h90c24 0 34 16 30 34l-14 56c-4 16-14 22-28 22H74c-24 0-36-16-32-34l8-52c2-16 6-26 16-26z') + path('n', 'M68 40h88c20 0 28 12 24 27l-14 55c-3 13-11 18-22 18H76c-20 0-31-13-28-28l8-51c2-13 5-21 12-21z') + path('p', 'M71 46h84c16 0 23 9 19 21l-13 53c-3 10-8 14-17 14H78c-16 0-25-10-22-23l7-50c2-10 4-15 8-15z') + rect('p', 92, 76, 60, 9) + path('b', 'M92 85h60l-5 11-5-11-5 11-5-11-5 11-5-11-5 11-5-11-5 11-5-11-5 11-5-11z'),
    dims: [],
  },
  bougie: {
    art: rect('p', 20, 82, 14, 12, 2) + path('p', 'M34 78h50v20H34z') + path('n', 'M44 78v20M52 78v20M60 78v20M68 78v20') + path('b', 'M84 74h14v28H84z') + rect('p', 98, 62, 34, 52, 2) + path('n', 'M98 78h34M98 98h34') + path('b', 'M132 70h8v36h-8z') + rect('p', 140, 74, 54, 28) + lines(12, (i) => `M${144 + i * 4.300} 74v28`) + rect('p', 194, 83, 10, 10) + path('n', 'M194 76h18v12h-4') + path('c', 'M10 88h218'),
    dims: [[222, 74, 222, 102], [140, 124, 194, 124], [12, 62, 12, 114]],
  },
  prechauffage: {
    art: rect('p', 22, 84, 16, 8, 2) + rect('b', 38, 80, 12, 16) + rect('p', 50, 72, 26, 32, 2) + path('n', 'M50 82h26M50 94h26') + rect('p', 76, 78, 40, 20) + lines(9, (i) => `M${80 + i * 4.200} 78v20`) + path('p', 'M116 80h26l8 3h60c5 0 8 2 8 5s-3 5-8 5h-60l-8 3h-26z') + path('c', 'M10 88h220'),
    dims: [[22, 126, 218, 126], [96, 56, 96, 78]],
  },
  embrayage: {
    art: circle('b', 152, 84, 60) + ring(9, 152, 84, 53, (x, y) => circle('p', x, y, 3)) + rays(18, 152, 84, 18, 40) + circle('p', 94, 90, 60) + circle('b', 94, 90, 36) + rays(20, 94, 90, 38, 58, 9) + ring(6, 94, 90, 25, (x, y, d) => `<rect class="p" x="${x - 7}" y="${y - 4}" width="14" height="8" rx="2" transform="rotate(${d + 90} ${x} ${y})"/>`) + circle('p', 94, 90, 13) + rays(12, 94, 90, 9, 13) + circle('n', 94, 90, 9) + path('c', 'M94 20v140M24 90h146'),
    dims: [[34, 168, 154, 168]],
  },
  batterie: {
    art: path('p', 'M34 66h132l40-28H74z') + path('p', 'M34 66h132v78H34z') + path('b', 'M166 66l40-28v78l-40 28z') + path('n', 'M34 78h132l40-28') + path('b', 'M66 56h15v-9H66zM150 50h15v-9h-15z') + rect('n', 52, 92, 96, 36) + path('n', 'M62 110h14M69 103v14M124 110h14') + path('n', 'M96 60l8-6M110 60l8-6'),
    dims: [[34, 164, 166, 164], [178, 154, 218, 126], [18, 66, 18, 144]],
  },
  alternateur: {
    art: path('p', 'M66 40h26l-6-18h14l8 18M66 136h26l-6 18h14l8-18') + rect('p', 62, 38, 116, 100, 16) + path('n', 'M108 38v100') + lines(7, (i) => `M${120 + i * 7} 52v72`) + path('n', 'M74 56h22M74 68h22M74 108h22M74 120h22') + rect('b', 178, 58, 14, 60, 4) + rect('p', 50, 78, 12, 20) + path('p', 'M26 58h24v60H26z') + path('n', 'M32 58v60M38 58v60M44 58v60') + rect('b', 192, 74, 12, 14) + path('c', 'M14 88h206'),
    dims: [[14, 58, 14, 118]],
  },
  phare: {
    art: path('p', 'M26 70c30-26 96-40 176-36 8 0 12 6 10 14-6 34-24 66-52 82-6 4-12 5-20 5-52 0-92-14-112-44-6-8-8-16-2-21z') + path('b', 'M40 76c30-20 88-32 156-30-6 28-22 56-46 72-52 4-88-10-110-42z') + circle('p', 152, 78, 27) + circle('n', 152, 78, 19) + circle('p', 152, 78, 8) + circle('p', 94, 84, 19) + circle('p', 94, 84, 6) + path('n', 'M52 78c4 8 10 14 18 19'),
    dims: [[24, 158, 214, 158], [226, 34, 226, 135]],
  },
  ampoule: {
    art: path('p', 'M96 74h76c14 0 24 6 24 14s-10 14-24 14H96z') + path('b', 'M178 75c11 1 18 6 18 13s-7 12-18 13z') + path('n', 'M96 82h40M96 94h40M136 82v4h22v4h-22v4') + rect('b', 82, 62, 14, 52, 2) + rect('p', 58, 70, 24, 36, 2) + path('p', 'M34 74h24v8H34zM34 94h24v8H34z') + path('c', 'M22 88h190'),
    dims: [],
  },
  'essuie-glace': {
    art: path('p', 'M20 112c60-26 140-26 200 0l-1 6c-60-24-138-24-198 0z') + path('b', 'M21 118c60-24 138-24 198 0l-1 5c-60-22-136-22-196 0z') + path('p', 'M92 92h56l10 10c-24-4-52-4-76 0z') + path('p', 'M112 92l54-60 10 8-46 52z') + path('n', 'M104 98h32') + circle('b', 171, 34, 9),
    dims: [[20, 146, 220, 146]],
  },
  radiateur: {
    art: rect('p', 42, 40, 126, 98) + lines(20, (i) => `M${48 + i * 6} 40v98`) + lines(4, (i) => `M42 ${59 + i * 19.500}h126`) + rect('b', 28, 34, 16, 110, 4) + rect('b', 166, 34, 16, 110, 4) + path('p', 'M28 50H12v14h16M182 116h12v14h-12') + rect('b', 60, 26, 20, 14, 2) + rect('p', 208, 34, 14, 110, 2),
    dims: [[28, 162, 182, 162], [4, 34, 4, 144], [208, 20, 222, 20]],
  },
  silencieux: {
    art: path('p', 'M10 66h38v14H10z') + path('p', 'M190 100h26c6 0 10 2 14 6l-7 12c-3-3-5-4-9-4h-24z') + rect('p', 44, 48, 150, 80, 34) + path('n', 'M66 51c-9 22-9 52 0 74M172 51c9 22 9 52 0 74') + path('n', 'M88 70h62M88 88h62M88 106h62') + path('b', 'M96 48v-14h10v14M142 48v-14h10v14') + path('h', 'M48 73h70M190 107h-70'),
    dims: [[10, 152, 230, 152], [24, 66, 24, 80]],
  },
};
