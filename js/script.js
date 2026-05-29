// === ИНИЦИАЛИЗАЦИЯ ЭЛЕМЕНТОВ ===
const burger = document.querySelector('.header__burger');
const nav = document.getElementById('headerNav');
const linkWithDropdown = document.querySelector('.nav__link--dropdown');

// Проверка, что элементы существуют
if (!burger || !nav) {
  console.warn('Элементы бургер-меню не найдены. Проверьте разметку.');
}

// === БУРГЕР-МЕНЮ: открытие/закрытие ===
if (burger && nav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
    burger.setAttribute('aria-expanded', burger.classList.contains('active'));
  });

  // Закрытие при клике вне меню
  document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !nav.contains(e.target)) {
      burger.classList.remove('active');
      nav.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // Закрытие меню при увеличении экрана (автозакрытие на десктопе)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      burger.classList.remove('active');
      nav.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

// === ВЫПАДАЮЩЕЕ МЕНЮ "МАТЕРИАЛЫ" ===
if (linkWithDropdown) {
  const submenu = linkWithDropdown.nextElementSibling;

  if (submenu && submenu.classList.contains('nav__submenu')) {
    // Управление подменю
    linkWithDropdown.addEventListener('click', (e) => {
      const isMobile = window.innerWidth <= 1024;
      const isExpanded = linkWithDropdown.getAttribute('aria-expanded') === 'true';

      if (isMobile) {
        e.preventDefault(); // Блокируем переход на мобильных
        linkWithDropdown.setAttribute('aria-expanded', !isExpanded);
        submenu.style.display = isExpanded ? 'none' : 'block';
      }
      // На десктопе — ссылка работает как обычная
    });
  }
}