// Element refs
const body = document.body;
const darkToggle = document.getElementById('darkToggle');
const menuToggle = document.getElementById('menuToggle');
const menuList = document.getElementById('menuList');
const yearEl = document.getElementById('year');
const toast = document.getElementById('toast');

// Fill year
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Apply stored theme or system preference
const storedTheme = localStorage.getItem('divino-theme');
if (storedTheme) {
  applyTheme(storedTheme);
} else {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

function applyTheme(t) {
  if (t === 'dark') {
    body.classList.add('dark');
    darkToggle.setAttribute('aria-pressed', 'true');
    darkToggle.textContent = '☀️';
  } else {
    body.classList.remove('dark');
    darkToggle.setAttribute('aria-pressed', 'false');
    darkToggle.textContent = '🌙';
  }
  localStorage.setItem('divino-theme', t);
}

// Toggle theme on button
darkToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
});

// Accessible keyboard activation for darkToggle
darkToggle.addEventListener('keyup', (e) => {
  if (e.key === 'Enter' || e.key === ' ') darkToggle.click();
});

// Menu toggle for mobile
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  if (menuList.style.display === 'flex') {
    menuList.style.display = '';
    menuList.style.flexDirection = '';
  } else {
    menuList.style.display = 'flex';
    menuList.style.flexDirection = 'column';
    menuList.style.gap = '0.6rem';
  }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !menuList.contains(e.target) && window.innerWidth <= 600) {
    menuList.style.display = '';
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// Add-to-cart simple feedback (non-persistent)
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    const name = card ? card.querySelector('h4').textContent : 'Produto';
    showToast(`${name} adicionado ao carrinho.`);
  });
});

// Contact form basic handler (prevents real submit)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Mensagem enviada — responderemos em breve.');
    contactForm.reset();
  });
}

// Toast helper
let toastTimer = null;
function showToast(text) {
  if (!toast) return alert(text); // fallback
  toast.textContent = text;
  toast.style.display = 'block';
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => { toast.style.display = 'none'; }, 250);
  }, 2600);
}

// Respect reduced motion preference
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}
