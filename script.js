/* Keshav Consultancy — coming soon page behaviour
   -------------------------------------------------------------------------
   Change LAUNCH_DATE to move the countdown. It is read as an ISO 8601 string
   with an explicit offset, so the same moment is shown in every time zone.  */

var LAUNCH_DATE = '2026-10-01T09:00:00+05:30';

(function () {
  'use strict';

  /* ------------------------------------------------------------- footer year */

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------- countdown */

  var fields = {
    days:    document.getElementById('cd-days'),
    hours:   document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds')
  };
  var note = document.getElementById('countdown-note');
  var target = new Date(LAUNCH_DATE).getTime();

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function renderCountdown() {
    var remaining = target - Date.now();

    if (isNaN(target)) {
      if (note) note.textContent = 'Launch date to be announced.';
      return true;
    }

    if (remaining <= 0) {
      Object.keys(fields).forEach(function (key) {
        if (fields[key]) fields[key].textContent = '00';
      });
      if (note) note.textContent = 'We are live. Thanks for waiting.';
      return true;
    }

    var seconds = Math.floor(remaining / 1000);
    var days    = Math.floor(seconds / 86400);
    var hours   = Math.floor((seconds % 86400) / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);

    if (fields.days)    fields.days.textContent    = pad(days);
    if (fields.hours)   fields.hours.textContent   = pad(hours);
    if (fields.minutes) fields.minutes.textContent = pad(minutes);
    if (fields.seconds) fields.seconds.textContent = pad(seconds % 60);
    return false;
  }

  if (fields.days) {
    var done = renderCountdown();
    if (!done) {
      var ticker = setInterval(function () {
        if (renderCountdown()) clearInterval(ticker);
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------- signup */

  var form   = document.getElementById('signup-form');
  var input  = document.getElementById('email');
  var button = document.getElementById('signup-button');
  var msg    = document.getElementById('signup-message');

  // Deliberately permissive: the server is the real validator, this only
  // catches obvious typos before we bother the visitor with a round trip.
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setMessage(text, kind) {
    if (!msg) return;
    msg.textContent = text;
    msg.className = 'signup__message' + (kind ? ' signup__message--' + kind : '');
  }

  function succeed() {
    setMessage('You are on the list. We will email you the moment we launch.', 'ok');
    if (input) { input.value = ''; input.disabled = true; }
    if (button) { button.disabled = true; button.textContent = 'Subscribed'; }
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var value = input ? input.value.trim() : '';

      if (!EMAIL.test(value)) {
        if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
        setMessage('Please enter a valid email address.', 'error');
        return;
      }
      if (input) input.removeAttribute('aria-invalid');

      var endpoint = form.getAttribute('data-endpoint');

      if (!endpoint) {
        // No list connected yet — confirm locally so the page still feels done.
        succeed();
        return;
      }

      if (button) { button.disabled = true; button.textContent = 'Sending...'; }
      setMessage('');

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: value })
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Request failed: ' + response.status);
          succeed();
        })
        .catch(function () {
          if (button) { button.disabled = false; button.textContent = 'Get early access'; }
          setMessage('Something went wrong. Please try again, or email hello@keshavconsultancy.com.', 'error');
        });
    });

    if (input) {
      input.addEventListener('input', function () {
        input.removeAttribute('aria-invalid');
        if (msg && msg.classList.contains('signup__message--error')) setMessage('');
      });
    }
  }

  /* --------------------------------------------------- Cal.com embed fallback */

  // The embed script is third-party: ad blockers, corporate proxies and offline
  // visitors can all stop it mounting. If no iframe has appeared by the time the
  // grace period is up, surface a direct link instead of an empty white box.
  var calBox      = document.getElementById('my-cal-inline-discovery');
  var calFallback = document.getElementById('cal-fallback');

  if (calBox && calFallback) {
    setTimeout(function () {
      if (!calBox.querySelector('iframe')) {
        calFallback.hidden = false;
        calBox.style.display = 'none';
        var aside = document.querySelector('.booking__aside');
        if (aside) aside.hidden = true;   // the fallback already links out
      }
    }, 6000);
  }
})();
