const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navlinks');
const dropdowns = [...navigation.querySelectorAll('details')];

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  dropdowns.forEach(dropdown => { dropdown.open = false; });
}

menu.addEventListener('click', () => {
  if (navigation.classList.contains('open')) {
    closeMenu();
  } else {
    navigation.classList.add('open');
    menu.setAttribute('aria-expanded', 'true');
  }
});

dropdowns.forEach(dropdown => {
  dropdown.addEventListener('toggle', () => {
    if (dropdown.open) {
      dropdowns.filter(other => other !== dropdown).forEach(other => { other.open = false; });
    }
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav')) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openDropdown = dropdowns.find(dropdown => dropdown.open);
  if (openDropdown) {
    openDropdown.open = false;
    openDropdown.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

navigation.querySelectorAll('a').forEach(link => {
  if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
});

const slides = [...document.querySelectorAll('[data-slide]')];
const selectors = [...document.querySelectorAll('[data-select]')];
selectors.forEach((button, index) => {
  button.addEventListener('click', () => {
    slides.forEach((slide, slideIndex) => { slide.hidden = slideIndex !== index; });
    selectors.forEach((control, controlIndex) => {
      control.setAttribute('aria-pressed', String(controlIndex === index));
    });
  });
});

const filters = [...document.querySelectorAll('[data-filter]')];
const models = [...document.querySelectorAll('[data-type]')];
filters.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    models.forEach(model => { model.hidden = filter !== 'all' && model.dataset.type !== filter; });
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.13 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

const enquiry = document.querySelector('#enquiry');
enquiry?.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(enquiry);
  const lines = [
    'Hello Cleon Solar, I would like to make an inquiry.',
    'Name: ' + fields.get('name'),
    'Product: ' + fields.get('product'),
    'Message: ' + fields.get('message')
  ];
  if (fields.get('email')) lines.push('Email: ' + fields.get('email'));
  if (fields.get('phone')) lines.push('Phone: ' + fields.get('phone'));
  location.assign('https://wa.me/919560016365?text=' + encodeURIComponent(lines.join('\n')));
});
