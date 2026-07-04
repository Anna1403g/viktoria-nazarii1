document.addEventListener('DOMContentLoaded', () => {
    
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const mainEnvelope = document.getElementById('mainEnvelope');
    const mainSlider = document.getElementById('mainSlider');
    const progressBar = document.getElementById('progressBar');
    const progressLine = document.querySelector('.progress-line');
    const tapHint = document.getElementById('tapHint');
    const slides = document.querySelectorAll('.slide');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Стани конверта: 
    // 0 - закритий, 1 - відкритий (лист вилетів і висить), 2 - повністю схований (йде перегляд слайдів)
    let envelopeState = 0; 

    // ЛОГІКА ВІДКРИТТЯ ТА ЗАКРИТТЯ КОНВЕРТА
    document.addEventListener('click', (e) => {
        
        // КРОК 1: Якщо конверт закритий і ми тиснемо НА КОНВЕРТ — відкриваємо його
        if (envelopeState === 0) {
            if (e.target.closest('#mainEnvelope')) {
                envelopeState = 1; // Переводимо в стан "відкритий"
                envelopeWrapper.classList.add('open');
                
                // Просто показуємо підказку "натисни, щоб гортати" через 1.4 сек, але НІЧОГО НЕ ХОВАЄМО
                setTimeout(() => {
                    showTapHint();
                }, 1400);
            }
            return; // Зупиняємо виконання, щоб не спрацювало гортання
        }

        // КРОК 2: Якщо конверт уже відкритий (лист висить), і ми тиснемо БУДЬ-ДЕ ще раз — ховаємо його
        if (envelopeState === 1) {
            envelopeState = 2; // Переводимо в стан "схований, працює слайдер"
            
            envelopeWrapper.classList.add('fade-out');
            mainSlider.classList.add('ready');
            progressBar.classList.add('visible');
            
            updateProgressBar();
            
            // Повністю прибираємо його з екрана через 0.6 сек після згасання, щоб не заважав
            setTimeout(() => {
                envelopeWrapper.style.display = 'none';
            }, 600);
            
            return; // Зупиняємо виконання, щоб цей другий клік не перелистнув одразу перший слайд
        }

        // КРОК 3: ЛОГІКА СЛАЙДЕРУ (Працює тільки коли envelopeState === 2)
        if (envelopeState === 2) {
            // Ігноруємо кліки по кнопках телефону, посиланнях та тексті
            if (e.target.tagName === 'A' || e.target.closest('.phone-btn') || (e.target.closest('.text-scrollable') && e.target.tagName === 'P')) {
                return; 
            }

            const screenWidth = window.innerWidth;
            const clickX = e.clientX;

            if (clickX > screenWidth / 2) {
                showSlide(currentSlide + 1); // Клік праворуч — вперед
            } else {
                showSlide(currentSlide - 1); // Клік ліворуч — назад
            }
        }
    });

    function showTapHint() {
        if (!tapHint) return;
        tapHint.classList.add('show');
        setTimeout(() => {
            tapHint.classList.remove('show');
        }, 3000);
    }

    // НАВІГАЦІЯ СЛАЙДАМИ
    function showSlide(index) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (index + totalSlides) % totalSlides;
        slides[currentSlide].classList.add('active');
        updateProgressBar();
    }

    function updateProgressBar() {
        if (!progressLine) return;
        const percentage = ((currentSlide + 1) / totalSlides) * 100;
        progressLine.style.width = `${percentage}%`;
    }

    // Підтримка стрілочок клавіатури для ПК
    document.addEventListener('keydown', (e) => {
        if (envelopeState !== 2) return;
        if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
        if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
    });
});