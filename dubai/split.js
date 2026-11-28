// Two screens in one frame: drag, tap or use the arrow keys to move the divider; the names below show one app whole.
for (const box of document.querySelectorAll('.split')) {
  const frame = box.querySelector('.frame'), range = box.querySelector('input');
  const fd = box.querySelector('.s-fd'), gd = box.querySelector('.s-gd');
  const set = v => {
    v = Math.min(100, Math.max(0, v));
    box.style.setProperty('--pos', v + '%');
    range.value = v;
    fd.setAttribute('aria-pressed', v === 100);
    gd.setAttribute('aria-pressed', v === 0);
  };
  const at = e => { const r = frame.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  // A click or tap glides to its place; a drag follows the pointer without delay.
  let id = null, from = 0;
  const end = () => { id = null; box.classList.remove('dragging'); };
  frame.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    id = e.pointerId; from = e.clientX; frame.setPointerCapture(id);
    // A finger may be starting to scroll the page, so touch waits for a sideways move or a tap.
    if (e.pointerType !== 'touch') { e.preventDefault(); at(e); }
  });
  frame.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    // The few pixels a hand shakes during a click don't make it a drag.
    if (Math.abs(e.clientX - from) > 4) box.classList.add('dragging');
    else if (!box.classList.contains('dragging')) return;
    at(e);
  });
  frame.addEventListener('pointerup', e => { if (e.pointerId === id) { at(e); end(); } });
  frame.addEventListener('pointercancel', end);
  range.addEventListener('input', () => set(+range.value));
  fd.addEventListener('click', () => set(range.value === '100' ? 50 : 100));
  gd.addEventListener('click', () => set(range.value === '0' ? 50 : 0));
}
