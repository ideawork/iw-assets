/* IdeaWork · Wayan on Duda — data shim + loader for the live React bundle.
   Source of truth: iw-assets/wayan/wayan-shim.js (Duda Head HTML only loads this file).
   Content comes from Duda collections (Pages, Slides, Locations) and Restaurant Menu widgets on /edit-menu/<location>. */
(function (W, D) {
  if (W.__iwWayanShim) return; W.__iwWayanShim = 1;
  var EDIT = /\/edit-(menu|press)(\/|$)/.exec(location.pathname);
  if (EDIT) { editSkin(EDIT[1]); return; } // editing pages: Duda's own widgets, styled like the Wayan site

  function editSkin(kind) {
    var cdn = (W.__WAYAN_CDN || 'https://cdn.jsdelivr.net/gh/ideawork/iw-assets@main/wayan/');
    var f = function (fam, file, wt) { return "@font-face{font-family:'" + fam + "';src:url(" + cdn + file + ".woff2) format('woff2'),url(" + cdn + file + ".woff) format('woff');font-weight:" + wt + ";font-style:normal}"; };
    var B = '#976a4c', H = "'Francis Gradient Std Inside',serif", T = "'Neutraface 2 Text Book',sans-serif";
    var note = kind === 'menu'
      ? 'EDITING MENUS \\2014  Click a menu, then Content, to add, edit, reorder or remove sections and dishes. Each menu\\2019s title (Dinner, Brunch\\2026) is the tab it fills on the site. Changes go live when you Publish.'
      : 'EDITING PRESS \\2014  Click the press list, then Content. Each item: logo = image, Title = headline, Description = date, Link = article. Drag to reorder. Changes go live when you Publish.';
    var css = f('Francis Gradient Std Inside', 'FrancisGradientStd-Inside', 500) + f('Neutraface 2 Text Book', 'Neutraface2Text-Book', 400) +
      '#flex-header,.dmHeaderContainer,#hcontainer,#flex-footer,.dmFooterContainer,#fcontainer{display:none!important}' +
      'body,#dm,.dmInner,#site_content{background:#fff!important}' +
      '#site_content::before{content:"' + note + '";display:block;max-width:900px;margin:32px auto 8px;padding:14px 18px;border:1px solid ' + B + ';color:' + B + ';font:400 14px/1.5 ' + T + ';letter-spacing:.06em;background:#f7f3ef}' +
      '#site_content .flex-element.section{padding-top:16px!important;padding-bottom:40px!important}' +
      // Restaurant Menu widget -> Wayan menu look
      '.dmRestaurantMenu{max-width:900px;margin:0 auto;color:' + B + '!important;font-family:' + T + '!important}' +
      '.dmRestaurantMenu .dmwidget-title{font:500 30px/1.2 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;text-align:left!important;margin:48px 0 8px!important;padding-bottom:10px;border-bottom:2px solid ' + B + '}' +
      '.dmRestaurantMenu .menuCategroyTitle,.dmRestaurantMenu .menuCategoryTitle{font:500 24px/1.2 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;display:flex!important;align-items:center;gap:12px;margin:28px 0 16px!important}' +
      '.dmRestaurantMenu .menuCategroyTitle::after,.dmRestaurantMenu .menuCategoryTitle::after{content:"";flex:1;height:1px;background:' + B + '}' +
      '.dmRestaurantMenu .menuCatArrow{display:none!important}' +
      '.dmRestaurantMenu .menuItemBox{border:0!important;padding:0 0 12px!important;margin:0!important;display:flex!important;flex-wrap:wrap;align-items:baseline}' +
      '.dmRestaurantMenu .menuItemLeft{display:contents!important}' +
      '.dmRestaurantMenu .menuItemName{font:500 18.7px/1.3 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;order:1}' +
      '.dmRestaurantMenu .menuItemPrice{font:500 18.7px/1.3 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;order:2;float:none!important;width:auto!important;padding-left:.4em}' +
      '.dmRestaurantMenu .menuItemPrice:not(:empty)::before{content:"... "}' +
      '.dmRestaurantMenu .menuItemDesc{font:400 15px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;order:3;flex-basis:100%;margin-top:2px}' +
      '.dmRestaurantMenu .menuItemDesc *{font:inherit!important;color:inherit!important}' +
      '.dmRestaurantMenu .dmRestaurantMenuCol{padding-right:24px!important}' +
      // Photo Gallery -> Wayan press list
      '.dmPhotoGallery{max-width:900px;margin:0 auto!important;background:#d6cec6;padding:10px 32px!important}' +
      '.dmPhotoGallery ul.dmPhotoGalleryHolder{display:block!important;height:auto!important}' +
      '.dmPhotoGallery .layout-container,.dmPhotoGallery .photogallery-row,.dmPhotoGallery .photogallery-column{display:block!important;width:100%!important;height:auto!important;max-width:none!important;flex:none!important;margin:0!important;padding:0!important}' +
      '.dmPhotoGallery .thumbnailInnerWrapper{display:flex!important;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:24px;padding:22px 0!important;width:100%!important;height:auto!important;position:static!important}' +
      '#dm .dmPhotoGallery .image-container a.has-link{background-position:center top!important;background-size:contain!important}' +
      '.dmPhotoGallery .caption-inner{background:transparent!important;padding:0!important}' +
      '.dmPhotoGallery .caption-container *{visibility:visible!important;opacity:1!important}' +
      '#dm .dmPhotoGallery .caption-button,#dm .dmPhotoGallery .caption-button .text{padding:0!important;margin:0!important;width:auto!important;min-width:0!important;height:auto!important;line-height:1.4!important;text-align:left!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs{width:100%!important;height:auto!important;float:none!important;position:static!important;display:block!important;padding:0!important;margin:0!important;border-bottom:1px solid ' + B + '!important;transform:none!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs .image-container{width:220px!important;height:110px!important;flex:0 0 220px;position:relative!important;padding:0!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs .image-container a{position:absolute!important;top:0!important;left:0!important;width:100%!important;background-repeat:no-repeat!important;background-color:transparent!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs .caption-container{position:static!important;flex:1;background:none!important;opacity:1!important;transform:none!important;padding:0!important;display:block!important;visibility:visible!important}' +
      '.dmPhotoGallery .caption-inner{position:static!important;transform:none!important;display:block!important;text-align:left!important}' +
      '.dmPhotoGallery .caption-title{font:500 20px/1.3 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;text-align:left!important;margin:0 0 10px!important}' +
      '.dmPhotoGallery .caption-text{font:400 13px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;text-align:left!important}' +
      '.dmPhotoGallery .caption-button{display:inline-block!important;margin:6px 0 0!important;padding:0!important;background:none!important;border:0!important;font:400 13px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;text-transform:uppercase;width:auto!important;height:auto!important}' +
      '.dmPhotoGallery .caption-button *{color:inherit!important;font:inherit!important}' +
      '.dmPhotoGallery .photoGalleryViewAll{display:none!important}' +
      '.dmPhotoGallery:has(.layout-container)>ul.dmPhotoGalleryHolder{display:none!important}' +
      'html body .dmPhotoGallery li.photoGalleryThumbs .image-container{height:150px!important}' +
      'html body .dmPhotoGallery a.caption-button span.text,html body .dmPhotoGallery a.caption-button{width:auto!important;min-width:0!important;white-space:nowrap!important;padding:0!important;margin:0!important;text-align:left!important}';
    var st = D.createElement('style'); st.id = 'iw-wayan-edit'; st.textContent = css;
    (D.head || D.documentElement).appendChild(st);
  }
  var q = location.search || '';
  var EDITOR = /nee=|dm_try_mode/.test(q) || (W.self !== W.top && /\/home\/site\//.test(D.referrer)); // Duda editor iframe: render the site too, but don't rewrite its URL

  var CDN = W.__WAYAN_CDN = W.__WAYAN_CDN || 'https://cdn.jsdelivr.net/gh/ideawork/iw-assets@main/wayan/';
  var BUNDLE = 'main.3f816d0707cb14c8bd6a';
  var m = location.pathname.match(/^\/site\/[^\/]+/);
  var BASE = m ? m[0] : '';
  // In the editor the home page stays at /site/<id>/home, so make that the router base there
  if (EDITOR && BASE && /\/home\/?$/.test(location.pathname)) BASE = location.pathname.replace(/\/$/, '');
  W.__WAYAN_BASE = BASE;
  function sitePath(p) {
    p = (p || location.pathname);
    var b = m ? m[0] : '';
    if (b && p.indexOf(b) === 0) p = p.slice(b.length) || '/';
    p = p.replace(/\/+$/, '') || '/';
    return p === '/home' ? '/' : p;
  }
  W.__WAYAN_PATH = function () { return sitePath(location.pathname); };
  // Duda's home page lives at /home in preview; the app expects "/"
  if (!EDITOR && BASE && /\/home\/?$/.test(location.pathname)) {
    try { history.replaceState(history.state, '', BASE + '/' + location.search + location.hash); } catch (e) {}
  }

  /* ---------- styles + shell markup ---------- */
  var css = D.createElement('link'); css.rel = 'stylesheet'; css.href = CDN + BUNDLE + '.css'; (D.head || D.documentElement).appendChild(css);
  var st = D.createElement('style'); st.id = 'iw-wayan-css';
  st.textContent = 'body.iw-wayan>:not(.wrapper):not(.site-loader):not(script):not(style):not(link):not(noscript):not(.iw-keep){display:none!important}' +
    'html img{display:inline;vertical-align:baseline}' +
    'body.iw-wayan{margin:0;padding:0;background:#fff}';
  (D.head || D.documentElement).appendChild(st);

  var LOADER = '<div class="site-loader__content"><div class="site-loader-inner"><div class="cloud"><svg id="cloud" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 59.528 38.685" enable-background="new 0 0 59.528 38.685" xml:space="preserve"><g><defs><path class="ZlQweuyB_0" id="SVGID_1_" d="M58.814,14.881c-1.331-2.646-6.674-8.474-12.996-9.953c-0.963-0.225-2.021-0.339-3.146-0.339 c-5.175,0-10.347,2.42-10.409,2.451l-0.657,0.352c-1.986-2.899-5.171-6.416-9.269-7.169C21.535,0.074,20.722,0,19.921,0 c-5.366,0-9.645,3.253-13.123,6.435C2.983,9.926,0.793,15.38,0.252,18.194c-0.536,2.783-0.958,9.931,6.668,16.204 c4.308,3.543,9.485,4.287,13.07,4.287c3.064,0,5.562-0.537,6.493-0.897l0.098-0.038c5.817-2.247,10.419-6.073,13.671-11.36 c0.06-0.088,6.065-8.724,9.316-9.387c0.014-0.006,1.407-0.625,3.666-0.625c1.799,0,3.642,0.382,5.473,1.135 c0.022,0.01,0.141,0.058,0.284,0.058c0.19,0,0.348-0.084,0.442-0.237C59.591,17.076,59.663,16.567,58.814,14.881z M33.468,10.336 c0.02-0.02,1.974-1.967,6.363-2.646c1.191-0.185,2.194-0.271,3.156-0.271c4.916,0,9.06,2.363,12.987,7.423 c-0.622-0.186-1.57-0.386-2.772-0.386c-2.454,0-6.248,0.861-10.401,4.976l-7.999,8.881c-0.052,0.068-5.259,6.905-13.733,7.594 c-0.567,0.046-1.137,0.069-1.695,0.069c0,0,0,0-0.001,0c-7.589,0-12.918-4.199-14.832-8.361 C2.729,23.68,1.732,17.521,7.265,10.538c3.788-4.778,8.107-7.303,12.492-7.303c0.882,0,1.77,0.102,2.639,0.304 c4.39,1.018,8.25,6.734,8.289,9.11l0.008,0.391c0.059,2.487,0.138,5.894-6.078,8.991c-0.011,0.004-1.124,0.413-2.613,0.413 c-2.042,0-3.739-0.732-5.046-2.18c-0.008-0.009-0.848-0.924-0.721-2.17c0.102-0.995,0.777-1.942,2.024-2.825 c0.014-0.012,1.464-1.197,2.479-1.197c0.324,0,0.544,0.123,0.67,0.331c0.055,0.194,0.269,0.828,0.7,0.828 c0.317,0,0.492-0.333,0.549-0.442l0.027-0.089c0.003-0.032,0.08-0.804-0.492-1.441c-0.477-0.531-1.243-0.8-2.278-0.8l-0.099,0.002 c-0.052,0.005-5.263,0.617-5.686,5.98c-0.002,0.044-0.176,4.466,5.785,6.523c0.902,0.312,1.83,0.47,2.758,0.47c0,0,0,0,0,0 c5.086,0,8.712-4.687,8.749-4.734c0.646-0.849,3.513-5.967,1.956-10.269L33.468,10.336z"></path></defs><clipPath id="SVGID_2_"><use xlink:href="#SVGID_1_" overflow="visible"></use></clipPath><path class="ZlQweuyB_1" clip-path="url(#SVGID_2_)" fill="none" stroke="#98694C" stroke-width="4" stroke-miterlimit="10" d="M22.417,15.518 c0,0-0.125-2.042-1.458-2.208s-4.333,1.042-4.833,2.208s-1.875,4.708,1.125,6.542s11.583,2.542,13.625-2.958 S31.66,7.133,26.458,3.727C21.257,0.32,8.625,2.31,5.083,10.685S0.792,23.81,4,29.769s11.562,7.541,15.312,7.729 s12.864-2.431,19.375-11.125s12.438-13,19.625-10.188l1.75,1.75c0,0-6.062-8.375-10.312-10.062S40.196,4.909,35.062,7.31l-6,2.688"></path></g></svg></div><div class="site-loader-inner-mask"><div class="gradient"></div></div>' +
    '</div></div>';

  function mountShell() {
    if (D.querySelector('.wrapper')) return;
    D.body.classList.add('iw-wayan');
    var ld = D.createElement('div'); ld.className = 'site-loader'; ld.innerHTML = LOADER;
    var wr = D.createElement('div'); wr.className = 'wrapper';
    D.body.insertBefore(wr, D.body.firstChild);
    D.body.insertBefore(ld, D.body.firstChild);
  }

  /* ---------- Duda collections -> CMS content/slides ---------- */
  var JP = function (s, d) { try { return s ? JSON.parse(s) : d; } catch (e) { return d; } };
  function img(v) { return v && typeof v === 'object' ? (v.url || v.src || '') : (v || ''); }
  function has(arr, v) { return Array.isArray(arr) && arr.indexOf(v) > -1; }

  function loadAll(api, name) {
    var size = 100, out = [];
    function page(n) {
      return api.data(name).pageSize(size).pageNumber(n).get().then(function (r) {
        var vals = (r && r.values) || [];
        vals.forEach(function (v) { if (v && v.data) out.push(v.data); });
        var total = r && r.page && (r.page.totalPages || r.page.total_pages);
        if ((total && n + 1 < total) || (!total && vals.length === size)) return page(n + 1);
        return out;
      });
    }
    return page(0).catch(function (e) { if (W.console) console.warn('[wayan] collection', name, e); return out; });
  }

  function renderCol(items) {
    return items.map(function (it) {
      var name = it.Name || '', price = it.Price || '', desc = it.Description || '';
      if (!name && !price) return desc;
      return '<h3>' + name + (price ? '... ' + price : '') + '</h3>' + desc;
    }).join('');
  }

  function build(r) {
    var pages = r[0], slides = r[1], items = r[2], locs = r[3];
    var content = {}, sl = {}, byPath = {}, sid = 900000;
    pages.forEach(function (p) {
      if (!has(p.Flags, 'Active')) return;
      var id = +p.CMS_ID, ex = JP(p.Extra, {});
      var path = p.Path || '/', seg = path.split('/').filter(Boolean);
      var c = {
        id: id, parentid: +p.Parent_ID || 0, path: path, slug: seg[seg.length - 1] || '',
        title: p.Title || '', linktitle: p.Link_Title || '', pagetitle: p.Page_Title || '',
        meta_description: p.Meta_Description || '', sortorder: +p.Order || 0, template: p.Template || 'default',
        active: true, showinnav: has(p.Flags, 'Show in nav'), show_active: true,
        h1: p.H1 || null, h2: p.H2 || null, h3: p.H3 || null, h4: p.H4 || null, h5: p.H5 || null, h6: p.H6 || null,
        blurb1: ex.legal_join ? (p.Blurb_1 || '') + (p.Blurb_2 || '') : (p.Blurb_1 || null),
        blurb2: ex.legal_join ? null : (p.Blurb_2 || null),
        image1: img(p.Image_1) || null, image1_alt_text: p.Image_1_Alt || null, image1_anchor: p.Image_1_Anchor || '5',
        checkbox1: false, checkbox2: false, checkbox3: false, checkbox4: false, linkSwitch: false, videoswitch: false,
        selectgroup1: '0', selectgroup2: '0', deleted: false, template_child: '[{"name":"default","value":"default"}]'
      };
      Object.keys(ex).forEach(function (k) { if (k !== 'legal_join') c[k] = ex[k]; });
      content[id] = c; byPath[path] = c;
    });
    function push(pageId, fg, s) { (sl[pageId] = sl[pageId] || {}); (sl[pageId][fg] = sl[pageId][fg] || []).push(s); }
    slides.filter(function (s) { return has(s.Flags, 'Active') && byPath[s.Page]; })
      .sort(function (a, b) { return (+a.Order || 0) - (+b.Order || 0); })
      .forEach(function (s) {
        var pg = byPath[s.Page], ex = JP(s.Extra, {});
        var o = { id: ++sid, fieldgroup: s.Group || 'fieldgroup1', areaid: pg.id, parentid: pg.id, active: true, sortorder: +s.Order || 0,
          h1: s.H1 || null, h2: s.H2 || null, blurb1: s.Blurb_1 || null, blurb2: s.Blurb_2 || null,
          image1: img(s.Image_1) || null, image1_alt_text: s.Image_1_Alt || null, image1_anchor: s.Image_1_Anchor || '5',
          buttonlink1: s.Button_1 || null, buttonlink2: s.Button_2 || null, videoswitch: false, video_switch2: false, deleted: false };
        Object.keys(ex).forEach(function (k) { o[k] = ex[k]; });
        push(pg.id, o.fieldgroup, o);
      });
    // Press: a Photo Gallery on /edit-press/<location> replaces that location's press slides
    var pm = r[5] || {};
    Object.keys(pm).forEach(function (path) {
      var pg = byPath[path]; if (!pg) return;
      (sl[pg.id] = sl[pg.id] || {}).fieldgroup1 = pm[path].map(function (it, i) {
        return { id: ++sid, fieldgroup: 'fieldgroup1', areaid: pg.id, parentid: pg.id, active: true, sortorder: i,
          h1: it.title || null, h2: it.date || null, blurb1: null, blurb2: null, image1: it.img || null, image1_alt_text: it.alt || null, image1_anchor: '5',
          buttonlink1: JSON.stringify({ text: it.btn || 'Read More', link: it.link || '' }), buttonlink2: JSON.stringify({ text: '', link: '' }),
          videoswitch: false, video_switch2: false, deleted: false };
      });
    });
    // Menu items -> one slide per section (h1 = section, blurb1/2 = columns)
    var menus = {}, wm = r[4] || {};
    items.forEach(function (it) {
      var key = '/' + it.Location + '/menus/' + it.Menu;
      if (wm[key]) return; // a Restaurant Menu widget on /edit-menu/<loc>/<menu> wins over Menu_Items
      var secKey = (+it.Section_Order || 0) + '|' + (it.Section || '');
      var m1 = menus[key] = menus[key] || {};
      var sec = m1[secKey] = m1[secKey] || { order: +it.Section_Order || 0, title: it.Section || '', sub: it.Section_Subtitle || '', c1: [], c2: [] };
      (+it.Column === 2 ? sec.c2 : sec.c1).push(it);
      if (it.Section_Subtitle) sec.sub = it.Section_Subtitle;
    });
    Object.keys(wm).forEach(function (k) { menus[k] = wm[k]; });
    Object.keys(menus).forEach(function (path) {
      var pg = byPath[path]; if (!pg) return;
      var secs = Object.keys(menus[path]).map(function (k) { return menus[path][k]; }).sort(function (a, b) { return a.order - b.order; });
      secs.forEach(function (sec) {
        var ord = function (a, b) { return (+a.Order || 0) - (+b.Order || 0); };
        push(pg.id, 'fieldgroup1', { id: ++sid, fieldgroup: 'fieldgroup1', areaid: pg.id, parentid: pg.id, active: true, sortorder: sec.order,
          h1: sec.title, h2: sec.sub || null, blurb1: renderCol(sec.c1.sort(ord)), blurb2: sec.c2.length ? renderCol(sec.c2.sort(ord)) : null,
          videoswitch: false, video_switch2: false, deleted: false });
      });
    });
    // Locations -> landing tiles + footer list
    locs.sort(function (a, b) { return (+a.Order || 0) - (+b.Order || 0); });
    W.__WAYAN_LOCATIONS = locs.filter(function (l) { return has(l.Status, 'Show on landing'); }).map(function (l) {
      return { slug: l.Slug, path: '/' + l.Slug, linktitle: l.Name, graphic: img(l.Graphic), colorClass: l.Color || 'yellow',
        note: l.Landing_Note || '', closed: !has(l.Status, 'Open') };
    });
    W.__WAYAN_FOOTER_LOCS = locs.filter(function (l) { return has(l.Status, 'Show in footer'); }).map(function (l) { return { path: '/' + l.Slug, name: l.Name }; });
    W.__WAYAN_CONTENT = content; W.__WAYAN_SLIDES = sl;
    return [{ data: content }, { data: sl }];
  }

  // Menus: one hidden page per location at /edit-menu/<location>, holding one Restaurant Menu widget per menu.
  // A widget's title picks its menu: "Dinner" -> /<location>/menus/dinner (matches the menu's slug or its tab label).
  function slug(t) { return String(t || '').toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function clean(h) { return String(h || '').replace(/\s+data-[\w-]+="[^"]*"/g, '').replace(/\s+(class|style)="[^"]*"/g, '').trim(); }
  function parseMenu(w) {
    var out = {}, n = 0;
    [].slice.call(w.querySelectorAll('.menuCategory')).forEach(function (cat) {
      var t = cat.querySelector('.menuCategroyTitle, .menuCategoryTitle');
      var sub = cat.querySelector('.categoryTextsWrapper');
      var sec = { order: n, title: t ? t.textContent.trim() : '', sub: sub ? sub.textContent.trim() : '', c1: [], c2: [] };
      var cols = [].slice.call(cat.querySelectorAll('.dmRestaurantMenuCol'));
      if (!cols.length) cols = [cat];
      cols.forEach(function (col, ci) {
        [].slice.call(col.querySelectorAll('.menuItemBox')).forEach(function (box, i) {
          var nm = box.querySelector('.menuItemName'), ds = box.querySelector('.menuItemDesc'), pr = box.querySelector('.menuItemPrice');
          var desc = ds ? clean(ds.innerHTML) : '';
          if (desc && !/^<(p|ul|ol|div)/i.test(desc)) desc = '<p>' + desc.replace(/ \/ /g, '</p><p>') + '</p>'; // ' / ' = paragraph break (CSV imports are one line)
          var price = pr ? pr.textContent.trim().replace(/^\$\s*/, '') : '';
          (ci === 1 ? sec.c2 : sec.c1).push({ Name: nm ? nm.textContent.trim().replace(/^<br\s*\/?>$/i, '') : '', Price: price, Description: desc, Order: i });
        });
      });
      if (sec.c1.length || sec.c2.length) out[n++] = sec;
    });
    return n ? out : null;
  }
  function loadWidgetMenus(pages) {
    var wm = {}, qs = BASE ? location.search : '', locs = {};
    pages.forEach(function (p) {
      var mm = has(p.Flags, 'Active') && /^\/([^\/]+)\/menus\/([^\/]+)$/.exec(p.Path || '');
      if (!mm) return;
      var l = locs[mm[1]] = locs[mm[1]] || {};
      l[slug(mm[2])] = p.Path; if (p.Link_Title) l[slug(p.Link_Title)] = l[slug(p.Link_Title)] || p.Path;
    });
    return Promise.all(Object.keys(locs).map(function (loc) {
      return fetch((m ? m[0] : '') + '/edit-menu/' + loc + qs, { credentials: 'include' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          if (!t) return;
          var d = new DOMParser().parseFromString(t, 'text/html');
          [].slice.call(d.querySelectorAll('.dmRestaurantMenu')).forEach(function (w) {
            var h = w.querySelector('.dmwidget-title'), path = h && locs[loc][slug(h.textContent)];
            var x = path && !wm[path] && parseMenu(w);
            if (x) wm[path] = x;
          });
        })
        .catch(function () {});
    })).then(function () { return wm; });
  }

  function loadPress(pages) {
    var pm = {}, qs = BASE ? location.search : '';
    var paths = pages.filter(function (p) { return has(p.Flags, 'Active') && /^\/[^\/]+\/about\/press$/.test(p.Path || ''); }).map(function (p) { return p.Path; });
    return Promise.all(paths.map(function (path) {
      var loc = path.split('/')[1];
      return fetch((m ? m[0] : '') + '/edit-press/' + loc + qs, { credentials: 'include' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          if (!t) return;
          var d = new DOMParser().parseFromString(t, 'text/html');
          var g = d.querySelector('.dmPhotoGallery'); if (!g) return;
          var items = [].slice.call(g.querySelectorAll('li.photoGalleryThumbs')).map(function (li) {
            var a = li.querySelector('a.has-link') || li.querySelector('.image-container a'), img = li.querySelector('img');
            var tt = li.querySelector('.caption-title'), tx = li.querySelector('.caption-text'), b = li.querySelector('.caption-button');
            return {
              img: (a && a.getAttribute('data-image-url')) || (img && (img.getAttribute('data-src') || img.getAttribute('src'))) || '',
              alt: img ? img.getAttribute('alt') || '' : '',
              title: tt ? tt.textContent.trim() : '', date: tx ? tx.textContent.trim() : '',
              link: (a && (a.getAttribute('data-link-url') || a.getAttribute('href'))) || (b && b.getAttribute('href')) || '',
              btn: b ? b.textContent.trim() : ''
            };
          }).filter(function (it) { return it.img || it.title; });
          if (items.length) pm[path] = items;
        })
        .catch(function () {});
    })).then(function () { return pm; });
  }

  var dataP = null;
  W.__WAYAN_DATA = function () {
    if (dataP) return dataP;
    dataP = new Promise(function (res, rej) {
      var t0 = Date.now();
      (function wait() {
        if (W.dmAPI && W.dmAPI.loadCollectionsAPI) return go();
        if (Date.now() - t0 > 8000) return rej(new Error('dmAPI not available'));
        setTimeout(wait, 30);
      })();
      function go() {
        W.dmAPI.loadCollectionsAPI().then(function (api) {
          return Promise.all(['Pages', 'Slides', null, 'Locations'].map(function (n) { return n ? loadAll(api, n) : []; }) /* slot 2 was Menu_Items (retired Dec 30) */);
        }).then(function (r) {
          return Promise.all([loadWidgetMenus(r[0]), loadPress(r[0])]).then(function (x) { r[4] = x[0]; r[5] = x[1]; return r; });
        }).then(function (r) { res(build(r)); }, rej);
      }
    });
    return dataP;
  };
  W.__WAYAN_DATA(); // start loading early

  /* ---------- forms: newsletter -> hidden Duda form ---------- */
  var XO = XMLHttpRequest.prototype.open, XS = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) { this.__iwUrl = String(url || ''); this.__iwMethod = method; return XO.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (body) {
    if (/\/api\/(newsletter|rfp)\/?$/.test(this.__iwUrl) && /post/i.test(this.__iwMethod || '')) {
      var x = this, data = JP(typeof body === 'string' ? body : '', {});
      try { submitDuda(/newsletter/.test(this.__iwUrl) ? 'newsletter' : 'rfp', data); } catch (e) {}
      ['status', 'readyState', 'responseText', 'response'].forEach(function (k, i) {
        try { Object.defineProperty(x, k, { configurable: true, value: [200, 4, '{"status":"success"}', '{"status":"success"}'][i] }); } catch (e) {}
      });
      setTimeout(function () { x.dispatchEvent(new Event('readystatechange')); if (x.onreadystatechange) x.onreadystatechange(); if (x.onload) x.onload(); x.dispatchEvent(new Event('load')); x.dispatchEvent(new Event('loadend')); if (x.onloadend) x.onloadend(); }, 50);
      return;
    }
    return XS.apply(this, arguments);
  };
  function submitDuda(kind, data) {
    var f = D.querySelector('.iw-form-' + kind + ' form') || D.querySelector('.iw-form-' + kind);
    if (!f) { if (W.console) console.warn('[wayan] no Duda form for', kind, data); return; }
    var set = function (el, v) { var p = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
    [].slice.call(f.querySelectorAll('input,textarea')).forEach(function (el) {
      var lab = ((el.closest('[data-field-label]') || {}).getAttribute ? el.closest('[data-field-label]').getAttribute('data-field-label') : '') || el.getAttribute('aria-label') || el.name || '';
      lab = lab.toLowerCase();
      if (/mail/.test(lab) && data.email) set(el, data.email);
      else if (/location|page/.test(lab)) set(el, sitePath());
    });
    var btn = f.querySelector('button[type="submit"],.submit-button,[data-auto="form-submit-button"]'); if (btn) btn.click();
  }

  /* ---------- third parties + bundle ---------- */
  function addScript(src, attrs) { var s = D.createElement('script'); s.src = src; s.async = true; if (attrs) for (var k in attrs) s.setAttribute(k, attrs[k]); (D.head || D.documentElement).appendChild(s); return s; }
  function boot() {
    mountShell();
    if (!W.resyWidget) addScript('https://widgets.resy.com/embed.js');
    addScript('https://inkindscript.com/inkind.js');
    addScript(CDN + BUNDLE + '.js');
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document);
