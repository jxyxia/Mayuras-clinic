/** Tells a button where the pointer entered, so its round highlight opens from that spot. */
export function followPointerOnButtons(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener(
    'pointerover',
    (e) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>('.lens-btn');
      if (!btn || btn.contains(e.relatedTarget as Node | null)) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--bx', `${e.clientX - r.left}px`);
      btn.style.setProperty('--by', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}
