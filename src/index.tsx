// Clipping Warning, a Safelight extension (GPL-3.0-or-later).
//
// Shadows and Highlights toggles in the Develop status bar for core's clipping
// overlay, each side on its own. The overlay is a view aid: it never reaches
// the edit, exports or thumbnails.

import { EXTENSION_ID, TOOLBAR_SLOT } from "./ids";
import { initRuntime } from "./rt";
import type { SafelightAPI } from "./safelight";
import { ClippingToolbar } from "./Toolbar";

export { EXTENSION_ID };

export function activate(host: SafelightAPI): void {
  initRuntime(host);
  host.registerSlot({ id: TOOLBAR_SLOT, slot: "develop-toolbar", component: ClippingToolbar });
}

/** Nothing to undo: the host removes the slot, and the overlay's state is core's. */
export function deactivate(): void {}
