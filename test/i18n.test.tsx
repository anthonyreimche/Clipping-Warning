// Clipping Warning in the interface's language (Safelight 3.2.11, #326). Its
// toggles read their text through api.i18n, keyed by the English, and
// Safelight translates its name under the same key. Every locale file
// translates every key the extension shows.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { activate, deactivate } from "../src/index";
import { React } from "../src/rt";
import { ClippingToolbar } from "../src/Toolbar";
import manifest from "../safelight.json";
import { fakeApi } from "./support/fake-api";

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "..", "locales");
const locale = (code: string): Record<string, string> =>
  JSON.parse(readFileSync(join(LOCALES, `${code}.json`), "utf8"));
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(() => {
  cleanup();
  deactivate();
});

/** Every key Clipping Warning shows: its name, and what its toggles ask for
 *  with the shortcut bound and unbound. */
function shownKeys(): Set<string> {
  const keys = new Set<string>([manifest.name]);
  const rig = fakeApi();
  activate(rig.api);
  render(<ClippingToolbar />);
  cleanup();
  rig.bindings.delete("develop.toggleClipping");
  render(<ClippingToolbar />);
  for (const k of rig.asked) keys.add(k);
  return keys;
}

describe("Clipping Warning in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, with the same placeholders", () => {
    const keys = [...shownKeys()].sort();
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(keys.filter((k) => !(k in table)), `${code} is missing`).toEqual([]);
      expect(Object.keys(table).filter((k) => !keys.includes(k)), `${code} has unused`).toEqual([]);
      for (const k of keys) expect(placeholders(table[k]), `${code} ${k}`).toEqual(placeholders(k));
    }
  });

  it("names and explains its toggles in the language in use", () => {
    const de = locale("de");
    const rig = fakeApi({ language: "de", messages: de });
    activate(rig.api);
    render(<ClippingToolbar />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.textContent)).toEqual([de.Shadows, de.Highlights]);
    const shadows = screen.getByRole("button", { name: de["Toggle shadow clipping warning"] });
    expect(shadows.title).toBe(
      "Tiefenbeschneidung: Bereiche markieren, die zu reinem Schwarz zulaufen (J zeigt beide)",
    );
  });
});
