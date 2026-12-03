# Comfort Light / Deep Forest theme for DeepSeek Harness

A palette plugin for DeepSeek Harness built for long reading, coding and AI-chat sessions under ordinary indoor lighting. It does not add a new theme id and does not change layout or behaviour: it overrides the design tokens of the two built-in themes, so the existing **Settings → General → Appearance** switch keeps working and the harness keeps remembering the choice.

- **Comfort Light** (light) — low-saturation neutral grey-green surfaces, no pure white anywhere, darkened code highlighting.
- **Deep Forest** (dark) — desaturated forest grey-green, no pure black anywhere.
- Soft syntax highlighting for code blocks and inline code.

This is a visual-comfort palette. It does not claim to prevent myopia or treat any eye condition.

| Light — Comfort Light | Dark — Deep Forest |
|---|---|
| ![Light](assets/screenshots/light.png) | ![Dark](assets/screenshots/dark.png) |

| | Light — Comfort Light | Dark — Deep Forest |
|---|---|---|
| Page background | `#E7E9E2` | `#202824` |
| Sidebar | `#DFE2DA` | `#28332D` |
| Content background | `#EEF0E9` | `#28332D` |
| Input background | `#F1F3EC` | `#303D35` |
| Primary text | `#313733` | `#E2E8DF` |
| Secondary text | `#59625B` | `#A5B2A7` |
| Primary accent | `#43684F` | `#8DB9A0` |
| Border | `#C9CFC7` | `#435248` |
| Code background | `#E1E5DD` | `#1B231F` |
| Selected background | `#D2DFD3` | `#3B5145` |
| Hover wash | `#D8DCD3` | `#2E3A33` |
| Success | `#3C6849` | `#8DB9A0` |
| Warning | `#755226` | `#D6AD72` |
| Error | `#98403B` | `#E08C85` |
| Info | `#38657A` | `#8DB9D0` |
| Button label on accent | `#F4F7F1` | `#202824` |

Code syntax, by token:

| Token | Light — Comfort Light | Dark — Deep Forest |
|---|---|---|
| Keyword | `#6E5480` | `#C4A7E7` |
| String | `#3B5D3B` | `#A8C995` |
| Number / constant | `#74521F` | `#D6AD72` |
| Function | `#38657A` | `#8DB9D0` |
| Comment | `#525C54` | `#84948A` |
| Variable | `#313733` | `#E2E8DF` |
| Type | `#3F5F49` | `#A2C9B3` |
| Punctuation / operator | `#59625B` | `#A5B2A7` |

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

## How the light palette is tuned for long sessions

The light palette is not simply "a light grey". Every value is chosen against four numbers: lightness, saturation, the step between surfaces, and the contrast of each pair of colours that actually meet on screen.

- **No paper white.** The brightest surface is the input field at `#F1F3EC` (L\* 95.5). The page sits at L\* 92.0 and the sidebar at L\* 89.5, so the whole interface stays below the glare threshold of a white paper background (L\* 100).
- **Low saturation.** Every surface is a grey-green in the 5–23 % saturation band. Saturated areas force the eye to re-adapt when it moves between surfaces, and they leave coloured after-images; a near-neutral field does not.
- **Short steps between surfaces.** Sidebar 89.5 → code 90.4 → page 92.0 → content 94.5 → input 95.5. Adjacent surfaces differ by 1.5–4 L\*: enough to read the structure, shallow enough that scanning the window does not feel like walking over bright plates.
- **One continuous canvas.** The page colour runs behind the composer and around the sidebar, instead of stacking a bright card on a darker field.
- **Comfortable body text, not thin grey.** Primary text is `#313733` at 9.94:1 on the page. On a dimmer canvas the eye needs more weight, so the text is darkened rather than lightened; secondary text stays at 5.16:1 on the page and never drops below 4.5:1 on any surface.
- **A button that does not glare.** The filled button label is `#F4F7F1`, not pure white — a 255/255/255 label on a mid accent turns the button into a small light source in an otherwise matt field.
- **Code that is darker than the page.** The code surface `#E1E5DD` is the darkest light surface, so a code block reads as a recessed panel, and the syntax colours are darkened until every token clears 4.5:1 on it.

## What it does

- Registers a token override through the client `theme` service (`ctx.theme.overrideTokens`) for both color schemes at once.
- Covers the alias layer (`--dsw-alias-*`) and the static colour ramps (`--dsw-static-neutral-*`, `--dsw-static-neutral-bluish-*`, `--dsw-static-deepseek-*`, `--dsw-static-blue-*`). Components in the harness read the static ramps directly in a few places, so overriding only the alias layer would leave cool-grey patches behind.
- Recolors the boot canvas. The server-rendered HTML hardcodes a `#fff` light canvas and a `#151517` dark canvas before the React tree mounts; both are repainted with the theme surface so no pure white or pure black frame flashes on load. The root text colour is repainted for the same reason, and the browser default `hr` colour is replaced by the theme border.
- Recolors code syntax by restating the nine `--shiki-token-*` variables of the built-in highlighter, one set for light and one for dark, and by wiring the highlighter's foreground/background indirections to the theme's own text and code surfaces.
- Recolors the text selection highlight in both schemes.
- On a profile that has never stored a preference, selects light once, so a first visit opens in Comfort Light. After that the stored preference — light, dark or system — is respected and never overwritten.
- Switching through the Appearance row repaints the whole interface on the spot, with no reload, and the choice is stored so it survives a reload and an app restart.

## Contrast

Normal text is measured against the surface it actually renders on. Every pair below clears WCAG 2.2 AA (4.5:1); the lowest normal-text pair in the light palette is 4.54:1.

| Pair | Comfort Light | Deep Forest |
|---|---|---|
| Primary text on page background | 9.94:1 | 12.11:1 |
| Primary text on content background | 10.60:1 | 10.52:1 |
| Primary text on selected background | 8.83:1 | 6.88:1 |
| Secondary text on content background | 5.50:1 | 5.95:1 |
| Secondary text on sidebar | 4.82:1 | 5.95:1 |
| Secondary text on hover wash | 4.54:1 | 5.38:1 |
| Secondary text on code background | 4.95:1 | 7.29:1 |
| Primary accent on content background | 5.49:1 | 5.98:1 |
| Warning accent on content background | 6.11:1 | 6.29:1 |
| Button label on a filled accent button | 5.83:1 | 6.89:1 |
| Success on content background | 5.59:1 | 5.98:1 |
| Error on content background | 5.84:1 | 5.16:1 |
| Border against content background | 1.38:1 | 1.59:1 |

State tints are checked the same way, with the state colour drawn on its own tint: success 5.19:1, error 5.18:1, warning 5.62:1, info 5.06:1.

Code syntax, measured on the code background it renders on (`#E1E5DD` light, `#1B231F` dark): keyword 5.07:1 / 7.67:1, string 5.85:1 / 8.76:1, number 5.54:1 / 7.71:1, function 4.97:1 / 7.64:1, comment 5.45:1 / 5.04:1, variable 9.54:1 / 12.89:1, type 5.59:1 / 8.83:1, punctuation 4.95:1 / 7.29:1.

The border ratio is not a text pair; borders are decorative separators here, and the harness also distinguishes surfaces by fill, not only by outline. No important text is dimmed with `opacity`; the only opacity-reduced control is the send button while the composer is empty, which is the harness's own disabled style.

### Code size

Font size is not a token: the harness derives it from **Settings → General → 字号大小** (`--dsh-code-font-size` on `document.body`, 11px at the default content size of 14px), and line-height follows the block (`19px`, ratio 1.73). A theme can only override colours without fighting the user's own size setting, so the code size is left to that setting. Raising 字号大小 increases the code size with it.

## Requirements

- DeepSeek Harness with the `ui-theme` client plugin (bundled).
- The `@deepseek-ai/dsh-client-ui-theme` and `@deepseek-ai/dsh-client-ui-settings` packages are declared as optional peer dependencies; the harness supplies them.

## License

MIT
