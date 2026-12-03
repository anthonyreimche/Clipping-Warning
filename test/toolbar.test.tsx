// The status bar's Shadows and Highlights toggles.

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { activate, deactivate } from "../src/index";
import { React } from "../src/rt";
import { ClippingToolbar } from "../src/Toolbar";
import { fakeApi, type Rig } from "./support/fake-api";

let rig: Rig;
beforeEach(() => {
  rig = fakeApi();
  activate(rig.api);
});
afterEach(() => {
  cleanup();
  deactivate();
});

const shadows = () => screen.getByRole("button", { name: "Toggle shadow clipping warning" });
const highlights = () => screen.getByRole("button", { name: "Toggle highlight clipping warning" });
const pressed = (el: HTMLElement) => el.getAttribute("aria-pressed");

describe("the clipping toggles", () => {
  it("shows Shadows then Highlights, both off", () => {
    render(<ClippingToolbar />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.textContent)).toEqual(["Shadows", "Highlights"]);
    expect(pressed(shadows())).toBe("false");
    expect(pressed(highlights())).toBe("false");
  });

  it("turns each side on and off on its own", () => {
    render(<ClippingToolbar />);
    fireEvent.click(shadows());
    expect(rig.develop.getState().showClipping).toBe(1);
    expect(pressed(shadows())).toBe("true");
    expect(pressed(highlights())).toBe("false");
    fireEvent.click(highlights());
    expect(rig.develop.getState().showClipping).toBe(3);
    fireEvent.click(shadows());
    expect(rig.develop.getState().showClipping).toBe(2);
    expect(pressed(shadows())).toBe("false");
    expect(pressed(highlights())).toBe("true");
  });

  it("follows the overlay when the shortcut or the Histogram changes it", () => {
    render(<ClippingToolbar />);
    act(() => rig.develop.getState().toggleClipping());
    expect(pressed(shadows())).toBe("true");
    expect(pressed(highlights())).toBe("true");
    act(() => rig.develop.getState().setShowClipping(2));
    expect(pressed(shadows())).toBe("false");
    expect(pressed(highlights())).toBe("true");
  });

  it("keeps the gamut warning the shortcut turned on until the last side goes off", () => {
    render(<ClippingToolbar />);
    act(() => rig.develop.getState().toggleClipping());
    fireEvent.click(shadows());
    expect(rig.develop.getState().showClipping).toBe(6);
    fireEvent.click(highlights());
    expect(rig.develop.getState().showClipping).toBe(0);
  });

  it("explains each side and names the shortcut that shows both", () => {
    render(<ClippingToolbar />);
    expect(shadows().title).toMatch(/black/i);
    expect(highlights().title).toMatch(/highlight/i);
    expect(shadows().title).toContain("(J shows both)");
    expect(highlights().title).toContain("(J shows both)");
  });

  it("leaves the shortcut out when it is unbound", () => {
    rig.bindings.delete("develop.toggleClipping");
    render(<ClippingToolbar />);
    expect(shadows().title).not.toContain("(");
  });

  it("draws each toggle with the kit's status-bar button, carrying no look of its own", () => {
    render(<ClippingToolbar />);
    for (const button of [shadows(), highlights()]) {
      expect(button.getAttribute("data-kit")).toBe("StatusButton");
      expect(button.getAttribute("style")).toBeNull();
    }
  });

  it("never edits the photo", () => {
    render(<ClippingToolbar />);
    fireEvent.click(shadows());
    fireEvent.click(highlights());
    expect(rig.commits).toEqual([]);
  });
});
