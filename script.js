/* ==========================================
   VJ CLOTHING - PREMIUM INTERACTIVE ENGINE
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. MOBILE MENU TOGGLE
       ========================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const navLinks = document.querySelectorAll('.nav-link');

    const closeMenu = () => {
        navMenu.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.classList.remove('nav-active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            
            if (isActive) {
                closeMenu();
            } else {
                navMenu.classList.add('active');
                if (navOverlay) navOverlay.classList.add('active');
                document.body.classList.add('nav-active');
                
                // Toggle hamburger animation
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            }
        });

        // Close menu when overlay is clicked
        if (navOverlay) {
            navOverlay.addEventListener('click', closeMenu);
        }

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }


    /* ==========================================
       2. STICKY HEADER & ACTIVE SECTION HIGHLIGHT
       ========================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    const handleScrollEffects = () => {
        // Sticky transition
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Section Navigation Underlines
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Trigger once on load


    /* ==========================================
       3. HERO SLIDESHOW (AUTOPLAY + MANUAL)
       ========================================== */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 6000; // 6 seconds per slide

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    };

    const nextSlide = () => {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    };

    const startSlideShow = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideDuration);
    };

    // Click navigation dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startSlideShow(); // Reset timer on click
        });
    });

    if (slides.length > 0) {
        startSlideShow();
    }


    /* ==========================================
       4. COLLECTIONS FILTER SYSTEM (SMOOTH ANIM)
       ========================================== */
    const filterTabs = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab styling
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Add smooth fade-out and scale-down transition
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        // Re-trigger fade-in with micro delay
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300); // match transition speed
            });
        });
    });


    /* ==========================================
       5. EXHIBITION COUNTDOWN TIMER
       ========================================== */
    const timerElement = document.getElementById('stall-timer');
    const daysVal = document.getElementById('timer-days');
    const hoursVal = document.getElementById('timer-hours');
    const minsVal = document.getElementById('timer-mins');

    if (timerElement) {
        // Parse target date (formatted: YYYY-MM-DDTHH:MM:SS)
        const targetDateString = timerElement.getAttribute('data-target-date');
        const targetDate = new Date(targetDateString).getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                // If event started, display 0
                daysVal.textContent = '00';
                hoursVal.textContent = '00';
                minsVal.textContent = '00';
                clearInterval(countdownInterval);
                return;
            }

            // Calculation rules
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

            // Prefix single digits with 0
            daysVal.textContent = days < 10 ? `0${days}` : days;
            hoursVal.textContent = hours < 10 ? `0${hours}` : hours;
            minsVal.textContent = minutes < 10 ? `0${minutes}` : minutes;
        };

        const countdownInterval = setInterval(updateCountdown, 1000);
        updateCountdown(); // Run immediately once
    }


    /* ==========================================
       6. REVIEWS TESTIMONIALS SLIDER
       ========================================== */
    const reviewsContainer = document.getElementById('reviews-container');
    const reviewSlides = document.querySelectorAll('.review-slide');
    const prevBtn = document.getElementById('review-prev-btn');
    const nextBtn = document.getElementById('review-next-btn');
    let reviewIndex = 0;
    let reviewSliderTimer;

    const showReview = (index) => {
        if (index < 0) {
            reviewIndex = reviewSlides.length - 1;
        } else if (index >= reviewSlides.length) {
            reviewIndex = 0;
        } else {
            reviewIndex = index;
        }
        // Slide by shifting container
        reviewsContainer.style.transform = `translateX(-${reviewIndex * 100}%)`;
    };

    const nextReview = () => showReview(reviewIndex + 1);
    const prevReview = () => showReview(reviewIndex - 1);

    if (prevBtn && nextBtn && reviewsContainer) {
        nextBtn.addEventListener('click', () => {
            nextReview();
            resetReviewTimer();
        });
        prevBtn.addEventListener('click', () => {
            prevReview();
            resetReviewTimer();
        });

        // Autoplay reviews
        const startReviewTimer = () => {
            reviewSliderTimer = setInterval(nextReview, 7000);
        };
        const resetReviewTimer = () => {
            clearInterval(reviewSliderTimer);
            startReviewTimer();
        };

        startReviewTimer();
    }


    /* ==========================================
       7. INSTAGRAM GALLERY FEED FILTER
       ========================================== */
    const instaFilterBtns = document.querySelectorAll('.insta-filter-btn');
    const instaCards = document.querySelectorAll('.insta-card');

    instaFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            instaFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterVal = btn.getAttribute('data-insta-filter');

            instaCards.forEach(card => {
                const cardCat = card.getAttribute('data-insta-cat');
                
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';

                setTimeout(() => {
                    if (filterVal === 'all' || cardCat === filterVal) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });


    /* ==========================================
       8. BACK TO TOP PROGRESS CIRCLE
       ========================================== */
    const backToTopBtn = document.getElementById('back-to-top');
    const progressCircle = document.querySelector('.progress-ring-circle');
    
    if (progressCircle && backToTopBtn) {
        const radius = progressCircle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;

        progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
        progressCircle.style.strokeDashoffset = circumference;

        const updateScrollProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = scrollTop / docHeight;
            
            // Draw circle stroke
            const offset = circumference - (scrollPercent * circumference);
            progressCircle.style.strokeDashoffset = isNaN(offset) ? circumference : offset;

            // Toggle show/hide button
            if (scrollTop > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        };

        window.addEventListener('scroll', updateScrollProgress);
        updateScrollProgress();

        // Scroll back to top smoothly on click
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* ==========================================
       9. DYNAMIC WHATSAPP ENQUIRY MODAL ENGINE
       ========================================== */
    const enquiryModal = document.getElementById('enquiry-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close-btn');
    
    // Modal Details Elements
    const modalImg = document.getElementById('modal-product-img');
    const modalCat = document.getElementById('modal-product-cat');
    const modalName = document.getElementById('modal-product-name');
    const modalPrice = document.getElementById('modal-product-price');
    const sendEnquiryBtn = document.getElementById('modal-send-btn');
    
    // Form Inputs
    const clientNameInput = document.getElementById('order-name');
    const clientSizeSelect = document.getElementById('order-size');
    const clientMessageInput = document.getElementById('order-message');

    // WhatsApp Contact Details
    const WHATSAPP_NUMBER = '919876543210'; // Replace with actual business number

    const openEnquiryModal = (productData) => {
        // Load details dynamically into Modal
        modalImg.src = productData.img;
        modalImg.alt = productData.name;
        modalCat.textContent = productData.cat;
        modalName.textContent = productData.name;
        modalPrice.textContent = productData.price;
        
        // Reset form inputs
        clientNameInput.value = '';
        clientSizeSelect.selectedIndex = 0;
        clientMessageInput.value = '';

        // Display Modal
        enquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    };

    const closeEnquiryModal = () => {
        enquiryModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock background scroll
    };

    // Attach click listeners to all Quick Order Triggers
    const attachModalTriggers = () => {
        const triggers = document.querySelectorAll('.quick-order-trigger');
        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const productData = {
                    name: trigger.getAttribute('data-product-name'),
                    price: trigger.getAttribute('data-product-price'),
                    img: trigger.getAttribute('data-product-img'),
                    cat: trigger.getAttribute('data-product-cat')
                };

                openEnquiryModal(productData);
            });
        });
    };

    attachModalTriggers();

    if (closeBtn && modalOverlay) {
        closeBtn.addEventListener('click', closeEnquiryModal);
        modalOverlay.addEventListener('click', closeEnquiryModal);
    }

    // Modal Send Action: Construct message and open WhatsApp
    if (sendEnquiryBtn) {
        sendEnquiryBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Validate form
            if (!clientNameInput.value || !clientSizeSelect.value) {
                alert('Please enter your Name and select your Sizing option before submitting.');
                return;
            }

            const name = clientNameInput.value.trim();
            const size = clientSizeSelect.value;
            const remarks = clientMessageInput.value.trim() || 'None';

            const prodName = modalName.textContent;
            const prodPrice = modalPrice.textContent;
            const prodCat = modalCat.textContent;

            // Construct professional URL-encoded text
            const whatsappText = `Hi VJ Clothing! 🌸\n\nI am interested in placing an order/enquiry for:\n\n🛍️ *Product:* ${prodName}\n🗂️ *Category:* ${prodCat}\n🏷️ *Price:* ${prodPrice}\n📏 *Size Chosen:* ${size}\n👤 *Customer Name:* ${name}\n✨ *Special Request:* ${remarks}\n\nCould you please confirm the availability and sharing details? Thank you!`;

            const encodedText = encodeURIComponent(whatsappText);
            const waURL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;

            // Open WhatsApp in new tab
            window.open(waURL, '_blank');

            // Close modal
            closeEnquiryModal();
        });
    }

});
