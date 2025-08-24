document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.site-header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;
    const contactForm = document.getElementById('contact-form');
    
    // Header scroll effect
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial check for header scroll state
    handleScroll();
    
    // Mobile menu toggle with body scroll lock
    mobileMenuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    function toggleMobileMenu() {
        mobileMenuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        
        // Prevent background scrolling when menu is open
        if (mainNav.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mainNav.classList.contains('active') && 
            !mainNav.contains(event.target) && 
            !mobileMenuToggle.contains(event.target)) {
            toggleMobileMenu();
        }
    });
    
    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992 && mainNav.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Handle resize events
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Reset mobile menu when resizing to desktop
            if (window.innerWidth > 992) {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                body.style.overflow = '';
            }
            
            // Check if we need to adjust the layout for very small screens
            adjustLayoutForSmallScreens();
        }, 250);
    });
    
    // Function to adjust layout for very small screens
    function adjustLayoutForSmallScreens() {
        const titleOne = document.querySelector('.title-1');
        const titleTwo = document.querySelector('.title-2');
        
        if (window.innerWidth <= 360) {
            // Simplify content for very small screens
            if (titleOne && !titleOne.dataset.originalText) {
                titleOne.dataset.originalText = titleOne.innerHTML;
                titleOne.innerHTML = "GET IN<br><span>TOUCH</span>";
            }
            
            if (titleTwo) {
                titleTwo.style.fontSize = '40px';
                titleTwo.style.marginTop = '-30px';
            }
        } else {
            // Restore original content
            if (titleOne && titleOne.dataset.originalText) {
                titleOne.innerHTML = titleOne.dataset.originalText;
                delete titleOne.dataset.originalText;
            }
            
            if (titleTwo) {
                titleTwo.style.fontSize = '';
                titleTwo.style.marginTop = '';
            }
        }
    }
    
    // Initial check for small screens
    adjustLayoutForSmallScreens();
    
    // Handle orientation changes specifically for mobile
    window.addEventListener('orientationchange', function() {
        setTimeout(function() {
            // Force a layout recalculation after orientation change
            window.dispatchEvent(new Event('resize'));
        }, 200);
    });
    
    // Form validation and submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            let isValid = true;
            
            // Reset previous validation states
            [name, email, message].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Validate name (at least 2 characters)
            if (name.value.trim().length < 2) {
                name.style.borderColor = 'red';
                isValid = false;
            }
            
            // Validate email format
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) {
                email.style.borderColor = 'red';
                isValid = false;
            }
            
            // Validate message (at least 10 characters)
            if (message.value.trim().length < 10) {
                message.style.borderColor = 'red';
                isValid = false;
            }
            
            if (isValid) {
                // Here you would normally send the form data to your server
                // For now, we'll just show a success message
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.disabled = true;
                submitBtn.style.backgroundColor = '#28a745';
                
                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            }
        });
        
        // Add input validation feedback
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

        // Improve performance by debouncing scroll event
        function debounce(func, wait = 20, immediate = true) {
            let timeout;
            return function() {
                const context = this, args = arguments;
                const later = function() {
                    timeout = null;
                    if (!immediate) func.apply(context, args);
                };
                const callNow = immediate && !timeout;
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
                if (callNow) func.apply(context, args);
            };
        }
        
        // Replace scroll handler with debounced version
        window.removeEventListener('scroll', handleScroll);
        window.addEventListener('scroll', debounce(handleScroll));
        
        // Add touch support detection
        const isTouchDevice = () => {
            return (('ontouchstart' in window) ||
                    (navigator.maxTouchPoints > 0) ||
                    (navigator.msMaxTouchPoints > 0));
        };
        
        // Apply touch-specific optimizations
        if (isTouchDevice()) {
            document.body.classList.add('touch-device');
            
            // Make tap targets larger on touch devices
            const touchTargets = document.querySelectorAll('.nav-link, button, .social-media a');
            touchTargets.forEach(target => {
                target.style.padding = window.innerWidth <= 480 ? '12px' : '10px';
            });
        }
        
        // Add form input animations
        const formInputs = document.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('input-focused');
            });
            
            input.addEventListener('blur', function() {
                if (this.value === '') {
                    this.parentElement.classList.remove('input-focused');
                }
            });
            
            // Check if input already has value (e.g., on page reload)
            if (input.value !== '') {
                input.parentElement.classList.add('input-focused');
            }
        });
        
        // Add lazy loading for background elements
        const lazyLoadBackgrounds = () => {
            const lazyBackgrounds = document.querySelectorAll('.lazy-background');
            
            if ('IntersectionObserver' in window) {
                const backgroundObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const target = entry.target;
                            const bg = target.dataset.background;
                            if (bg) {
                                target.style.backgroundImage = `url(${bg})`;
                            }
                            target.classList.remove('lazy-background');
                            backgroundObserver.unobserve(target);
                        }
                    });
                });
                
                lazyBackgrounds.forEach(bg => backgroundObserver.observe(bg));
            } else {
                // Fallback for browsers without IntersectionObserver
                lazyBackgrounds.forEach(bg => {
                    const bgUrl = bg.dataset.background;
                    if (bgUrl) {
                        bg.style.backgroundImage = `url(${bgUrl})`;
                    }
                    bg.classList.remove('lazy-background');
                });
            }
        };
        
        // Initialize lazy loading
        lazyLoadBackgrounds();
        
        // Add responsive image handling
        const responsiveImages = document.querySelectorAll('img[data-src]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        if (img.dataset.srcset) {
                            img.srcset = img.dataset.srcset;
                        }
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            responsiveImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for browsers without IntersectionObserver
            responsiveImages.forEach(img => {
                img.src = img.dataset.src;
                if (img.dataset.srcset) {
                    img.srcset = img.dataset.srcset;
                }
                img.classList.add('loaded');
            });
        }
        
        // Add accessibility improvements
        const improveAccessibility = () => {
            // Ensure all interactive elements have appropriate ARIA attributes
            const interactiveElements = document.querySelectorAll('button, a');
            interactiveElements.forEach(el => {
                if (!el.getAttribute('aria-label') && !el.textContent.trim()) {
                    // Try to find an icon or image inside
                    const icon = el.querySelector('i, img');
                    if (icon) {
                        // Use title or alt text if available
                        const label = icon.getAttribute('title') || icon.getAttribute('alt');
                        if (label) {
                            el.setAttribute('aria-label', label);
                        }
                    }
                }
            });
        };
        
        improveAccessibility();
    });
    
