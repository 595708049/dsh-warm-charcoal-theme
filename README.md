# Comfort Light / Deep Forest theme for DeepSeek Harness

A palette plugin for DeepSeek Harness built for long reading, coding and AI-chat sessions under ordinary indoor lighting. It does not add a new theme id and does not change layout or behaviour: it overrides the design tokens of the two built-in themes, so the existing **Settings → General → Appearance** switch keeps working and the harness keeps remembering the choice.

- **Comfort Light** (light) — low-saturation neutral grey-green surfaces, no pure white anywhere, dark code highlighting.
- **Deep Forest** (dark) — desaturated forest grey-green, no pure black anywhere.
- Soft syntax highlighting for code blocks and inline code.

This is a visual-comfort palette. It does not claim to prevent myopia or treat any eye condition.

| Light — Comfort Light | Dark — Deep Forest |
|---|---|
| ![Light](assets/screenshots/light.png) | ![Dark](assets/screenshots/dark.png) |

| | Light — Comfort Light | Dark — Deep Forest |
|---|---|---|
| Page background | `#EDEEEB` | `#202824` |
| Sidebar | `#E5E7E2` | `#28332D` |
| Content background | `#F4F5F1` | `#28332D` |
| Input background | `#F7F8F5` | `#303D35` |
| Primary text | `#343A36` | `#E2E8DF` |
| Secondary text | `#626B64` | `#A5B2A7` |
| Primary accent | `#4C6E59` | `#8DB9A0` |
| Border | `#D3D8D1` | `#435248` |
| Code background | `#E7EAE5` | `#1B231F` |
| Selected background | `#DCE5DC` | `#3B5145` |
| Success | `#477653` | `#8DB9A0` |
| Warning | `#7E5A2E` | `#D6AD72` |
| Error | `#A34843` | `#E08C85` |
| Info | `#416F85` | `#8DB9D0` |

Code syntax, by token:

| Token | Light — Comfort Light | Dark — Deep Forest |
|---|---|---|
| Keyword | `#795C8A` | `#C4A7E7` |
| String | `#3F633F` | `#A8C995` |
| Number / constant | `#7C5A28` | `#D6AD72` |
| Function | `#416F85` | `#8DB9D0` |
| Comment | `#58635B` | `#84948A` |
| Variable | `#343A36` | `#E2E8DF` |
| Type | `#43644F` | `#A2C9B3` |

## Install

Pick whichever line matches where you are installing from.

From the plugin market — open **Settings → Plugins → Add plugin** and paste:

```
https://github.com/595708049/dsh-warm-charcoal-theme
```

From a shell, the same source as a spec:

```
dsh plugin add https://github.com/595708049/dsh-warm-charcoal-theme
```

If the package is published to npm, the short form works too:

```
dsh plugin add dsh-warm-charcoal-theme
```

From a checkout you already have, point at the directory (absolute path):

```
dsh plugin add /absolute/path/to/dsh-warm-charcoal-theme
```

Fully offline, from a packed tarball:

```
dsh plugin add /absolute/path/to/dsh-warm-charcoal-theme-1.0.0.tgz
```

Then reload the web UI. The palette applies immediately; switch between light and dark in **Settings → General → Appearance**.

The plugin adds no settings page of its own — switching, following the system and remembering the choice all happen in that existing Appearance row.

| Appearance switch — light | Appearance switch — dark |
|---|---|
| ![Appearance in light](assets/screenshots/settings-light.png) | ![Appearance in dark](assets/screenshots/settings-dark.png) |

## What it does

- Registers a token override through the client `theme` service (`ctx.theme.overrideTokens`) for both color schemes at once.
- Covers the alias layer (`--dsw-alias-*`) and the static colour ramps (`--dsw-static-neutral-*`, `--dsw-static-neutral-bluish-*`, `--dsw-static-deepseek-*`, `--dsw-static-blue-*`). Components in the harness read the static ramps directly in a few places, so overriding only the alias layer would leave cool-grey patches behind.
- Recolors the boot canvas. The server-rendered HTML hardcodes a `#fff` light canvas and a `#151517` dark canvas before the React tree mounts; both are repainted with the theme surface so no pure white or pure black frame flashes on load. The root text colour is repainted for the same reason, and the browser default `hr` colour is replaced by the theme border.
- Recolors code syntax by restating the nine `--shiki-token-*` variables of the built-in highlighter, one set for light and one for dark, and by wiring the highlighter's foreground/background indirections to the theme's own text and code surfaces.
- Recolors the text selection highlight in both schemes.
- On a profile that has never stored a preference, selects light once, so a first visit opens in Comfort Light. After that the stored preference — light, dark or system — is respected and never overwritten.
- Switching through the Appearance row repaints the whole interface on the spot, with no reload, and the choice is stored so it survives a reload and an app restart.

## Contrast

Normal text is measured against the surface it actually renders on. Every pair below clears WCAG 2.2 AA (4.5:1) except the two marked rows, which the palette cannot fix without deviating from the requested HEX values — see *Known shortfall*.

| Pair | Comfort Light | Deep Forest |
|---|---|---|
| Primary text on page background | 9.99:1 | 12.11:1 |
| Primary text on content background | 10.63:1 | 10.52:1 |
| Primary text on selected background | 9.02:1 | 6.88:1 |
| Secondary text on content background | 5.04:1 | 5.95:1 |
| Secondary text on sidebar | **4.43:1** | 5.95:1 |
| Secondary text on hover wash | **4.44:1** | 5.38:1 |
| Secondary text on code background | 4.54:1 | 7.29:1 |
| Primary accent on content background | 5.21:1 | 5.98:1 |
| Warning accent on content background | 5.66:1 | 6.29:1 |
| Button label on a filled accent button | 5.70:1 | 6.89:1 |
| Success on content background | 4.81:1 | 5.98:1 |
| Error on content background | 5.38:1 | 5.16:1 |
| Border against content background | 1.32:1 | 1.59:1 |

Code syntax, measured on the code background it renders on (`#E7EAE5` light, `#1B231F` dark): keyword 4.66:1 / 7.67:1, string 5.64:1 / 8.76:1, number 5.16:1 / 7.71:1, function 4.51:1 / 7.64:1, comment 5.16:1 / 5.04:1, variable 9.59:1 / 12.89:1, type 5.45:1 / 8.83:1.

The border ratio is not a text pair; borders are decorative separators here, and the harness also distinguishes surfaces by fill, not only by outline.

### Known shortfall

`#626B64` secondary text on the `#E5E7E2` sidebar reaches only 4.43:1, and on the `#E3E8E1` hover wash 4.44:1 — both just under 4.5:1. These are the only normal-text pairs in the light palette below AA. Two non-destructive options exist, and both change a requested HEX:

- darken the secondary text to `#5E675F` (4.71:1 on the sidebar, 4.72:1 on the hover wash), or
- lighten the sidebar to `#E8EAE5` (4.55:1, brand on sidebar then 4.71:1).

Neither is applied, because the palette is delivered exactly as specified.

### Code size

The spec this palette was built for suggests 14–15px code at 1.5–1.7 line-height. Font size is not a token: the harness derives it from **Settings → General → 字号大小** (`--dsh-code-font-size` on `document.body`, 11px at the default content size of 14px), and line-height follows the block (`19px`, ratio 1.73). A theme can only override colours without fighting the user's own size setting, so the code size is left to that setting and the ratio is reported here instead of being forced.

## Requirements

- DeepSeek Harness with the `ui-theme` client plugin (bundled).
- The `@deepseek-ai/dsh-client-ui-theme` and `@deepseek-ai/dsh-client-ui-settings` packages are declared as optional peer dependencies; the harness supplies them.

## License

MIT
