// Flipping one side of the clipping overlay's mask: bit 1 shadows, bit 2
// highlights, bit 4 the gamut warning, as the Histogram's triangles do it.

import { describe, expect, it } from "vitest";
import { HIGHLIGHTS, SHADOWS, flipSide, sideOn } from "../src/mask";

describe("flipSide", () => {
  it("turns one side on from off", () => {
    expect(flipSide(0, SHADOWS)).toBe(1);
    expect(flipSide(0, HIGHLIGHTS)).toBe(2);
  });

  it("adds the other side", () => {
    expect(flipSide(1, HIGHLIGHTS)).toBe(3);
    expect(flipSide(2, SHADOWS)).toBe(3);
  });

  it("turns one side off and leaves the other", () => {
    expect(flipSide(3, SHADOWS)).toBe(2);
    expect(flipSide(3, HIGHLIGHTS)).toBe(1);
  });

  it("keeps the gamut warning while a side is still on", () => {
    expect(flipSide(7, SHADOWS)).toBe(6);
    expect(flipSide(7, HIGHLIGHTS)).toBe(5);
  });

  it("turns the gamut warning off with the last side, so nothing is left lit", () => {
    expect(flipSide(6, HIGHLIGHTS)).toBe(0);
    expect(flipSide(5, SHADOWS)).toBe(0);
  });
});

describe("sideOn", () => {
  it("reads each side's bit", () => {
    expect(sideOn(0, SHADOWS)).toBe(false);
    expect(sideOn(5, SHADOWS)).toBe(true);
    expect(sideOn(5, HIGHLIGHTS)).toBe(false);
    expect(sideOn(7, HIGHLIGHTS)).toBe(true);
  });
});
