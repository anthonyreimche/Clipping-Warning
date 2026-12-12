// The Develop status bar's Shadows and Highlights toggles, in the kit's
// status-bar look, as the view toggles beside them (Assess, Proof). They drive
// core's clipping overlay, the same one the J shortcut and the Histogram's
// triangles show.

import { React, api } from "./rt";
import { CORE_TOGGLE_ACTION } from "./ids";
import { HIGHLIGHTS, SHADOWS, flipSide, sideOn, type Side } from "./mask";

const SIDES: { side: Side; text: string; label: string; tip: string; tipWithShortcut: string }[] = [
  {
    side: SHADOWS,
    text: "Shadows",
    label: "Toggle shadow clipping warning",
    tip: "Shadow clipping: mark areas crushed to pure black",
    tipWithShortcut: "Shadow clipping: mark areas crushed to pure black ({combo} shows both)",
  },
  {
    side: HIGHLIGHTS,
    text: "Highlights",
    label: "Toggle highlight clipping warning",
    tip: "Highlight clipping: mark blown-out highlights",
    tipWithShortcut: "Highlight clipping: mark blown-out highlights ({combo} shows both)",
  },
];

export function ClippingToolbar() {
  const { StatusButton } = api.ui;
  const useDevelopStore = api.stores.useDevelopStore;
  const mask = useDevelopStore((s) => s.showClipping);
  const setShowClipping = useDevelopStore((s) => s.setShowClipping);
  const combo = api.keybindings.getBinding(CORE_TOGGLE_ACTION);
  const t = api.i18n.useT();
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      {SIDES.map(({ side, text, label, tip, tipWithShortcut }) => (
        <StatusButton
          key={side}
          pressed={sideOn(mask, side)}
          aria-label={t(label)}
          title={combo ? t(tipWithShortcut, { combo }) : t(tip)}
          onClick={() => setShowClipping(flipSide(useDevelopStore.getState().showClipping, side))}
        >
          {t(text)}
        </StatusButton>
      ))}
    </span>
  );
}
