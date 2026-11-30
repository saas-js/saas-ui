---
'@saas-ui/appearance': patch
'@saas-ui/chakra-preset': patch
---

Status colors now use named palettes instead of taking their lightness, chroma and text color from the accent: `info` → `blue`, `success` → `green`, `warning` → `amber`, `destructive` → `red`. Warning was previously hue 50 at the accent's lightness, which came out red-orange and looked like `destructive`. A light accent no longer turns status colors into pastels. The mapping is exported as `statusPalettes`, and `statusHues.warning` is now 80.

Badge `subtle` no longer draws a border, which makes it visually distinct from `surface`.
