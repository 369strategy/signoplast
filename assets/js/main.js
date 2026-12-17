/* SIGNOPLAST d.o.o. — progressive enhancements.
   Everything here is optional: the page is fully readable and usable without it. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = root.classList.contains('reduced');

  root.classList.remove('no-js');
  root.classList.add('js');

  /* ------------------------------------------------------------------
     Preloader: fade out once the page has loaded (never longer than ~1 s)
     ------------------------------------------------------------------ */
  var startedAt = (window.performance && performance.now) ? performance.now() : 0;

  function hidePreloader() {
    if (!root.classList.contains('is-loading')) return;
    var elapsed = (window.performance && performance.now) ? performance.now() - startedAt : 600;
    var wait = Math.max(0, 600 - elapsed); // let the line finish drawing
    setTimeout(function () {
      root.classList.add('is-leaving');
      root.classList.remove('is-loading');
      setTimeout(function () { root.classList.remove('is-leaving'); }, 400);
    }, wait);
  }

  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
  }
  setTimeout(hidePreloader, 900); // slow images must not hold the page

  /* ------------------------------------------------------------------
     Sticky header condenses on scroll
     ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      header.classList.toggle('is-condensed', window.scrollY > 24);
      ticking = false;
    });
  }
  if (header) {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('glavni-izbornik');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    var desktop = window.matchMedia('(min-width: 961px)');
    if (desktop.addEventListener) {
      desktop.addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });
    }
  }

  /* Highlight the nav link of the section in view */
  var navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = linkFor[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(linkFor).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Scroll reveal (content stays visible if this never runs)
     ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !reduced) {
    var revealEls = document.querySelectorAll('.reveal');
    // Only hide what is still below the fold, so nothing already on screen flickers.
    var fold = window.innerHeight;
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top > fold) el.classList.add('is-pending');
    });
    root.classList.add('io');
    revealEls.forEach(function (el) {
      if (!el.classList.contains('is-pending')) el.classList.add('is-visible');
    });

    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    revealEls.forEach(function (el) {
      if (el.classList.contains('is-pending')) reveal.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Product filter
     ------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.card[data-cat]');
  var groups = document.querySelectorAll('[data-group]');
  var filterStatus = document.getElementById('filter-status');
  var filterNames = {
    sve: 'Svi proizvodi',
    papir: 'Papir i ambalaža',
    drvo: 'Drvo i namještaj',
    kalupi: 'Odvajanje kalupa'
  };

  function applyFilter(key) {
    var shown = 0;
    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === key));
    });
    cards.forEach(function (card) {
      var match = key === 'sve' || card.dataset.cat === key;
      card.hidden = !match;
      if (match) shown++;
    });
    groups.forEach(function (group) {
      group.hidden = !group.querySelector('.card:not([hidden])');
    });
    if (filterStatus) {
      filterStatus.textContent = filterNames[key] + ': prikazano proizvoda ' + shown + '.';
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.dataset.filter); });
  });

  /* Application tiles filter the list, then jump to it */
  document.querySelectorAll('.app[data-filter]').forEach(function (tile) {
    tile.addEventListener('click', function (e) {
      e.preventDefault();
      applyFilter(tile.dataset.filter);
      var target = document.getElementById('proizvodi');
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#proizvodi');
    });
  });

  /* ------------------------------------------------------------------
     "Upit za ovaj proizvod" → preselect product in the form
     ------------------------------------------------------------------ */
  var form = document.getElementById('upit');
  var productSelect = document.getElementById('f-proizvod');

  document.querySelectorAll('[data-inquire]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (!form || !productSelect) return;
      e.preventDefault();
      productSelect.value = link.dataset.inquire;
      var field = productSelect.closest('.field');
      field.classList.remove('is-invalid', 'is-flash');
      void field.offsetWidth; // restart the highlight animation
      field.classList.add('is-flash');

      var contact = document.getElementById('kontakt');
      contact.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#kontakt');

      // Focus the first empty required field once scrolling has settled.
      setTimeout(function () {
        var empties = Array.prototype.filter.call(
          form.querySelectorAll('input[required]'),
          function (el) { return !el.value.trim(); }
        );
        (empties[0] || productSelect).focus({ preventScroll: true });
      }, reduced ? 0 : 600);
    });
  });

  /* ------------------------------------------------------------------
     Inquiry form → mailto:
     ------------------------------------------------------------------ */
  var status = document.getElementById('form-status');
  var EMAIL_TO = 'signoplast.zagreb@gmail.com';
  // Web3Forms access key (public by design) lives on the form as data-web3forms-key.
  // While it is empty, the form falls back to opening the visitor's e-mail program.
  var WEB3FORMS_URL = 'https://api.web3forms.com/submit';
  var ACCESS_KEY = form ? (form.getAttribute('data-web3forms-key') || '').trim() : '';
  var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  var hint = document.getElementById('form-hint');
  if (hint && ACCESS_KEY) {
    hint.textContent = 'Upit se šalje izravno na signoplast.zagreb@gmail.com putem usluge Web3Forms. ' +
      'Podatke koristimo samo za odgovor na vaš upit.';
  }
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(el) {
    var ok = el.value.trim() !== '';
    if (ok && el.type === 'email') ok = emailPattern.test(el.value.trim());
    var field = el.closest('.field');
    field.classList.toggle('is-invalid', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  if (form) {
    var required = form.querySelectorAll('[required]');

    required.forEach(function (el) {
      el.addEventListener('blur', function () {
        if (el.closest('.field').classList.contains('is-invalid') || el.value.trim()) validateField(el);
      });
      el.addEventListener('input', function () {
        if (el.closest('.field').classList.contains('is-invalid')) validateField(el);
      });
      el.addEventListener('change', function () {
        if (el.closest('.field').classList.contains('is-invalid')) validateField(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      required.forEach(function (el) {
        if (!validateField(el) && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        status.hidden = false;
        status.textContent = 'Upit nije poslan: ispunite označena polja.';
        firstInvalid.focus();
        return;
      }

      var get = function (id) { return document.getElementById(id).value.trim(); };
      var product = get('f-proizvod');
      var lines = [
        'Tvrtka: ' + get('f-tvrtka'),
        'Kontakt osoba: ' + get('f-osoba'),
        'E-mail: ' + get('f-email'),
        'Telefon: ' + (get('f-telefon') || '—'),
        'Proizvod: ' + product,
        'Okvirna količina: ' + (get('f-kolicina') || '—'),
        'Primjena / materijal: ' + (get('f-primjena') || '—'),
        '',
        'Poruka:',
        get('f-poruka') || '—'
      ];

      var subject = 'Upit – ' + product;

      if (!ACCESS_KEY) { openMailto(subject, lines); return; }

      // Honeypot: real visitors never see or tick this box.
      var bot = form.querySelector('[name="botcheck"]');
      if (bot && bot.checked) return;

      submitBtn.disabled = true;
      form.classList.add('is-sending');
      setStatus('Šaljemo upit…');

      fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: subject,
          from_name: get('f-osoba') + ' (' + get('f-tvrtka') + ')',
          replyto: get('f-email'),
          'Tvrtka': get('f-tvrtka'),
          'Kontakt osoba': get('f-osoba'),
          'E-mail': get('f-email'),
          'Telefon': get('f-telefon') || '—',
          'Proizvod': product,
          'Okvirna količina': get('f-kolicina') || '—',
          'Primjena / materijal': get('f-primjena') || '—',
          'Poruka': get('f-poruka') || '—'
        })
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok || !data.success) throw new Error(data.message || ('HTTP ' + res.status));
          });
        })
        .then(function () {
          form.reset();
          setStatus('Hvala! Upit je poslan. Javit ćemo vam se u najkraćem roku (radnim danom 08–16 h).', 'ok');
        })
        .catch(function () {
          setStatus('Upit nije poslan zbog greške u vezi. Pokušajte ponovno, ' +
            'pišite na ' + EMAIL_TO + ' ili nazovite +385 1 6600 022.', 'error', subject, lines);
        })
        .then(function () {
          submitBtn.disabled = false;
          form.classList.remove('is-sending');
        });
    });
  }

  function setStatus(text, kind, subject, lines) {
    status.hidden = false;
    status.className = 'form__status' + (kind ? ' form__status--' + kind : '');
    status.textContent = text;
    if (subject) {
      // On failure, offer the e-mail program as a fallback.
      var a = document.createElement('a');
      a.href = '#';
      a.textContent = ' Otvori u programu za e-poštu';
      a.addEventListener('click', function (ev) { ev.preventDefault(); openMailto(subject, lines); });
      status.appendChild(a);
    }
  }

  function openMailto(subject, lines) {
    window.location.href = 'mailto:' + EMAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    setStatus('Upit je pripremljen u vašem programu za e-poštu — provjerite ga i pošaljite. ' +
      'Ako se program nije otvorio, pišite izravno na ' + EMAIL_TO + ' ili nazovite +385 1 6600 022.');
  }

  /* ------------------------------------------------------------------
     Click-to-copy e-mail
     ------------------------------------------------------------------ */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok ? Promise.resolve() : Promise.reject();
  }

  var copyStatus = document.createElement('p');
  copyStatus.className = 'sr-only';
  copyStatus.setAttribute('aria-live', 'polite');
  document.body.appendChild(copyStatus);

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.textContent;
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      var copy = (navigator.clipboard && window.isSecureContext)
        ? navigator.clipboard.writeText(text)
        : fallbackCopy(text);

      copy.then(function () {
        btn.textContent = 'Kopirano';
        btn.classList.add('is-copied');
        copyStatus.textContent = 'Adresa ' + text + ' kopirana je u međuspremnik.';
      }, function () {
        btn.textContent = 'Kopiranje nije uspjelo';
        copyStatus.textContent = 'Kopiranje nije uspjelo. Adresa je ' + text + '.';
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove('is-copied');
        }, 2000);
      });
    });
  });

  /* ------------------------------------------------------------------
     Current year in footer
     ------------------------------------------------------------------ */
  var year = document.getElementById('godina');
  if (year) year.textContent = String(new Date().getFullYear());
})();
