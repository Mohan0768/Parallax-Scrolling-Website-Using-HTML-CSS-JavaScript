//imp! JAVASCRIPT VARIABLE DECLARATION

const scrollContainer = document.querySelector('.scroll-container');
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const navLinks = document.querySelectorAll('.nav-link');

let currentSlide = 0;
let isScrolling = false;
let lastScrollTime = 0;
const scrollDelay = 800; // Delay in ms between scroll events

//imp! PARALLAX ANIMATION FOR SLIDE 1

const text = document.getElementById('text');
const leaf = document.getElementById('leaf');
const hill1 = document.getElementById('hill1');
const hill4 = document.getElementById('hill4');
const hill5 = document.getElementById('hill5');

//imp! UPDATE SLIDE POSITION

function updateSlidePosition(slideIndex) {
    currentSlide = Math.max(0, Math.min(slideIndex, slides.length - 1));
    const scrollLeft = (currentSlide / slides.length) * scrollContainer.scrollWidth;
    
    scrollContainer.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
    });
    
    updateIndicators();
}

//imp! UPDATE INDICATORS

function updateIndicators() {
    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active');
        if (index === currentSlide) {
            indicator.classList.add('active');
        }
    });
    
    navLinks.forEach((link, index) => {
        link.classList.remove('active');
        if (index === currentSlide) {
            link.classList.add('active');
        }
    });
}

//imp! PARALLAX EFFECT FOR SLIDE 1

function updateParallax() {
    if (text && leaf && hill1 && hill4 && hill5) {
        const scrollLeft = scrollContainer.scrollLeft;
        const parallaxFactor = scrollLeft * 0.5;
        
        text.style.transform = `translateX(${parallaxFactor * -0.5}px) translateY(${parallaxFactor * -0.3}px)`;
        leaf.style.transform = `translateX(${parallaxFactor * 0.8}px) translateY(${parallaxFactor * 0.5}px)`;
        hill1.style.transform = `translateY(${parallaxFactor * 0.2}px)`;
        hill4.style.transform = `translateX(${parallaxFactor * -0.4}px)`;
        hill5.style.transform = `translateX(${parallaxFactor * 0.4}px)`;
    }
}

//imp! MOUSE WHEEL TO HORIZONTAL SCROLL

window.addEventListener('wheel', (event) => {
    const now = Date.now();
    
    if (now - lastScrollTime < scrollDelay) {
        return;
    }
    
    if (event.deltaY !== 0) {
        event.preventDefault();
        
        if (event.deltaY > 0) {
            // Scroll down = next slide
            updateSlidePosition(currentSlide + 1);
        } else {
            // Scroll up = previous slide
            updateSlidePosition(currentSlide - 1);
        }
        
        lastScrollTime = now;
    }
}, { passive: false });

//imp! TOUCH/SWIPE GESTURE HANDLING

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (event) => {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left = next slide
            updateSlidePosition(currentSlide + 1);
        } else {
            // Swiped right = previous slide
            updateSlidePosition(currentSlide - 1);
        }
    }
}

//imp! KEYBOARD NAVIGATION

document.addEventListener('keydown', (event) => {
    const now = Date.now();
    
    if (now - lastScrollTime < scrollDelay) {
        return;
    }
    
    if (event.key === 'ArrowRight') {
        event.preventDefault();
        updateSlidePosition(currentSlide + 1);
        lastScrollTime = now;
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        updateSlidePosition(currentSlide - 1);
        lastScrollTime = now;
    }
});

//imp! INDICATOR CLICK NAVIGATION

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        updateSlidePosition(index);
    });
});

//imp! NAVIGATION LINK CLICK

navLinks.forEach((link, index) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        updateSlidePosition(index);
    });
});

//imp! CONTINUOUS PARALLAX UPDATE ON SCROLL

scrollContainer.addEventListener('scroll', () => {
    updateParallax();
    
    // Update current slide based on scroll position
    const scrollPercent = scrollContainer.scrollLeft / (scrollContainer.scrollWidth - scrollContainer.clientWidth);
    const slideIndex = Math.round(scrollPercent * (slides.length - 1));
    
    if (slideIndex !== currentSlide) {
        currentSlide = slideIndex;
        updateIndicators();
    }
});

//imp! INITIALIZE ON PAGE LOAD

window.addEventListener('load', () => {
    updateIndicators();
    updateParallax();
});
