// The clipping overlay's mask in core's develop store: bit 1 marks shadows,
// bit 2 highlights, bit 4 the gamut warning (version 3 photos only).

import type { ClippingMask } from "./safelight";

export const SHADOWS = 1;
export const HIGHLIGHTS = 2;
export type Side = typeof SHADOWS | typeof HIGHLIGHTS;

/** The mask after one side flips, as the Histogram's triangles flip it. The
 *  gamut warning rides along, but goes off with the last side: a version 1 or
 *  2 photo draws nothing for it, so the overlay would look off yet stay lit. */
export function flipSide(mask: ClippingMask, side: Side): ClippingMask {
  const next = mask ^ side;
  return (next & (SHADOWS | HIGHLIGHTS) ? next : 0) as ClippingMask;
}

export function sideOn(mask: ClippingMask, side: Side): boolean {
  return (mask & side) !== 0;
}
