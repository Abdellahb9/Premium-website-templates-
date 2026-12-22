import { sceneStyle, spread } from './scale';

/** Shows these machines in a line-up, and rescales the wall, the ruler and the person. In the browser. */
export function setScene(scene: HTMLElement, ids: string[], small = spread(ids, 3)) {
  scene.toggleAttribute('data-live', navigator.userActivation?.hasBeenActive ?? false);
  const items = [...scene.querySelectorAll<HTMLElement>('[data-machine]')];
  const size = (list: string[]) => items.filter((i) => list.includes(i.dataset.machine!)).map((i) => ({ length: Number(i.dataset.l), height: Number(i.dataset.h) }));
  for (const item of items) {
    item.hidden = !ids.includes(item.dataset.machine!);
    item.classList.toggle('wide-only', !small.includes(item.dataset.machine!));
  }
  for (const pair of sceneStyle(size(ids), size(small)).split(';')) {
    const [name, value] = pair.split(':');
    scene.style.setProperty(name!, value!);
  }
}
