import { getCompared, inQuote, MAX_COMPARED, onStore, removeMachine, setCompared, setLine, type Mode } from './store';

/** Wires every "Add to quote" button and every "Compare" box of the page. */
export function wireButtons() {
  const adds = [...document.querySelectorAll<HTMLButtonElement>('[data-add]')];
  const boxes = [...document.querySelectorAll<HTMLInputElement>('[data-compare]')];
  for (const b of adds) b.addEventListener('click', () => {
    const id = b.dataset.add!, mode = b.dataset.mode as Mode, exact = b.hasAttribute('data-exact');
    if (!inQuote(id, exact ? mode : undefined)) setLine(id, mode, 1);
    else if (exact) setLine(id, mode, 0);
    else removeMachine(id);
  });
  for (const box of boxes) box.addEventListener('change', () => {
    const now = getCompared(), id = box.dataset.compare!;
    if (box.checked && now.length >= MAX_COMPARED) { box.checked = false; window.dispatchEvent(new Event('compare-full')); return; }
    setCompared(box.checked ? [...now, id] : now.filter((x) => x !== id));
  });
  onStore(() => {
    for (const b of adds) {
      const on = inQuote(b.dataset.add!, b.hasAttribute('data-exact') ? (b.dataset.mode as Mode) : undefined);
      b.toggleAttribute('data-on', on);
      b.querySelector('[data-text]')!.textContent = (on ? b.dataset.added : b.dataset.label)!;
    }
    const compared = getCompared();
    for (const box of boxes) box.checked = compared.includes(box.dataset.compare!);
  });
}
