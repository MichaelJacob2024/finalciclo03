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

    // Plan Toggle (Monthly/Yearly)
    const yearlyToggle = document.getElementById('yearlyToggle');
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const yearlyPrices = document.querySelectorAll('.yearly-price');
    const monthlyPeriods = document.querySelectorAll('.monthly-period');
    const yearlyPeriods = document.querySelectorAll('.yearly-period');
    const yearlySavings = document.querySelectorAll('.yearly-savings');

    if (yearlyToggle) {
        yearlyToggle.addEventListener('change', function() {
            const isYearly = this.checked;
            
            if (isYearly) {
                // Show yearly prices
                monthlyPrices.forEach(price => price.style.display = 'none');
                yearlyPrices.forEach(price => price.style.display = 'inline');
                monthlyPeriods.forEach(period => period.style.display = 'none');
                yearlyPeriods.forEach(period => period.style.display = 'inline');
                yearlySavings.forEach(saving => saving.style.display = 'block');
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => price.style.display = 'inline');
                yearlyPrices.forEach(price => price.style.display = 'none');
                monthlyPeriods.forEach(period => period.style.display = 'inline');
                yearlyPeriods.forEach(period => period.style.display = 'none');
                yearlySavings.forEach(saving => saving.style.display = 'none');
            }

            // Add animation effect
            document.querySelectorAll('.plan-card').forEach((card, index) => {
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 100 + index * 50);
            });
        });
    }

    // Plan Selection
    const planButtons = document.querySelectorAll('.plan-btn');
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planCard = this.closest('.plan-card');
            const planName = planCard.querySelector('h3').textContent;
            const planPrice = planCard.querySelector('.amount:not([style*="display: none"])').textContent;
            
            // Add loading state
            this.style.background = '#ccc';
            this.textContent = 'Procesando...';
            this.disabled = true;

            // Simulate API call
            setTimeout(() => {
                showPlanSelection(planName, planPrice);
                this.style.background = '';
                this.textContent = 'Elegir Plan';
                this.disabled = false;
            }, 1500);
        });
    });

    function showPlanSelection(planName, planPrice) {
        const modal = document.createElement('div');
        modal.className = 'plan-selection-modal';
        modal.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                        background: rgba(0, 0, 0, 0.8); z-index: 2000; display: flex; 
                        align-items: center; justify-content: center;">
                <div style="background: white; border-radius: 12px; padding: 2rem; 
                           max-width: 500px; width: 90%; text-align: center;">
                    <h3 style="color: var(--primary-color); margin-bottom: 1rem;">¡Excelente Elección!</h3>
                    <p style="margin-bottom: 1rem;">Has seleccionado el <strong>${planName}</strong></p>
                    <p style="margin-bottom: 2rem;">Precio: <strong>S/. ${planPrice}</strong></p>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button onclick="this.closest('.plan-selection-modal').remove(); window.location.href='contacto.html';" 
                                style="background: var(--primary-color); color: white; padding: 12px 24px; 
                                       border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">
                            Contactar Ahora
                        </button>
                        <button onclick="this.closest('.plan-selection-modal').remove()" 
                                style="background: #f0f0f0; padding: 12px 24px; border: none; 
                                       border-radius: 8px; cursor: pointer;">
                            Seguir Viendo
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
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

    // Plan Calculator Functions
    window.showPlanCalculator = function() {
        document.getElementById('planCalculator').style.display = 'flex';
        updateCalculator();
    }

    window.hidePlanCalculator = function() {
        document.getElementById('planCalculator').style.display = 'none';
    }

    // Calculator functionality
    const calcPlan = document.getElementById('calcPlan');
    const calcMonths = document.getElementById('calcMonths');
    const monthsDisplay = document.getElementById('monthsDisplay');

    if (calcPlan && calcMonths) {
        calcPlan.addEventListener('change', updateCalculator);
        calcMonths.addEventListener('input', function() {
            monthsDisplay.textContent = this.value + ' meses';
            updateCalculator();
        });
    }

    function updateCalculator() {
        const monthlyPrice = parseInt(calcPlan?.value || 149);
        const months = parseInt(calcMonths?.value || 12);
        
        const monthlyTotal = monthlyPrice * months;
        const yearlyDiscount = 0.2; // 20% discount
        const yearlyTotal = monthlyTotal * (1 - yearlyDiscount);
        const savings = monthlyTotal - yearlyTotal;

        if (document.getElementById('monthlyTotal')) {
            document.getElementById('monthlyTotal').textContent = `S/. ${monthlyTotal.toLocaleString()}`;
            document.getElementById('yearlyTotal').textContent = `S/. ${Math.round(yearlyTotal).toLocaleString()}`;
            document.getElementById('savings').textContent = `S/. ${Math.round(savings).toLocaleString()}`;
        }
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('plan-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                if (entry.target.classList.contains('offer-card')) {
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
    document.querySelectorAll('.plan-card, .offer-card').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Plan comparison highlighting
    const comparisonTable = document.querySelector('.comparison-table');
    if (comparisonTable) {
        const rows = comparisonTable.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(255, 107, 53, 0.1)';
                this.style.transform = 'scale(1.02)';
            });
            
            row.addEventListener('mouseleave', function() {
                this.style.background = '';
                this.style.transform = 'scale(1)';
            });
        });
    }

    // Dynamic pricing based on current date
    function applySeasonalDiscount() {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        
        // January discount (New Year)
        if (currentMonth === 0) {
            addSeasonalBanner('¡Oferta Año Nuevo! 15% adicional en planes anuales', 'success');
        }
        // Summer discount (December - March in Peru)
        else if (currentMonth === 11 || currentMonth === 0 || currentMonth === 1 || currentMonth === 2) {
            addSeasonalBanner('¡Prepárate para el Verano! 10% adicional en todos los planes', 'warning');
        }
    }

    function addSeasonalBanner(message, type) {
        const banner = document.createElement('div');
        banner.className = `seasonal-banner ${type}`;
        banner.innerHTML = `
            <div style="background: ${type === 'success' ? '#28a745' : '#ffc107'}; 
                        color: ${type === 'success' ? 'white' : '#333'}; 
                        padding: 1rem; text-align: center; font-weight: bold;
                        position: fixed; top: 80px; left: 0; width: 100%; z-index: 999;">
                ${message}
                <button onclick="this.parentElement.remove()" 
                        style="background: none; border: none; color: inherit; 
                               font-size: 1.2rem; float: right; cursor: pointer; padding: 0 10px;">×</button>
            </div>
        `;
        document.body.appendChild(banner);

        // Auto remove after 10 seconds
        setTimeout(() => {
            if (banner.parentElement) {
                banner.remove();
            }
        }, 10000);
    }

    // Apply seasonal discounts
    applySeasonalDiscount();

    // Plan recommendation based on user interaction
    function trackUserInteraction() {
        let interactions = {
            basicViews: 0,
            standardViews: 0,
            premiumViews: 0
        };

        document.querySelectorAll('.plan-card').forEach((card, index) => {
            card.addEventListener('mouseenter', function() {
                const planType = ['basic', 'standard', 'premium'][index];
                interactions[planType + 'Views']++;
                
                // Show recommendation after multiple interactions
                if (Object.values(interactions).reduce((a, b) => a + b, 0) > 5) {
                    showPlanRecommendation(interactions);
                }
            });
        });
    }

    function showPlanRecommendation(interactions) {
        const mostViewed = Object.keys(interactions).reduce((a, b) => 
            interactions[a] > interactions[b] ? a : b
        );

        const planNames = {
            basicViews: 'Plan Básico',
            standardViews: 'Plan Standard', 
            premiumViews: 'Plan Premium'
        };

        const recommendedPlan = planNames[mostViewed];

        // Show subtle recommendation
        const recommendation = document.createElement('div');
        recommendation.innerHTML = `
            <div style="position: fixed; bottom: 20px; right: 20px; 
                        background: var(--primary-color); color: white; 
                        padding: 1rem; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.2);
                        max-width: 300px; z-index: 1000; animation: slideInRight 0.5s ease;">
                <h4 style="margin: 0 0 0.5rem 0; font-size: 1rem;">💡 Recomendación</h4>
                <p style="margin: 0; font-size: 0.9rem;">Parece que te interesa el ${recommendedPlan}. 
                   ¡Es una excelente opción!</p>
                <button onclick="this.parentElement.remove()" 
                        style="position: absolute; top: 5px; right: 10px; 
                               background: none; border: none; color: white; cursor: pointer;">×</button>
            </div>
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(recommendation);

        setTimeout(() => {
            if (recommendation.parentElement) {
                recommendation.remove();
            }
        }, 8000);
    }

    // Start tracking user interactions
    trackUserInteraction();

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('calculator-modal')) {
            hidePlanCalculator();
        }
    });

    // Keyboard navigation for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hidePlanCalculator();
            // Close any open modals
            document.querySelectorAll('.plan-selection-modal').forEach(modal => {
                modal.remove();
            });
        }
    });
});