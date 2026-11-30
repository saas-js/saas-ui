import { describe, expect, it } from 'vitest'

import { defaultSystem } from '../index.ts'
import { appearanceColors, appearanceGlobalCss } from './appearance.ts'

describe('CSS appearance contract', () => {
  it('emits the appearance formulas through Chakra global styles', () => {
    expect(appearanceGlobalCss[':where(html, .sui-theme)']).toMatchObject({
      '--sui-base': 'oklch(0.5 0.012 260)',
      '--sui-accent': 'oklch(0.511 0.262 276.966)',
      '--sui-contrast': '0',
      '--sui-color-sidebar-bg': expect.stringContaining('light-dark('),
    })

    expect(JSON.stringify(defaultSystem.getGlobalCss())).not.toContain(
      '--sui-color-bg-surface',
    )
  })

  it('calculates semantic colors directly from the scoped inputs', () => {
    expect(appearanceColors.bg.DEFAULT.value).toContain('light-dark(')
    expect(appearanceColors.bg.DEFAULT.value).toContain('var(--sui-contrast)')
    expect(appearanceColors.accent.solid.value).toBe(
      'oklch(from var(--sui-accent) l c h / 1)',
    )
    // Status colors use their named palettes, independent of the accent.
    expect(appearanceColors.success.solid.value).toBe(
      'oklch(from oklch(0.55 0.22 150) l c h / 1)',
    )
    expect(appearanceColors.warning.solid.value).toBe(
      'oklch(from oklch(0.8 0.22 80) l c h / 1)',
    )
    expect(appearanceColors.info.solid.value).toBe(
      'oklch(from oklch(0.54 0.22 260) l c h / 1)',
    )
    expect(appearanceColors.destructive.solid.value).toBe(
      'oklch(from oklch(0.55 0.22 25) l c h / 1)',
    )
    expect(appearanceColors.interaction.selected.value).toBe(
      '{colors.accent.subtle}',
    )
  })

  it('keeps every base-relative neutral on the base hue', () => {
    const neutrals = [
      ...Object.values(appearanceColors.bg),
      ...Object.values(appearanceColors.fg),
      ...Object.values(appearanceColors.border),
    ]
      .map((token) => token.value)
      .filter((value) => value.includes('var(--sui-base)'))

    // A zero chroma discards the base tint, so anything layered on the token
    // composites to a neutral grey that clashes with the rest of the ramp.
    for (const value of neutrals) {
      expect(value).not.toMatch(/var\(--sui-base\)[^)]*\s0 h/)
    }

    // sRGB cannot represent chroma at lightness 1, so a light surface pinned
    // to 1 gets gamut clipped back to an achromatic (or cyan) white.
    expect(appearanceColors.bg.surface.value).not.toMatch(
      /var\(--sui-base\) 1 /,
    )
    expect(appearanceColors.bg.surface.value).toContain(
      'oklch(from var(--sui-base) 0.995 calc(c * 0.2) h / 1)',
    )
  })

  it('renders light insets as a translucent overlay that keeps the parent tint', () => {
    const inset = appearanceColors.bg.inset.value

    // An opaque light inset paints a fixed page tone inside panels and
    // popovers; the overlay darkens whatever surface it sits on instead.
    expect(inset).toMatch(/^light-dark\(oklch\(from var\(--sui-base\) calc\(0\.18 /)
    expect(inset).toContain('calc(c * 0.3) h / calc(0.05 ')
    expect(inset).toMatch(/calc\(c \* 0\.2\) h \/ 1\)\)$/)
  })

  it('keeps bg.muted opaque so it can back fades and pinned content', () => {
    const muted = appearanceColors.bg.muted.value

    expect(muted).not.toBe('{colors.bg.inset}')
    expect(muted.match(/h \/ 1\)/g)).toHaveLength(2)
  })

  it('registers base as a color palette despite Chakra reserving the name', () => {
    expect(defaultSystem.token('colors.base.solid')).toContain('light-dark(')
    expect(defaultSystem.token('colors.base.contrast')).toContain('light-dark(')
    expect(defaultSystem.tokens.colorPaletteMap.get('base')).toBeDefined()
  })

  it('keeps the appearance variable graph within its input budget', () => {
    const variables = new Set(
      Object.values(appearanceGlobalCss).flatMap((styles) =>
        Object.keys(styles).filter((property) => property.startsWith('--sui-')),
      ),
    )

    expect(variables.size).toBeLessThanOrEqual(13)
    expect(
      [...variables].some(
        (variable) =>
          variable.startsWith('--sui-profile-') ||
          /-(light|dark)$/.test(variable),
      ),
    ).toBe(false)
  })
})

describe('shared scale tokens', () => {
  it('exposes a control size track and role radii', () => {
    expect(defaultSystem.token('sizes.control.sm')).toBeTruthy()
    expect(defaultSystem.token('sizes.control.md')).toBeTruthy()
    expect(defaultSystem.token('sizes.control.lg')).toBeTruthy()
    expect(defaultSystem.token('radii.control')).toBeTruthy()
    expect(defaultSystem.token('radii.panel')).toBeTruthy()
    expect(defaultSystem.token('durations.motion.fast')).toBe('var(--motion-fast)')
    expect(defaultSystem.token('colors.shadow')).toBeTruthy()
  })
})
