window.__ModuleLoader__.load({
  id: 'dsh-warm-charcoal-theme',
  factory() {
    const PACKAGE = 'dsh-warm-charcoal-theme';
    const SETTINGS_NS = 'ui-theme';
    const PREFERENCE_FIELD = 'preference';

    // ---- Semantic palette --------------------------------------------------
    // Light = Comfort Light (舒适亮色) — the requested HEX values, lowered as a
    //         whole to an eye-comfort level (see "Eye-comfort tuning" below).
    // Dark  = Deep Forest   (深林绿)   — untouched by this pass.
    //
    // EYE-COMFORT TUNING (the numbers the palette is built on):
    //   * Every surface sits BELOW L* 96 and the page at L* 92.0, so no large
    //     area ever reaches paper-white. Relative luminance of the page is 5.2%
    //     lower than the previous revision (L* was 93.9).
    //   * Saturation stays in the 5-23% band: a low-saturation grey-green, no
    //     saturated tint anywhere, so there is no coloured after-image.
    //   * Surfaces are separated by 1.5-4 L* only (sidebar 89.5 / code 90.4 /
    //     page 92.0 / card 94.5 / input 95.5): enough to read the structure,
    //     shallow enough for long sessions.
    //   * The canvas left of the sidebar and behind the composer is the SAME
    //     page colour, so there is one continuous field instead of stacked
    //     bright plates.
    //   * Body text is #313733 at 9.94:1 on the page — darker than 7:1 on
    //     purpose: on a dimmer canvas the eye needs more weight, not less.
    //   * Every text/surface pair clears WCAG AA 4.5:1 (min 4.53:1); body text
    //     clears AAA for large text and is close to 7:1 everywhere.
    const LIGHT = {
      page: '#E7E9E2',        // 页面背景            L* 92.0
      sidebar: '#DFE2DA',     // 左侧导航栏          L* 89.5
      card: '#EEF0E9',        // 内容 / AI 回复区域  L* 94.5
      cardAlt: '#E7EAE2',     // derived: nested surface, one step below `surface`
      input: '#F1F3EC',       // 输入框              L* 95.5 (the brightest surface)
      code: '#E1E5DD',        // 代码块              L* 90.4
      text: '#313733',        // 主文字              9.94:1 on page
      textSub: '#59625B',     // 次级文字            5.16:1 on page
      textDim: '#59625B',     // 占位符 / 弱化标记（与次级文字同值）
      border: '#C9CFC7',      // 边框                L* 82.5
      accent: '#43684F',      // 主强调色            5.15:1 on page
      accentHover: '#385845', // 主强调色（悬停）
      accent2: '#755226',     // --warning, also the secondary accent
      btnText: '#F4F7F1',     // 按钮文字（非纯白，避免按钮成为光点）
      selected: '#D2DFD3',    // 选中状态
      hover: '#D8DCD3',       // 悬停状态
      success: '#3C6849',     // 成功
      success2: '#35603F',    // derived: success one step stronger
      successBg: '#DFEADD',   // derived: success tint
      error: '#98403B',       // 错误
      error2: '#8A3A35',      // derived: error one step stronger
      errorBg: '#F1DEDC',     // derived: error tint
      warn: '#755226',        // 警告
      warn2: '#67481F',       // derived: warning one step stronger
      warnBg: '#EDE5D9',      // derived: warning tint
      info: '#38657A',        // 信息
      infoBg: '#DEE7EC',      // derived: info tint
      done: '#554E78',        // derived: neutral violet for completed state
      scroll: '#BFC6BD',      // derived: scrollbar thumb
      scrollHover: '#A6AFA7', // derived: scrollbar thumb, hovered
      ghost: '#2E332F',       // toast / tooltip background
    };
    const DARK = {
      page: '#202824',
      sidebar: '#28332D',
      card: '#28332D',
      cardAlt: '#303D35',
      input: '#303D35',
      code: '#1B231F',
      text: '#E2E8DF',
      textSub: '#A5B2A7',
      textDim: '#5B6B60',
      border: '#435248',
      accent: '#8DB9A0',
      accentHover: '#A2C9B3',
      accent2: '#D6AD72',
      btnText: '#202824',
      selected: '#3B5145',
      hover: '#2E3A33',
      success: '#8DB9A0',
      success2: '#A2C9B3',
      successBg: '#2C3B32',
      error: '#E08C85',
      error2: '#E9A6A0',
      warn: '#D6AD72',
      warn2: '#E0BE8C',
      warnBg: '#33291F',
      done: '#A99ADB',
      scroll: '#4C5B51',
      scrollHover: '#5B6B60',
      ghost: '#435248',
    };

    const p = (light, dark = light) => ({ light, dark });

    // ---- Alias layer overrides --------------------------------------------
    const alias = {
      // Surfaces
      '--dsw-alias-bg-base': p(LIGHT.page, DARK.page),
      '--dsw-alias-bg-layer-1': p(LIGHT.card, DARK.card),
      '--dsw-alias-bg-layer-2': p(LIGHT.cardAlt, DARK.cardAlt),
      '--dsw-alias-bg-layer-3': p(LIGHT.card, DARK.card),
      '--dsw-alias-bg-overlay': p(LIGHT.card, DARK.card),
      '--dsw-alias-bg-module-platform': p(LIGHT.input, DARK.input),
      '--dsw-alias-bg-multi-select': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-bg-document-preview': p(LIGHT.sidebar, DARK.page),
      '--dsw-alias-bg-document-selection': p('rgba(76,110,89,0.30)', 'rgba(141,185,160,0.26)'),
      '--dsw-alias-bg-skeleton': p('rgba(49,55,51,0.08)', 'rgba(226,232,223,0.08)'),
      '--dsw-alias-bg-mask-1': p('rgba(32,37,33,0.22)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-2': p('rgba(32,37,33,0.11)', 'rgba(0,0,0,0.20)'),
      '--dsw-alias-bg-mask-3': p('rgba(32,37,33,0.46)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-photo': p('rgba(32,37,33,0.86)', 'rgba(0,0,0,0.88)'),
      '--dsw-alias-bg-mask-drop': p('rgba(238,240,233,0.72)', 'rgba(40,51,45,0.72)'),

      // Borders
      '--dsw-alias-border-l1': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2-darkmode-thin': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l3': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l4': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-inverted': p('rgba(238,240,233,0.00)', 'rgba(226,232,223,0.06)'),
      '--dsw-alias-border-inverted2': p('rgba(238,240,233,0.00)', 'rgba(226,232,223,0.08)'),

      // Brand / accent
      '--dsw-alias-brand-primary': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-brand-primary-invert': p(LIGHT.btnText, DARK.btnText),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-brand-text': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-link': p(LIGHT.accent, DARK.accent),

      // Labels
      '--dsw-alias-label-primary': p(LIGHT.text, DARK.text),
      '--dsw-alias-label-secondary': p(LIGHT.textSub, DARK.textSub),
      '--dsw-alias-label-tertiary': p(LIGHT.textSub, DARK.textSub),
      '--dsw-alias-label-caption': p(LIGHT.textSub, DARK.textSub),
      '--dsw-alias-label-dimmed': p(LIGHT.textDim, DARK.textDim),
      '--dsw-alias-label-primary-dimmed': p(LIGHT.text, DARK.text),
      '--dsw-alias-label-primary-bluish': p(LIGHT.text, DARK.text),
      '--dsw-alias-label-primary-foreground': p(LIGHT.btnText, DARK.btnText),
      // Label sitting ON a filled accent (send button and friends).
      '--dsw-alias-label-on-color': p(LIGHT.btnText, DARK.btnText),
      '--dsw-alias-label-primary-inverted': p(LIGHT.btnText, DARK.btnText),
      '--dsw-alias-label-document-preview': p(LIGHT.text, DARK.text),
      '--dsw-alias-label-deep-diving': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-label-deep-diving-shimmer': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-label-shimmer': p('rgba(49,55,51,0.30)', 'rgba(226,232,223,0.44)'),
      '--dsw-alias-menu-icon': p(LIGHT.textSub, DARK.textSub),

      // Interactive states
      '--dsw-alias-interactive-bg-hover': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-solid': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-accent': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-active': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-hover-danger': p('rgba(152,64,59,0.09)', 'rgba(224,140,133,0.15)'),

      // Buttons
      '--dsw-alias-button-primary-fill': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-button-primary-hover': p(LIGHT.accentHover, DARK.accentHover),
      '--dsw-alias-button-primary-dimmed': p(LIGHT.hover, DARK.selected),
      '--dsw-alias-button-contrast-fill': p(LIGHT.text, DARK.text),
      '--dsw-alias-button-info-fill': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-button-info-hover': p(LIGHT.accentHover, DARK.accentHover),
      '--dsw-alias-button-elevated-fill': p(LIGHT.card, DARK.card),
      '--dsw-alias-button-floating-fill': p(LIGHT.card, DARK.input),
      '--dsw-alias-button-floating-hover': p(LIGHT.hover, DARK.card),
      '--dsw-alias-button-ghost-active-fill': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-button-ghost-active-hover': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-button-ghost-active-border': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-button-tool-bar-fill': p('rgba(49,55,51,0.48)', 'rgba(226,232,223,0.20)'),
      '--dsw-alias-button-tool-bar-fill-invisible': p('rgba(49,55,51,0.34)', 'rgba(226,232,223,0.16)'),
      '--dsw-alias-button-tool-bar-hover': p('rgba(49,55,51,0.60)', 'rgba(226,232,223,0.26)'),

      // Illustration
      '--dsw-alias-illustration-background': p(LIGHT.sidebar, DARK.input),
      '--dsw-alias-illustration-surface': p(LIGHT.hover, DARK.card),
      '--dsw-alias-illustration-backing': p('#C9CFC7', '#3A473E'),
      '--dsw-alias-illustration-detail': p('#BFC6BD', '#4C5B51'),
      '--dsw-alias-illustration-inset': p(LIGHT.hover, DARK.card),
      '--dsw-alias-illustration-shadow': p(LIGHT.hover, DARK.card),

      // Markdown / code
      '--dsw-alias-markdown-citation': p(LIGHT.selected, DARK.input),
      '--dsw-alias-markdown-code-block': p(LIGHT.code, DARK.code),
      '--dsw-alias-markdown-code-block-banner': p(LIGHT.code, DARK.input),
      '--dsw-alias-markdown-code-segment-selected': p(LIGHT.card, DARK.card),
      '--dsw-alias-markdown-code-segment-unselected': p(LIGHT.page, DARK.page),
      '--dsw-alias-markdown-inline-code': p(LIGHT.code, DARK.input),
      '--dsw-alias-markdown-placeholder': p(LIGHT.textDim, DARK.textDim),
      '--dsw-alias-markdown-tag': p(LIGHT.selected, DARK.input),

      // Scrollbar
      '--dsw-alias-scrollbar-bg-l1': p(LIGHT.scroll, DARK.scroll),
      '--dsw-alias-scrollbar-bg-l2': p(LIGHT.scroll, DARK.scroll),
      '--dsw-alias-scrollbar-hover-l1': p(LIGHT.scrollHover, DARK.scrollHover),
      '--dsw-alias-scrollbar-hover-l2': p(LIGHT.scrollHover, DARK.scrollHover),

      // Semantic states
      '--dsw-alias-state-business-primary': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-state-business-tertiary': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-state-idle-primary': p(LIGHT.border, '#4C5B51'),
      '--dsw-alias-state-success-primary': p(LIGHT.success, DARK.success),
      '--dsw-alias-state-success-secondary': p(LIGHT.success2, DARK.success2),
      '--dsw-alias-state-success-tertiary': p(LIGHT.successBg, DARK.successBg),
      '--dsw-alias-state-error-primary': p(LIGHT.error, DARK.error),
      '--dsw-alias-state-error-secondary': p(LIGHT.error2, DARK.error2),
      '--dsw-alias-state-warn-primary': p(LIGHT.warn, DARK.warn),
      '--dsw-alias-state-warn-secondary': p(LIGHT.warn2, DARK.warn2),
      '--dsw-alias-state-warn-label': p(LIGHT.warn, DARK.warn),
      '--dsw-alias-state-warn-tertiary': p(LIGHT.warnBg, DARK.warnBg),
      '--dsw-alias-state-done-primary': p(LIGHT.done, DARK.done),

      // Code / file diff
      '--dsw-alias-code-diff-added': p('rgba(60,104,73,0.11)', 'rgba(141,185,160,0.14)'),
      '--dsw-alias-code-diff-deleted': p('rgba(152,64,59,0.09)', 'rgba(224,140,133,0.12)'),
      '--dsw-alias-file-diff-added-bg': p(LIGHT.successBg, '#283A2F'),
      '--dsw-alias-file-diff-added-gutter': p('#E8EFE6', '#1F2C24'),
      '--dsw-alias-file-diff-added-marker': p(LIGHT.success, DARK.success),
      '--dsw-alias-file-diff-deleted-bg': p(LIGHT.errorBg, '#3A2A28'),
      '--dsw-alias-file-diff-deleted-gutter': p('#F4E4E2', '#2A1E1D'),
      '--dsw-alias-file-diff-deleted-marker': p(LIGHT.error, DARK.error),

      // Switch / toast / tooltip
      '--dsw-alias-switch-thumb': p(LIGHT.card, DARK.textSub),
      '--dsw-alias-toast-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-toast-label': p(LIGHT.card, DARK.text),
      '--dsw-alias-tooltip-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-tooltip-key-bg': p('#454C47', '#55655A'),

      // Turn trigger
      '--dsw-alias-turn-trigger-bg': p(LIGHT.code, DARK.input),
      '--dsw-alias-turn-trigger-bg-hover': p(LIGHT.hover, DARK.hover),

      // Specific
      '--dsw-specific-sidebar-fill': p(LIGHT.sidebar, DARK.sidebar),
      '--dsw-specific-sidebar-nav-item-active': p(LIGHT.selected, DARK.selected),
      '--dsw-specific-sidebar-nav-item-active-accent': p(LIGHT.accent, DARK.accent),
      '--dsw-specific-input-major': p(LIGHT.input, DARK.input),
      '--dsw-specific-login-input': p(LIGHT.input, DARK.input),
      '--dsw-specific-bubble': p(LIGHT.cardAlt, DARK.input),
      '--dsw-specific-bubble-highlight': p(LIGHT.selected, DARK.selected),
      '--dsw-specific-selector': p(LIGHT.sidebar, DARK.card),
      '--dsw-specific-tip': p(LIGHT.cardAlt, DARK.card),
      '--dsw-specific-menu': p('rgba(238,240,233,0.80)', 'rgba(40,51,45,0.70)'),
      '--dsw-menu-surface-fill': p('rgba(238,240,233,0.80)', 'rgba(40,51,45,0.70)'),
      '--dsw-alias-menu-group-header-fill': p('rgba(231,233,226,0.94)', 'rgba(40,51,45,0.94)'),

      // Settings cards
      '--dsw-alias-settings-card-fill': p(LIGHT.card, DARK.card),
      '--dsw-alias-settings-card-stroke': p(LIGHT.border, DARK.border),

      // Onboarding
      '--dsw-alias-onboarding-accent': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-onboarding-card-fill': p('rgba(238,240,233,0.86)', 'rgba(40,51,45,0.82)'),
      '--dsw-alias-onboarding-secondary-fill': p(LIGHT.card, '#4C5B51'),
      '--dsw-alias-onboarding-checkbox-border': p(LIGHT.border, DARK.border),

      // Elevation / shadows
      '--dsw-elevation-stroke-color': p(LIGHT.border, DARK.border),
      '--dsw-shadow-lv1': p('0 2px 4px 0 rgba(32,37,33,0.05)', '0 2px 4px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv1-blur': p('0 4px 12px 0 rgba(32,37,33,0.03)', '0 4px 12px 0 rgba(0,0,0,0.25)'),
      '--dsw-shadow-lv2': p('0 4px 12px 0 rgba(32,37,33,0.04), 0 2px 8px 0 rgba(32,37,33,0.06)', '0 4px 12px 0 rgba(0,0,0,0.35), 0 2px 8px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv3': p('0 0 1px 0 rgba(32,37,33,0.20), 0 12px 32px 0 rgba(32,37,33,0.12)', '0 0 1px 0 rgba(0,0,0,0.60), 0 12px 32px 0 rgba(0,0,0,0.50)'),
    };

    // ---- Static brand families -> the theme accent --------------------------
    // Components that read the static ramps directly (Appearance row icon,
    // document selection, onboarding, agent presets) must follow the accent.
    const greenLight = {
      50: '#D2DFD3', 100: '#C6D6C8', 200: '#AFC6B4', 300: '#8FAD96',
      400: '#628B70', 450: '#527A60', 500: '#43684F', 600: '#385845',
      700: '#2F4B3B', 800: '#273E31', 900: '#1F3227',
    };
    const greenDark = {
      50: '#3B5145', 100: '#35483E', 200: '#31433A', 300: '#2D3E36',
      400: '#8DB9A0', 450: '#A2C9B3', 500: '#8DB9A0', 600: '#A2C9B3',
      700: '#6EA487', 800: '#46604F', 900: '#35483E',
    };
    const brandStatic = {};
    for (const [k, v] of Object.entries(greenLight)) {
      brandStatic[`--dsw-static-deepseek-${k}`] = p(v, greenDark[k]);
    }
    // The legacy "blue" family is the same accent ramp under an old name.
    const blueAliases = {
      '50': '50', '50p': '50', '75': '50', '100': '100', '300': '300',
      '400': '400', '450': '450', '500': '500', '600': '600', '800': '800',
      '900': '900', '950': '900',
    };
    for (const [blue, green] of Object.entries(blueAliases)) {
      brandStatic[`--dsw-static-blue-${blue}`] = p(greenLight[green], greenDark[green]);
    }

    // ---- Neutral ramps ------------------------------------------------------
    // Several components read the STATIC neutral tokens directly (Plan /
    // Deliverables / Schedule cards, the sidebar hero, the selected border of
    // agent presets). Re-tint the whole ramp so no cool grey survives.
    const neutralLight = {
      '00': '#F1F3EC', '50': '#EEF0E9', '100': '#E7E9E2', '150': '#E7EAE2',
      '200': '#DFE2DA', '250': '#C9CFC7', '300': '#BFC6BD', '400': '#8A948C',
      '500': '#59625B', '550': '#525A54', '600': '#47504A', '700': '#3C443F',
      '800': '#313733', '850': '#2A302C', '900': '#232826', '1000': '#1C211E',
    };
    const neutralDark = {
      '00': '#303D35', '50': '#28332D', '100': '#303D35', '150': '#3A473E',
      '200': '#435248', '250': '#4C5B51', '300': '#55655A', '400': '#84948A',
      '500': '#A5B2A7', '550': '#A5B2A7', '600': '#84948A', '700': '#55655A',
      '800': '#3A473E', '850': '#28332D', '900': '#202824', '1000': '#1B231F',
    };
    const bluishLight = {
      '00': '#F1F3EC', '50': '#F1F3EC', '55': '#E7E9E2', '60': '#E7E9E2',
      '75': '#E1E5DD', '90': '#DFE2DA', '100': '#E7E9E2', '150': '#DFE2DA',
      '200': '#C9CFC7', '300': '#BFC6BD', '310': '#BFC6BD', '400': '#8A948C',
      '500': '#59625B', '600': '#47504A', '700': '#3C443F', '750': '#313733',
      '800': '#2A302C', '850': '#232826', '875': '#232826', '900': '#1C211E',
      '950': '#1C211E', '1000': '#171B18',
    };
    const bluishDark = {
      '00': '#303D35', '50': '#28332D', '55': '#202824', '60': '#202824',
      '75': '#303D35', '90': '#28332D', '100': '#303D35', '150': '#3A473E',
      '200': '#435248', '300': '#4C5B51', '310': '#4C5B51', '400': '#84948A',
      '500': '#A5B2A7', '600': '#84948A', '700': '#66756B', '750': '#55655A',
      '800': '#3A473E', '850': '#28332D', '875': '#28332D', '900': '#202824',
      '950': '#1B231F', '1000': '#141A16',
    };
    const neutralStatic = {};
    for (const [k, v] of Object.entries(neutralLight)) {
      neutralStatic[`--dsw-static-neutral-${k}`] = p(v, neutralDark[k]);
    }
    for (const [k, v] of Object.entries(bluishLight)) {
      neutralStatic[`--dsw-static-neutral-bluish-${k}`] = p(v, bluishDark[k]);
    }

    const tokens = { ...alias, ...brandStatic, ...neutralStatic };

    // ---- Syntax highlighting (shiki CSS variables) --------------------------
    // shiki ships its own CSS-variable theme, so re-colouring code is a matter
    // of restating the --shiki-token-* variables. The dark block is scoped to
    // body[data-ds-dark-theme], which the web app only sets in dark mode, so the
    // colours follow the active theme without any JavaScript.
    //
    // Light mapping of the eye-comfort syntax palette (all >= 4.5:1 on the
    // code surface #E1E5DD):
    //   keyword #6E5480 -> --shiki-token-keyword        5.07:1
    //   string  #3B5D3B -> --shiki-token-string         5.85:1
    //   number  #74521F -> --shiki-token-constant / -parameter  5.54:1
    //   function#38657A -> --shiki-token-function       4.97:1
    //   comment #525C54 -> --shiki-token-comment        5.45:1
    //   variable#313733 -> --shiki-foreground (plain code text) 9.54:1
    //   type    #3F5F49 -> --shiki-token-string-expression 5.59:1
    //   operator#59625B -> --shiki-token-punctuation    4.95:1
    const SYNTAX_CSS = `
/* The server-rendered boot stylesheet paints a pure white (light) or near
   black (dark) canvas before the React tree mounts. Repaint that canvas with
   the theme surface so no flash of pure white/black is visible. The media
   query keeps the first paint correct while the app is following the system
   scheme and has not written its own attribute yet; once it has, the
   attribute rules below win. */
html:root { color: #313733; }
html body { background-color: #E7E9E2; }
@media (prefers-color-scheme: dark) {
  html:root { color: #E2E8DF; }
  html body { background-color: #202824; }
}
html:root:has(body[data-ds-dark-theme]) { color: #E2E8DF; }
html body[data-ds-dark-theme] { background-color: #202824; }

/* Two elements still paint with the browser default instead of a token: the
   markdown rule (a literal mid grey) and text selection (the UA highlight).
   Both are restated here so no unthemed colour survives a scheme switch. */
html ._markdown_13jw0_5 hr,
html .md-hr {
  border-top-color: #C9CFC7;
  color: #C9CFC7;
}
html body[data-ds-dark-theme] ._markdown_13jw0_5 hr,
html body[data-ds-dark-theme] .md-hr {
  border-top-color: #435248;
  color: #435248;
}
html ::selection { background-color: #D2DFD3; color: #313733; }
html body[data-ds-dark-theme] ::selection { background-color: #3B5145; color: #E2E8DF; }
html:root {
  /* Plain code text and the code surface follow the active theme instead of
     being pinned, so the dark scheme keeps its own legible pair. */
  --shiki-foreground: var(--dsw-alias-label-primary);
  --shiki-background: var(--dsw-alias-markdown-code-block);
  --shiki-token-constant: #74521F;
  --shiki-token-string: #3B5D3B;
  --shiki-token-comment: #525C54;
  --shiki-token-keyword: #6E5480;
  --shiki-token-parameter: #74521F;
  --shiki-token-function: #38657A;
  --shiki-token-string-expression: #3F5F49;
  --shiki-token-punctuation: #59625B;
  --shiki-token-link: #43684F;
}
html body[data-ds-dark-theme] {
  --shiki-token-constant: #D6AD72;
  --shiki-token-string: #A8C995;
  --shiki-token-comment: #84948A;
  --shiki-token-keyword: #C4A7E7;
  --shiki-token-parameter: #D6AD72;
  --shiki-token-function: #8DB9D0;
  --shiki-token-string-expression: #A8C995;
  --shiki-token-punctuation: #A5B2A7;
  --shiki-token-link: #8DB9A0;
}
`;

    return {
      inject: ['theme', 'configForms'],
      apply(ctx) {
        // Re-skin the two built-in palettes.
        ctx.effect(() => ctx.theme.overrideTokens(PACKAGE, tokens), 'warm-charcoal-theme: palette');

        // Re-colour code highlighting on top of shiki's own variable theme.
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-warm-charcoal-theme', 'syntax');
          style.textContent = SYNTAX_CSS;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'warm-charcoal-theme: syntax');

        // Default to light on first visit (no user preference yet); once the
        // user picks light/dark/system the durable override is remembered.
        const form = ctx.configForms.get(SETTINGS_NS);
        const ensureDefaultLight = () => {
          const snap = form.getSnapshot();
          if (snap.status !== 'ready') return;
          const user = snap.user;
          const hasPreference = user != null
            && typeof user === 'object'
            && user[PREFERENCE_FIELD] !== undefined;
          if (!hasPreference) ctx.theme.setTheme('light');
        };
        ensureDefaultLight();
        ctx.effect(() => form.subscribe(ensureDefaultLight), 'warm-charcoal-theme: default light');
      },
    };
  },
});
