(function () {
  'use strict';

  const SUPPORTED = ['en', 'fa', 'ar'];
  const RTL = ['fa', 'ar'];
  const FALLBACK = 'en';
  const STORAGE_KEY = 'site.lang';
  const LANG_EVENT = 'site:lang';
  const dictionaries = (window.SITE_DATA && window.SITE_DATA.i18n) || {};
  let current = dictionaries[FALLBACK] || {};
  let applied = FALLBACK;

  // kept for compatibility
  window.assetUrl = function (path) { return path; };

  function getDict(lang) {
    return dictionaries[lang] || dictionaries[FALLBACK] || {};
  }

  function setText(element, text) {
    // Drop rolling-text split animation for faster, simpler rendering.
    if (element.classList.contains('load-text')) {
      element.textContent = text;
      return;
    }
    if (element.classList.contains('rolling-text')) {
      element.textContent = text;
      return;
    }
    element.textContent = text;
  }

  function applyDictionary(dictionary) {
    current = dictionary || {};
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var text = current[node.dataset.i18n];
      if (typeof text === 'string') setText(node, text);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (node) {
      var html = current[node.dataset.i18nHtml];
      if (typeof html === 'string') node.innerHTML = html;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      var label = current[node.dataset.i18nAria];
      if (typeof label === 'string') node.setAttribute('aria-label', label);
    });
    document.querySelectorAll('[data-i18n-list]').forEach(function (node) {
      var items = current[node.dataset.i18nList];
      if (!Array.isArray(items)) return;
      node.innerHTML = '';
      items.forEach(function (item) {
        var tag = document.createElement('a');
        tag.href = '#0';
        tag.textContent = item;
        node.appendChild(tag);
      });
    });
    if (current['meta.title']) document.title = current['meta.title'];
    var description = document.querySelector('meta[name="description"]');
    if (description && current['meta.description']) description.content = current['meta.description'];
  }

  function markActiveButton(lang) {
    document.querySelectorAll('.lang-btn').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
  }

  function setLang(lang) {
    var code = SUPPORTED.indexOf(lang) === -1 ? FALLBACK : lang;
    var dictionary = getDict(code);
    applied = code;
    document.documentElement.lang = code;
    document.documentElement.dir = RTL.indexOf(code) === -1 ? 'ltr' : 'rtl';
    markActiveButton(code);
    applyDictionary(dictionary);
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    document.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: { lang: code } }));
  }

  document.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('.lang-btn') : null;
    if (button) setLang(button.dataset.lang);
  });

  window.siteLang = {
    get: function () { return document.documentElement.lang || FALLBACK; },
    set: setLang,
    t: function (key, fallback) { return typeof current[key] === 'string' ? current[key] : fallback; },
    refresh: function () { applyDictionary(getDict(window.siteLang.get())); },
    onChange: function (listener) {
      document.addEventListener(LANG_EVENT, function (event) { listener(event.detail.lang); });
    },
  };

  var stored = FALLBACK;
  try { stored = localStorage.getItem(STORAGE_KEY) || FALLBACK; } catch (e) {}
  setLang(stored);
})();
