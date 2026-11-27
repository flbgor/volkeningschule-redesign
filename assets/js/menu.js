/* Volkeningschule – Menü
   Einziges JavaScript der Seite: Burger-Menü (mobil) und aufklappbare Untermenüs.
   Ohne JavaScript bleibt die Navigation nutzbar (siehe html:not(.js) in style.css). */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var burger = document.querySelector('.burger');
  var nav = document.getElementById('hauptmenue');
  if (!burger || !nav) return;

  var toggles = Array.prototype.slice.call(nav.querySelectorAll('.nav__toggle'));

  function isOpen(button) {
    return button.getAttribute('aria-expanded') === 'true';
  }

  function closeSubmenus(except) {
    toggles.forEach(function (t) {
      if (t !== except) t.setAttribute('aria-expanded', 'false');
    });
  }

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open) closeSubmenus();
  }

  burger.addEventListener('click', function () {
    setMenu(!isOpen(burger));
  });

  toggles.forEach(function (t) {
    t.addEventListener('click', function () {
      var open = isOpen(t);
      closeSubmenus(t);
      t.setAttribute('aria-expanded', String(!open));
    });
  });

  /* Escape schließt zuerst das offene Untermenü, dann das mobile Menü */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openToggle = toggles.filter(isOpen)[0];
    if (openToggle) {
      openToggle.setAttribute('aria-expanded', 'false');
      openToggle.focus();
    } else if (isOpen(burger)) {
      setMenu(false);
      burger.focus();
    }
  });

  /* Klick außerhalb schließt Untermenüs */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) closeSubmenus();
  });

  /* Sprungmarken auf derselben Seite: mobiles Menü danach schließen */
  nav.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (link && link.getAttribute('href').indexOf('#') !== -1) setMenu(false);
  });
})();
