// ============================================
// SMOOTH SCROLL FUNCTIONALITY
// ============================================

(function() {
    'use strict';
    
    // ============================================
    // SMOOTH SCROLL FOR ALL ANCHOR LINKS
    // ============================================
    
    // Select all links with # (smooth scroll class)
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Get the target element
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            // If target exists, prevent default and smooth scroll
            if (targetElement) {
                e.preventDefault();
                
                // Calculate offset (for fixed navbar)
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    window.location.hash = targetId;
                }
            }
        });
    });
    
    // ============================================
    // EASING FUNCTIONS
    // ============================================
    
    const easingFunctions = {
        // Linear
        linear: function(t) {
            return t;
        },
        
        // Ease In Quad
        easeInQuad: function(t) {
            return t * t;
        },
        
        // Ease Out Quad
        easeOutQuad: function(t) {
            return t * (2 - t);
        },
        
        // Ease In Out Quad
        easeInOutQuad: function(t) {
            return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        },
        
        // Ease In Cubic
        easeInCubic: function(t) {
            return t * t * t;
        },
        
        // Ease Out Cubic
        easeOutCubic: function(t) {
            return (--t) * t * t + 1;
        },
        
        // Ease In Out Cubic
        easeInOutCubic: function(t) {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        }
    };
    
    // ============================================
    // CUSTOM SMOOTH SCROLL WITH EASING
    // ============================================
    
    function smoothScrollTo(target, duration = 800, easing = 'easeInOutQuad') {
        const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
        
        if (!targetElement) return;
        
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easingFunctions[easing](progress);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        
        requestAnimationFrame(animation);
    }
    
    // Make smoothScrollTo available globally
    window.smoothScrollTo = smoothScrollTo;
    
    // ============================================
    // SCROLL TO SECTION BY ID
    // ============================================
    
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            smoothScrollTo(section, 800, 'easeInOutCubic');
        }
    }
    
    // Make scrollToSection available globally
    window.scrollToSection = scrollToSection;
    
    // ============================================
    // SCROLL SPY (Update active nav on scroll)
    // ============================================
    
    function scrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 50;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Throttle scroll spy for better performance
    let scrollSpyThrottle;
    window.addEventListener('scroll', function() {
        if (scrollSpyThrottle) {
            clearTimeout(scrollSpyThrottle);
        }
        scrollSpyThrottle = setTimeout(scrollSpy, 50);
    });
    
    // ============================================
    // PARALLAX SCROLL EFFECT (Optional)
    // ============================================
    
    function parallaxScroll() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            const yPos = -(window.pageYOffset * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Add parallax effect if elements exist
    if (document.querySelectorAll('[data-parallax]').length > 0) {
        window.addEventListener('scroll', function() {
            requestAnimationFrame(parallaxScroll);
        });
    }
    
    // ============================================
    // REVEAL ELEMENTS ON SCROLL
    // ============================================
    
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            } else {
                element.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);
    
    // Initial check for revealed elements
    revealOnScroll();
    
    // ============================================
    // SMOOTH SCROLL TO TOP OF PAGE
    // ============================================
    
    function scrollToTop(duration = 800) {
        const startPosition = window.pageYOffset;
        const distance = -startPosition;
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easingFunctions.easeInOutQuad(progress);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        
        requestAnimationFrame(animation);
    }
    
    // Make scrollToTop available globally
    window.scrollToTop = scrollToTop;
    
    // ============================================
    // HANDLE HASH IN URL ON PAGE LOAD
    // ============================================
    
    window.addEventListener('load', function() {
        if (window.location.hash) {
            setTimeout(function() {
                const target = document.querySelector(window.location.hash);
                if (target) {
                    smoothScrollTo(target, 1000, 'easeInOutCubic');
                }
            }, 100);
        }
    });
    
    // ============================================
    // PREVENT DEFAULT ANCHOR JUMPING
    // ============================================
    
    window.addEventListener('hashchange', function(e) {
        e.preventDefault();
        const target = document.querySelector(window.location.hash);
        if (target) {
            smoothScrollTo(target, 800, 'easeInOutQuad');
        }
    });
    
    // ============================================
    // SCROLL PROGRESS INDICATOR (Optional)
    // ============================================
    
    function updateScrollProgress() {
        const scrollProgressBar = document.getElementById('scrollProgress');
        
        if (scrollProgressBar) {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            scrollProgressBar.style.width = scrolled + '%';
        }
    }
    
    window.addEventListener('scroll', function() {
        requestAnimationFrame(updateScrollProgress);
    });
    
    // ============================================
    // SECTION NAVIGATION (Next/Previous)
    // ============================================
    
    function navigateToSection(direction) {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentSection = sections.find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top >= 0 && rect.top < window.innerHeight / 2;
        });
        
        if (!currentSection) return;
        
        const currentIndex = sections.indexOf(currentSection);
        let targetIndex;
        
        if (direction === 'next') {
            targetIndex = Math.min(currentIndex + 1, sections.length - 1);
        } else if (direction === 'prev') {
            targetIndex = Math.max(currentIndex - 1, 0);
        }
        
        if (targetIndex !== undefined && sections[targetIndex]) {
            smoothScrollTo(sections[targetIndex], 800, 'easeInOutCubic');
        }
    }
    
    // Make navigateToSection available globally
    window.navigateToSection = navigateToSection;
    
    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    
    document.addEventListener('keydown', function(e) {
        // Press PageDown or Down Arrow to go to next section
        if (e.key === 'PageDown' || e.key === 'ArrowDown') {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                navigateToSection('next');
            }
        }
        
        // Press PageUp or Up Arrow to go to previous section
        if (e.key === 'PageUp' || e.key === 'ArrowUp') {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                navigateToSection('prev');
            }
        }
        
        // Press Home to go to top
        if (e.key === 'Home' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            scrollToTop(800);
        }
    });
    
    // ============================================
    // MOUSE WHEEL SECTION SNAPPING (Optional)
    // ============================================
    
    let isScrolling = false;
    
    function enableSectionSnapping() {
        window.addEventListener('wheel', function(e) {
            if (isScrolling) return;
            
            const delta = e.deltaY;
            
            if (Math.abs(delta) > 50) {
                isScrolling = true;
                
                if (delta > 0) {
                    navigateToSection('next');
                } else {
                    navigateToSection('prev');
                }
                
                setTimeout(() => {
                    isScrolling = false;
                }, 1000);
            }
        }, { passive: true });
    }
    
    // Uncomment to enable section snapping
    // enableSectionSnapping();
    
})();