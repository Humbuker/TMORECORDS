// Анимация для карточек артистов
const artistCards = document.querySelectorAll('.artist-card');

// Добавляем эффект активной карточки (опционально)
artistCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Убираем активный класс со всех карточек
        artistCards.forEach(c => c.classList.remove('active'));
        // Добавляем активный класс на текущую карточку
        card.classList.add('active');
        
        // Через 0.5 секунд убираем активный класс
        setTimeout(() => {
            card.classList.remove('active');
        }, 500);
    });
});

// Плавное появление элементов при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем класс для анимации появления
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 200);
    }
});

// Обработка ошибок загрузки изображений
const images = document.querySelectorAll('.card-image');
images.forEach(img => {
    const element = img;
    const checkImage = () => {
        const bgImage = window.getComputedStyle(element).backgroundImage;
        if (bgImage === 'none' || bgImage === '') {
            element.style.backgroundImage = "url('img/placeholder.png')";
        }
    };
    checkImage();
});

// Добавляем подсказку при наведении на ссылки
const links = document.querySelectorAll('.artist-card-link');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        const card = link.querySelector('.artist-card');
        if (card) {
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
        }
    });
    
    link.addEventListener('mouseleave', () => {
        const card = link.querySelector('.artist-card');
        if (card) {
            card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        }
    });
});