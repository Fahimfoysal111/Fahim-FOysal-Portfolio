// ===== PORTFOLIO JAVASCRIPT =====

$(document).ready(function() {
    'use strict';

    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Theme Toggle Functionality
    const themeToggle = $('#theme-toggle');
    const body = $('body');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    body.attr('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.on('click', function() {
        const currentTheme = body.attr('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.attr('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add transition effect
        body.addClass('theme-transition');
        setTimeout(() => {
            body.removeClass('theme-transition');
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.find('i');
        if (theme === 'dark') {
            icon.removeClass('fa-moon').addClass('fa-sun');
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
        }
    }

    // Smooth Scrolling for Navigation Links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800, 'easeInOutQuart');
        }
    });

    // Navbar Background Change on Scroll
    $(window).on('scroll', function() {
        const navbar = $('#navbar');
        const scrollTop = $(window).scrollTop();
        
        if (scrollTop > 100) {
            navbar.addClass('navbar-scrolled');
        } else {
            navbar.removeClass('navbar-scrolled');
        }
    });

    // Active Navigation Link Highlighting
    $(window).on('scroll', function() {
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();
        
        $('section[id]').each(function() {
            const sectionTop = $(this).offset().top - 100;
            const sectionBottom = sectionTop + $(this).outerHeight();
            
            if (scrollTop >= sectionTop && scrollTop < sectionBottom) {
                $('.nav-link').removeClass('active');
                $(`.nav-link[href="#${$(this).attr('id')}"]`).addClass('active');
            }
        });
    });

    // Skill Bars Animation
    function animateSkillBars() {
        $('.progress-bar').each(function() {
            const $this = $(this);
            const width = $this.css('width');
            
            $this.css('width', '0%');
            
            setTimeout(() => {
                $this.animate({
                    width: width
                }, 1500, 'easeOutQuart');
            }, 500);
        });
    }

    // Trigger skill bars animation when in view
    const skillsSection = $('#experience');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillsObserver.unobserve(entry.target);
            }
        });
    });
    
    if (skillsSection.length) {
        skillsObserver.observe(skillsSection[0]);
    }

    // Project Cards Hover Effects
    $('.project-card').on('mouseenter', function() {
        $(this).find('.project-overlay').fadeIn(300);
    }).on('mouseleave', function() {
        $(this).find('.project-overlay').fadeOut(300);
    });

    // Contact Form Validation (if you add a form later)
    $('.contact-form').on('submit', function(e) {
        e.preventDefault();
        
        // Add your form validation logic here
        const formData = new FormData(this);
        
        // Simulate form submission
        const submitBtn = $(this).find('button[type="submit"]');
        const originalText = submitBtn.text();
        
        submitBtn.prop('disabled', true).text('Sending...');
        
        setTimeout(() => {
            submitBtn.prop('disabled', false).text(originalText);
            showNotification('Message sent successfully!', 'success');
        }, 2000);
    });

    // Notification System
    function showNotification(message, type = 'info') {
        const notification = $(`
            <div class="notification notification-${type}">
                <div class="notification-content">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                    <span>${message}</span>
                </div>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `);
        
        $('body').append(notification);
        
        // Animate in
        notification.addClass('show');
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.removeClass('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
        
        // Manual close
        notification.find('.notification-close').on('click', function() {
            notification.removeClass('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }

    // Typing Effect for Hero Section
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.html('');
        
        function type() {
            if (i < text.length) {
                element.html(element.html() + text.charAt(i));
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Initialize typing effect when hero section is visible
    const heroSection = $('.hero-section');
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const title = $('.hero-content h1');
                const originalText = title.text();
                typeWriter(title, originalText, 150);
                heroObserver.unobserve(entry.target);
            }
        });
    });
    
    if (heroSection.length) {
        heroObserver.observe(heroSection[0]);
    }

    // Parallax Effect for Hero Section
    $(window).on('scroll', function() {
        const scrolled = $(window).scrollTop();
        const heroSection = $('.hero-section');
        const parallaxSpeed = 0.5;
        
        heroSection.css('transform', `translateY(${scrolled * parallaxSpeed}px)`);
    });

    // Counter Animation for Statistics (if you add stats)
    function animateCounters() {
        $('.counter').each(function() {
            const $this = $(this);
            const countTo = $this.attr('data-count');
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // Lazy Loading for Images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    $('img[data-src]').each(function() {
        imageObserver.observe(this);
    });

    // Mobile Menu Toggle
    $('.navbar-toggler').on('click', function() {
        const navbarCollapse = $('.navbar-collapse');
        navbarCollapse.toggleClass('show');
    });

    // Close mobile menu when clicking on a link
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').removeClass('show');
    });

    // Back to Top Button
    const backToTop = $('<button class="back-to-top" title="Back to Top"><i class="fas fa-chevron-up"></i></button>');
    $('body').append(backToTop);
    
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            backToTop.addClass('show');
        } else {
            backToTop.removeClass('show');
        }
    });
    
    backToTop.on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'easeInOutQuart');
    });

    // Preloader (if you want to add one)
    $(window).on('load', function() {
        $('.preloader').fadeOut(500);
    });

    // Add CSS for additional elements
    const additionalCSS = `
        <style>
            .navbar-scrolled {
                background-color: rgba(0, 0, 0, 0.95) !important;
                box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
            }
            
            .nav-link.active {
                color: var(--primary-color) !important;
            }
            
            .nav-link.active::after {
                width: 100% !important;
            }
            
            .theme-transition {
                transition: all 0.3s ease !important;
            }
            
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: 10px;
                padding: 1rem;
                box-shadow: var(--shadow-medium);
                z-index: 9999;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 300px;
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .notification-close {
                position: absolute;
                top: 0.5rem;
                right: 0.5rem;
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: 0.25rem;
            }
            
            .notification-success {
                border-left: 4px solid var(--success-color);
            }
            
            .notification-info {
                border-left: 4px solid var(--info-color);
            }
            
            .back-to-top {
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: var(--gradient-primary);
                border: none;
                border-radius: 50%;
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: var(--shadow-medium);
            }
            
            .back-to-top.show {
                opacity: 1;
                visibility: visible;
            }
            
            .back-to-top:hover {
                transform: translateY(-3px);
                box-shadow: var(--shadow-heavy);
            }
            
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg-primary);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
            }
            
            .spinner {
                width: 40px;
                height: 40px;
                border: 4px solid var(--border-color);
                border-top: 4px solid var(--primary-color);
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            .lazy {
                opacity: 0;
                transition: opacity 0.3s;
            }
            
            .lazy.loaded {
                opacity: 1;
            }
        </style>
    `;
    
    $('head').append(additionalCSS);

    // Add preloader to body
    const preloader = $(`
        <div class="preloader">
            <div class="spinner"></div>
        </div>
    `);
    $('body').prepend(preloader);

    // Initialize tooltips (if using Bootstrap tooltips)
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // Add some jQuery easing functions
    $.easing.easeInOutQuart = function (x, t, b, c, d) {
        if ((t/=d/2) < 1) return c/2*t*t*t*t + b;
        return -c/2 * ((t-=2)*t*t*t - 2) + b;
    };

    // Console welcome message
    console.log('%cWelcome to Fahim Foysal\'s Portfolio!', 'color: #007bff; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with ❤️ using ASP.NET Core, Bootstrap, and jQuery', 'color: #6c757d; font-size: 14px;');

    // --- Project Modal Logic ---
    const projectData = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform built with ASP.NET Core and modern frontend technologies. Includes product catalog, cart, checkout, admin dashboard, and user authentication.',
            tech: ['ASP.NET Core', 'C#', 'Entity Framework', 'SQL Server'],
            live: 'https://your-ecommerce-demo-link.com',
            code: 'https://github.com/yourusername/ecommerce-platform',
            image: 'https://via.placeholder.com/600x350/7F00FF/E100FF?text=E-Commerce+App'
        },
        {
            id: 2,
            title: 'Task Management System',
            description: 'A collaborative task management application with real-time updates, team collaboration, Kanban board, and notifications. Built with SignalR for live updates.',
            tech: ['ASP.NET Core', 'JavaScript', 'SignalR', 'Bootstrap'],
            live: 'https://your-taskmanager-demo-link.com',
            code: 'https://github.com/yourusername/task-manager',
            image: 'https://via.placeholder.com/600x350/00F2FE/7F00FF?text=Task+Manager'
        },
        {
            id: 3,
            title: 'Personal Portfolio',
            description: 'A modern, responsive portfolio website showcasing my skills, experience, and projects. Features smooth animations, dark mode, and a unique design.',
            tech: ['ASP.NET Core', 'JavaScript', 'Bootstrap', 'jQuery'],
            live: 'https://your-portfolio-demo-link.com',
            code: 'https://github.com/yourusername/portfolio',
            image: 'https://via.placeholder.com/600x350/F7971E/FF5858?text=Portfolio+Website'
        }
    ];

    $('.project-card-modern').on('click', function() {
        const projectId = $(this).data('project');
        const project = projectData.find(p => p.id === projectId);
        if (!project) return;

        // Set modal content
        $('#projectModalLabel').text(project.title);
        $('#projectModalBody').html(`
            <img src="${project.image}" alt="${project.title}" class="img-fluid rounded mb-3" style="max-height:220px;object-fit:cover;">
            <p>${project.description}</p>
            <div class="mb-2">
                ${project.tech.map(t => `<span class="badge bg-light text-dark fw-bold me-2 mb-1">${t}</span>`).join(' ')}
            </div>
        `);
        $('#projectLiveLink').attr('href', project.live);
        $('#projectCodeLink').attr('href', project.code);

        // Show modal (Bootstrap 5)
        const modal = new bootstrap.Modal(document.getElementById('projectModal'));
        modal.show();
    });
});
