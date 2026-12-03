// The Develop status bar's Shadows and Highlights toggles, in the kit's
// status-bar look, as the view toggles beside them (Assess, Proof). They drive
// core's clipping overlay, the same one the J shortcut and the Histogram's
// triangles show.

import { React, api } from "./rt";
import { CORE_TOGGLE_ACTION } from "./ids";
import { HIGHLIGHTS, SHADOWS, flipSide, sideOn, type Side } from "./mask";

const SIDES: { side: Side; text: string; label: string; tip: string }[] = [
  {
    side: SHADOWS,
    text: "Shadows",
    label: "Toggle shadow clipping warning",
    tip: "Shadow clipping: mark areas crushed to pure black",
  },
  {
    side: HIGHLIGHTS,
    text: "Highlights",
    label: "Toggle highlight clipping warning",
    tip: "Highlight clipping: mark blown-out highlights",
  },
];

export function ClippingToolbar() {
  const { StatusButton } = api.ui;
  const useDevelopStore = api.stores.useDevelopStore;
  const mask = useDevelopStore((s) => s.showClipping);
  const setShowClipping = useDevelopStore((s) => s.setShowClipping);
  const combo = api.keybindings.getBinding(CORE_TOGGLE_ACTION);
  const both = combo ? ` (${combo} shows both)` : "";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      {SIDES.map(({ side, text, label, tip }) => (
        <StatusButton
          key={side}
          pressed={sideOn(mask, side)}
          aria-label={label}
          title={tip + both}
          onClick={() => setShowClipping(flipSide(useDevelopStore.getState().showClipping, side))}
        >
          {text}
        </StatusButton>
      ))}
    </span>
  );
}
