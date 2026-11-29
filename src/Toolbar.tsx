// The Develop status bar's Shadows and Highlights toggles, styled as the view
// toggles beside them (Assess, Proof). They drive core's clipping overlay, the
// same one the J shortcut and the Histogram's triangles show.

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

/** A text button in the status bar's look: muted, primary when on or hovered,
 *  with core's status-bar hit box (padding grown into negative margins). */
function BarButton(props: { pressed: boolean; label: string; title: string; onClick: () => void; children: string }) {
  const [hover, setHover] = React.useState(false);
  const { tokens } = api.ui;
  return (
    <button
      type="button"
      onClick={props.onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      title={props.title}
      aria-label={props.label}
      aria-pressed={props.pressed}
      style={{
        fontSize: 10,
        lineHeight: 1,
        margin: "-6px -4px",
        padding: "6px 4px",
        borderRadius: 4,
        color: props.pressed || hover ? tokens.textPrimary : tokens.textMuted,
      }}
    >
      {props.children}
    </button>
  );
}

export function ClippingToolbar() {
  const useDevelopStore = api.stores.useDevelopStore;
  const mask = useDevelopStore((s) => s.showClipping);
  const setShowClipping = useDevelopStore((s) => s.setShowClipping);
  const combo = api.keybindings.getBinding(CORE_TOGGLE_ACTION);
  const both = combo ? ` (${combo} shows both)` : "";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      {SIDES.map(({ side, text, label, tip }) => (
        <BarButton
          key={side}
          pressed={sideOn(mask, side)}
          label={label}
          title={tip + both}
          onClick={() => setShowClipping(flipSide(useDevelopStore.getState().showClipping, side))}
        >
          {text}
        </BarButton>
      ))}
    </span>
  );
}
