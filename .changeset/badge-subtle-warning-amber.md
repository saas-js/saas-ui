---
'@saas-ui/appearance': patch
'@saas-ui/chakra-preset': patch
---

Make the `warning` status color amber instead of red-orange, so it no longer looks like `destructive`. Warning now uses hue 70, keeps its lightness at 0.77 or above, caps chroma at 0.18, and puts dark text on its solid color. Badge `subtle` no longer draws a border, which makes it visually distinct from `surface`.
