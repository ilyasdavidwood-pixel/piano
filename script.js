/* MARSHALL PIANO SERVICES — no frameworks or external dependencies. */

// Accessible, collapsible mobile navigation.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-navigation');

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

// Service links preselect the relevant enquiry category.
const serviceSelect = document.querySelector('#service-select');

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    serviceSelect.value = link.dataset.service;
  });
});

// Prepare an email using the visitor's own email application.
// This does not submit or store personal data on the website.
const form = document.querySelector('#enquiry-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(form);
  const subject = 'Piano enquiry – ' + data.get('service');
  const body = [
    'Hello Colin,',
    '',
    'I would like to enquire about ' + data.get('service') + '.',
    '',
    data.get('message'),
    '',
    'Name: ' + data.get('name'),
    'Email: ' + data.get('email'),
    'Location: ' + data.get('location'),
    '',
    'Many thanks'
  ].join('\n');

  const mailto = 'mailto:colin@marshallpianoservices.co.uk'
    + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body);

  status.textContent = 'Your enquiry is prepared. Please check your email app and send when ready. If it does not open, email Colin directly.';
  window.location.href = mailto;
});

// Keep the copyright year current.
document.querySelector('#year').textContent = new Date().getFullYear();
