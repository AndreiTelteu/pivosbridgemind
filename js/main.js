(function () {
  'use strict';

  var translations = window.PivI18n || {};
  var storageKey = 'piv-os-language';

  function translate(language) {
    var dictionary = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var value = dictionary[element.dataset.i18n];
      if (value) element.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
      var label = dictionary[element.dataset.i18nAriaLabel];
      if (label) element.setAttribute('aria-label', label);
    });
    document.querySelectorAll('[data-language]').forEach(function (button) {
      var isActive = button.dataset.language === language;
      button.classList.toggle('lang-btn-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    localStorage.setItem(storageKey, language);
  }

  function initialiseLanguage() {
    var savedLanguage = localStorage.getItem(storageKey);
    translate(savedLanguage === 'ro' ? 'ro' : 'en');
    document.querySelectorAll('[data-language]').forEach(function (button) {
      button.addEventListener('click', function () {
        translate(button.dataset.language);
      });
    });
  }

  function initialiseMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  function initialiseReveals() {
    var revealItems = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initialiseLanguage();
    initialiseMenu();
    initialiseReveals();
  });
}());
