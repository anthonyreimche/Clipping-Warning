//#region src/ids.ts
var e = "clipping-warning", t = `${e}.toolbar`, n = "develop.toggleClipping", r, i;
function a(e) {
	i = e, r = e.react;
}
//#endregion
//#region src/mask.ts
function o(e, t) {
	let n = e ^ t;
	return n & 3 ? n : 0;
}
function s(e, t) {
	return (e & t) !== 0;
}
//#endregion
//#region src/Toolbar.tsx
var c = [{
	side: 1,
	text: "Shadows",
	label: "Toggle shadow clipping warning",
	tip: "Shadow clipping: mark areas crushed to pure black",
	tipWithShortcut: "Shadow clipping: mark areas crushed to pure black ({combo} shows both)"
}, {
	side: 2,
	text: "Highlights",
	label: "Toggle highlight clipping warning",
	tip: "Highlight clipping: mark blown-out highlights",
	tipWithShortcut: "Highlight clipping: mark blown-out highlights ({combo} shows both)"
}];
function l() {
	let { StatusButton: e } = i.ui, t = i.stores.useDevelopStore, a = t((e) => e.showClipping), l = t((e) => e.setShowClipping), u = i.keybindings.getBinding(n), d = i.i18n.useT();
	return /* @__PURE__ */ r.createElement("span", { style: {
		display: "inline-flex",
		alignItems: "center",
		gap: 12
	} }, c.map(({ side: n, text: i, label: c, tip: f, tipWithShortcut: p }) => /* @__PURE__ */ r.createElement(e, {
		key: n,
		pressed: s(a, n),
		"aria-label": d(c),
		title: u ? d(p, { combo: u }) : d(f),
		onClick: () => l(o(t.getState().showClipping, n))
	}, d(i))));
}
//#endregion
//#region src/index.tsx
function u(e) {
	a(e), e.registerSlot({
		id: t,
		slot: "develop-toolbar",
		component: l
	});
}
function d() {}
//#endregion
export { e as EXTENSION_ID, u as activate, d as deactivate };

//# sourceMappingURL=index.js.map