---
'@saas-ui/appearance': patch
'@saas-ui/chakra-preset': patch
---

Make `warning` amber instead of red-orange, so it no longer looks like `destructive`. Warning now uses hue 70, keeps its lightness at 0.77 or above, caps chroma at 0.18, and puts dark text on its solid color. `destructive` now uses the `red` palette as-is (`oklch(0.55 0.22 25)`, light text) instead of taking its lightness and chroma from the accent, so it stays red with a light accent. Badge `subtle` no longer draws a border, which makes it visually distinct from `surface`.
