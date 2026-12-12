# Clipping Warning

A Safelight extension that puts **Shadows** and **Highlights** toggles in the Develop status bar, so you can see clipped areas on the canvas without reaching for the Histogram.

## Using it

- Click **Shadows** to mark areas crushed to pure black, and **Highlights** to mark blown-out highlights. Each turns on and off on its own, so you can watch one side while you work on it.
- The toggles drive the same clipping overlay as the **J** shortcut and the Histogram's corner triangles, and they always show its current state: press J and both light up.
- On photos with the version 3 output stage, the gamut warning that J turns on stays on while either side is shown, and goes off with the last one.
- The overlay stays on as you move from photo to photo, and Safelight remembers it between sessions.

## A view aid only

The overlay is drawn only on the Develop canvas. It never appears in exports, thumbnails or the stored preview, and it isn't part of the edit: turning it on doesn't mark the photo as edited, and it isn't in the history, presets or copied settings.

Needs Safelight 3.2.11 or later.

## Languages

From 1.1.0, on Safelight 3.2.11 or newer, the toggles and their tooltips follow Safelight's language: English, French, German, Simplified Chinese and Traditional Chinese. The translations are in `locales/`, keyed by the English text.

## Licence

GPL-3.0-or-later. See `LICENSE`.
