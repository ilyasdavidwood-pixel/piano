/* MARSHALL PIANO SERVICES — multi-page website. */

// Accessible mobile navigation, shared by every page.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-navigation');

if (menuButton && navigation) {
  function setMenu(open) {
    navigation.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
}

// On the contact page, preselect a valid service from the referring link.
const serviceSelect = document.querySelector('#service-select');
if (serviceSelect) {
  const selectedService = new URLSearchParams(window.location.search).get('service');
  if (selectedService && Array.from(serviceSelect.options).some(option => option.value === selectedService)) {
    serviceSelect.value = selectedService;
  }
}

// Prepare an email in the visitor's email app. Nothing is sent automatically.
const form = document.querySelector('#enquiry-form');
const status = document.querySelector('#form-status');

if (form && status) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    const data = new FormData(form);
    const subject = 'Piano enquiry – ' + data.get('service');
    const body = [
      'Hello Colin,', '',
      'I would like to enquire about ' + data.get('service') + '.', '',
      data.get('message'), '',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Location: ' + data.get('location'), '', 'Many thanks'
    ].join('\n');

    const mailto = 'mailto:colin@marshallpianoservices.co.uk'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);

    status.textContent = 'Your enquiry is prepared. Please check your email app and send when ready. If it does not open, email Colin directly.';
    window.location.href = mailto;
  });
}

// Keep the copyright year current.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// A continuous, two-row client banner with a manual pause control.
const tickerStrip = document.querySelector('.trusted-strip');
const tickerToggle = document.querySelector('.ticker-toggle');
if (tickerStrip && tickerToggle) {
  tickerStrip.classList.add('ticker-active');
  tickerToggle.hidden = false;
  tickerToggle.addEventListener('click', () => {
    const paused = tickerStrip.classList.toggle('ticker-paused');
    tickerToggle.setAttribute('aria-pressed', String(paused));
    tickerToggle.setAttribute('aria-label', paused ? 'Resume client banner' : 'Pause client banner');
    tickerToggle.textContent = paused ? 'Resume' : 'Pause';
  });
}
