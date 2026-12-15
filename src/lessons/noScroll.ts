/* Hold the page still while a finger is dragging something in a lesson. On a phone (iPhone above all) the browser
 * otherwise starts scrolling the page as soon as the finger moves, which cancels the drag. CSS touch-action is not
 * enough on iOS for SVG pieces, so while any drag is held every touchmove is cancelled before the page can scroll. */
const held = new Set<number>();
let ready = false;

function install() {
  if (ready || typeof document === "undefined") return;
  ready = true;
  document.addEventListener("touchmove", (e) => { if (held.size && e.cancelable) e.preventDefault(); }, { passive: false, capture: true });
  const clear = (e: TouchEvent) => { if (e.touches.length === 0) held.clear(); };
  document.addEventListener("touchend", clear, { capture: true });
  document.addEventListener("touchcancel", clear, { capture: true });
}
install();

/** a finger (pointer id) started dragging: the page stops scrolling until it lifts */
export function holdScroll(id: number) { install(); held.add(id); }
/** that finger lifted or the drag was cancelled */
export function freeScroll(id?: number) { if (id == null) held.clear(); else held.delete(id); }
