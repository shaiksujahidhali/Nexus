document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Navbar Scroll Controller
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    // Run on load and on scroll
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();


    /* ==========================================================================
       Mobile Menu Toggle & Auto Close
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        // Toggle body scroll locks when mobile nav is open
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    const closeMenu = () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside of the nav menu drawer
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            closeMenu();
        }
    });


    /* ==========================================================================
       Active Section Scrollspy (Intersection Observer)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollspyOptions = {
        root: null,
        // Trigger highlight when section occupies middle/upper viewport region
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0
    };

    const scrollspyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, scrollspyOptions);

    sections.forEach(section => {
        scrollspyObserver.observe(section);
    });


    /* ==========================================================================
       Scroll Reveal System (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    // Automatically apply staggering delays to child elements in grid displays
    const staggeredContainers = document.querySelectorAll('.about-stats, .services-grid, .portfolio-grid, .contact-grid');
    
    staggeredContainers.forEach(container => {
        const children = container.querySelectorAll('.reveal');
        children.forEach((child, index) => {
            // Apply delay: 0.15s per index offset
            child.style.transitionDelay = `${index * 0.15}s`;
        });
    });

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px', // Trigger reveal slightly before card is fully inside viewport
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing element once it has been revealed on viewport entry
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================================================
       Form Input Styling (Floating Label Helper)
       ========================================================================== */
    const formInputs = document.querySelectorAll('.contact-form-panel input, .contact-form-panel textarea');

    formInputs.forEach(input => {
        // Trigger checks on initial load, focus, blur, and input changes
        const checkValue = () => {
            if (input.value.trim() !== "") {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        };

        input.addEventListener('blur', checkValue);
        input.addEventListener('input', checkValue);
        checkValue(); // Initialize state check
    });

});
