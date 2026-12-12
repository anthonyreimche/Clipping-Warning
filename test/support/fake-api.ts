// A stand-in Safelight API for unit tests, over real React and zustand. It has
// only what this extension uses: reading any other member throws, naming it,
// so a test shows what to add here when the extension starts using more.
//
// The develop store holds the clipping overlay's mask and setter the way
// core's does, and counts commits, so a test can tell the extension never
// edits the photo. Key bindings come from a Map a test can change.

import * as React from "react";
import { create, type StoreApi, type UseBoundStore } from "zustand";
import type { ClippingMask, SafelightAPI, SlotContribution, StatusButtonProps } from "../../src/safelight";
import { EXTENSION_ID } from "../../src/ids";

interface DevelopSlice {
  showClipping: ClippingMask;
  setShowClipping(mode: ClippingMask): void;
  toggleClipping(): void;
  commitEdit(label: string): Promise<void>;
}

type Store<T> = UseBoundStore<StoreApi<T>>;

/** The members of SafelightAPI this fake implements, typed against the real thing. */
type FakeMembers = Pick<SafelightAPI, "version" | "extensionId" | "react" | "registerSlot" | "i18n"> & {
  keybindings: Pick<SafelightAPI["keybindings"], "getBinding">;
  ui: Pick<SafelightAPI["ui"], "StatusButton">;
  stores: { useDevelopStore: Store<DevelopSlice> };
};

export interface Rig {
  api: SafelightAPI;
  slots: SlotContribution[];
  develop: Store<DevelopSlice>;
  /** Current combos by action id; a missing id is unbound. */
  bindings: Map<string, string>;
  /** The labels of any undo steps the extension made. */
  commits: string[];
  /** Every key the extension asked api.i18n for, in any language. */
  asked: Set<string>;
}

/** Core's status-bar button as far as a test can see it: a toggle button that
 *  marks itself as the kit's, so a test can tell the extension draws no copy. */
function StatusButton({ pressed, expanded, ...rest }: StatusButtonProps) {
  return React.createElement("button", {
    type: "button",
    "data-kit": "StatusButton",
    "aria-pressed": pressed,
    "aria-expanded": expanded,
    ...rest,
  });
}

/** Fills `{name}` placeholders the way core does; plural forms aren't needed here. */
const fill = (text: string, values?: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{(\w+)\}/g, (token, name: string) => (values?.[name] === undefined ? token : String(values[name])));

export function fakeApi({ language = "en", messages = {} as Record<string, string> } = {}): Rig {
  const asked = new Set<string>();
  const t = (key: string, values?: Readonly<Record<string, string | number>>): string => {
    asked.add(key);
    return fill(messages[key] ?? key, values);
  };
  const slots: SlotContribution[] = [];
  const commits: string[] = [];
  const bindings = new Map<string, string>([["develop.toggleClipping", "J"]]);

  const develop = create<DevelopSlice>()((set, get) => ({
    showClipping: 0,
    setShowClipping: (mode) => set({ showClipping: mode }),
    toggleClipping: () => set({ showClipping: get().showClipping === 0 ? 7 : 0 }),
    commitEdit: (label) => {
      commits.push(label);
      return Promise.resolve();
    },
  }));

  const members: FakeMembers = {
    version: 1,
    extensionId: EXTENSION_ID,
    react: React,
    registerSlot: (c) => void slots.push(c),
    i18n: {
      t,
      useT: () => t,
      language: () => language,
      useLanguage: () => language,
      onChange: () => () => {},
    },
    keybindings: { getBinding: (id) => bindings.get(id) ?? "" },
    ui: { StatusButton },
    stores: { useDevelopStore: develop },
  };

  return {
    api: strict(members, "api") as unknown as SafelightAPI,
    slots,
    develop,
    bindings,
    commits,
    asked,
  };
}

/** Wraps a plain object so reading a member it lacks throws, naming the member. */
function strict<T extends object>(target: T, path: string): T {
  return new Proxy(target, {
    get(obj, key, receiver) {
      if (typeof key === "symbol" || key === "then" || key === "toJSON") return Reflect.get(obj, key, receiver);
      if (!(key in obj)) throw new Error(`The fake API has no ${path}.${key}. Add it to test/support/fake-api.ts.`);
      const value: unknown = Reflect.get(obj, key, receiver);
      const isPlainObject = typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
      return isPlainObject && key !== "react" ? strict(value, `${path}.${key}`) : value;
    },
  });
}
