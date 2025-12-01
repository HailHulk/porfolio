// ============================================
// PORTFOLIO MAIN JAVASCRIPT
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // INITIALIZATION
    // ============================================
    initializeAOS();
    initializeNavbar();
    initializeTypedText();
    initializeProgressBars();
    initializeScrollTopButton();
    initializeContactForm();
    
    // ============================================
    // AOS ANIMATION INITIALIZATION
    // ============================================
    function initializeAOS() {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
    
    // ============================================
    // NAVBAR FUNCTIONALITY
    // ============================================
    function initializeNavbar() {
        const navbar = document.getElementById('mainNav');
        const navLinks = document.querySelectorAll('.nav-link');
        
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active nav link based on scroll position
            updateActiveNavLink();
        });
        
        // Smooth scroll and active state for nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Get target section
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Smooth scroll to section
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                // Close mobile menu if open
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
        
        // Update active nav link based on scroll position
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    }
    
    // ============================================
    // TYPED TEXT EFFECT (Hero Section)
    // ============================================
    function initializeTypedText() {
        const textArray = [
            'Web Developer',
            'Frontend Developer',
            'UI/UX Designer',
            'Creative Designer'
        ];
        
        const typedTextElement = document.querySelector('.typed-text');
        
        if (!typedTextElement) return;
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 150;
        
        function type() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                // Delete characters
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                // Type characters
                typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 150;
            }
            
            // Check if word is complete
            if (!isDeleting && charIndex === currentText.length) {
                // Pause at end
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Move to next word
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                typingSpeed = 500;
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing effect
        type();
    }
    
    // ============================================
    // PROGRESS BARS ANIMATION (Skills Section)
    // ============================================
    function initializeProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        let animated = false;
        
        window.addEventListener('scroll', function() {
            const skillsSection = document.getElementById('skills');
            
            if (!skillsSection || animated) return;
            
            const sectionTop = skillsSection.offsetTop;
            const sectionHeight = skillsSection.offsetHeight;
            const scrollPosition = window.scrollY + window.innerHeight;
            
            // Check if skills section is in viewport
            if (scrollPosition > sectionTop + 100) {
                animateProgressBars();
                animated = true;
            }
        });
        
        function animateProgressBars() {
            progressBars.forEach((bar, index) => {
                setTimeout(() => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                }, index * 100);
            });
        }
    }
    
    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    function initializeScrollTopButton() {
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        
        if (!scrollTopBtn) return;
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });
        
        // Scroll to top when clicked
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // ============================================
    function initializeContactForm() {
        const submitBtn = document.getElementById('submitBtn');
        const formMessage = document.getElementById('formMessage');
        
        if (!submitBtn) return;
        
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validation
            if (name === '') {
                showMessage('Vui lòng nhập họ và tên!', 'danger');
                return;
            }
            
            if (email === '') {
                showMessage('Vui lòng nhập email!', 'danger');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage('Email không hợp lệ!', 'danger');
                return;
            }
            
            if (message === '') {
                showMessage('Vui lòng nhập tin nhắn!', 'danger');
                return;
            }
            
            // Show loading state
            submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Đang gửi...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual backend logic)
            setTimeout(() => {
                // Success message
                showMessage('Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.', 'success');
                
                // Reset form
                document.getElementById('name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('subject').value = '';
                document.getElementById('message').value = '';
                
                // Reset button
                submitBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Gửi tin nhắn';
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.add('d-none');
                }, 5000);
            }, 1500);
        });
        
        // Show form message
        function showMessage(text, type) {
            formMessage.textContent = text;
            formMessage.className = `alert alert-${type}`;
            formMessage.classList.remove('d-none');
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('d-none');
            }, 5000);
        }
        
        // Email validation
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
    }
    
    // ============================================
    // PROJECT CARDS INTERACTION
    // ============================================
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ============================================
    // FEATURE BOXES ANIMATION
    // ============================================
    const featureBoxes = document.querySelectorAll('.feature-box');
    
    featureBoxes.forEach((box, index) => {
        box.style.animationDelay = `${index * 0.1}s`;
    });
    
    // ============================================
    // TIMELINE ITEMS ANIMATION
    // ============================================
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    window.addEventListener('scroll', function() {
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (itemTop < windowHeight - 100) {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }
        });
    });
    
    // ============================================
    // PRELOADER (Optional)
    // ============================================
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });
    
    // ============================================
    // CONSOLE MESSAGE (Easter Egg)
    // ============================================
    console.log('%c👋 Hello Developer!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
    console.log('%cWelcome to my portfolio!', 'color: #a855f7; font-size: 14px;');
    console.log('%cLooking for something? Let\'s connect!', 'color: #ec4899; font-size: 14px;');
    
    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================
    
    // Lazy load images (if any)
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ============================================
    // KEYBOARD SHORTCUTS
    // ============================================
    document.addEventListener('keydown', function(e) {
        // Press 'H' to go to home
        if (e.key === 'h' || e.key === 'H') {
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        }
        
        // Press 'C' to go to contact
        if (e.key === 'c' || e.key === 'C') {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    // ============================================
    // CURSOR EFFECT (Optional - Advanced)
    // ============================================
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effect to clickable elements
    const clickableElements = document.querySelectorAll('a, button, .project-card');
    
    clickableElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
    
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}