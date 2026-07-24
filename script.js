document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. ВСПЛЫВАЮЩАЯ ПАНЕЛЬ НАВИГАЦИИ (МЕНЮ)
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarClose = document.getElementById('sidebar-close');

    // Функция для открытия панели
    function openMenu() {
        if (sidebar && sidebarOverlay) {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Функция для закрытия панели
    function closeMenu() {
        if (sidebar && sidebarOverlay) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Навешиваем события клика
    if (menuToggle) menuToggle.addEventListener('click', openMenu);
    if (sidebarClose) sidebarClose.addEventListener('click', closeMenu);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMenu);


    // ==========================================================================
    // 2. КНОПКА РЕВЕРСА (ОТКУДА <-> КУДА)
    // ==========================================================================
    const btnReverse = document.getElementById('btn-reverse');
    const inputFrom = document.getElementById('input-from');
    const inputTo = document.getElementById('input-to');

    if (btnReverse && inputFrom && inputTo) {
        btnReverse.addEventListener('click', () => {
            // Меняем значения полей местами
            const temp = inputFrom.value;
            inputFrom.value = inputTo.value;
            inputTo.value = temp;

            // Крутим иконку стрелочек на 180 градусов
            btnReverse.style.transition = 'transform 0.2s ease-in-out';
            if (btnReverse.style.transform === 'rotate(180deg)') {
                btnReverse.style.transform = 'rotate(0deg)';
            } else {
                btnReverse.style.transform = 'rotate(180deg)';
            }
        });
    }

    // ==========================================================================
    // 3. СЛАЙДЕР ОТЗЫВОВ (РЕДИЗАЙН UNITIKI)
    // ==========================================================================
    const track = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.review-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Проверяем, что все элементы слайдера есть на странице, чтобы не сыпались ошибки
    if (track && slides.length > 0 && prevBtn && nextBtn) {
        let currentIndex = 0;
        const maxIndex = slides.length - 1;

        // Функция обновления позиции слайдера
        function updateSlider() {
            // Если экран мобильный (до 768px), сдвиг через JS отключаем — там рулит CSS-скролл пальцем
            if (window.innerWidth > 768) {
                const slideWidth = slides[0].clientWidth;
                track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            } else {
                track.style.transform = 'none';
            }
        }

        // Клик на стрелку «Вперед»
        nextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; // Зацикливаем слайдер на первый слайд
            }
            updateSlider();
        });

        // Клик на стрелку «Назад»
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex; // Перекидываем на последний слайд
            }
            updateSlider();
        });

        // Корректный перерасчет ширины слайда при ресайзе окна браузера
        window.addEventListener('resize', updateSlider);
    }

        // ==========================================================================
    // 4. ПЕРЕКЛЮЧЕНИЕ ТАБОВ НАПРАВЛЕНИЙ
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');

                // Убираем active у всех кнопок и контентов
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Добавляем active текущей кнопке и нужному контенту
                button.classList.add('active');
                const activeContent = document.getElementById(targetTab);
                if (activeContent) {
                    activeContent.classList.add('active');
                }
            });
        });
    }

        // ==========================================================================
    // 5. МОБИЛЬНЫЕ АККОРДЕОНЫ В ФУТЕРЕ
    // ==========================================================================
    const accordions = document.querySelectorAll('.footer-col[data-accordion]');

    if (accordions.length > 0) {
        accordions.forEach(acc => {
            const title = acc.querySelector('h4');

            if (title) {
                title.addEventListener('click', () => {
                    // Работает только на экранах меньше 768px
                    if (window.innerWidth <= 768) {
                        // Если хочешь, чтобы при открытии одного другие закрывались:
                        // accordions.forEach(other => { if(other !== acc) other.classList.remove('active'); });

                        acc.classList.toggle('active');
                    }
                });
            }
        });
    }

});
