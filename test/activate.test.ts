// What activate() registers: the toggles in the Develop status bar, named
// under the manifest's id.

import { describe, expect, it } from "vitest";
import manifest from "../safelight.json";
import { EXTENSION_ID, TOOLBAR_SLOT } from "../src/ids";
import { activate, deactivate } from "../src/index";
import { ClippingToolbar } from "../src/Toolbar";
import { fakeApi } from "./support/fake-api";

describe("activate", () => {
  it("puts the toggles in the Develop status bar", () => {
    const rig = fakeApi();
    activate(rig.api);
    expect(rig.slots).toEqual([{ id: TOOLBAR_SLOT, slot: "develop-toolbar", component: ClippingToolbar }]);
    deactivate();
  });

  it("names its contribution under the manifest's id", () => {
    expect(EXTENSION_ID).toBe(manifest.id);
    expect(TOOLBAR_SLOT.startsWith(`${manifest.id}.`)).toBe(true);
  });
});
