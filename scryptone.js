// Получаем все обложки и аудио плеер
const covers = document.querySelectorAll('.cover');
const audioPlayer = document.getElementById('audioPlayer');
let currentAudio = null;

// Функция для остановки воспроизведения
function stopPlayback() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    
    // Убираем активный класс со всех обложек
    covers.forEach(cover => {
        cover.classList.remove('active');
    });
}

// Функция для воспроизведения аудио
function playAudio(audioSrc, coverElement) {
    // Останавливаем текущее воспроизведение
    stopPlayback();
    
    // Устанавливаем новый источник
    audioPlayer.src = audioSrc;
    
    // Добавляем активный класс на выбранную обложку
    coverElement.classList.add('active');
    
    // Воспроизводим аудио
    audioPlayer.play().catch(error => {
        console.log('Ошибка воспроизведения:', error);
    });
}

// Добавляем обработчики событий на каждую обложку
covers.forEach(cover => {
    cover.addEventListener('click', () => {
        const audioSrc = cover.getAttribute('data-audio');
        if (audioSrc) {
            playAudio(audioSrc, cover);
        }
    });
});

// Обработчик окончания воспроизведения
audioPlayer.addEventListener('ended', () => {
    stopPlayback();
});

// Обработчик ошибок загрузки аудио
audioPlayer.addEventListener('error', (e) => {
    console.log('Ошибка загрузки аудиофайла');
    stopPlayback();
});

// Добавляем эффект при наведении (дополнительно)
covers.forEach(cover => {
    cover.addEventListener('mouseenter', () => {
        if (!cover.classList.contains('active')) {
            cover.style.transform = 'scale(1.02)';
        }
    });
    
    cover.addEventListener('mouseleave', () => {
        if (!cover.classList.contains('active')) {
            cover.style.transform = 'scale(1)';
        }
    });
});