// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });

    // Contact Form Validation and Submission
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.submit-btn');

    // Form validation rules
    const validationRules = {
        firstName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: 'El nombre debe contener solo letras y tener al menos 2 caracteres'
        },
        lastName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: 'Los apellidos deben contener solo letras y tener al menos 2 caracteres'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Por favor ingresa un email válido'
        },
        phone: {
            required: false,
            pattern: /^[0-9+\s-()]+$/,
            message: 'Por favor ingresa un teléfono válido'
        },
        interest: {
            required: true,
            message: 'Por favor selecciona qué te interesa'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'El mensaje debe tener al menos 10 caracteres'
        }
    };

    // Validation functions
    function validateField(fieldName, value) {
        const rules = validationRules[fieldName];
        if (!rules) return { isValid: true };

        // Required validation
        if (rules.required && (!value || value.trim() === '')) {
            return { isValid: false, message: 'Este campo es obligatorio' };
        }

        // Skip other validations if field is empty and not required
        if (!rules.required && (!value || value.trim() === '')) {
            return { isValid: true };
        }

        // Min length validation
        if (rules.minLength && value.length < rules.minLength) {
            return { isValid: false, message: rules.message };
        }

        // Pattern validation
        if (rules.pattern && !rules.pattern.test(value)) {
            return { isValid: false, message: rules.message };
        }

        return { isValid: true };
    }

    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        const formGroup = field.closest('.form-group');
        const errorElement = document.getElementById(fieldName + 'Error');

        formGroup.classList.add('error');
        formGroup.classList.remove('success');
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }

    function showFieldSuccess(fieldName) {
        const field = document.getElementById(fieldName);
        const formGroup = field.closest('.form-group');
        const errorElement = document.getElementById(fieldName + 'Error');

        formGroup.classList.add('success');
        formGroup.classList.remove('error');
        
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }

    // Real-time validation
    Object.keys(validationRules).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.addEventListener('blur', function() {
                const validation = validateField(fieldName, this.value);
                if (validation.isValid) {
                    showFieldSuccess(fieldName);
                } else {
                    showFieldError(fieldName, validation.message);
                }
            });

            // Remove error state on input
            field.addEventListener('input', function() {
                const formGroup = this.closest('.form-group');
                if (formGroup.classList.contains('error')) {
                    formGroup.classList.remove('error');
                    const errorElement = document.getElementById(fieldName + 'Error');
                    if (errorElement) {
                        errorElement.classList.remove('show');
                    }
                }
            });
        }
    });

    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        let isFormValid = true;
        const formData = new FormData(this);
        
        Object.keys(validationRules).forEach(fieldName => {
            const value = formData.get(fieldName);
            const validation = validateField(fieldName, value);
            
            if (validation.isValid) {
                showFieldSuccess(fieldName);
            } else {
                showFieldError(fieldName, validation.message);
                isFormValid = false;
            }
        });

        // Check privacy policy acceptance
        const privacyCheckbox = document.querySelector('input[name="privacy"]');
        if (!privacyCheckbox.checked) {
            alert('Debes aceptar la Política de Privacidad para continuar.');
            isFormValid = false;
        }

        if (isFormValid) {
            submitForm(formData);
        }
    });

    function submitForm(formData) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Process form data
            const data = {};
            for (let [key, value] of formData.entries()) {
                if (key.endsWith('[]')) {
                    // Handle checkbox arrays
                    const arrayKey = key.slice(0, -2);
                    if (!data[arrayKey]) data[arrayKey] = [];
                    data[arrayKey].push(value);
                } else {
                    data[key] = value;
                }
            }

            console.log('Form submitted:', data);

            // Show success modal
            showSuccessModal();

            // Reset form
            contactForm.reset();
            
            // Remove all validation states
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error', 'success');
            });
            
            document.querySelectorAll('.error-message').forEach(error => {
                error.classList.remove('show');
            });

            // Remove loading state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

        }, 2000); // Simulate 2 second API call
    }

    // Success modal functions
    window.showSuccessModal = function() {
        document.getElementById('successModal').style.display = 'flex';
    }

    window.closeSuccessModal = function() {
        document.getElementById('successModal').style.display = 'none';
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const answer = faqItem.querySelector('.faq-answer');
            const icon = this.querySelector('i');

            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.querySelector('.faq-question').classList.remove('active');
                    item.querySelector('.faq-answer').classList.remove('active');
                    item.querySelector('.faq-question i').style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current FAQ
            this.classList.toggle('active');
            answer.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                icon.style.transform = 'rotate(45deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('contact-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                if (entry.target.classList.contains('audio-item')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initially hide elements for animation
    document.querySelectorAll('.contact-card, .audio-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 3) {
                if (value.length <= 6) {
                    value = value.replace(/(\d{3})(\d+)/, '$1 $2');
                } else {
                    value = value.replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3');
                }
            }
            
            e.target.value = value;
        });
    }

    // Auto-resize textarea
    const textarea = document.getElementById('message');
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }

    // Contact card hover effects with sound
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Create subtle hover sound
            playHoverSound();
        });
    });

    // Quick contact buttons tracking
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const type = this.classList.contains('whatsapp') ? 'WhatsApp' : 'Phone';
            console.log(`Contact attempted via: ${type}`);
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Map interaction
    const mapContainer = document.querySelector('.interactive-map');
    if (mapContainer) {
        const mapIframe = mapContainer.querySelector('iframe');
        
        mapContainer.addEventListener('click', function() {
            mapIframe.style.pointerEvents = 'auto';
        });

        // Disable map interaction when scrolling
        document.addEventListener('scroll', function() {
            mapIframe.style.pointerEvents = 'none';
        });
    }

    // Form field suggestions based on selection
    const interestSelect = document.getElementById('interest');
    const messageTextarea = document.getElementById('message');
    
    if (interestSelect && messageTextarea) {
        const suggestions = {
            'membership': 'Me gustaría conocer más sobre las opciones de membresía disponibles y sus beneficios...',
            'personal-training': 'Estoy interesado/a en sesiones de entrenamiento personal. Me gustaría saber sobre disponibilidad y precios...',
            'group-classes': 'Me interesan las clases grupales. ¿Podrían informarme sobre los horarios y tipos de clases disponibles?',
            'nutrition': 'Necesito asesoría nutricional para complementar mi rutina de ejercicios...',
            'corporate': 'Represento a una empresa y nos interesa un plan corporativo para nuestros empleados...'
        };

        interestSelect.addEventListener('change', function() {
            const suggestion = suggestions[this.value];
            if (suggestion && !messageTextarea.value.trim()) {
                messageTextarea.value = suggestion;
                messageTextarea.focus();
                // Trigger auto-resize
                messageTextarea.style.height = 'auto';
                messageTextarea.style.height = messageTextarea.scrollHeight + 'px';
            }
        });
    }

    // Audio player controls enhancement
    document.querySelectorAll('audio').forEach(audio => {
        audio.addEventListener('play', function() {
            // Pause other audio elements
            document.querySelectorAll('audio').forEach(otherAudio => {
                if (otherAudio !== this && !otherAudio.paused) {
                    otherAudio.pause();
                }
            });
        });

        // Add loading state
        audio.addEventListener('loadstart', function() {
            this.closest('.audio-item').classList.add('loading');
        });

        audio.addEventListener('canplay', function() {
            this.closest('.audio-item').classList.remove('loading');
        });
    });

    // Accessibility enhancements
    document.addEventListener('keydown', function(e) {
        // Close modals with Escape key
        if (e.key === 'Escape') {
            closeSuccessModal();
        }

        // Navigate FAQ with keyboard
        if (e.key === 'Enter' || e.key === ' ') {
            if (e.target.classList.contains('faq-question')) {
                e.preventDefault();
                e.target.click();
            }
        }
    });

    // Helper function for hover sound
    function playHoverSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (error) {
            // Silently handle audio context errors
        }
    }

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Performance optimization - lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Contact form analytics (simulation)
    function trackFormInteraction(action, field = null) {
        const eventData = {
            action: action,
            field: field,
            timestamp: new Date().toISOString(),
            page: 'contact'
        };
        console.log('Form Analytics:', eventData);
    }

    // Track form field focus
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('focus', function() {
            trackFormInteraction('field_focus', this.name);
        });
    });

    // Track form submission attempts
    contactForm.addEventListener('submit', function() {
        trackFormInteraction('form_submit_attempt');
    });
});