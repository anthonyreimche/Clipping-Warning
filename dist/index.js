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
	tip: "Shadow clipping: mark areas crushed to pure black"
}, {
	side: 2,
	text: "Highlights",
	label: "Toggle highlight clipping warning",
	tip: "Highlight clipping: mark blown-out highlights"
}];
function l(e) {
	let [t, n] = r.useState(!1), { tokens: a } = i.ui;
	return /* @__PURE__ */ r.createElement("button", {
		type: "button",
		onClick: e.onClick,
		onMouseEnter: () => n(!0),
		onMouseLeave: () => n(!1),
		title: e.title,
		"aria-label": e.label,
		"aria-pressed": e.pressed,
		style: {
			fontSize: 10,
			lineHeight: 1,
			margin: "-6px -4px",
			padding: "6px 4px",
			borderRadius: 4,
			color: e.pressed || t ? a.textPrimary : a.textMuted
		}
	}, e.children);
}
function u() {
	let e = i.stores.useDevelopStore, t = e((e) => e.showClipping), a = e((e) => e.setShowClipping), u = i.keybindings.getBinding(n), d = u ? ` (${u} shows both)` : "";
	return /* @__PURE__ */ r.createElement("span", { style: {
		display: "inline-flex",
		alignItems: "center",
		gap: 12
	} }, c.map(({ side: n, text: i, label: c, tip: u }) => /* @__PURE__ */ r.createElement(l, {
		key: n,
		pressed: s(t, n),
		label: c,
		title: u + d,
		onClick: () => a(o(e.getState().showClipping, n))
	}, i)));
}
//#endregion
//#region src/index.tsx
function d(e) {
	a(e), e.registerSlot({
		id: t,
		slot: "develop-toolbar",
		component: u
	});
}
function f() {}
//#endregion
export { e as EXTENSION_ID, d as activate, f as deactivate };

//# sourceMappingURL=index.js.map