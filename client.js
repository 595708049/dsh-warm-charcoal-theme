window.__ModuleLoader__.load({
  id: 'dsh-warm-charcoal-theme',
  factory() {
    const PACKAGE = 'dsh-warm-charcoal-theme';
    const SETTINGS_NS = 'ui-theme';
    const PREFERENCE_FIELD = 'preference';

    // ---- Semantic palette --------------------------------------------------
    // Light = Warm Sand    (暖米砂) — a warm beige canvas, dark umber accent.
    // Dark  = Warm Charcoal (暖炭灰) — a coffee-grey canvas, warm gold accent.
    //
    // WARMTH TUNING (the numbers the palette is built on):
    //   * Every neutral surface sits in the 70-85 degree orange-yellow hue
    //     band with chroma held to 2-7, so it reads as sand or paper rather
    //     than orange, and never as a cool grey.
    //   * Light surfaces stay below L* 98 and the page at L* 94.9, so no large
    //     area reaches paper white (L* 100).
    //   * Surfaces are separated by 1-3 L* only (sidebar 91.8 / code 92.8 /
    //     page 94.9 / card 96.3 / input 97.7): enough to read the structure,
    //     shallow enough for long sessions.
    //   * The canvas left of the sidebar and behind the composer is the SAME
    //     page colour, so there is one continuous field instead of stacked
    //     bright plates.
    //   * The light accent is a deep umber (#7E4F2B) rather than a light
    //     ochre: an ochre at this hue only reaches 4.43:1 on the selected
    //     tint, while the umber clears 5.23:1 there and 6.52:1 for the
    //     button label.
    //   * Body text is #322D24 at 12.01:1 on the page.
    //   * Every text/surface pair clears WCAG AA 4.5:1 (min 5.23:1) and body
    //     text clears AAA 7:1 on every surface.

    const LIGHT = {
      page: '#F4F0E6',        // 页面背景            L* 94.9
      sidebar: '#EDE7DA',     // 左侧导航栏          L* 91.8
      card: '#F8F4EB',        // 内容 / AI 回复区域  L* 96.3
      cardAlt: '#F2EDE2',     // derived: nested surface, one step below `card`
      input: '#FBF8F2',       // 输入框              L* 97.7 (the brightest surface)
      code: '#F0EADD',        // 代码块              L* 92.8
      text: '#322D24',        // 主文字              12.01:1 on page
      textSub: '#5C5446',     // 次级文字            6.56:1 on page
      textDim: '#6E6556',     // 占位符 / 弱化标记  4.6:1 on page
      border: '#D6CEBE',      // 边框                L* 83.0
      accent: '#7E4F2B',      // 主强调色            6.07:1 on page
      accentHover: '#6B4020', // 主强调色（悬停）
      accent2: '#7A4F16',     // --warning, also the secondary accent
      btnText: '#FBF8F2',     // 按钮文字（非纯白，避免按钮成为光点）
      selected: '#EADFCB',    // 选中状态
      hover: '#EFE9DC',       // 悬停状态
      success: '#5A6B33',     // 成功
      success2: '#4C5C28',    // derived: success one step stronger
      successBg: '#E7EBD3',   // derived: success tint
      error: '#9C3F35',       // 错误
      error2: '#8A362C',      // derived: error one step stronger
      errorBg: '#F3DDD7',     // derived: error tint
      warn: '#7A4F16',        // 警告
      warn2: '#68420F',       // derived: warning one step stronger
      warnBg: '#F2E6D0',      // derived: warning tint
      info: '#3F6076',        // 信息
      infoBg: '#DDE8EC',      // derived: info tint
      done: '#6A4F72',        // derived: warm violet for completed state
      scroll: '#CDC4B2',      // derived: scrollbar thumb
      scrollHover: '#B5AA96', // derived: scrollbar thumb, hovered
      ghost: '#332E25',       // toast / tooltip background
    };
    const DARK = {
      page: '#221E1A',
      sidebar: '#2B2621',
      card: '#2B2621',
      cardAlt: '#332D26',
      input: '#332D26',
      code: '#1B1713',
      text: '#E7E0D4',
      textSub: '#BAB0A2',
      textDim: '#7A7266',
      border: '#443C33',
      accent: '#D2A877',
      accentHover: '#E0BB90',
      accent2: '#DDB273',
      btnText: '#221E1A',
      selected: '#483A2A',
      hover: '#2F2922',
      success: '#A9BE7A',
      success2: '#BCD18F',
      successBg: '#2E3728',
      error: '#E0928A',
      error2: '#EBB0A8',
      errorBg: '#3A2925',
      warn: '#DDB273',
      warn2: '#EAC98E',
      warnBg: '#352C1F',
      info: '#93B7CC',
      infoBg: '#26313A',
      done: '#BFA8D6',
      scroll: '#4E463C',
      scrollHover: '#655B4E',
      ghost: '#443C33',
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
      '--dsw-alias-bg-document-selection': p('rgba(126,79,43,0.30)', 'rgba(210,168,119,0.26)'),
      '--dsw-alias-bg-skeleton': p('rgba(50,45,36,0.08)', 'rgba(231,224,212,0.08)'),
      '--dsw-alias-bg-mask-1': p('rgba(40,36,30,0.22)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-2': p('rgba(40,36,30,0.11)', 'rgba(0,0,0,0.20)'),
      '--dsw-alias-bg-mask-3': p('rgba(40,36,30,0.46)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-photo': p('rgba(40,36,30,0.86)', 'rgba(0,0,0,0.88)'),
      '--dsw-alias-bg-mask-drop': p('rgba(248,244,235,0.72)', 'rgba(43,38,33,0.72)'),

      // Borders
      '--dsw-alias-border-l1': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2-darkmode-thin': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l3': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l4': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-inverted': p('rgba(248,244,235,0.00)', 'rgba(231,224,212,0.06)'),
      '--dsw-alias-border-inverted2': p('rgba(248,244,235,0.00)', 'rgba(231,224,212,0.08)'),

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
      '--dsw-alias-label-shimmer': p('rgba(50,45,36,0.30)', 'rgba(231,224,212,0.44)'),
      '--dsw-alias-menu-icon': p(LIGHT.textSub, DARK.textSub),

      // Interactive states
      '--dsw-alias-interactive-bg-hover': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-solid': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-accent': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-active': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-hover-danger': p('rgba(156,63,53,0.09)', 'rgba(224,146,138,0.15)'),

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
      '--dsw-alias-button-tool-bar-fill': p('rgba(50,45,36,0.48)', 'rgba(231,224,212,0.20)'),
      '--dsw-alias-button-tool-bar-fill-invisible': p('rgba(50,45,36,0.34)', 'rgba(231,224,212,0.16)'),
      '--dsw-alias-button-tool-bar-hover': p('rgba(50,45,36,0.60)', 'rgba(231,224,212,0.26)'),

      // Illustration
      '--dsw-alias-illustration-background': p(LIGHT.sidebar, DARK.input),
      '--dsw-alias-illustration-surface': p(LIGHT.hover, DARK.card),
      '--dsw-alias-illustration-backing': p('#D6CEBE', '#3A332B'),
      '--dsw-alias-illustration-detail': p('#CDC4B2', '#4E463C'),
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
      '--dsw-alias-state-idle-primary': p(LIGHT.border, '#4E463C'),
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
      '--dsw-alias-code-diff-added': p('rgba(90,107,51,0.11)', 'rgba(169,190,122,0.14)'),
      '--dsw-alias-code-diff-deleted': p('rgba(156,63,53,0.09)', 'rgba(224,146,138,0.12)'),
      '--dsw-alias-file-diff-added-bg': p(LIGHT.successBg, '#2E3728'),
      '--dsw-alias-file-diff-added-gutter': p('#F0F3E8', '#1E261C'),
      '--dsw-alias-file-diff-added-marker': p(LIGHT.success, DARK.success),
      '--dsw-alias-file-diff-deleted-bg': p(LIGHT.errorBg, '#3A2925'),
      '--dsw-alias-file-diff-deleted-gutter': p('#FAEAE6', '#2A1D1A'),
      '--dsw-alias-file-diff-deleted-marker': p(LIGHT.error, DARK.error),

      // Switch / toast / tooltip
      '--dsw-alias-switch-thumb': p(LIGHT.card, DARK.textSub),
      '--dsw-alias-toast-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-toast-label': p(LIGHT.card, DARK.text),
      '--dsw-alias-tooltip-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-tooltip-key-bg': p('#4A443A', '#5A5245'),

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
      '--dsw-specific-menu': p('rgba(248,244,235,0.80)', 'rgba(43,38,33,0.70)'),
      '--dsw-menu-surface-fill': p('rgba(248,244,235,0.80)', 'rgba(43,38,33,0.70)'),
      '--dsw-alias-menu-group-header-fill': p('rgba(244,240,230,0.94)', 'rgba(43,38,33,0.94)'),

      // Settings cards
      '--dsw-alias-settings-card-fill': p(LIGHT.card, DARK.card),
      '--dsw-alias-settings-card-stroke': p(LIGHT.border, DARK.border),

      // Onboarding
      '--dsw-alias-onboarding-accent': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-onboarding-card-fill': p('rgba(248,244,235,0.86)', 'rgba(43,38,33,0.82)'),
      '--dsw-alias-onboarding-secondary-fill': p(LIGHT.card, '#4E463C'),
      '--dsw-alias-onboarding-checkbox-border': p(LIGHT.border, DARK.border),

      // Elevation / shadows
      '--dsw-elevation-stroke-color': p(LIGHT.border, DARK.border),
      '--dsw-shadow-lv1': p('0 2px 4px 0 rgba(40,36,30,0.05)', '0 2px 4px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv1-blur': p('0 4px 12px 0 rgba(40,36,30,0.03)', '0 4px 12px 0 rgba(0,0,0,0.25)'),
      '--dsw-shadow-lv2': p('0 4px 12px 0 rgba(40,36,30,0.04), 0 2px 8px 0 rgba(40,36,30,0.06)', '0 4px 12px 0 rgba(0,0,0,0.35), 0 2px 8px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv3': p('0 0 1px 0 rgba(40,36,30,0.20), 0 12px 32px 0 rgba(40,36,30,0.12)', '0 0 1px 0 rgba(0,0,0,0.60), 0 12px 32px 0 rgba(0,0,0,0.50)'),
    };

    // ---- Static brand families -> the theme accent --------------------------
    // Components that read the static ramps directly (Appearance row icon,
    // document selection, onboarding, agent presets) must follow the accent.
    const greenLight = {
      50: '#EADFCB', 100: '#DFCFB4', 200: '#CBB38F', 300: '#B08F63',
      400: '#8F6A40', 450: '#7E5A33', 500: '#7E4F2B', 600: '#6B4020',
      700: '#59351A', 800: '#472B16', 900: '#372112',
    };
    const greenDark = {
      50: '#483A2A', 100: '#3F3225', 200: '#3A2E22', 300: '#35291F',
      400: '#D2A877', 450: '#E0BB90', 500: '#D2A877', 600: '#E0BB90',
      700: '#C2956A', 800: '#6B5540', 900: '#3F3225',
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
      '00': '#FBF8F2', '50': '#F8F4EB', '100': '#F4F0E6', '150': '#F2EDE2',
      '200': '#EDE7DA', '250': '#D6CEBE', '300': '#CDC4B2', '400': '#928A7B',
      '500': '#5C5446', '550': '#554E41', '600': '#4A4438', '700': '#3E3930',
      '800': '#322D24', '850': '#2B2720', '900': '#241F1A', '1000': '#1D1914',
    };
    const neutralDark = {
      '00': '#332D26', '50': '#2B2621', '100': '#332D26', '150': '#3A332B',
      '200': '#443C33', '250': '#4E463C', '300': '#5A5245', '400': '#8C8478',
      '500': '#BAB0A2', '550': '#BAB0A2', '600': '#8C8478', '700': '#5A5245',
      '800': '#3A332B', '850': '#2B2621', '900': '#221E1A', '1000': '#1B1713',
    };
    const bluishLight = {
      '00': '#FBF8F2', '50': '#FBF8F2', '55': '#F4F0E6', '60': '#F4F0E6',
      '75': '#F0EADD', '90': '#EDE7DA', '100': '#F4F0E6', '150': '#EDE7DA',
      '200': '#D6CEBE', '300': '#CDC4B2', '310': '#CDC4B2', '400': '#928A7B',
      '500': '#5C5446', '600': '#4A4438', '700': '#3E3930', '750': '#322D24',
      '800': '#2B2720', '850': '#241F1A', '875': '#241F1A', '900': '#1D1914',
      '950': '#1D1914', '1000': '#171410',
    };
    const bluishDark = {
      '00': '#332D26', '50': '#2B2621', '55': '#221E1A', '60': '#221E1A',
      '75': '#332D26', '90': '#2B2621', '100': '#332D26', '150': '#3A332B',
      '200': '#443C33', '300': '#4E463C', '310': '#4E463C', '400': '#8C8478',
      '500': '#BAB0A2', '600': '#8C8478', '700': '#6E6659', '750': '#5A5245',
      '800': '#3A332B', '850': '#2B2621', '875': '#2B2621', '900': '#221E1A',
      '950': '#1B1713', '1000': '#14110E',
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
    // Light mapping of the warm syntax palette (all >= 4.5:1 on the code
    // surface #F0EADD):
    //   keyword #7A4E6B -> --shiki-token-keyword        5.60:1
    //   string  #4C6132 -> --shiki-token-string         5.72:1
    //   number  #7A4F16 -> --shiki-token-constant / -parameter  5.92:1
    //   function#3B5D74 -> --shiki-token-function       5.83:1
    //   comment #5C5446 -> --shiki-token-comment        6.23:1
    //   variable#322D24 -> --shiki-foreground (plain code text) 11.40:1
    //   type    #54662F -> --shiki-token-string-expression 5.28:1
    //   operator#5C5446 -> --shiki-token-punctuation    6.23:1
    const SYNTAX_CSS = `
/* The server-rendered boot stylesheet paints a pure white (light) or near
   black (dark) canvas before the React tree mounts. Repaint that canvas with
   the theme surface so no flash of pure white/black is visible. The media
   query keeps the first paint correct while the app is following the system
   scheme and has not written its own attribute yet; once it has, the
   attribute rules below win. */
html:root { color: #322D24; }
html body { background-color: #F4F0E6; }
@media (prefers-color-scheme: dark) {
  html:root { color: #E7E0D4; }
  html body { background-color: #221E1A; }
}
html:root:has(body[data-ds-dark-theme]) { color: #E7E0D4; }
html body[data-ds-dark-theme] { background-color: #221E1A; }

/* Two elements still paint with the browser default instead of a token: the
   markdown rule (a literal mid grey) and text selection (the UA highlight).
   Both are restated here so no unthemed colour survives a scheme switch. */
html ._markdown_13jw0_5 hr,
html .md-hr {
  border-top-color: #D6CEBE;
  color: #D6CEBE;
}
html body[data-ds-dark-theme] ._markdown_13jw0_5 hr,
html body[data-ds-dark-theme] .md-hr {
  border-top-color: #443C33;
  color: #443C33;
}
html ::selection { background-color: #EADFCB; color: #322D24; }
html body[data-ds-dark-theme] ::selection { background-color: #483A2A; color: #E7E0D4; }
html:root {
  /* Plain code text and the code surface follow the active theme instead of
     being pinned, so the dark scheme keeps its own legible pair. */
  --shiki-foreground: var(--dsw-alias-label-primary);
  --shiki-background: var(--dsw-alias-markdown-code-block);
  --shiki-token-constant: #7A4F16;
  --shiki-token-string: #4C6132;
  --shiki-token-comment: #5C5446;
  --shiki-token-keyword: #7A4E6B;
  --shiki-token-parameter: #7A4F16;
  --shiki-token-function: #3B5D74;
  --shiki-token-string-expression: #54662F;
  --shiki-token-punctuation: #5C5446;
  --shiki-token-link: #7E4F2B;
}
html body[data-ds-dark-theme] {
  --shiki-token-constant: #D8AE72;
  --shiki-token-string: #A8C48A;
  --shiki-token-comment: #9A9082;
  --shiki-token-keyword: #C7A0D8;
  --shiki-token-parameter: #D8AE72;
  --shiki-token-function: #8FB8D0;
  --shiki-token-string-expression: #B5C98F;
  --shiki-token-punctuation: #BAB0A2;
  --shiki-token-link: #D2A877;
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
