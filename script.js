// Year for footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Sticky Navbar Background on Scroll
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Progress Bar calculation
        if (scrollProgress) {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${(totalScroll / windowHeight) * 100}%`;
            scrollProgress.style.width = scroll;
        }

        // Back to top visibility
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });
}

// Back to Top Click
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Dark Mode Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    const icon = themeToggleBtn.querySelector('i');
    
    // Check saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
    }
    
    themeToggleBtn.addEventListener('click', (e) => {
        // Feature detection for View Transitions API
        if (!document.startViewTransition) {
            toggleTheme();
            return;
        }

        // Get the click position, or button center if no click event
        const x = e.clientX ?? (themeToggleBtn.getBoundingClientRect().left + 32);
        const y = e.clientY ?? (themeToggleBtn.getBoundingClientRect().top + 32);
        const endRadius = Math.hypot(
            Math.max(x, innerWidth - x),
            Math.max(y, innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
            toggleTheme();
        });

        transition.ready.then(() => {
            const clipPath = [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
            ];
            document.documentElement.animate(
                {
                    clipPath: document.body.classList.contains('dark-mode')
                        ? [...clipPath].reverse()
                        : clipPath,
                },
                {
                    duration: 500,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                    pseudoElement: document.body.classList.contains('dark-mode')
                        ? '::view-transition-old(root)'
                        : '::view-transition-new(root)',
                }
            );
        });
    });

    function toggleTheme() {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    }
}

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (mobileMenu && navMenu) {
    const navLinks = document.querySelectorAll('.nav-menu li a');
    
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenu.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Scroll Animations (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.slide-up').forEach(element => {
    observer.observe(element);
});

// Live Viewers Functionality
const viewersElement = document.getElementById('live-viewers');
const liveActivityDiv = document.querySelector('.live-activity');

if (viewersElement && liveActivityDiv) {
    let currentViewers = Math.floor(Math.random() * (6 - 4 + 1)) + 4;
    viewersElement.textContent = currentViewers;

    function triggerLiveActivity() {
        // Randomly update numbers before showing
        const change = Math.floor(Math.random() * 3) - 1; 
        currentViewers += change;
        if (currentViewers < 4) currentViewers = 4;
        if (currentViewers > 6) currentViewers = 6;
        viewersElement.textContent = currentViewers;

        // Slide into screen
        liveActivityDiv.classList.remove('hide-pop');
        liveActivityDiv.classList.add('show-pop');

        // Slide out after 3 seconds
        setTimeout(() => {
            liveActivityDiv.classList.remove('show-pop');
            liveActivityDiv.classList.add('hide-pop');
        }, 3000);
    }

    // Initial trigger
    setTimeout(() => triggerLiveActivity(), 1000);

    // Run cycle every 6 seconds 
    setInterval(() => {
        triggerLiveActivity();
    }, 6000);
}

// Form submission handler (prevent default for demo)
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.8';
        
        // Simulate API call
        setTimeout(() => {
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 3500);
            }
            this.reset();
            btn.textContent = originalText;
            btn.style.opacity = '1';
        }, 1500);
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all other faqs
        faqItems.forEach(i => {
            i.classList.remove('active');
            i.querySelector('i').classList.replace('fa-chevron-up', 'fa-chevron-down');
        });
        // Open the clicked one if it wasn't active
        if (!isActive) {
            item.classList.add('active');
            question.querySelector('i').classList.replace('fa-chevron-down', 'fa-chevron-up');
        }
    });
});

// Review Carousel Auto-swipe (Simple fade toggle)
const reviews = document.querySelectorAll('.review-msg');
if (reviews.length > 0 && window.innerWidth < 768) {
    let currentIndex = 0;
    // Show only first on mobile initially
    reviews.forEach((r, i) => r.style.display = i === 0 ? 'block' : 'none');
    
    setInterval(() => {
        reviews[currentIndex].style.display = 'none';
        currentIndex = (currentIndex + 1) % reviews.length;
        reviews[currentIndex].style.display = 'block';
        reviews[currentIndex].classList.add('slide-up', 'visible');
    }, 4000);
}
