// Прелоадер
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.preloader').classList.add('hidden');
    }, 1000);
});

// Навигация и скролл
const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const burger = document.querySelector('.burger');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollBtn = document.querySelector('.scroll-top');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Темная тема
let isDarkTheme = localStorage.getItem('darkTheme') === 'true';

if (isDarkTheme) {
    body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
} else {
    themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    isDarkTheme = body.classList.contains('dark-theme');
    localStorage.setItem('darkTheme', isDarkTheme);
    themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
    
    themeToggle.style.transform = 'rotate(180deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0)';
    }, 300);
});

// Изменение навбара при скролле
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    if (window.scrollY > 500) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
    
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Бургер меню
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Закрытие меню при клике на ссылку
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Плавный скролл
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Кнопка наверх
scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Попап
const popup = document.getElementById('popup');
const openBtns = document.querySelectorAll('#openPopupNav, #openPopupHero');
const closeBtn = document.querySelector('.popup-close');

function openPopup() {
    popup.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    popup.classList.remove('show');
    document.body.style.overflow = '';
}

openBtns.forEach(btn => {
    if (btn) {
        btn.addEventListener('click', openPopup);
    }
});

closeBtn.addEventListener('click', closePopup);

window.addEventListener('click', (e) => {
    if (e.target === popup) {
        closePopup();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('show')) {
        closePopup();
    }
});

// FAQ аккордеон
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Формы
const forms = document.querySelectorAll('#popupForm, #contactForm');

forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Отправляем...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
            
            if (popup.classList.contains('show')) {
                closePopup();
            }
            
            form.reset();
            
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1000);
    });
});

// Счетчики статистики
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.dataset.target || stat.textContent);
                stat.textContent = '0';
                animateCounter(stat, 0, target, 2000);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats').forEach(el => {
    statsObserver.observe(el);
});

// Анимация появления при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Слайдер отзывов
const reviewsContainer = document.querySelector('.reviews-container');
const dots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;

function showSlide(index) {
    if (!reviewsContainer) return;
    
    const slideWidth = reviewsContainer.querySelector('.review-card').offsetWidth + 24;
    reviewsContainer.style.transform = `translateX(-${index * slideWidth}px)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

setInterval(() => {
    if (!reviewsContainer) return;
    
    const totalSlides = dots.length;
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}, 5000);

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    showSlide(0);
    
    if (window.scrollY < 100) {
        navLinks[0].classList.add('active');
    }
});