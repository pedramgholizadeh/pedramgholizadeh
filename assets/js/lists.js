(function () {
  'use strict';

  const LANGUAGE_COLORS = {
    PHP: '#4f5d95', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#563d7c',
    Dart: '#00b4ab', Astro: '#d5ace3', TypeScript: '#3178c6', Python: '#3572a5',
    Go: '#00add8', Shell: '#89e051', Java: '#b07219',
  };

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escape = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

  function localized(item, base, lang) {
    const suffix = lang.charAt(0).toUpperCase() + lang.slice(1);
    const value = item[base + suffix];
    return value == null || value === '' ? item[base] : value;
  }

  function stateRow(node, key, text) {
    node.innerHTML = '<li class="data-state" data-i18n="state.' + key + '">' + escape(text) + '</li>';
  }

  function row(title, href, description, meta) {
    return [
      '<li class="data-row">',
      '  <a class="data-row__title" href="' + escape(href) + '" target="_blank" rel="noopener noreferrer">' + escape(title) + '</a>',
      description ? '  <p class="data-row__desc">' + escape(description) + '</p>' : '',
      '  <div class="data-row__meta">' + meta + '</div>',
      '</li>',
    ].filter(Boolean).join('\n');
  }

  function ownRow(service, lang) {
    const address = String(service.url || '').replace(/^https?:\/\//, '');
    return row(localized(service, 'name', lang), service.url, localized(service, 'description', lang),
      '<span class="data-row__domain">' + escape(address) + '</span>');
  }

  function repoRow(repo, lang) {
    const t = window.siteLang.t;
    const color = LANGUAGE_COLORS[repo.language];
    const language = repo.language
      ? '<span class="data-row__lang">' + (color ? '<i class="lang-dot" aria-hidden="true" style="background:' + color + '"></i>' : '') + escape(repo.language) + '</span>'
      : '';
    const stars = '<span class="data-row__stars" aria-label="' + escape(t('repos.stars', 'stars')) + '"><svg class="icon-star" aria-hidden="true"><use href="#i-star"></use></svg>' + escape(repo.stars) + '</span>';
    return row(repo.name, repo.url, localized(repo, 'description', lang), language + stars);
  }

  const RENDERERS = { own: ownRow, repos: repoRow };

  // Services render grouped: businesses first, then the hobby/fun ones.
  // Entries without a "type" field count as businesses.
  const OWN_GROUPS = [
    { type: 'business', key: 'own.group.business', fallback: 'Businesses' },
    { type: 'hobby', key: 'own.group.hobby', fallback: 'Hobbies & Fun' },
  ];

  function paintOwn(node, items, lang) {
    const t = window.siteLang.t;
    const html = OWN_GROUPS.map(function (group) {
      const rows = items
        .filter(function (item) { return (item.type || 'business') === group.type; })
        .map(function (item) { return ownRow(item, lang); });
      if (!rows.length) return '';
      return '<li class="data-group">' + escape(t(group.key, group.fallback)) + '</li>\n' + rows.join('\n');
    }).filter(Boolean).join('\n');
    if (!html) {
      stateRow(node, 'empty', window.siteLang.t('state.empty', 'Nothing here yet.'));
      return;
    }
    node.innerHTML = html;
  }

  function getItems(name) {
    const data = window.SITE_DATA || {};
    return name === 'own' ? (data.services || []) : (data.repos || []);
  }

  function paint(node, name) {
    const items = getItems(name);
    const lang = window.siteLang.get();
    if (!items.length) {
      stateRow(node, 'empty', window.siteLang.t('state.empty', 'Nothing here yet.'));
      return;
    }
    if (name === 'own') {
      paintOwn(node, items, lang);
      return;
    }
    node.innerHTML = items.map(function (item) { return RENDERERS[name](item, lang); }).join('\n');
  }

  function init() {
    ['own', 'repos'].forEach(function (name) {
      const node = document.querySelector('[data-list="' + name + '"]');
      if (node) paint(node, name);
    });
    window.siteLang.onChange(function () {
      ['own', 'repos'].forEach(function (name) {
        const node = document.querySelector('[data-list="' + name + '"]');
        if (node) paint(node, name);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
