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

    // Service card hover animations
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Schedule table interactions
    const scheduleCells = document.querySelectorAll('.schedule-table td:not(.time-slot)');
    scheduleCells.forEach(cell => {
        if (cell.textContent.trim() !== '-' && cell.textContent.trim() !== '') {
            cell.addEventListener('click', function() {
                // Remove active class from all cells
                scheduleCells.forEach(c => c.classList.remove('active-class'));
                
                // Add active class to clicked cell
                this.classList.add('active-class');
                
                // Show class info (simulate)
                showClassInfo(this.textContent.trim(), this);
            });
        }
    });

    function showClassInfo(className, element) {
        // Create temporary tooltip
        const existingTooltip = document.querySelector('.class-tooltip');
        if (existingTooltip) {
            existingTooltip.remove();
        }

        const tooltip = document.createElement('div');
        tooltip.className = 'class-tooltip';
        tooltip.innerHTML = `
            <h4>${className}</h4>
            <p>Duración: 60 minutos</p>
            <p>Instructor: Disponible</p>
            <p>Capacidad: 20 personas</p>
            <button onclick="this.parentElement.remove()">Cerrar</button>
        `;

        // Position tooltip
        const rect = element.getBoundingClientRect();
        tooltip.style.position = 'fixed';
        tooltip.style.top = rect.bottom + 10 + 'px';
        tooltip.style.left = rect.left + 'px';
        tooltip.style.background = 'white';
        tooltip.style.border = '2px solid var(--primary-color)';
        tooltip.style.borderRadius = '8px';
        tooltip.style.padding = '15px';
        tooltip.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
        tooltip.style.zIndex = '1000';
        tooltip.style.minWidth = '200px';

        document.body.appendChild(tooltip);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (tooltip.parentElement) {
                tooltip.remove();
            }
        }, 5000);
    }

    // Video play tracking
    const video = document.querySelector('video');
    if (video) {
        video.addEventListener('play', function() {
            console.log('Video started playing');
            // You could track this event
        });

        video.addEventListener('ended', function() {
            console.log('Video finished playing');
            // Show related content or call-to-action
            showVideoEndMessage();
        });
    }

    function showVideoEndMessage() {
        const message = document.createElement('div');
        message.className = 'video-end-message';
        message.innerHTML = `
            <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                        text-align: center; z-index: 1000; max-width: 400px;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">¿Te gustó lo que viste?</h3>
                <p style="margin-bottom: 2rem; color: #666;">Visítanos y descubre todo lo que FitZone tiene para ofrecerte</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <a href="planes.html" style="background: var(--primary-color); color: white; padding: 10px 20px; 
                              text-decoration: none; border-radius: 6px;">Ver Planes</a>
                    <button onclick="this.closest('.video-end-message').remove()" 
                            style="background: #f0f0f0; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer;">Cerrar</button>
                </div>
            </div>
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                        background: rgba(0,0,0,0.5); z-index: 999;" 
                 onclick="this.parentElement.remove()"></div>
        `;
        document.body.appendChild(message);
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('service-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                if (entry.target.classList.contains('additional-item')) {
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
    document.querySelectorAll('.service-card, .additional-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Schedule table scroll indicator
    const scheduleContainer = document.querySelector('.schedule-container');
    if (scheduleContainer) {
        // Add scroll indicator if table is scrollable
        const table = scheduleContainer.querySelector('table');
        if (table.scrollWidth > scheduleContainer.clientWidth) {
            const scrollIndicator = document.createElement('div');
            scrollIndicator.className = 'scroll-indicator';
            scrollIndicator.innerHTML = '← Desliza para ver más →';
            scrollIndicator.style.cssText = `
                text-align: center;
                color: var(--text-light);
                font-style: italic;
                margin-top: 10px;
                font-size: 0.9rem;
            `;
            scheduleContainer.appendChild(scrollIndicator);

            // Hide indicator after first scroll
            scheduleContainer.addEventListener('scroll', function() {
                scrollIndicator.style.display = 'none';
            }, { once: true });
        }
    }

    // Service filtering (interactive feature)
    const serviceFilter = document.createElement('div');
    serviceFilter.className = 'service-filter';
    serviceFilter.innerHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <button class="filter-btn active" data-filter="all">Todos</button>
            <button class="filter-btn" data-filter="included">Incluidos</button>
            <button class="filter-btn" data-filter="premium">Premium</button>
        </div>
    `;

    // Add filter buttons styles
    const style = document.createElement('style');
    style.textContent = `
        .filter-btn {
            background: transparent;
            border: 2px solid var(--primary-color);
            color: var(--primary-color);
            padding: 8px 20px;
            margin: 0 5px;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .filter-btn.active,
        .filter-btn:hover {
            background: var(--primary-color);
            color: white;
        }
        .active-class {
            box-shadow: 0 0 10px var(--primary-color) !important;
            transform: scale(1.05) !important;
        }
    `;
    document.head.appendChild(style);

    // Insert filter before services grid
    const servicesSection = document.querySelector('.main-services .container');
    const servicesGrid = document.querySelector('.services-grid');
    servicesSection.insertBefore(serviceFilter, servicesGrid);

    // Filter functionality
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter services
            const filter = this.dataset.filter;
            const cards = document.querySelectorAll('.service-card');
            
            cards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                } else if (filter === 'included') {
                    const price = card.querySelector('.service-price').textContent;
                    card.style.display = price.includes('Incluido') ? 'block' : 'none';
                } else if (filter === 'premium') {
                    const price = card.querySelector('.service-price').textContent;
                    card.style.display = price.includes('S/.') ? 'block' : 'none';
                }
            });
        });
    });

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
});