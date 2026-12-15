// 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (С сохранением в localStorage)
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Проверяем сохраненную тему
const currentTheme = localStorage.getItem('theme') || 'light';
htmlEl.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = htmlEl.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// 2. БУРГЕР-МЕНЮ
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('active');
    });
});

// 3. ВАЛИДАЦИЯ ФОРМЫ (Без отправки на сервер)
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Отменяем стандартную отправку
    
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        const parent = input.parentElement;
        parent.classList.remove('invalid');
        
        if (!input.value.trim()) {
            parent.classList.add('invalid');
            isValid = false;
        }
        
        // Дополнительная проверка email
        if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                parent.classList.add('invalid');
                isValid = false;
            }
        }
    });
    
    if (isValid) {
        // Показываем сообщение об успехе
        successMsg.classList.add('show');
        form.reset();
        
        // Скрываем сообщение через 4 секунды
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 4000);
    }
});

// Убираем ошибку при вводе
form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
        input.parentElement.classList.remove('invalid');
    });
});