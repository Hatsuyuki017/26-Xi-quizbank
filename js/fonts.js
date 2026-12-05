/* fonts.js — typographic plans, one set per interface language.
 *
 * Ported from Hatsuyuki017/Homepage (Profile 1, assets/js/fonts.js), which in
 * turn takes them from Stylish-Calendar: four Latin plans for the English
 * interface and four 简体中文 plans for the Chinese one. Each plan names a
 * written tradition (Song-dynasty woodblock, the regular brush hand,
 * Garamond's romans, the Swiss grotesques) and supplies a stack for display,
 * body and data.
 *
 * The question banks are Chinese whichever interface language is in use, so
 * the Latin plans end in a Chinese serif stack: Latin glyphs come from the
 * plan's face, CJK glyphs from the tail.
 *
 * Web fonts are fetched only when a plan is used: `apply` rewrites the
 * <link id="fontPlan">, and the chooser loads every plan of the current
 * language in one go so the specimens render truthfully.
 */
(function (root) {
  'use strict';
  var QL = root.QL = root.QL || {};
  var doc = root.document;
  var GF = 'https://fonts.googleapis.com/css2?';

  var SC = "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei'";
  var CJK = "'Noto Serif SC', 'Songti SC', " + SC;
  var MONO = "ui-monospace, 'SF Mono', Menlo, monospace";

  var F = {
    fraunces: 'Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400',
    spectral: 'Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400',
    plexMono: 'IBM+Plex+Mono:wght@400;500;600',
    playfair: 'Playfair+Display:ital,wght@0,400;0,600;0,700;1,400',
    lora: 'Lora:ital,wght@0,400;0,500;0,600;0,700;1,400',
    garamond: 'EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400',
    cutive: 'Cutive+Mono',
    bricolage: 'Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700',
    workSans: 'Work+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400',
    notoSerifSC: 'Noto+Serif+SC:wght@400;600;700',
    notoSansSC: 'Noto+Sans+SC:wght@300;400;500;700',
    zcool: 'ZCOOL+XiaoWei',
    maShan: 'Ma+Shan+Zheng',
    wenkai: 'LXGW+WenKai+TC'
  };

  var PLANS = {
    en: [
      { id: 'ledger', name: 'Ledger', note: 'Tufte-style editorial — an optical-size serif over a screen-tuned book face.',
        families: [F.fraunces, F.spectral, F.plexMono, F.notoSerifSC],
        display: "'Fraunces', 'Iowan Old Style', Georgia, " + CJK + ", serif",
        body: "'Spectral', Georgia, 'Iowan Old Style', " + CJK + ", serif",
        mono: "'IBM Plex Mono', " + MONO + ", " + SC },

      { id: 'didone', name: 'Didone', note: 'The high-contrast moderns of Bodoni and Didot, c. 1790.',
        families: [F.playfair, F.lora, F.plexMono, F.notoSerifSC],
        display: "'Playfair Display', Didot, 'Bodoni 72', Georgia, " + CJK + ", serif",
        body: "'Lora', Georgia, " + CJK + ", serif",
        mono: "'IBM Plex Mono', " + MONO + ", " + SC },

      { id: 'renaissance', name: 'Renaissance', note: 'After Claude Garamont’s French romans of the 1540s.',
        families: [F.garamond, F.cutive, F.notoSerifSC],
        display: "'EB Garamond', 'Adobe Garamond Pro', Garamond, " + CJK + ", serif",
        body: "'EB Garamond', Garamond, Georgia, " + CJK + ", serif",
        mono: "'Cutive Mono', " + MONO + ", " + SC },

      { id: 'grotesque', name: 'Grotesque', note: 'The Swiss grotesque lineage of Akzidenz and Helvetica, recut.',
        families: [F.bricolage, F.workSans, F.plexMono, F.notoSansSC],
        display: "'Bricolage Grotesque', 'Helvetica Neue', Arial, 'Noto Sans SC', " + SC + ", sans-serif",
        body: "'Work Sans', 'Helvetica Neue', Arial, 'Noto Sans SC', " + SC + ", sans-serif",
        mono: "'IBM Plex Mono', " + MONO + ", " + SC }
    ],

    zh: [
      { id: 'song', name: '宋体', note: '承宋代刻本传统，横细竖粗，是书籍正文的标准字形。',
        families: [F.notoSerifSC, F.spectral, F.fraunces, F.plexMono],
        display: "'Fraunces', 'Noto Serif SC', " + SC + ", serif",
        body: "'Spectral', 'Noto Serif SC', " + SC + ", serif",
        mono: "'IBM Plex Mono', 'Noto Serif SC', " + MONO },

      { id: 'kai', name: '楷体', note: '楷书笔意，起收有锋，取法钟繇、王羲之一路的正书。',
        families: [F.wenkai, F.zcool, F.garamond],
        display: "'EB Garamond', 'ZCOOL XiaoWei', 'LXGW WenKai TC', 'Kaiti SC', STKaiti, serif",
        body: "'EB Garamond', 'LXGW WenKai TC', 'Kaiti SC', STKaiti, " + SC + ", serif",
        mono: "'LXGW WenKai TC', 'Kaiti SC', " + MONO },

      { id: 'hei', name: '黑体', note: '现代无衬线，笔画等粗，清晰醒目，宜于屏幕。',
        families: [F.notoSansSC, F.workSans, F.plexMono],
        display: "'Work Sans', 'Noto Sans SC', " + SC + ", sans-serif",
        body: "'Work Sans', 'Noto Sans SC', " + SC + ", sans-serif",
        mono: "'IBM Plex Mono', 'Noto Sans SC', " + MONO },

      { id: 'brush', name: '书法', note: '标题取行书笔法，正文仍用宋体，动静相济。',
        families: [F.maShan, F.notoSerifSC, F.spectral, F.plexMono],
        display: "'Ma Shan Zheng', 'Fraunces', 'Noto Serif SC', cursive, serif",
        body: "'Spectral', 'Noto Serif SC', " + SC + ", serif",
        mono: "'IBM Plex Mono', 'Noto Serif SC', " + MONO }
    ]
  };

  /* The Chinese line opens Wang Xizhi's Orchid Pavilion Preface, with Latin
     and figures alongside so the pairing in each plan is visible. */
  var SPECIMEN = { en: 'Aa Bb Qq 123', zh: '永和九年 Aa 123' };

  function plansFor(lang) { return PLANS[lang] || PLANS.zh; }
  function plan(lang, id) {
    var list = plansFor(lang);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  function url(families) {
    var seen = {}, parts = [];
    families.forEach(function (f) { if (!seen[f]) { seen[f] = 1; parts.push('family=' + f); } });
    return GF + parts.join('&') + '&display=swap';
  }
  function linkTag(id) {
    var el = doc.getElementById(id);
    if (!el) {
      el = doc.createElement('link');
      el.id = id;
      el.rel = 'stylesheet';
      doc.head.appendChild(el);
    }
    return el;
  }

  /** The plan each language remembers, kept with the other preferences. */
  function chosen() {
    var v = QL.store ? QL.store.pref('fonts', {}) : {};
    return v && typeof v === 'object' ? v : {};
  }

  /** Put a plan on the page. Returns the plan actually applied. */
  function apply(lang, id) {
    var p = plan(lang, id), href = url(p.families), link = linkTag('fontPlan'), s = doc.documentElement.style;
    if (link.getAttribute('href') !== href) link.setAttribute('href', href);
    s.setProperty('--display', p.display);
    s.setProperty('--body', p.body);
    s.setProperty('--mono', p.mono);
    // Fraunces' optical-size and "wonk" axes mean nothing to any other face.
    s.setProperty('--display-vf', /^'Fraunces'/.test(p.display) ? "'SOFT' 30, 'WONK' 1, 'opsz' 90" : 'normal');
    return p;
  }

  QL.fonts = {
    PLANS: PLANS,
    plansFor: plansFor,
    plan: plan,
    specimen: function (lang) { return SPECIMEN[lang] || SPECIMEN.zh; },
    current: function (lang) { return plan(lang, chosen()[lang]); },
    apply: apply,
    applyFor: function (lang) { return apply(lang, chosen()[lang]); },
    choose: function (lang, id) {
      var all = chosen();
      all[lang] = id;
      QL.store.setPref('fonts', all);
      return apply(lang, id);
    },
    /** Load every plan of a language, so the specimens show their real faces. */
    preloadAll: function (lang) {
      var all = [];
      plansFor(lang).forEach(function (p) { all = all.concat(p.families); });
      linkTag('fontSpecimens').setAttribute('href', url(all));
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
