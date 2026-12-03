# Warm Sand / Warm Charcoal theme for DeepSeek Harness

A palette plugin for DeepSeek Harness built for long reading, coding and AI-chat sessions under ordinary indoor lighting. It does not add a new theme id and does not change layout or behaviour: it overrides the design tokens of the two built-in themes, so the existing **Settings → General → Appearance** switch keeps working and the harness keeps remembering the choice.

- **Warm Sand** (light) — a warm beige canvas with a deep umber accent, no pure white anywhere, darkened code highlighting.
- **Warm Charcoal** (dark) — a coffee-grey canvas with a warm gold accent, no pure black anywhere.
- Warm syntax highlighting for code blocks and inline code.

This is a visual-comfort palette. It does not claim to prevent myopia or treat any eye condition.

| Light — Warm Sand | Dark — Warm Charcoal |
|---|---|
| ![Light](assets/screenshots/light.png) | ![Dark](assets/screenshots/dark.png) |

| | Light — Warm Sand | Dark — Warm Charcoal |
|---|---|---|
| Page background | `#F4F0E6` | `#221E1A` |
| Sidebar | `#EDE7DA` | `#2B2621` |
| Content background | `#F8F4EB` | `#2B2621` |
| Input background | `#FBF8F2` | `#332D26` |
| Primary text | `#322D24` | `#E7E0D4` |
| Secondary text | `#5C5446` | `#BAB0A2` |
| Primary accent | `#7E4F2B` | `#D2A877` |
| Border | `#D6CEBE` | `#443C33` |
| Code background | `#F0EADD` | `#1B1713` |
| Selected background | `#EADFCB` | `#483A2A` |
| Hover wash | `#EFE9DC` | `#2F2922` |
| Success | `#5A6B33` | `#A9BE7A` |
| Warning | `#7A4F16` | `#DDB273` |
| Error | `#9C3F35` | `#E0928A` |
| Info | `#3F6076` | `#93B7CC` |
| Button label on accent | `#FBF8F2` | `#221E1A` |

Code syntax, by token:

| Token | Light — Warm Sand | Dark — Warm Charcoal |
|---|---|---|
| Keyword | `#7A4E6B` | `#C7A0D8` |
| String | `#4C6132` | `#A8C48A` |
| Number / constant | `#7A4F16` | `#D8AE72` |
| Function | `#3B5D74` | `#8FB8D0` |
| Comment | `#5C5446` | `#9A9082` |
| Variable | `#322D24` | `#E7E0D4` |
| Type | `#54662F` | `#B5C98F` |
| Punctuation / operator | `#5C5446` | `#BAB0A2` |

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
dsh plugin --profile web add /absolute/path/to/dsh-warm-charcoal-theme-1.2.0.tgz
```

Then reload the web UI. The palette applies immediately; switch between light and dark in **Settings → General → Appearance**.

The plugin adds no settings page of its own — switching, following the system and remembering the choice all happen in that existing Appearance row.

| Appearance switch — light | Appearance switch — dark |
|---|---|
| ![Appearance in light](assets/screenshots/settings-light.png) | ![Appearance in dark](assets/screenshots/settings-dark.png) |

## How the light palette is tuned for long sessions

The light palette is not simply "a warm light grey". Every value is chosen against four numbers: lightness, chroma, the step between surfaces, and the contrast of each pair of colours that actually meet on screen.

- **Warm, not orange.** Every neutral surface sits in the 70–85° orange-yellow hue band with chroma held to 2–7, so it reads as sand or paper rather than orange, and never as a cool grey. Chroma that high is enough to remove the blue cast of a grey UI; higher chroma starts to tint white text and icons.
- **No paper white.** The brightest surface is the input field at `#FBF8F2` (L\* 97.7). The page sits at L\* 94.9 and the sidebar at L\* 91.8, so the whole interface stays below the glare of a white paper background (L\* 100) while never looking muddy.
- **Short steps between surfaces.** Sidebar 91.8 → code 92.8 → page 94.9 → content 96.3 → input 97.7. Adjacent surfaces differ by 1–3 L\*: enough to read the structure, shallow enough that scanning the window does not feel like walking over bright plates.
- **One continuous canvas.** The page colour runs behind the composer and around the sidebar, instead of stacking a bright card on a darker field.
- **A deep umber accent, not a light ochre.** A lighter ochre at this hue only reaches 4.43:1 on the selected tint, while `#7E4F2B` clears 5.23:1 there and 6.52:1 for the button label. The accent is warm without turning into a highlight.
- **Comfortable body text, not thin grey.** Primary text is `#322D24` at 12.01:1 on the page. On a brighter canvas the eye needs more weight, so the text is darkened rather than lightened; secondary text stays at 6.56:1 on the page and never drops below 5.23:1 on any surface.
- **A button that does not glare.** The filled button label is `#FBF8F2`, not pure white — a 255/255/255 label on a mid accent turns the button into a small light source in an otherwise matt field.
- **Code that is darker than the page.** The code surface `#F0EADD` (L\* 92.8) is the darkest light surface, so a code block reads as a recessed panel, and the syntax colours are darkened until every token clears 4.5:1 on it.

## What it does

- Registers a token override through the client `theme` service (`ctx.theme.overrideTokens`) for both color schemes at once.
- Covers the alias layer (`--dsw-alias-*`) and the static colour ramps (`--dsw-static-neutral-*`, `--dsw-static-neutral-bluish-*`, `--dsw-static-deepseek-*`, `--dsw-static-blue-*`). Components in the harness read the static ramps directly in a few places, so overriding only the alias layer would leave cool-grey patches behind.
- Recolors the boot canvas. The server-rendered HTML hardcodes a `#fff` light canvas and a `#151517` dark canvas before the React tree mounts; both are repainted with the theme surface so no pure white or pure black frame flashes on load. The root text colour is repainted for the same reason, and the browser default `hr` colour is replaced by the theme border.
- Recolors code syntax by restating the nine `--shiki-token-*` variables of the built-in highlighter, one set for light and one for dark, and by wiring the highlighter's foreground/background indirections to the theme's own text and code surfaces.
- Recolors the text selection highlight in both schemes.
- On a profile that has never stored a preference, selects light once, so a first visit opens in Warm Sand. After that the stored preference — light, dark or system — is respected and never overwritten.
- Switching through the Appearance row repaints the whole interface on the spot, with no reload, and the choice is stored so it survives a reload and an app restart.

## Contrast

Normal text is measured against the surface it actually renders on. Every pair below clears WCAG 2.2 AA (4.5:1); the lowest normal-text pair in the light palette is 5.23:1.

| Pair | Warm Sand | Warm Charcoal |
|---|---|---|
| Primary text on page background | 12.01:1 | 12.62:1 |
| Primary text on content background | 12.45:1 | 11.42:1 |
| Primary text on selected background | 10.36:1 | 8.36:1 |
| Secondary text on content background | 6.80:1 | 7.00:1 |
| Secondary text on sidebar | 6.06:1 | 7.00:1 |
| Secondary text on hover wash | 6.17:1 | 6.72:1 |
| Secondary text on code background | 6.23:1 | 8.33:1 |
| Primary accent on content background | 6.29:1 | 6.85:1 |
| Warning accent on content background | 6.47:1 | 7.63:1 |
| Button label on a filled accent button | 6.52:1 | 7.57:1 |
| Success on content background | 5.34:1 | 7.37:1 |
| Error on content background | 6.02:1 | 6.17:1 |
| Border against content background | 1.42:1 | 1.38:1 |

Code syntax, measured on the code background it renders on (`#F0EADD` light, `#1B1713` dark): keyword 5.60:1 / 8.02:1, string 5.72:1 / 9.27:1, number 5.92:1 / 8.67:1, function 5.83:1 / 8.43:1, comment 6.23:1 / 5.67:1, variable 11.40:1 / 13.58:1, type 5.28:1 / 9.94:1, punctuation 6.23:1 / 8.33:1.

The border ratio is not a text pair; borders are decorative separators here, and the harness also distinguishes surfaces by fill, not only by outline. No important text is dimmed with `opacity`; the only opacity-reduced control is the send button while the composer is empty, which is the harness's own disabled style.

### Code size

Font size is not a token: the harness derives it from **Settings → General → 字号大小** (`--dsh-code-font-size` on `document.body`, 11px at the default content size of 14px), and line-height follows the block (`19px`, ratio 1.73). A theme can only override colours without fighting the user's own size setting, so the code size is left to that setting. Raising 字号大小 increases the code size with it.

## Requirements

- DeepSeek Harness with the `ui-theme` client plugin (bundled).
- The `@deepseek-ai/dsh-client-ui-theme` and `@deepseek-ai/dsh-client-ui-settings` packages are declared as optional peer dependencies; the harness supplies them.

## License

MIT
