/* IdeaWork · Duda edit kit (shared by every site migrated to Duda)
   Source of truth: iw-assets/common/iw-edit-kit.js. Load it in Head HTML before the site's own shim.

   Pattern: content clients edit lives on hidden, noindex Duda pages at /edit-<kind>/<location>
   (e.g. /edit-menu/new-york, /edit-press/new-york), each holding native Duda widgets:
     - menus -> Restaurant Menu widget (one per menu; the widget title names the menu/tab)
     - press, lists, logos, team -> Photo Gallery (image, title, description, link, button)
   The public site fetches those pages and reads the widgets with parseMenus / parseList.
   On the edit pages themselves the site's app must not run: call IWEdit.skin(config) instead,
   which hides Duda's template header/footer, adds a how-to note and styles the widgets like the site. */
(function (W, D) {
  if (W.IWEdit) return;

  function slug(t) { return String(t || '').toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function clean(h) { return String(h || '').replace(/\s+data-[\w-]+="[^"]*"/g, '').replace(/\s+(class|style|id)="[^"]*"/g, '').trim(); }
  function txt(el) { return el ? el.textContent.trim() : ''; }

  // /edit-<kind>/... -> kind, else null
  function editKind(path) { var m = /\/edit-([a-z0-9]+)(\/|$)/.exec(path || location.pathname); return m ? m[1] : null; }

  // Fetch a Duda page (same site) as a Document. base = '/site/<id>' in preview/editor, '' live; qs = preview query string.
  function fetchDoc(url) {
    return fetch(url, { credentials: 'include' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) { return t ? new DOMParser().parseFromString(t, 'text/html') : null; })
      .catch(function () { return null; });
  }

  // Restaurant Menu widgets -> [{ title, slug, sections: [{ title, sub, cols: [[item], [item]] }] }]
  // item: { name, price (no leading $), desc (HTML, ' / ' -> paragraph break) }
  function parseMenus(doc) {
    if (!doc) return [];
    return [].slice.call(doc.querySelectorAll('.dmRestaurantMenu')).map(function (w) {
      var h = w.querySelector('.dmwidget-title');
      var sections = [].slice.call(w.querySelectorAll('.menuCategory')).map(function (cat) {
        var t = cat.querySelector('.menuCategroyTitle, .menuCategoryTitle'), sub = cat.querySelector('.categoryTextsWrapper');
        var cols = [].slice.call(cat.querySelectorAll('.dmRestaurantMenuCol'));
        if (!cols.length) cols = [cat];
        return {
          title: txt(t), sub: txt(sub),
          cols: cols.map(function (col) {
            return [].slice.call(col.querySelectorAll('.menuItemBox')).map(function (box) {
              var ds = box.querySelector('.menuItemDesc'), desc = ds ? clean(ds.innerHTML) : '';
              if (desc && !/^<(p|ul|ol|div)/i.test(desc)) desc = '<p>' + desc.replace(/ \/ /g, '</p><p>') + '</p>';
              return {
                name: txt(box.querySelector('.menuItemName')).replace(/^<br\s*\/?>$/i, ''),
                price: txt(box.querySelector('.menuItemPrice')).replace(/^\$\s*/, ''),
                desc: desc
              };
            });
          }).filter(function (c) { return c.length; })
        };
      }).filter(function (s) { return s.cols.length; });
      return { title: txt(h), slug: slug(txt(h)), sections: sections };
    }).filter(function (m) { return m.sections.length; });
  }

  // First Photo Gallery (or all with all=true) -> [{ img, alt, title, text, link, btn }]
  function parseList(doc, all) {
    if (!doc) return [];
    var gals = [].slice.call(doc.querySelectorAll('.dmPhotoGallery'));
    if (!all) gals = gals.slice(0, 1);
    var out = [];
    gals.forEach(function (g) {
      [].slice.call(g.querySelectorAll('li.photoGalleryThumbs')).forEach(function (li) {
        var a = li.querySelector('a.has-link') || li.querySelector('.image-container a'), img = li.querySelector('img'), b = li.querySelector('.caption-button');
        var it = {
          img: (a && a.getAttribute('data-image-url')) || (img && (img.getAttribute('data-src') || img.getAttribute('src'))) || '',
          alt: img ? img.getAttribute('alt') || '' : '',
          title: txt(li.querySelector('.caption-title')), text: txt(li.querySelector('.caption-text')),
          link: (a && (a.getAttribute('data-link-url') || a.getAttribute('href'))) || (b && b.getAttribute('href')) || '',
          btn: txt(b)
        };
        if (/^javascript:/i.test(it.link)) it.link = '';
        if (it.img || it.title) out.push(it);
      });
    });
    return out;
  }

  /* Skin the edit page. config:
     { kind, cdn,                              // cdn: base URL holding the font files
       fonts: { heading: { family, file, weight }, body: { family, file, weight } },
       color: '#976a4c',                        // text / rules
       panel: '#d6cec6',                        // list (press) background
       notes: { menu: '...', press: '...' } }   // how-to note per kind (plain text)          */
  function skin(c) {
    c = c || {};
    var kind = c.kind || editKind(), B = c.color || '#333', P = c.panel || '#f3f0ec', cdn = c.cdn || '';
    var fh = (c.fonts || {}).heading || {}, fb = (c.fonts || {}).body || {};
    var face = function (f) { return f.family && f.file ? "@font-face{font-family:'" + f.family + "';src:url(" + cdn + f.file + ".woff2) format('woff2'),url(" + cdn + f.file + ".woff) format('woff');font-weight:" + (f.weight || 400) + ";font-style:normal}" : ''; };
    var H = fh.family ? "'" + fh.family + "',serif" : 'serif', T = fb.family ? "'" + fb.family + "',sans-serif" : 'sans-serif';
    var defaults = {
      menu: 'EDITING MENUS \u2014 Click a menu, then Content, to add, edit, reorder or remove sections and dishes. Each menu\u2019s title is the tab it fills on the site. Changes go live when you Publish.',
      press: 'EDITING PRESS \u2014 Click the list, then Content. Each item: image = logo, Title = headline, Description = date, Link = article. Drag to reorder. Changes go live when you Publish.'
    };
    var note = ((c.notes || {})[kind] || defaults[kind] || 'Click an item, then Content, to edit it. Changes go live when you Publish.')
      .replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    var css = face(fh) + face(fb) +
      '#flex-header,.dmHeaderContainer,#hcontainer,#flex-footer,.dmFooterContainer,#fcontainer{display:none!important}' +
      'body,#dm,.dmInner,#site_content{background:#fff!important}' +
      '#site_content::before{content:"' + note + '";display:block;max-width:900px;margin:32px auto 8px;padding:14px 18px;border:1px solid ' + B + ';color:' + B + ';font:400 14px/1.5 ' + T + ';letter-spacing:.06em;background:#f7f3ef}' +
      '#site_content .flex-element.section{padding-top:16px!important;padding-bottom:40px!important}' +
      // Restaurant Menu
      '.dmRestaurantMenu{max-width:900px;margin:0 auto;color:' + B + '!important;font-family:' + T + '!important}' +
      '.dmRestaurantMenu .dmwidget-title{font:' + (fh.weight || 500) + ' 30px/1.2 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;text-align:left!important;margin:48px 0 8px!important;padding-bottom:10px;border-bottom:2px solid ' + B + '}' +
      '.dmRestaurantMenu .menuCategroyTitle,.dmRestaurantMenu .menuCategoryTitle{font:' + (fh.weight || 500) + ' 24px/1.2 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;display:flex!important;align-items:center;gap:12px;margin:28px 0 16px!important}' +
      '.dmRestaurantMenu .menuCategroyTitle::after,.dmRestaurantMenu .menuCategoryTitle::after{content:"";flex:1;height:1px;background:' + B + '}' +
      '.dmRestaurantMenu .menuCatArrow{display:none!important}' +
      '.dmRestaurantMenu .menuItemBox{border:0!important;padding:0 0 12px!important;margin:0!important;display:flex!important;flex-wrap:wrap;align-items:baseline}' +
      '.dmRestaurantMenu .menuItemLeft{display:contents!important}' +
      '.dmRestaurantMenu .menuItemName,.dmRestaurantMenu .menuItemPrice{font:' + (fh.weight || 500) + ' 18.7px/1.3 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em}' +
      '.dmRestaurantMenu .menuItemName{order:1}' +
      '.dmRestaurantMenu .menuItemPrice{order:2;float:none!important;width:auto!important;padding-left:.4em}' +
      '.dmRestaurantMenu .menuItemPrice:not(:empty)::before{content:"... "}' +
      '.dmRestaurantMenu .menuItemDesc{font:400 15px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;order:3;flex-basis:100%;margin-top:2px}' +
      '.dmRestaurantMenu .menuItemDesc *{font:inherit!important;color:inherit!important}' +
      '.dmRestaurantMenu .dmRestaurantMenuCol{padding-right:24px!important}' +
      // Photo Gallery as a list (press)
      '.dmPhotoGallery{max-width:900px;margin:0 auto!important;background:' + P + ';padding:10px 32px!important}' +
      '.dmPhotoGallery:has(.layout-container)>ul.dmPhotoGalleryHolder{display:none!important}' +
      '.dmPhotoGallery ul.dmPhotoGalleryHolder{display:block!important;height:auto!important}' +
      '.dmPhotoGallery .layout-container,.dmPhotoGallery .photogallery-row,.dmPhotoGallery .photogallery-column{display:block!important;width:100%!important;height:auto!important;max-width:none!important;flex:none!important;margin:0!important;padding:0!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs{width:100%!important;height:auto!important;float:none!important;position:static!important;display:block!important;padding:0!important;margin:0!important;border-bottom:1px solid ' + B + '!important;transform:none!important}' +
      '.dmPhotoGallery .thumbnailInnerWrapper{display:flex!important;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:24px;padding:22px 0!important;width:100%!important;height:auto!important;position:static!important}' +
      'html body .dmPhotoGallery li.photoGalleryThumbs .image-container{width:220px!important;height:150px!important;flex:0 0 220px;position:relative!important;padding:0!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs .image-container a{position:absolute!important;top:0!important;left:0!important;width:100%!important;background-repeat:no-repeat!important;background-color:transparent!important}' +
      '#dm .dmPhotoGallery .image-container a.has-link{background-position:center top!important;background-size:contain!important}' +
      '.dmPhotoGallery li.photoGalleryThumbs .caption-container{position:static!important;flex:1;background:none!important;opacity:1!important;transform:none!important;padding:0!important;display:block!important;visibility:visible!important}' +
      '.dmPhotoGallery .caption-container *{visibility:visible!important;opacity:1!important}' +
      '.dmPhotoGallery .caption-inner{position:static!important;transform:none!important;display:block!important;text-align:left!important;background:transparent!important;padding:0!important}' +
      '.dmPhotoGallery .caption-title{font:' + (fh.weight || 500) + ' 20px/1.3 ' + H + '!important;color:' + B + '!important;letter-spacing:.09em;text-align:left!important;margin:0 0 10px!important}' +
      '.dmPhotoGallery .caption-text{font:400 13px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;text-align:left!important}' +
      '.dmPhotoGallery .caption-button{display:inline-block!important;margin:6px 0 0!important;padding:0!important;background:none!important;border:0!important;font:400 13px/1.4 ' + T + '!important;color:' + B + '!important;letter-spacing:.08em;text-transform:uppercase;width:auto!important;height:auto!important}' +
      '.dmPhotoGallery .caption-button *{color:inherit!important;font:inherit!important}' +
      'html body .dmPhotoGallery a.caption-button span.text,html body .dmPhotoGallery a.caption-button{width:auto!important;min-width:0!important;white-space:nowrap!important;padding:0!important;margin:0!important;text-align:left!important}' +
      '.dmPhotoGallery .photoGalleryViewAll{display:none!important}' +
      (c.extraCss || '');
    var st = D.getElementById('iw-edit-skin') || D.createElement('style');
    st.id = 'iw-edit-skin'; st.textContent = css;
    (D.head || D.documentElement).appendChild(st);
  }

  W.IWEdit = { version: 1, slug: slug, editKind: editKind, fetchDoc: fetchDoc, parseMenus: parseMenus, parseList: parseList, skin: skin };
})(window, document);
