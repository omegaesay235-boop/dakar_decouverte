(function () {
    const articles = Array.from(document.querySelectorAll('[data-place-detail]'));
    let activeTimer = null;

    function initCarousel(article) {
        if (activeTimer) {
            clearInterval(activeTimer);
            activeTimer = null;
        }

        const carousel = article.querySelector('.place-carousel');
        if (!carousel) return;

        const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
        const dotsContainer = carousel.querySelector('.carousel-dots');
        const prevBtn = carousel.querySelector('.carousel-btn--prev');
        const nextBtn = carousel.querySelector('.carousel-btn--next');

        if (slides.length <= 1) return;

        let currentIndex = 0;
        dotsContainer.innerHTML = '';

        slides.forEach((slide, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
            dot.setAttribute('aria-label', `Afficher la photo ${idx + 1} sur ${slides.length}`);
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

        function goToSlide(index) {
            slides[currentIndex].classList.remove('is-active');
            dots[currentIndex].classList.remove('is-active');
            currentIndex = (index + slides.length) % slides.length;
            slides[currentIndex].classList.add('is-active');
            dots[currentIndex].classList.add('is-active');
        }

        function startAutoplay() {
            stopAutoplay();
            activeTimer = setInterval(() => goToSlide(currentIndex + 1), 4000);
        }

        function stopAutoplay() {
            if (activeTimer) {
                clearInterval(activeTimer);
                activeTimer = null;
            }
        }

        prevBtn.onclick = () => {
            goToSlide(currentIndex - 1);
            startAutoplay();
        };

        nextBtn.onclick = () => {
            goToSlide(currentIndex + 1);
            startAutoplay();
        };

        carousel.onmouseenter = stopAutoplay;
        carousel.onmouseleave = startAutoplay;

        goToSlide(0);
        startAutoplay();
    }

    function showSelectedPlace() {
        const hash = window.location.hash.replace('#', '').trim();
        const target = articles.find(el => el.id === hash) || articles[0];

        articles.forEach(article => {
            if (article === target) {
                article.hidden = false;
                const placeTitle = article.getAttribute('data-title');
                if (placeTitle) {
                    document.title = `${placeTitle} | Dakar Découverte`;
                }
                initCarousel(article);
            } else {
                article.hidden = true;
            }
        });

        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    window.addEventListener('hashchange', showSelectedPlace);
    showSelectedPlace();
})();
