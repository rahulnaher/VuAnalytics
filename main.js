// VuAnalytics Website - Main JavaScript (Dramatic Human-AI Theme)
// Author: VuAnalytics Team
// Description: Interactive functionality with dramatic human-AI collaboration theme

class VuAnalyticsApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initAnimations();
        this.setupScrollEffects();
        this.initCharts();
        this.setupFormValidation();
        this.loadDynamicContent();
        this.initParticleSystem();
        this.initHumanAITheme();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                this.animateMobileMenu();
            });
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    this.smoothScrollTo(target);
                }
            });
        });

        // Contact form submission
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleContactForm.bind(this));
        }

        // Newsletter form
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', this.handleNewsletterForm.bind(this));
        }

        // Service card hover effects
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', this.handleServiceCardHover.bind(this));
            card.addEventListener('mouseleave', this.handleServiceCardLeave.bind(this));
        });

        // Case study filters
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', this.handleFilterClick.bind(this));
        });

        // Human-AI collaboration effects
        document.querySelectorAll('.human-ai-element').forEach(element => {
            element.addEventListener('mouseenter', this.handleHumanAIHover.bind(this));
        });
    }

    initAnimations() {
        // Animate elements on scroll with dramatic effects
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // Hero text animation with dramatic effect
        this.animateHeroText();
        
        // Counter animations with stagger
        this.animateCounters();
    }

    animateHeroText() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroCta = document.querySelector('.hero-cta');
        
        if (heroTitle) {
            // Split text into characters for dramatic animation
            const text = heroTitle.textContent;
            heroTitle.innerHTML = text.split('').map(char => 
                `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`
            ).join('');

            // Dramatic character reveal animation
            anime({
                targets: '.hero-title .char',
                translateY: [150, 0],
                opacity: [0, 1],
                rotateZ: [10, 0],
                duration: 1200,
                delay: anime.stagger(80, {start: 500}),
                easing: 'easeOutExpo'
            });
        }

        if (heroSubtitle) {
            anime({
                targets: heroSubtitle,
                translateY: [80, 0],
                opacity: [0, 1],
                duration: 1500,
                delay: 1000,
                easing: 'easeOutExpo'
            });
        }

        if (heroCta) {
            anime({
                targets: heroCta,
                translateY: [60, 0],
                opacity: [0, 1],
                scale: [0.8, 1],
                duration: 1000,
                delay: 1800,
                easing: 'easeOutExpo'
            });
        }
    }

    animateElement(element) {
        const animationType = element.dataset.animation || 'default';
        
        switch(animationType) {
            case 'slideUp':
                anime({
                    targets: element,
                    translateY: [100, 0],
                    opacity: [0, 1],
                    duration: 1000,
                    easing: 'easeOutExpo'
                });
                break;
            case 'slideLeft':
                anime({
                    targets: element,
                    translateX: [100, 0],
                    opacity: [0, 1],
                    duration: 1000,
                    easing: 'easeOutExpo'
                });
                break;
            case 'scale':
                anime({
                    targets: element,
                    scale: [0.8, 1],
                    opacity: [0, 1],
                    duration: 1000,
                    easing: 'easeOutExpo'
                });
                break;
            default:
                anime({
                    targets: element,
                    translateY: [50, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutExpo'
                });
        }
        
        element.classList.add('animate-in');
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = parseInt(entry.target.dataset.target);
                        const suffix = entry.target.dataset.suffix || '';
                        
                        // Dramatic counter animation with pulsing effect
                        anime({
                            targets: entry.target,
                            innerHTML: [0, target],
                            duration: 2500,
                            round: 1,
                            easing: 'easeOutExpo',
                            update: function(anim) {
                                entry.target.innerHTML = Math.round(anim.animatables[0].target.innerHTML) + suffix;
                            },
                            complete: function() {
                                // Add pulsing effect when complete
                                anime({
                                    targets: entry.target,
                                    scale: [1, 1.1, 1],
                                    duration: 600,
                                    easing: 'easeInOutQuad'
                                });
                            }
                        });
                        
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }

    smoothScrollTo(target) {
        const targetPosition = target.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;

        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            window.scrollTo(0, startPosition + distance * percentage);
            
            if (progress < duration) {
                window.requestAnimationFrame(step);
            }
        }

        window.requestAnimationFrame(step);
    }

    setupScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            // Parallax effect for hero background
            const heroBg = document.querySelector('.hero-bg');
            if (heroBg) {
                heroBg.style.transform = `translateY(${rate}px) scale(${1 + scrolled * 0.0002})`;
            }
            
            // Header background opacity with blur effect
            const header = document.querySelector('header');
            if (header) {
                const opacity = Math.min(scrolled / 80, 0.95);
                header.style.backgroundColor = `rgba(15, 23, 42, ${opacity})`;
                header.style.backdropFilter = `blur(${Math.min(scrolled * 0.1, 20)}px)`;
            }
            
            ticking = false;
        };
        
        const requestScrollUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestScrollUpdate);
    }

    initParticleSystem() {
        // Create particle system for dramatic background effect
        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.6';
        
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        function createParticles() {
            particles = [];
            const particleCount = Math.min(50, Math.floor(canvas.width * canvas.height / 15000));
            
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }
        
        function updateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(20, 184, 166, ${particle.opacity})`;
                ctx.fill();
            });
            
            requestAnimationFrame(updateParticles);
        }
        
        resizeCanvas();
        createParticles();
        updateParticles();
        
        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });
    }

    initHumanAITheme() {
        // Add subtle human-AI collaboration indicators
        this.createNeuralNetworkEffect();
        this.addHumanSuperiorityIndicators();
    }

    createNeuralNetworkEffect() {
        const neuralContainer = document.querySelector('.neural-network-container');
        if (!neuralContainer) return;
        
        const canvas = document.createElement('canvas');
        canvas.className = 'neural-canvas';
        neuralContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = neuralContainer.offsetWidth;
        canvas.height = neuralContainer.offsetHeight;
        
        const nodes = [];
        const connections = [];
        
        // Create nodes
        for (let i = 0; i < 20; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 3 + 2
            });
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw nodes
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                
                if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(20, 184, 166, 0.6)';
                ctx.fill();
            });
            
            // Draw connections
            nodes.forEach((node, i) => {
                nodes.slice(i + 1).forEach(otherNode => {
                    const distance = Math.sqrt(
                        Math.pow(node.x - otherNode.x, 2) + 
                        Math.pow(node.y - otherNode.y, 2)
                    );
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(otherNode.x, otherNode.y);
                        ctx.strokeStyle = `rgba(20, 184, 166, ${0.3 * (1 - distance / 100)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                });
            });
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    addHumanSuperiorityIndicators() {
        // Add subtle visual cues that emphasize human leadership
        const indicators = document.querySelectorAll('.human-indicator');
        
        indicators.forEach(indicator => {
            indicator.addEventListener('mouseenter', () => {
                anime({
                    targets: indicator,
                    scale: [1, 1.05],
                    boxShadow: '0 0 30px rgba(20, 184, 166, 0.4)',
                    duration: 300,
                    easing: 'easeOutExpo'
                });
            });
            
            indicator.addEventListener('mouseleave', () => {
                anime({
                    targets: indicator,
                    scale: [1.05, 1],
                    boxShadow: '0 0 0px rgba(20, 184, 166, 0)',
                    duration: 300,
                    easing: 'easeOutExpo'
                });
            });
        });
    }

    initCharts() {
        // Initialize ECharts for data visualizations with dramatic styling
        const chartContainers = document.querySelectorAll('.chart-container');
        
        chartContainers.forEach(container => {
            const chartId = container.dataset.chartId;
            const chartData = JSON.parse(container.dataset.chartData || '{}');
            
            this.createChart(container, chartData);
        });
    }

    createChart(container, data) {
        const chart = echarts.init(container);
        
        const option = {
            backgroundColor: 'transparent',
            textStyle: {
                color: '#F9FAFB',
                fontFamily: 'Inter'
            },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                borderColor: '#14B8A6',
                borderWidth: 1,
                textStyle: {
                    color: '#F9FAFB'
                },
                padding: [12, 16],
                borderRadius: 8
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.labels || [],
                axisLine: {
                    lineStyle: {
                        color: '#374151'
                    }
                },
                axisLabel: {
                    color: '#9CA3AF',
                    fontSize: 12
                }
            },
            yAxis: {
                type: 'value',
                axisLine: {
                    lineStyle: {
                        color: '#374151'
                    }
                },
                axisLabel: {
                    color: '#9CA3AF',
                    fontSize: 12
                },
                splitLine: {
                    lineStyle: {
                        color: '#374151',
                        type: 'dashed'
                    }
                }
            },
            series: data.series || []
        };
        
        chart.setOption(option);
        
        // Resize chart on window resize
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }

    setupFormValidation() {
        // Enhanced form validation rules
        this.validationRules = {
            name: {
                required: true,
                minLength: 2,
                message: 'Please enter your full name'
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid business email'
            },
            company: {
                required: true,
                minLength: 2,
                message: 'Please enter your company name'
            },
            message: {
                required: true,
                minLength: 20,
                message: 'Please describe your project in more detail (minimum 20 characters)'
            }
        };
    }

    validateField(fieldName, value) {
        const rule = this.validationRules[fieldName];
        if (!rule) return { valid: true };
        
        if (rule.required && !value.trim()) {
            return { valid: false, message: rule.message };
        }
        
        if (rule.minLength && value.length < rule.minLength) {
            return { valid: false, message: rule.message };
        }
        
        if (rule.pattern && !rule.pattern.test(value)) {
            return { valid: false, message: rule.message };
        }
        
        return { valid: true };
    }

    handleContactForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        let isValid = true;
        const errors = {};
        
        // Validate each field with dramatic error display
        Object.keys(data).forEach(fieldName => {
            const validation = this.validateField(fieldName, data[fieldName]);
            if (!validation.valid) {
                isValid = false;
                errors[fieldName] = validation.message;
            }
        });
        
        // Display errors or submit form
        if (!isValid) {
            this.displayFormErrors(errors);
        } else {
            this.submitContactForm(data);
        }
    }

    handleNewsletterForm(e) {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        const validation = this.validateField('email', email);
        
        if (!validation.valid) {
            this.showNotification(validation.message, 'error');
        } else {
            this.submitNewsletterForm(email);
        }
    }

    displayFormErrors(errors) {
        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
            error.classList.add('hidden');
        });
        
        // Display new errors with dramatic animation
        Object.keys(errors).forEach(fieldName => {
            const errorElement = document.querySelector(`#${fieldName}-error`);
            if (errorElement) {
                errorElement.textContent = errors[fieldName];
                errorElement.classList.remove('hidden');
                
                // Shake animation for error
                anime({
                    targets: errorElement,
                    translateX: [-10, 10, -10, 10, 0],
                    duration: 500,
                    easing: 'easeInOutQuad'
                });
            }
            
            // Highlight field with error
            const field = document.querySelector(`[name="${fieldName}"]`);
            if (field) {
                field.style.borderColor = '#EF4444';
                setTimeout(() => {
                    field.style.borderColor = '';
                }, 3000);
            }
        });
    }

    submitContactForm(data) {
        // Show dramatic loading state
        const submitBtn = document.querySelector('#contact-form button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitBtn.disabled = true;
        
        // Add pulsing effect
        anime({
            targets: submitBtn,
            scale: [1, 1.05, 1],
            duration: 1000,
            loop: true,
            easing: 'easeInOutQuad'
        });
        
        // Simulate API call
        setTimeout(() => {
            this.showNotification('Thank you! Our AI experts will analyze your requirements and get back to you within 24 hours.', 'success');
            document.getElementById('contact-form').reset();
            
            // Reset button with success animation
            submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Message Sent!';
            submitBtn.style.backgroundColor = '#10B981';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = '';
            }, 3000);
        }, 2500);
    }

    submitNewsletterForm(email) {
        // Show dramatic loading state
        const submitBtn = document.querySelector('#newsletter-form button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            this.showNotification('Successfully subscribed to VuInsights! Get ready for cutting-edge AI & analytics knowledge.', 'success');
            document.getElementById('newsletter-form').reset();
            
            // Reset button with success animation
            submitBtn.innerHTML = '<i class="fas fa-check"></i>';
            submitBtn.style.backgroundColor = '#10B981';
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = '';
            }, 2000);
        }, 1500);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-6 right-6 p-6 rounded-xl shadow-2xl z-50 max-w-md ${
            type === 'success' ? 'bg-gradient-to-r from-green-600 to-green-700' : 
            type === 'error' ? 'bg-gradient-to-r from-red-600 to-red-700' : 'bg-gradient-to-r from-blue-600 to-blue-700'
        } text-white border border-white/20 backdrop-blur-sm`;
        
        notification.innerHTML = `
            <div class="flex items-start">
                <div class="flex-shrink-0">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} text-xl"></i>
                </div>
                <div class="ml-3">
                    <p class="text-sm font-medium">${message}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Dramatic animate in
        anime({
            targets: notification,
            translateX: [400, 0],
            opacity: [0, 1],
            scale: [0.8, 1],
            duration: 500,
            easing: 'easeOutExpo'
        });
        
        // Remove after 6 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 400],
                opacity: [1, 0],
                scale: [1, 0.8],
                duration: 400,
                easing: 'easeInExpo',
                complete: () => {
                    notification.remove();
                }
            });
        }, 6000);
    }

    handleServiceCardHover(e) {
        const card = e.currentTarget;
        
        anime({
            targets: card,
            scale: 1.08,
            rotateY: 8,
            rotateX: 5,
            duration: 400,
            easing: 'easeOutExpo'
        });
        
        // Dramatic glow effect
        card.style.boxShadow = '0 25px 50px rgba(20, 184, 166, 0.4)';
        card.style.transformStyle = 'preserve-3d';
    }

    handleServiceCardLeave(e) {
        const card = e.currentTarget;
        
        anime({
            targets: card,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            duration: 400,
            easing: 'easeOutExpo'
        });
        
        card.style.boxShadow = '';
    }

    handleHumanAIHover(e) {
        const element = e.currentTarget;
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'absolute inset-0 rounded-full bg-teal-400/20 scale-0';
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        anime({
            targets: ripple,
            scale: [0, 4],
            opacity: [0.5, 0],
            duration: 600,
            easing: 'easeOutExpo',
            complete: () => ripple.remove()
        });
    }

    animateMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (!menu) return;
        
        const menuItems = menu.querySelectorAll('a');
        
        anime({
            targets: menuItems,
            translateX: [-50, 0],
            opacity: [0, 1],
            duration: 300,
            delay: anime.stagger(50),
            easing: 'easeOutExpo'
        });
    }

    handleFilterClick(e) {
        const button = e.target;
        const filter = button.dataset.filter;
        
        // Update active button with dramatic effect
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('bg-teal-600', 'text-white', 'ring-4', 'ring-teal-400/30');
            btn.classList.add('bg-gray-700', 'text-gray-300');
        });
        
        button.classList.remove('bg-gray-700', 'text-gray-300');
        button.classList.add('bg-teal-600', 'text-white', 'ring-4', 'ring-teal-400/30');
        
        // Filter items with dramatic animation
        this.filterItems(filter);
    }

    filterItems(filter) {
        const items = document.querySelectorAll('.filterable-item');
        
        items.forEach(item => {
            const categories = item.dataset.categories.split(',');
            const shouldShow = filter === 'all' || categories.includes(filter);
            
            if (shouldShow) {
                item.style.display = 'block';
                anime({
                    targets: item,
                    opacity: [0, 1],
                    translateY: [40, 0],
                    scale: [0.9, 1],
                    duration: 500,
                    easing: 'easeOutExpo'
                });
            } else {
                anime({
                    targets: item,
                    opacity: [1, 0],
                    translateY: [0, -40],
                    scale: [1, 0.9],
                    duration: 300,
                    easing: 'easeInExpo',
                    complete: () => {
                        item.style.display = 'none';
                    }
                });
            }
        });
    }

    loadDynamicContent() {
        // Load services data with dramatic entrance
        this.loadServices();
        
        // Load case studies with stagger animation
        this.loadCaseStudies();
        
        // Load insights with fade-in effect
        this.loadInsights();
    }

    async loadServices() {
        try {
            const response = await fetch('./data/services.json');
            const services = await response.json();
            
            const container = document.getElementById('services-grid');
            if (container) {
                container.innerHTML = services.map((service, index) => `
                    <div class="service-card bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-all duration-500 cursor-pointer animate-on-scroll human-indicator" data-animation="scale" style="animation-delay: ${index * 100}ms">
                        <div class="text-5xl mb-6 transform hover:scale-110 transition-transform duration-300">${service.icon}</div>
                        <h3 class="text-2xl font-bold text-white mb-4 font-display">${service.title}</h3>
                        <p class="text-gray-300 mb-6 leading-relaxed">${service.description}</p>
                        <div class="space-y-3">
                            <h4 class="text-teal-400 font-semibold text-sm uppercase tracking-wide">Key Features:</h4>
                            <ul class="text-sm text-gray-400 space-y-2">
                                ${service.features.map(feature => `<li class="flex items-center"><i class="fas fa-check-circle text-teal-500 mr-2 text-xs"></i>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="mt-6 pt-6 border-t border-gray-700">
                            <button class="text-teal-400 hover:text-white transition-colors font-semibold group">
                                Learn More <i class="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                            </button>
                        </div>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading services:', error);
        }
    }

    async loadCaseStudies() {
        try {
            const response = await fetch('./data/case-studies.json');
            const caseStudies = await response.json();
            
            const container = document.getElementById('case-studies-grid');
            if (container) {
                container.innerHTML = caseStudies.map((study, index) => `
                    <div class="filterable-item bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-500 animate-on-scroll human-indicator" data-categories="${study.industry.toLowerCase().replace(/\s+/g, '-')}" data-animation="slideUp" style="animation-delay: ${index * 150}ms">
                        <div class="p-8">
                            <div class="flex items-center justify-between mb-4">
                                <span class="text-xs bg-gradient-to-r from-teal-600 to-blue-600 text-white px-3 py-1 rounded-full font-semibold">${study.industry}</span>
                                <span class="text-xs text-gray-400 flex items-center"><i class="fas fa-clock mr-1"></i>${study.timeline}</span>
                            </div>
                            <h3 class="text-xl font-bold text-white mb-4 font-display leading-tight">${study.title}</h3>
                            <p class="text-gray-300 mb-6 text-sm leading-relaxed">${study.challenge}</p>
                            <div class="grid grid-cols-2 gap-4 mb-6">
                                ${study.results.slice(0, 2).map(result => {
                                    const match = result.match(/(\d+%)/);
                                    const percentage = match ? match[1] : '';
                                    const text = result.replace(/\d+%/, '').trim();
                                    return `
                                        <div class="text-center p-4 bg-gray-700/50 rounded-lg">
                                            <div class="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent mb-1">${percentage}</div>
                                            <div class="text-xs text-gray-400">${text}</div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                            <div class="flex items-center justify-between mb-6">
                                <span class="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">${study.roi} ROI</span>
                                <div class="flex flex-wrap gap-2">
                                    ${study.technologies.slice(0, 2).map(tech => `<span class="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">${tech}</span>`).join('')}
                                </div>
                            </div>
                            <button class="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                                Read Full Success Story
                            </button>
                        </div>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading case studies:', error);
        }
    }

    async loadInsights() {
        try {
            const response = await fetch('./data/insights.json');
            const insights = await response.json();
            
            const container = document.getElementById('insights-grid');
            if (container) {
                container.innerHTML = insights.map((insight, index) => `
                    <article class="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-500 animate-on-scroll human-indicator" data-animation="slideLeft" style="animation-delay: ${index * 100}ms">
                        <div class="p-8">
                            <div class="flex items-center justify-between mb-4">
                                <span class="text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full font-semibold">${insight.category}</span>
                                <span class="text-xs text-gray-400 flex items-center"><i class="fas fa-clock mr-1"></i>${insight.readTime}</span>
                            </div>
                            <h3 class="text-xl font-bold text-white mb-4 font-display leading-tight">${insight.title}</h3>
                            <p class="text-gray-300 mb-6 text-sm leading-relaxed">${insight.excerpt}</p>
                            <div class="flex items-center justify-between mb-6">
                                <div class="flex items-center">
                                    <div class="w-8 h-8 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center mr-3">
                                        <i class="fas fa-user text-white text-sm"></i>
                                    </div>
                                    <div>
                                        <div class="text-sm text-gray-300 font-medium">${insight.author}</div>
                                        <div class="text-xs text-gray-500">${insight.date}</div>
                                    </div>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    ${insight.tags.slice(0, 2).map(tag => `<span class="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">${tag}</span>`).join('')}
                                </div>
                            </div>
                            <button class="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                                Read Expert Insights
                            </button>
                        </div>
                    </article>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading insights:', error);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VuAnalyticsApp();
});

// Utility functions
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
    }
}