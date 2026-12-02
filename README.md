# Soft Ivory / Deep Forest theme for DeepSeek Harness

A palette plugin for DeepSeek Harness built for long reading, coding and AI-chat sessions. It does not add a new theme id and does not change layout or behaviour: it overrides the design tokens of the two built-in themes, so the existing **Settings → General → Appearance** switch keeps working and the harness keeps remembering the choice.

- **Soft Ivory** (light) — warm ivory surfaces, no pure white anywhere.
- **Deep Forest** (dark) — desaturated forest grey-green, no pure black anywhere.
- Soft syntax highlighting for code blocks and inline code.

| Light — Soft Ivory | Dark — Deep Forest |
|---|---|
| ![Light](assets/screenshots/light.png) | ![Dark](assets/screenshots/dark.png) |

| | Light — Soft Ivory | Dark — Deep Forest |
|---|---|---|
| Page background | `#F4F1E9` | `#202824` |
| Sidebar | `#EEECE4` | `#28332D` |
| Content background | `#FAF8F3` | `#28332D` |
| Input background | `#FAF8F3` | `#303D35` |
| Primary text | `#343A35` | `#E2E8DF` |
| Secondary text | `#626B64` | `#A5B2A7` |
| Primary accent | `#456B5A` | `#8DB9A0` |
| Secondary accent | `#80512F` | `#D6AD72` |
| Border | `#D9D5CA` | `#435248` |
| Code background | `#EEECE4` | `#1B231F` |
| Selected background | `#E1E8DE` | `#3B5145` |
| Success | `#47765B` | `#8DB9A0` |
| Warning | `#80512F` | `#D6AD72` |
| Error | `#A94442` | `#E08C85` |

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
- Recolors the boot canvas. The server-rendered HTML hardcodes a `#fff` light canvas and a `#151517` dark canvas before the React tree mounts; both are repainted with the theme surface so no pure white or pure black frame flashes on load.
- Recolors code syntax by restating the nine `--shiki-token-*` variables of the built-in highlighter, one set for light and one for dark.
- On a profile that has never stored a preference, selects light once, so a first visit opens in Soft Ivory. After that the stored preference — light, dark or system — is respected and never overwritten.
- Switching through the Appearance row repaints the whole interface on the spot, with no reload, and the choice is stored so it survives a reload and an app restart.

## Contrast

Every normal-text pair reaches WCAG AA (4.5:1) or better, measured against the surface it actually renders on.

| Pair | Soft Ivory | Deep Forest |
|---|---|---|
| Primary text on page background | 10.32:1 | 12.11:1 |
| Primary text on content background | 10.98:1 | 10.52:1 |
| Primary text on selected background | 9.32:1 | 6.88:1 |
| Secondary text on content background | 5.20:1 | 5.95:1 |
| Secondary text on sidebar | 4.66:1 | 5.95:1 |
| Secondary text on hover wash | 4.59:1 | 5.38:1 |
| Primary accent on content background | 5.65:1 | 5.98:1 |
| Secondary accent on content background | 6.31:1 | 6.29:1 |
| Button label on a filled accent button | 5.65:1 | 6.89:1 |
| Success on content background | 4.93:1 | 5.98:1 |
| Error on content background | 5.51:1 | 5.16:1 |

Code syntax, measured on the code background it renders on (`#EEECE4` light, `#1B231F` dark): keyword 5.71:1 / 7.67:1, string 4.76:1 / 8.76:1, number 4.73:1 / 7.71:1, function 5.69:1 / 7.64:1, comment 4.83:1 / 5.04:1, variable 9.85:1 / 12.89:1, punctuation 4.66:1 / 7.29:1.

## Requirements

- DeepSeek Harness with the `ui-theme` client plugin (bundled).
- The `@deepseek-ai/dsh-client-ui-theme` and `@deepseek-ai/dsh-client-ui-settings` packages are declared as optional peer dependencies; the harness supplies them.

## License

MIT
