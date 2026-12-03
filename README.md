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
| Page background | `#EFF1EA` | `#202824` |
| Sidebar | `#E7EAE3` | `#28332D` |
| Content background | `#F4F6EF` | `#28332D` |
| Input background | `#F7F9F2` | `#303D35` |
| Primary text | `#2C322E` | `#E2E8DF` |
| Secondary text | `#525B53` | `#A5B2A7` |
| Primary accent | `#3D6249` | `#8DB9A0` |
| Border | `#CCD2CA` | `#435248` |
| Code background | `#E9ECE3` | `#1B231F` |
| Selected background | `#DCE7DD` | `#3B5145` |
| Hover wash | `#E2E5DD` | `#2E3A33` |
| Success | `#3C6849` | `#8DB9A0` |
| Warning | `#755226` | `#D6AD72` |
| Error | `#98403B` | `#E08C85` |
| Info | `#38657A` | `#8DB9D0` |
| Button label on accent | `#F7FAF3` | `#202824` |

Code syntax, by token:

| Token | Light — Comfort Light | Dark — Deep Forest |
|---|---|---|
| Keyword | `#6E5480` | `#C4A7E7` |
| String | `#3B5D3B` | `#A8C995` |
| Number / constant | `#74521F` | `#D6AD72` |
| Function | `#38657A` | `#8DB9D0` |
| Comment | `#525C54` | `#84948A` |
| Variable | `#2C322E` | `#E2E8DF` |
| Type | `#3F5F49` | `#A8C995` |
| Punctuation / operator | `#525B53` | `#A5B2A7` |

## Install

From the plugin market — open **Settings → Plugins → Add plugin** and paste the
GitHub address:

```
github:595708049/dsh-warm-charcoal-theme
```

From a shell, the same source as a spec (the market shows this exact line):

```
dsh plugin --profile web add github:595708049/dsh-warm-charcoal-theme
```

From a checkout you already have, point at the directory — absolute path:

```
dsh plugin --profile web add /absolute/path/to/dsh-warm-charcoal-theme
```

Fully offline, from the packed tarball:

```
dsh plugin --profile web add /absolute/path/to/dsh-warm-charcoal-theme-1.0.0.tgz
```

Then reload the web UI. The palette applies immediately; switch between light and dark in **Settings → General → Appearance**.

The plugin adds no settings page of its own — switching, following the system and remembering the choice all happen in that existing Appearance row.

| Appearance switch — light | Appearance switch — dark |
|---|---|
| ![Appearance in light](assets/screenshots/settings-light.png) | ![Appearance in dark](assets/screenshots/settings-dark.png) |

## How the light palette is tuned for long sessions

The light palette is not simply "a light grey". Every value is chosen against four numbers: lightness, saturation, the step between surfaces, and the contrast of each pair of colours that actually meet on screen.

- **No paper white.** The brightest surface is the input field at `#F7F9F2` (L\* 97.6). The page sits at L\* 94.8 and the sidebar at L\* 92.3, so the whole interface stays below the glare of a white paper background (L\* 100) while never looking grey or muddy.
- **Low saturation.** Every surface is a grey-green in the 5–23 % saturation band. Saturated areas force the eye to re-adapt when it moves between surfaces, and they leave coloured after-images; a near-neutral field does not.
- **Short steps between surfaces.** Sidebar 92.3 → code 93.0 → page 94.8 → content 96.6 → input 97.6. Adjacent surfaces differ by 1.5–4 L\*: enough to read the structure, shallow enough that scanning the window does not feel like walking over bright plates.
- **One continuous canvas.** The page colour runs behind the composer and around the sidebar, instead of stacking a bright card on a darker field.
- **Comfortable body text, not thin grey.** Primary text is `#2C322E` at 11.51:1 on the page. On a brighter canvas the eye needs more weight, so the text is darkened rather than lightened; secondary text stays at 6.19:1 on the page and never drops below 5.42:1 on any surface.
- **A button that does not glare.** The filled button label is `#F7FAF3`, not pure white — a 255/255/255 label on a mid accent turns the button into a small light source in an otherwise matt field.
- **Code that is darker than the page.** The code surface `#E9ECE3` (L\* 93.0) is the darkest light surface, so a code block reads as a recessed panel, and the syntax colours are darkened until every token clears 4.5:1 on it.

## What it does

- Registers a token override through the client `theme` service (`ctx.theme.overrideTokens`) for both color schemes at once.
- Covers the alias layer (`--dsw-alias-*`) and the static colour ramps (`--dsw-static-neutral-*`, `--dsw-static-neutral-bluish-*`, `--dsw-static-deepseek-*`, `--dsw-static-blue-*`). Components in the harness read the static ramps directly in a few places, so overriding only the alias layer would leave cool-grey patches behind.
- Recolors the boot canvas. The server-rendered HTML hardcodes a `#fff` light canvas and a `#151517` dark canvas before the React tree mounts; both are repainted with the theme surface so no pure white or pure black frame flashes on load. The root text colour is repainted for the same reason, and the browser default `hr` colour is replaced by the theme border.
- Recolors code syntax by restating the nine `--shiki-token-*` variables of the built-in highlighter, one set for light and one for dark, and by wiring the highlighter's foreground/background indirections to the theme's own text and code surfaces.
- Recolors the text selection highlight in both schemes.
- On a profile that has never stored a preference, selects light once, so a first visit opens in Comfort Light. After that the stored preference — light, dark or system — is respected and never overwritten.
- Switching through the Appearance row repaints the whole interface on the spot, with no reload, and the choice is stored so it survives a reload and an app restart.

## Contrast

Normal text is measured against the surface it actually renders on. Every pair below clears WCAG 2.2 AA (4.5:1); the lowest normal-text pair in the light palette is 5.42:1.

| Pair | Comfort Light | Deep Forest |
|---|---|---|
| Primary text on page background | 11.51:1 | 12.11:1 |
| Primary text on content background | 12.03:1 | 10.52:1 |
| Primary text on selected background | 10.31:1 | 6.88:1 |
| Secondary text on content background | 6.47:1 | 5.95:1 |
| Secondary text on sidebar | 5.80:1 | 5.95:1 |
| Secondary text on hover wash | 5.53:1 | 5.38:1 |
| Secondary text on code background | 5.90:1 | 7.29:1 |
| Primary accent on content background | 6.34:1 | 5.98:1 |
| Warning accent on content background | 6.44:1 | 6.29:1 |
| Button label on a filled accent button | 6.55:1 | 6.89:1 |
| Success on content background | 5.90:1 | 5.98:1 |
| Error on content background | 6.16:1 | 5.16:1 |
| Border against content background | 1.41:1 | 1.59:1 |

State tints are checked the same way, with the state colour drawn on its own tint: success 5.19:1, error 5.18:1, warning 5.62:1, info 5.06:1.

Code syntax, measured on the code background it renders on (`#E9ECE3` light, `#1B231F` dark): keyword 5.42:1 / 7.67:1, string 6.24:1 / 8.76:1, number 5.92:1 / 7.71:1, function 5.31:1 / 7.64:1, comment 5.82:1 / 5.04:1, variable 10.96:1 / 12.89:1, type 5.97:1 / 8.76:1, punctuation 5.90:1 / 7.29:1.

The border ratio is not a text pair; borders are decorative separators here, and the harness also distinguishes surfaces by fill, not only by outline. No important text is dimmed with `opacity`; the only opacity-reduced control is the send button while the composer is empty, which is the harness's own disabled style.

### Code size

Font size is not a token: the harness derives it from **Settings → General → 字号大小** (`--dsh-code-font-size` on `document.body`, 11px at the default content size of 14px), and line-height follows the block (`19px`, ratio 1.73). A theme can only override colours without fighting the user's own size setting, so the code size is left to that setting. Raising 字号大小 increases the code size with it.

## Requirements

- DeepSeek Harness with the `ui-theme` client plugin (bundled).
- The `@deepseek-ai/dsh-client-ui-theme` and `@deepseek-ai/dsh-client-ui-settings` packages are declared as optional peer dependencies; the harness supplies them.

## License

MIT
