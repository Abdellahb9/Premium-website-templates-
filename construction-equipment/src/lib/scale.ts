/** Length and height of the person drawn beside the machines, in metres. */
export const PERSON = { length: 0.7, height: 1.75 };

/** Sizes of a line-up, in metres. The style sheet turns them into pixels: see .stage in global.css. */
export type Size = { length: number; height: number };
/** "depth" is how much wall is seen for the width: a phone shows a taller piece of it. */
export function scene(machines: Size[], depth = 0.4) {
  const lengths = machines.reduce((sum, m) => sum + m.length, PERSON.length);
  const gap = Math.max(0.6, lengths * 0.028);
  const sum = lengths + gap * machines.length;
  const max = Math.max(PERSON.height, ...machines.map((m) => m.height));
  const seen = Math.max(max, sum * depth);
  const step = seen <= 5 ? 1 : seen <= 11 ? 2 : seen <= 28 ? 5 : 10;
  return { sum, max, gap, step };
}
/** At most n machines of a list, spread from the smallest to the largest. */
export const spread = <T>(items: T[], n: number): T[] =>
  items.length <= n ? items : Array.from({ length: n }, (_, i) => items[Math.round((i * (items.length - 1)) / (n - 1))]!);

/** The same as CSS variables. "s" = small screens, where fewer machines are shown. */
export const sceneStyle = (all: Size[], small: Size[]) =>
  Object.entries({ '': scene(all), '-s': scene(small, 0.8) }).flatMap(([suffix, s]) => Object.entries(s).map(([k, v]) => `--${k}${suffix}:${+v.toFixed(3)}`)).join(';');
