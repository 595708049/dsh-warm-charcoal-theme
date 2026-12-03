window.__ModuleLoader__.load({
  id: 'dsh-warm-charcoal-theme',
  factory() {
    const PACKAGE = 'dsh-warm-charcoal-theme';
    const SETTINGS_NS = 'ui-theme';
    const PREFERENCE_FIELD = 'preference';

    // ---- Semantic palette --------------------------------------------------
    // Light = Comfort Light (舒适亮色) — the requested HEX values, verbatim.
    // Dark  = Deep Forest   (深林绿)   — untouched by this pass.
    //
    // Every light value below is either one of the supplied design tokens or a
    // neighbour derived from it inside the same neutral grey-green family. The
    // supplied HEX values are used exactly as given; contrast problems found in
    // them are reported, not silently corrected.
    const LIGHT = {
      page: '#EDEEEB',        // --background      页面背景
      sidebar: '#E5E7E2',     // --sidebar         左侧导航栏
      card: '#F4F5F1',        // --surface         内容 / AI 回复区域
      cardAlt: '#EFF1ED',     // derived: nested surface, one step below `surface`
      input: '#F7F8F5',       // --surface-input   输入框
      code: '#E7EAE5',        // --surface-code    代码块
      text: '#343A36',        // --foreground      主文字
      textSub: '#626B64',     // --text-secondary / --text-muted
      textDim: '#626B64',     // --text-muted      占位符 / 弱化标记（与次级文字同值）
      border: '#D3D8D1',      // --border
      accent: '#4C6E59',      // --primary
      accentHover: '#405E4C', // --primary-hover
      accent2: '#7E5A2E',     // --warning, also the secondary accent
      btnText: '#FFFFFF',     // --primary-foreground
      selected: '#DCE5DC',    // --accent          选中状态
      hover: '#E3E8E1',       // --hover
      success: '#477653',     // --success
      success2: '#3F6B4B',    // derived: success one step stronger
      successBg: '#E9F0EA',   // derived: success tint, light enough to carry #477653 at 4.55:1
      error: '#A34843',       // --error
      error2: '#8F3D39',      // derived: error one step stronger
      errorBg: '#F6E7E5',     // derived: error tint
      warn: '#7E5A2E',        // --warning
      warn2: '#6B4B25',       // derived: warning one step stronger
      warnBg: '#F1EAE1',      // derived: warning tint
      info: '#416F85',        // --info
      infoBg: '#E6EDF1',      // derived: info tint
      done: '#5C5580',        // derived: neutral violet for completed state
      scroll: '#C3CAC3',      // derived: scrollbar thumb
      scrollHover: '#A9B2AA', // derived: scrollbar thumb, hovered
      ghost: '#343A36',       // toast / tooltip background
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
      '--dsw-alias-bg-skeleton': p('rgba(52,58,54,0.06)', 'rgba(226,232,223,0.08)'),
      '--dsw-alias-bg-mask-1': p('rgba(40,45,41,0.22)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-2': p('rgba(40,45,41,0.11)', 'rgba(0,0,0,0.20)'),
      '--dsw-alias-bg-mask-3': p('rgba(40,45,41,0.46)', 'rgba(0,0,0,0.48)'),
      '--dsw-alias-bg-mask-photo': p('rgba(40,45,41,0.86)', 'rgba(0,0,0,0.88)'),
      '--dsw-alias-bg-mask-drop': p('rgba(244,245,241,0.72)', 'rgba(40,51,45,0.72)'),

      // Borders
      '--dsw-alias-border-l1': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l2-darkmode-thin': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l3': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-l4': p(LIGHT.border, DARK.border),
      '--dsw-alias-border-inverted': p('rgba(244,245,241,0.00)', 'rgba(226,232,223,0.06)'),
      '--dsw-alias-border-inverted2': p('rgba(244,245,241,0.00)', 'rgba(226,232,223,0.08)'),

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
      '--dsw-alias-label-shimmer': p('rgba(52,58,54,0.28)', 'rgba(226,232,223,0.44)'),
      '--dsw-alias-menu-icon': p(LIGHT.textSub, DARK.textSub),

      // Interactive states
      '--dsw-alias-interactive-bg-hover': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-solid': p(LIGHT.hover, DARK.hover),
      '--dsw-alias-interactive-bg-hover-accent': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-active': p(LIGHT.selected, DARK.selected),
      '--dsw-alias-interactive-bg-hover-danger': p('rgba(163,72,67,0.07)', 'rgba(224,140,133,0.15)'),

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
      '--dsw-alias-button-tool-bar-fill': p('rgba(52,58,54,0.48)', 'rgba(226,232,223,0.20)'),
      '--dsw-alias-button-tool-bar-fill-invisible': p('rgba(52,58,54,0.34)', 'rgba(226,232,223,0.16)'),
      '--dsw-alias-button-tool-bar-hover': p('rgba(52,58,54,0.60)', 'rgba(226,232,223,0.26)'),

      // Illustration
      '--dsw-alias-illustration-background': p(LIGHT.sidebar, DARK.input),
      '--dsw-alias-illustration-surface': p(LIGHT.hover, DARK.card),
      '--dsw-alias-illustration-backing': p('#D3D8D1', '#3A473E'),
      '--dsw-alias-illustration-detail': p('#C3CAC3', '#4C5B51'),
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
      '--dsw-alias-code-diff-added': p('rgba(71,118,83,0.10)', 'rgba(141,185,160,0.14)'),
      '--dsw-alias-code-diff-deleted': p('rgba(163,72,67,0.08)', 'rgba(224,140,133,0.12)'),
      '--dsw-alias-file-diff-added-bg': p(LIGHT.successBg, '#283A2F'),
      '--dsw-alias-file-diff-added-gutter': p('#EDF3EE', '#1F2C24'),
      '--dsw-alias-file-diff-added-marker': p(LIGHT.success, DARK.success),
      '--dsw-alias-file-diff-deleted-bg': p(LIGHT.errorBg, '#3A2A28'),
      '--dsw-alias-file-diff-deleted-gutter': p('#F9EFEE', '#2A1E1D'),
      '--dsw-alias-file-diff-deleted-marker': p(LIGHT.error, DARK.error),

      // Switch / toast / tooltip
      '--dsw-alias-switch-thumb': p(LIGHT.card, DARK.textSub),
      '--dsw-alias-toast-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-toast-label': p(LIGHT.card, DARK.text),
      '--dsw-alias-tooltip-bg': p(LIGHT.ghost, DARK.ghost),
      '--dsw-alias-tooltip-key-bg': p('#4A544D', '#55655A'),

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
      '--dsw-specific-menu': p('rgba(244,245,241,0.78)', 'rgba(40,51,45,0.70)'),
      '--dsw-menu-surface-fill': p('rgba(244,245,241,0.78)', 'rgba(40,51,45,0.70)'),
      '--dsw-alias-menu-group-header-fill': p('rgba(237,238,235,0.94)', 'rgba(40,51,45,0.94)'),

      // Settings cards
      '--dsw-alias-settings-card-fill': p(LIGHT.card, DARK.card),
      '--dsw-alias-settings-card-stroke': p(LIGHT.border, DARK.border),

      // Onboarding
      '--dsw-alias-onboarding-accent': p(LIGHT.accent, DARK.accent),
      '--dsw-alias-onboarding-card-fill': p('rgba(244,245,241,0.84)', 'rgba(40,51,45,0.82)'),
      '--dsw-alias-onboarding-secondary-fill': p(LIGHT.card, '#4C5B51'),
      '--dsw-alias-onboarding-checkbox-border': p(LIGHT.border, DARK.border),

      // Elevation / shadows
      '--dsw-elevation-stroke-color': p(LIGHT.border, DARK.border),
      '--dsw-shadow-lv1': p('0 2px 4px 0 rgba(40,45,41,0.05)', '0 2px 4px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv1-blur': p('0 4px 12px 0 rgba(40,45,41,0.03)', '0 4px 12px 0 rgba(0,0,0,0.25)'),
      '--dsw-shadow-lv2': p('0 4px 12px 0 rgba(40,45,41,0.04), 0 2px 8px 0 rgba(40,45,41,0.06)', '0 4px 12px 0 rgba(0,0,0,0.35), 0 2px 8px 0 rgba(0,0,0,0.30)'),
      '--dsw-shadow-lv3': p('0 0 1px 0 rgba(40,45,41,0.20), 0 12px 32px 0 rgba(40,45,41,0.12)', '0 0 1px 0 rgba(0,0,0,0.60), 0 12px 32px 0 rgba(0,0,0,0.50)'),
    };

    // ---- Static brand families -> the theme accent --------------------------
    // Components that read the static ramps directly (Appearance row icon,
    // document selection, onboarding, agent presets) must follow the accent.
    const greenLight = {
      50: '#DCE5DC', 100: '#D2DFD3', 200: '#BCCFBF', 300: '#9AB6A0',
      400: '#6E9579', 450: '#5A8568', 500: '#4C6E59', 600: '#405E4C',
      700: '#355043', 800: '#2B4137', 900: '#22342B',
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
      '00': '#F7F8F5', '50': '#F7F8F5', '100': '#F4F5F1', '150': '#EDEEEB',
      '200': '#E5E7E2', '250': '#D3D8D1', '300': '#C3CAC3', '400': '#96A09A',
      '500': '#626B64', '550': '#5B645D', '600': '#4E5751', '700': '#434B46',
      '800': '#343A36', '850': '#2C322E', '900': '#252A27', '1000': '#1F2321',
    };
    const neutralDark = {
      '00': '#303D35', '50': '#28332D', '100': '#303D35', '150': '#3A473E',
      '200': '#435248', '250': '#4C5B51', '300': '#55655A', '400': '#84948A',
      '500': '#A5B2A7', '550': '#A5B2A7', '600': '#84948A', '700': '#55655A',
      '800': '#3A473E', '850': '#28332D', '900': '#202824', '1000': '#1B231F',
    };
    const bluishLight = {
      '00': '#F7F8F5', '50': '#F7F8F5', '55': '#EDEEEB', '60': '#EDEEEB',
      '75': '#E7EAE5', '90': '#E5E7E2', '100': '#EDEEEB', '150': '#E5E7E2',
      '200': '#D3D8D1', '300': '#C3CAC3', '310': '#C3CAC3', '400': '#96A09A',
      '500': '#626B64', '600': '#4E5751', '700': '#434B46', '750': '#343A36',
      '800': '#2C322E', '850': '#252A27', '875': '#252A27', '900': '#1F2321',
      '950': '#1F2321', '1000': '#191D1B',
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
    // Light mapping of the supplied syntax palette:
    //   keyword #795C8A -> --shiki-token-keyword
    //   string  #3F633F -> --shiki-token-string
    //   number  #7C5A28 -> --shiki-token-constant / --shiki-token-parameter
    //   function#416F85 -> --shiki-token-function
    //   comment #58635B -> --shiki-token-comment
    //   variable#343A36 -> --shiki-foreground (plain code text)
    //   type    #43644F -> --shiki-token-string-expression
    //   operator#626B64 -> --shiki-token-punctuation
    const SYNTAX_CSS = `
/* The server-rendered boot stylesheet paints a pure white (light) or near
   black (dark) canvas before the React tree mounts. Repaint that canvas with
   the theme surface so no flash of pure white/black is visible. The media
   query keeps the first paint correct while the app is following the system
   scheme and has not written its own attribute yet; once it has, the
   attribute rules below win. */
html:root { color: #343A36; }
html body { background-color: #EDEEEB; }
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
  border-top-color: #D3D8D1;
  color: #D3D8D1;
}
html body[data-ds-dark-theme] ._markdown_13jw0_5 hr,
html body[data-ds-dark-theme] .md-hr {
  border-top-color: #435248;
  color: #435248;
}
html ::selection { background-color: #DCE5DC; color: #343A36; }
html body[data-ds-dark-theme] ::selection { background-color: #3B5145; color: #E2E8DF; }
html:root {
  /* Plain code text and the code surface follow the active theme instead of
     being pinned, so the dark scheme keeps its own legible pair. */
  --shiki-foreground: var(--dsw-alias-label-primary);
  --shiki-background: var(--dsw-alias-markdown-code-block);
  --shiki-token-constant: #7C5A28;
  --shiki-token-string: #3F633F;
  --shiki-token-comment: #58635B;
  --shiki-token-keyword: #795C8A;
  --shiki-token-parameter: #7C5A28;
  --shiki-token-function: #416F85;
  --shiki-token-string-expression: #43644F;
  --shiki-token-punctuation: #626B64;
  --shiki-token-link: #4C6E59;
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
