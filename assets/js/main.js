/* SIGNOPLAST d.o.o. — progressive enhancements.
   Everything here is optional: the page is fully readable and usable without it. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = root.classList.contains('reduced');

  root.classList.remove('no-js');
  root.classList.add('js');

  /* ------------------------------------------------------------------
     User-facing strings, picked by <html lang>. Croatian is the default.
     ------------------------------------------------------------------ */
  var T = {
    hr: {
      filterNames: {
        sve: 'Svi proizvodi',
        papir: 'Papir i ambalaža',
        drvo: 'Drvo i namještaj',
        kalupi: 'Odvajanje kalupa'
      },
      filterStatus: function (name, n) { return name + ': prikazano proizvoda ' + n + '.'; },
      hintWeb3: 'Upit se šalje izravno na signoplast.zagreb@gmail.com putem usluge Web3Forms. ' +
        'Podatke koristimo samo za odgovor na vaš upit.',
      invalid: 'Upit nije poslan: ispunite označena polja.',
      labels: {
        company: 'Tvrtka',
        person: 'Kontakt osoba',
        email: 'E-mail',
        phone: 'Telefon',
        product: 'Proizvod',
        quantity: 'Okvirna količina',
        application: 'Primjena / materijal',
        message: 'Poruka'
      },
      subject: function (product) { return 'Upit – ' + product; },
      sending: 'Šaljemo upit…',
      sent: 'Hvala! Upit je poslan. Javit ćemo vam se u najkraćem roku (radnim danom 08–16 h).',
      failed: function (to) {
        return 'Upit nije poslan zbog greške u vezi. Pokušajte ponovno, ' +
          'pišite na ' + to + ' ili nazovite +385 1 6600 022.';
      },
      openMail: ' Otvori u programu za e-poštu',
      mailtoReady: function (to) {
        return 'Upit je pripremljen u vašem programu za e-poštu — provjerite ga i pošaljite. ' +
          'Ako se program nije otvorio, pišite izravno na ' + to + ' ili nazovite +385 1 6600 022.';
      },
      copied: 'Kopirano',
      copiedStatus: function (text) { return 'Adresa ' + text + ' kopirana je u međuspremnik.'; },
      copyFailed: 'Kopiranje nije uspjelo',
      copyFailedStatus: function (text) { return 'Kopiranje nije uspjelo. Adresa je ' + text + '.'; }
    },
    en: {
      filterNames: {
        sve: 'All products',
        papir: 'Paper and packaging',
        drvo: 'Wood and furniture',
        kalupi: 'Mould release'
      },
      filterStatus: function (name, n) { return name + ': ' + n + (n === 1 ? ' product' : ' products') + ' shown.'; },
      hintWeb3: 'The inquiry is sent directly to signoplast.zagreb@gmail.com via the Web3Forms service. ' +
        'We use your details only to reply to your inquiry.',
      invalid: 'The inquiry was not sent: please complete the highlighted fields.',
      labels: {
        company: 'Company',
        person: 'Contact person',
        email: 'E-mail',
        phone: 'Phone',
        product: 'Product',
        quantity: 'Approximate quantity',
        application: 'Application / material',
        message: 'Message'
      },
      subject: function (product) { return 'Inquiry (EN) – ' + product; },
      sending: 'Sending your inquiry…',
      sent: 'Thank you! Your inquiry has been sent. We will get back to you as soon as possible (working days 08:00–16:00).',
      failed: function (to) {
        return 'The inquiry was not sent because of a connection error. Please try again, ' +
          'write to ' + to + ' or call +385 1 6600 022.';
      },
      openMail: ' Open in your e-mail program',
      mailtoReady: function (to) {
        return 'Your inquiry has been prepared in your e-mail program — please check it and send it. ' +
          'If the program did not open, write directly to ' + to + ' or call +385 1 6600 022.';
      },
      copied: 'Copied',
      copiedStatus: function (text) { return 'The address ' + text + ' has been copied to the clipboard.'; },
      copyFailed: 'Copy failed',
      copyFailedStatus: function (text) { return 'Copying failed. The address is ' + text + '.'; }
    },
    de: {
      filterNames: {
        sve: 'Alle Produkte',
        papir: 'Papier und Verpackung',
        drvo: 'Holz und Möbel',
        kalupi: 'Formtrennmittel'
      },
      filterStatus: function (name, n) { return name + ': ' + n + (n === 1 ? ' Produkt' : ' Produkte') + ' angezeigt.'; },
      hintWeb3: 'Die Anfrage wird über den Dienst Web3Forms direkt an signoplast.zagreb@gmail.com gesendet. ' +
        'Wir verwenden Ihre Angaben nur zur Beantwortung Ihrer Anfrage.',
      invalid: 'Die Anfrage wurde nicht gesendet: Bitte füllen Sie die markierten Felder aus.',
      labels: {
        company: 'Firma',
        person: 'Ansprechpartner',
        email: 'E-Mail',
        phone: 'Telefon',
        product: 'Produkt',
        quantity: 'Ungefähre Menge',
        application: 'Anwendung / Material',
        message: 'Nachricht'
      },
      subject: function (product) { return 'Anfrage (DE) – ' + product; },
      sending: 'Ihre Anfrage wird gesendet…',
      sent: 'Vielen Dank! Ihre Anfrage wurde gesendet. Wir melden uns so bald wie möglich (werktags 08:00–16:00 Uhr).',
      failed: function (to) {
        return 'Die Anfrage wurde wegen eines Verbindungsfehlers nicht gesendet. Bitte versuchen Sie es erneut, ' +
          'schreiben Sie an ' + to + ' oder rufen Sie +385 1 6600 022 an.';
      },
      openMail: ' In Ihrem E-Mail-Programm öffnen',
      mailtoReady: function (to) {
        return 'Ihre Anfrage wurde in Ihrem E-Mail-Programm vorbereitet. Bitte prüfen und senden Sie sie. ' +
          'Falls sich das Programm nicht geöffnet hat, schreiben Sie direkt an ' + to + ' oder rufen Sie +385 1 6600 022 an.';
      },
      copied: 'Kopiert',
      copiedStatus: function (text) { return 'Die Adresse ' + text + ' wurde in die Zwischenablage kopiert.'; },
      copyFailed: 'Kopieren fehlgeschlagen',
      copyFailedStatus: function (text) { return 'Kopieren fehlgeschlagen. Die Adresse lautet ' + text + '.'; }
    },
    fr: {
      filterNames: {
        sve: 'Tous les produits',
        papir: 'Papier et emballage',
        drvo: 'Bois et meubles',
        kalupi: 'Agents de démoulage'
      },
      filterStatus: function (name, n) { return name + ' : ' + n + (n === 1 ? ' produit affiché.' : ' produits affichés.'); },
      hintWeb3: 'La demande est envoyée directement à signoplast.zagreb@gmail.com via le service Web3Forms. ' +
        'Nous utilisons vos données uniquement pour répondre à votre demande.',
      invalid: 'La demande n’a pas été envoyée : veuillez remplir les champs signalés.',
      labels: {
        company: 'Société',
        person: 'Personne de contact',
        email: 'E-mail',
        phone: 'Téléphone',
        product: 'Produit',
        quantity: 'Quantité approximative',
        application: 'Application / matériau',
        message: 'Message'
      },
      subject: function (product) { return 'Demande (FR) – ' + product; },
      sending: 'Envoi de votre demande…',
      sent: 'Merci ! Votre demande a été envoyée. Nous vous répondrons dans les meilleurs délais (jours ouvrés, 8 h – 16 h).',
      failed: function (to) {
        return 'La demande n’a pas été envoyée en raison d’une erreur de connexion. Veuillez réessayer, ' +
          'écrire à ' + to + ' ou appeler le +385 1 6600 022.';
      },
      openMail: ' Ouvrir dans votre messagerie',
      mailtoReady: function (to) {
        return 'Votre demande a été préparée dans votre messagerie : vérifiez-la puis envoyez-la. ' +
          'Si la messagerie ne s’est pas ouverte, écrivez directement à ' + to + ' ou appelez le +385 1 6600 022.';
      },
      copied: 'Copié',
      copiedStatus: function (text) { return 'L’adresse ' + text + ' a été copiée dans le presse-papiers.'; },
      copyFailed: 'Échec de la copie',
      copyFailedStatus: function (text) { return 'La copie a échoué. L’adresse est ' + text + '.'; }
    },
    it: {
      filterNames: {
        sve: 'Tutti i prodotti',
        papir: 'Carta e imballaggi',
        drvo: 'Legno e mobili',
        kalupi: 'Distaccanti per stampi'
      },
      filterStatus: function (name, n) { return name + ': ' + n + (n === 1 ? ' prodotto visualizzato.' : ' prodotti visualizzati.'); },
      hintWeb3: 'La richiesta viene inviata direttamente a signoplast.zagreb@gmail.com tramite il servizio Web3Forms. ' +
        'Utilizziamo i suoi dati solo per rispondere alla richiesta.',
      invalid: 'La richiesta non è stata inviata: compili i campi evidenziati.',
      labels: {
        company: 'Azienda',
        person: 'Referente',
        email: 'E-mail',
        phone: 'Telefono',
        product: 'Prodotto',
        quantity: 'Quantità indicativa',
        application: 'Impiego / materiale',
        message: 'Messaggio'
      },
      subject: function (product) { return 'Richiesta (IT) – ' + product; },
      sending: 'Invio della richiesta…',
      sent: 'Grazie! La richiesta è stata inviata. La ricontatteremo al più presto (giorni lavorativi, 8:00–16:00).',
      failed: function (to) {
        return 'La richiesta non è stata inviata a causa di un errore di connessione. Riprovi, ' +
          'scriva a ' + to + ' o chiami il +385 1 6600 022.';
      },
      openMail: ' Apri nel programma di posta',
      mailtoReady: function (to) {
        return 'La richiesta è stata preparata nel suo programma di posta: la controlli e la invii. ' +
          'Se il programma non si è aperto, scriva direttamente a ' + to + ' o chiami il +385 1 6600 022.';
      },
      copied: 'Copiato',
      copiedStatus: function (text) { return 'L’indirizzo ' + text + ' è stato copiato negli appunti.'; },
      copyFailedStatus: function (text) { return 'Copia non riuscita. L’indirizzo è ' + text + '.'; },
      copyFailed: 'Copia non riuscita'
    }
  };
  var L = T[(root.lang || 'hr').slice(0, 2).toLowerCase()] || T.hr;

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
     Language dropdown: button toggles the list; closes on outside
     click, Escape and Tab-away; arrow keys move between languages
     ------------------------------------------------------------------ */
  var langDd = document.querySelector('.lang-dd');
  var langBtn = langDd && langDd.querySelector('.lang-dd__btn');
  var langLinks = langDd ? langDd.querySelectorAll('.lang-dd__list a') : [];

  function setLangDd(open, focusBtn) {
    if (!langDd) return;
    langDd.classList.toggle('is-open', open);
    langBtn.setAttribute('aria-expanded', String(open));
    if (open && toggle && nav) setMenu(false);
    if (!open && focusBtn) langBtn.focus();
  }
  function closeLangDd() { if (langDd && langDd.classList.contains('is-open')) setLangDd(false); }

  if (langDd && langBtn) {
    langBtn.addEventListener('click', function () {
      setLangDd(!langDd.classList.contains('is-open'));
    });
    document.addEventListener('click', function (e) {
      if (!langDd.contains(e.target)) closeLangDd();
    });
    langDd.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !langDd.contains(e.relatedTarget)) closeLangDd();
    });
    langDd.addEventListener('keydown', function (e) {
      var open = langDd.classList.contains('is-open');
      var i = Array.prototype.indexOf.call(langLinks, document.activeElement);
      if (e.key === 'Escape' && open) {
        e.preventDefault();
        setLangDd(false, true);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!open) setLangDd(true);
        var next = e.key === 'ArrowDown' ? i + 1 : (i < 0 ? langLinks.length - 1 : i - 1);
        langLinks[(next + langLinks.length) % langLinks.length].focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('glavni-izbornik');

  function setMenu(open) {
    if (open) closeLangDd();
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
    var desktop = window.matchMedia('(min-width: 1181px)');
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
  var filterNames = L.filterNames;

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
      filterStatus.textContent = L.filterStatus(filterNames[key], shown);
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
     "Upit za ovaj proizvod" / "Inquire about this product" → preselect product in the form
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
    hint.textContent = L.hintWeb3;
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
        status.textContent = L.invalid;
        firstInvalid.focus();
        return;
      }

      var get = function (id) { return document.getElementById(id).value.trim(); };
      var product = get('f-proizvod');
      var lab = L.labels;
      var lines = [
        lab.company + ': ' + get('f-tvrtka'),
        lab.person + ': ' + get('f-osoba'),
        lab.email + ': ' + get('f-email'),
        lab.phone + ': ' + (get('f-telefon') || '—'),
        lab.product + ': ' + product,
        lab.quantity + ': ' + (get('f-kolicina') || '—'),
        lab.application + ': ' + (get('f-primjena') || '—'),
        '',
        lab.message + ':',
        get('f-poruka') || '—'
      ];

      var subject = L.subject(product);

      if (!ACCESS_KEY) { openMailto(subject, lines); return; }

      // Honeypot: real visitors never see or tick this box.
      var bot = form.querySelector('[name="botcheck"]');
      if (bot && bot.checked) return;

      submitBtn.disabled = true;
      form.classList.add('is-sending');
      setStatus(L.sending);

      var payload = {
        access_key: ACCESS_KEY,
        subject: subject,
        from_name: get('f-osoba') + ' (' + get('f-tvrtka') + ')',
        replyto: get('f-email')
      };
      payload[lab.company] = get('f-tvrtka');
      payload[lab.person] = get('f-osoba');
      payload[lab.email] = get('f-email');
      payload[lab.phone] = get('f-telefon') || '—';
      payload[lab.product] = product;
      payload[lab.quantity] = get('f-kolicina') || '—';
      payload[lab.application] = get('f-primjena') || '—';
      payload[lab.message] = get('f-poruka') || '—';

      fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok || !data.success) throw new Error(data.message || ('HTTP ' + res.status));
          });
        })
        .then(function () {
          form.reset();
          setStatus(L.sent, 'ok');
        })
        .catch(function () {
          setStatus(L.failed(EMAIL_TO), 'error', subject, lines);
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
      a.textContent = L.openMail;
      a.addEventListener('click', function (ev) { ev.preventDefault(); openMailto(subject, lines); });
      status.appendChild(a);
    }
  }

  function openMailto(subject, lines) {
    window.location.href = 'mailto:' + EMAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    setStatus(L.mailtoReady(EMAIL_TO));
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
        btn.textContent = L.copied;
        btn.classList.add('is-copied');
        copyStatus.textContent = L.copiedStatus(text);
      }, function () {
        btn.textContent = L.copyFailed;
        copyStatus.textContent = L.copyFailedStatus(text);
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

  /* ------------------------------------------------------------------
     Language suggestion: if the browser prefers another language the
     site offers, show a small bar in that language. Never redirects.
     Once the visitor picks a language (bar or dropdown) or closes the
     bar, it does not come back (remembered in localStorage).
     ------------------------------------------------------------------ */
  var HINT_KEY = 'signoplast-lang';
  var HINT = {
    hr: { text: 'Ova stranica dostupna je i na hrvatskom.', go: 'Prikaži na hrvatskom', close: 'Zatvori', flag: 'hr' },
    en: { text: 'This page is also available in English.', go: 'View in English', close: 'Close', flag: 'gb' },
    de: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Auf Deutsch anzeigen', close: 'Schließen', flag: 'de' },
    fr: { text: 'Cette page existe aussi en français.', go: 'Afficher en français', close: 'Fermer', flag: 'fr' },
    it: { text: 'Questa pagina è disponibile anche in italiano.', go: 'Visualizza in italiano', close: 'Chiudi', flag: 'it' }
  };
  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }

  // A language picked in the dropdown counts as a choice
  Array.prototype.forEach.call(langLinks, function (a) {
    a.addEventListener('click', function () { store(HINT_KEY, a.getAttribute('hreflang')); });
  });

  (function suggestLanguage() {
    var pageLang = (root.lang || 'hr').slice(0, 2).toLowerCase();
    if (store(HINT_KEY)) return;                                   // already chose or closed
    if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent || '')) return;
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    // Visitor in Croatia (device time zone; no IP lookup) or reading a closely
    // related language: Croatian is right for them, whatever the browser language.
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
    var inCroatia = tz === 'Europe/Zagreb';
    var readsCroatian = false;
    for (var j = 0; j < prefs.length; j++) {
      if (/^(hr|bs|sr|sh)\b/i.test(String(prefs[j]))) { readsCroatian = true; break; }
    }
    var want = null;
    if (inCroatia || readsCroatian) {
      want = 'hr';
    } else {
      for (var i = 0; i < prefs.length; i++) {
        var code = String(prefs[i]).slice(0, 2).toLowerCase();
        if (HINT[code]) { want = code; break; }                    // first language we offer
      }
    }
    if (!want || want === pageLang) return;
    var link = document.querySelector('.lang-dd__list a[hreflang="' + want + '"]');
    if (!link) return;
    var h = HINT[want];
    var flagSrc = link.querySelector('img') ? link.querySelector('img').getAttribute('src') : '';

    var bar = document.createElement('div');
    bar.className = 'lang-hint';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', h.go);
    bar.lang = want;
    bar.innerHTML =
      (flagSrc ? '<img class="lang-dd__flag" src="' + flagSrc + '" alt="" width="21" height="14">' : '') +
      '<p class="lang-hint__text"></p>' +
      '<a class="lang-hint__go btn btn--sm"></a>' +
      '<button class="lang-hint__close" type="button"><span aria-hidden="true">×</span></button>';
    bar.querySelector('.lang-hint__text').textContent = h.text;
    var go = bar.querySelector('.lang-hint__go');
    go.textContent = h.go;
    go.href = link.getAttribute('href') + (location.hash || '');
    go.hreflang = want;
    var close = bar.querySelector('.lang-hint__close');
    close.setAttribute('aria-label', h.close);

    go.addEventListener('click', function () { store(HINT_KEY, want); });
    close.addEventListener('click', function () {
      store(HINT_KEY, pageLang);
      bar.classList.remove('is-shown');
      setTimeout(function () { bar.remove(); }, 300);
    });

    document.body.appendChild(bar);
    // Appear after the preloader has gone
    setTimeout(function () { bar.classList.add('is-shown'); }, 900);
  })();
})();
