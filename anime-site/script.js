// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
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

// Search functionality
const searchInput = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');

searchButton.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        alert(`Поиск аниме: "${searchTerm}"\n(Функционал поиска будет добавлен в будущем)`);
    }
}

// Login button
const loginButton = document.querySelector('.btn-login');
loginButton.addEventListener('click', () => {
    alert('Окно входа будет добавлено в будущем');
});

// Play buttons
document.querySelectorAll('.btn-play, .btn-watch').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const animeTitle = button.closest('.anime-card, .anime-list-item')?.querySelector('h3')?.textContent;
        if (animeTitle) {
            alert(`Запуск плеера для: ${animeTitle}\n(Плеер будет добавлен в будущем)`);
        }
    });
});

// Anime cards click
document.querySelectorAll('.anime-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        alert(`Открытие страницы: ${title}\n(Страница аниме будет добавлена в будущем)`);
    });
});

// Genre cards click
document.querySelectorAll('.genre-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const genre = card.querySelector('h3').textContent;
        alert(`Фильтрация по жанру: ${genre}\n(Фильтр будет добавлен в будущем)`);
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(26, 26, 46, 0.98)';
    } else {
        header.style.background = 'rgba(26, 26, 46, 0.95)';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply initial styles and observe elements
document.querySelectorAll('.anime-card, .anime-list-item, .genre-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('AnimeWorld сайт загружен! 🎌');
