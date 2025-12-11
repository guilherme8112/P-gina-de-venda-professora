document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Countdown Timer Logic
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (hoursEl && minutesEl && secondsEl) {
        // Get or set countdown end time in localStorage
        const COUNTDOWN_KEY = 'countdownEndTime';
        let endTime = localStorage.getItem(COUNTDOWN_KEY);

        // If no end time or it's expired, set a new one (24 hours from now)
        if (!endTime || new Date(parseInt(endTime)) <= new Date()) {
            endTime = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours
            localStorage.setItem(COUNTDOWN_KEY, endTime);
        } else {
            endTime = parseInt(endTime);
        }

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance <= 0) {
                // Reset countdown when it reaches zero
                endTime = new Date().getTime() + (24 * 60 * 60 * 1000);
                localStorage.setItem(COUNTDOWN_KEY, endTime);
            }

            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            hoursEl.textContent = hours.toString().padStart(2, '0');
            minutesEl.textContent = minutes.toString().padStart(2, '0');
            secondsEl.textContent = seconds.toString().padStart(2, '0');
        }

        // Update immediately and then every second
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Carousel Logic (Multi-instance support)
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach(slider => {
        const track = slider.querySelector('.carousel-track');
        const cards = slider.querySelectorAll('.carousel-card');

        if (!track || cards.length === 0) return;

        // Clone cards to create seamless loop
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            track.appendChild(clone);
        });

        // Duplicate again for smoother continuous scroll on wide screens
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            track.appendChild(clone);
        });

        // Drag to scroll functionality
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            track.style.animationPlayState = 'paused';
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
            track.style.animationPlayState = 'running';
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
            track.style.animationPlayState = 'running';
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            slider.scrollLeft = scrollLeft - walk;
        });

        // Touch events for mobile
        slider.addEventListener('touchstart', () => {
            track.style.animationPlayState = 'paused';
        });

        slider.addEventListener('touchend', () => {
            track.style.animationPlayState = 'running';
        });
    });
});
