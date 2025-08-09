// js/main.js
// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('SHEIKH\'S STORE initialized');
    
    // Mobile menu toggle (will be added later)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Initialize animations
    initAnimations();
    
    // Initialize scroll effects
    initScrollEffects();
});

// Mobile Menu Function
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    nav.classList.toggle('active');
    this.classList.toggle('open');
}

// Animation Initializer
function initAnimations() {
    // Will be populated with GSAP/ScrollReveal animations
}

// Scroll Effects
function initScrollEffects() {
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}
// Hero Slider Functionality
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slides .slide');
    const indicators = document.querySelectorAll('.slide-indicators .indicator');
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Set initial active slide
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Auto slide change every 5 seconds
    const slideInterval = setInterval(nextSlide, 5000);
    
    // Manual slide control via indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            clearInterval(slideInterval);
            changeSlide(index);
            // Restart auto sliding
            setTimeout(() => {
                slideInterval = setInterval(nextSlide, 5000);
            }, 10000);
        });
    });
    
    function nextSlide() {
        changeSlide((currentSlide + 1) % slideCount);
    }
    
    function changeSlide(newIndex) {
        // Fade out current slide
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Update current index
        currentSlide = newIndex;
        
        // Fade in new slide
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initHeroSlider();
    // ... (previous initialization code)
});
// Product Card Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize wishlist buttons
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            
            // Toggle icon between far and fas
            const icon = this.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            
            // Update wishlist count
            updateWishlistCount();
            
            // Animation
            if (this.classList.contains('active')) {
                this.classList.add('animate-pulse');
                setTimeout(() => {
                    this.classList.remove('animate-pulse');
                }, 300);
            }
        });
    });
    
    // Quick view buttons
    const quickViewBtns = document.querySelectorAll('.quick-view');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-title').textContent;
            
            // In a real implementation, this would open a modal
            console.log(`Quick view for: ${productName}`);
            
            // Temporary effect
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            setTimeout(() => {
                this.innerHTML = '<i class="far fa-eye"></i>';
                alert(`Quick view would show details for: ${productName}`);
            }, 1000);
        });
    });
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option:not(:last-child)');
    colorOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            // Remove selected class from siblings
            this.parentNode.querySelectorAll('.color-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            // Add to clicked option
            this.classList.add('selected');
        });
    });
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-title').textContent;
            
            // Animation
            this.textContent = 'Added!';
            this.style.backgroundColor = '#10B981';
            
            // Update cart count
            updateCartCount();
            
            // Reset button after animation
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.backgroundColor = '';
            }, 1500);
            
            console.log(`Added to cart: ${productName}`);
        });
    });
    
    // Product card click (redirect to product page)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't redirect if clicking on buttons
            if (e.target.closest('button') || e.target.tagName === 'BUTTON') return;
            
            // In a real implementation, this would go to the product page
            console.log('Navigating to product detail page');
            // window.location.href = 'product-detail.html?id=' + this.dataset.productId;
        });
    });
    
    // Update wishlist count in header
    function updateWishlistCount() {
        const activeWishlistItems = document.querySelectorAll('.wishlist-btn.active').length;
        document.querySelectorAll('.wishlist-count').forEach(el => {
            el.textContent = activeWishlistItems;
        });
    }
    
    // Update cart count in header
    function updateCartCount() {
        const cartCountEl = document.querySelector('.cart-count');
        let currentCount = parseInt(cartCountEl.textContent) || 0;
        cartCountEl.textContent = currentCount + 1;
        
        // Animation
        cartCountEl.classList.add('animate-bounce');
        setTimeout(() => {
            cartCountEl.classList.remove('animate-bounce');
        }, 1000);
    }
    
    // Add animation classes to CSS
    const style = document.createElement('style');
    style.textContent = `
        .animate-pulse {
            animation: pulse 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .animate-bounce {
            animation: bounce 0.5s;
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(style);
});
document.addEventListener('DOMContentLoaded', function() {
    const scroller = document.querySelector('.categories-scroller');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    
    if (scroller && prevBtn && nextBtn) {
        const cardWidth = categoryCards[0].offsetWidth + 24; // width + gap
        const scrollAmount = cardWidth * 2; // Scroll 2 cards at a time
        
        // Next button click
        nextBtn.addEventListener('click', function() {
            scroller.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Previous button click
        prevBtn.addEventListener('click', function() {
            scroller.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Show/hide buttons based on scroll position
        scroller.addEventListener('scroll', function() {
            const maxScroll = scroller.scrollWidth - scroller.clientWidth;
            
            if (scroller.scrollLeft <= 10) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.pointerEvents = 'none';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.pointerEvents = 'auto';
            }
            
            if (scroller.scrollLeft >= maxScroll - 10) {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.pointerEvents = 'none';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
            }
        });
        
        // Initialize button states
        scroller.dispatchEvent(new Event('scroll'));
    }
    
    // Add click effect to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.category-link')) return;
            
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
});
// Testimonials Carousel
function initTestimonialsCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.nav-dot');
    let currentIndex = 0;
    
    if (testimonials.length === 0) return;
    
    // Auto-rotate testimonials every 5 seconds
    let interval = setInterval(nextTestimonial, 5000);
    
    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            clearInterval(interval);
            currentIndex = parseInt(this.dataset.index);
            updateTestimonials();
            // Restart auto-rotation
            interval = setInterval(nextTestimonial, 5000);
        });
    });
    
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        updateTestimonials();
    }
    
    function updateTestimonials() {
        // Update testimonial cards
        testimonials.forEach((testimonial, index) => {
            testimonial.classList.toggle('active', index === currentIndex);
        });
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initTestimonialsCarousel();
    // ... (previous initialization code)
});
// Newsletter Form Handling
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = document.getElementById('newsletterEmail');
        const messageEl = form.querySelector('.form-message');
        
        // Simple email validation
        if (!validateEmail(emailInput.value)) {
            showMessage(messageEl, 'Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showMessage(messageEl, 'Subscribing...', 'loading');
        
        // In a real implementation, this would be an AJAX call
        setTimeout(() => {
            showMessage(messageEl, 'Thank you for subscribing! Check your email for confirmation.', 'success');
            form.reset();
            
            // Reset message after 5 seconds
            setTimeout(() => {
                messageEl.textContent = '';
                messageEl.className = 'form-message';
            }, 5000);
        }, 1500);
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(el, text, type) {
    el.textContent = text;
    el.className = `form-message ${type}`;
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initNewsletterForm();
    // ... (previous initialization code)
});
// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const navOverlay = document.querySelector('.nav-overlay');
    const closeBtn = document.querySelector('.mobile-nav .close-btn');
    
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileNav.classList.toggle('active');
            navOverlay.classList.toggle('active');
            document.body.style.overflow = 'hidden';
        });
        
        closeBtn.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileNav.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        navOverlay.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileNav.classList.remove('active');
            this.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close mobile nav when clicking on a link
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileNav.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
});
// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuClose = document.querySelector('.mobile-menu__close');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-menu__list a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Back to Top Button
const backToTopButton = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Page Loader
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }, 500);
});
// Check if on categories page
if (document.querySelector('.categories-grid')) {
    console.log('Categories page loaded');
    // Initialize any category-specific JS here
}

// Check if on contact page
if (document.querySelector('.contact-form')) {
    console.log('Contact page loaded');
    // Initialize any contact-specific JS here
}
document.addEventListener('DOMContentLoaded', function() {
    console.log('SHEIKH\'S STORE initialized');
    
    // Mobile menu - with null check
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Other initialization with null checks
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
    }
});
// Main JavaScript for all pages
document.addEventListener('DOMContentLoaded', function() {
    console.log('Main JS loaded');
    
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if(mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            document.querySelector('.main-nav').classList.toggle('active');
            this.classList.toggle('open');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize animations
    if(typeof AOS !== 'undefined') {
        AOS.init();
    }
});
// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mainNav.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
            }
        });
    });
    
    // Back to Top Button
    const backToTopButton = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Initialize AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
    
    // Add active class to current page link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-link');
    
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const lazyLoad = function() {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            const lazyLoadObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const lazyImage = entry.target;
                        lazyImage.src = lazyImage.dataset.src;
                        lazyImage.classList.add('fade-in');
                        lazyLoadObserver.unobserve(lazyImage);
                    }
                });
            });
            
            lazyImages.forEach(function(lazyImage) {
                lazyLoadObserver.observe(lazyImage);
            });
        };
        
        document.addEventListener('DOMContentLoaded', lazyLoad);
        window.addEventListener('load', lazyLoad);
        window.addEventListener('resize', lazyLoad);
        window.addEventListener('scroll', lazyLoad);
    }
});

