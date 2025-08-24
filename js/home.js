document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.site-header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle with body scroll lock
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        
        // Prevent background scrolling when menu is open
        if (mainNav.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mainNav.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            body.style.overflow = '';
        }
    });
    
    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                body.style.overflow = '';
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
        const heroContent = document.querySelector('.hero-content');
        const titleOne = document.querySelector('.title-1');
        
        if (window.innerWidth <= 360) {
            // Simplify content for very small screens
            if (titleOne && !titleOne.dataset.originalText) {
                titleOne.dataset.originalText = titleOne.innerHTML;
                titleOne.innerHTML = "AMIR HOSSEIN<br><span>WEB DEVELOPER</span>";
            }
        } else {
            // Restore original content
            if (titleOne && titleOne.dataset.originalText) {
                titleOne.innerHTML = titleOne.dataset.originalText;
                delete titleOne.dataset.originalText;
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
});

