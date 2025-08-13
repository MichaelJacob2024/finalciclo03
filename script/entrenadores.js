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

    // Trainer Filter System
    const filterButtons = document.querySelectorAll('.filter-btn');
    const trainerCards = document.querySelectorAll('.trainer-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter trainers
            filterTrainers(filter);
        });
    });

    function filterTrainers(filter) {
        trainerCards.forEach(card => {
            const specialty = card.getAttribute('data-specialty');
            
            if (filter === 'all' || specialty.includes(filter)) {
                card.classList.remove('filtered-out');
                card.classList.add('filtered-in');
                card.style.display = 'block';
            } else {
                card.classList.add('filtered-out');
                card.classList.remove('filtered-in');
                setTimeout(() => {
                    if (card.classList.contains('filtered-out')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });

        // Update results count
        updateResultsCount(filter);
    }

    function updateResultsCount(filter) {
        const visibleCards = document.querySelectorAll('.trainer-card.filtered-in').length;
        
        // Create or update results indicator
        let resultsIndicator = document.querySelector('.results-indicator');
        if (!resultsIndicator) {
            resultsIndicator = document.createElement('div');
            resultsIndicator.className = 'results-indicator';
            resultsIndicator.style.cssText = `
                text-align: center;
                margin: 2rem 0;
                color: var(--text-light);
                font-size: 0.9rem;
            `;
            document.querySelector('.trainers-grid').parentNode.insertBefore(
                resultsIndicator, 
                document.querySelector('.trainers-grid')
            );
        }
        
        const filterText = filter === 'all' ? 'todos los entrenadores' : 
                          filter === 'personal' ? 'entrenamiento personal' :
                          filter === 'group' ? 'clases grupales' :
                          filter === 'cardio' ? 'cardio' :
                          filter === 'strength' ? 'fuerza' :
                          filter === 'yoga' ? 'yoga/pilates' :
                          filter === 'nutrition' ? 'nutrición' : filter;
        
        resultsIndicator.innerHTML = `Mostrando ${visibleCards} entrenador${visibleCards !== 1 ? 'es' : ''} para <strong>${filterText}</strong>`;
    }

    // Trainer Modal System
    const trainerData = {
        alejandro: {
            name: 'Alejandro Mendoza',
            title: 'Especialista en Entrenamiento de Fuerza',
            image: 'images/trainer-alejandro.jpg',
            experience: '8 años',
            clients: '200+',
            rating: 5.0,
            reviews: 127,
            specialties: ['Powerlifting', 'Culturismo', 'Fuerza'],
            bio: 'Alejandro es un entrenador certificado con más de 8 años de experiencia en el desarrollo de la fuerza y masa muscular. Ha trabajado con atletas de élite y personas que buscan transformar su físico. Su enfoque se basa en la progresión constante y la técnica perfecta.',
            certifications: [
                'NSCA - Certified Strength and Conditioning Specialist',
                'ACSM - Certified Personal Trainer',
                'Powerlifting Coach Certification'
            ],
            achievements: [
                'Entrenador del Año 2023 - FitZone',
                '200+ transformaciones exitosas',
                'Especialista en rehabilitación de lesiones'
            ],
            schedule: {
                'Lunes': '6:00 AM - 2:00 PM',
                'Martes': '6:00 AM - 2:00 PM',
                'Miércoles': '6:00 AM - 2:00 PM',
                'Jueves': '6:00 AM - 2:00 PM',
                'Viernes': '6:00 AM - 2:00 PM',
                'Sábado': '8:00 AM - 12:00 PM'
            }
        },
        sofia: {
            name: 'Sofía Castillo',
            title: 'Instructora de Clases Grupales',
            image: 'images/trainer-sofia.jpg',
            experience: '6 años',
            clients: '500+',
            rating: 4.9,
            reviews: 89,
            specialties: ['Zumba', 'HIIT', 'Spinning'],
            bio: 'Sofía es una instructora energética y motivadora especializada en clases grupales de alta intensidad. Su pasión por el baile y el fitness la ha llevado a crear rutinas únicas que combinan diversión y resultados efectivos.',
            certifications: [
                'Zumba Instructor Certification',
                'HIIT Specialist Certification',
                'Spinning Instructor License'
            ],
            achievements: [
                'Instructora más popular 2022-2023',
                '500+ estudiantes regulares',
                'Creadora del programa "Cardio Dance Fusion"'
            ],
            schedule: {
                'Lunes': '5:00 PM - 9:00 PM',
                'Martes': '6:00 AM - 10:00 AM, 5:00 PM - 9:00 PM',
                'Miércoles': '5:00 PM - 9:00 PM',
                'Jueves': '6:00 AM - 10:00 AM, 5:00 PM - 9:00 PM',
                'Viernes': '5:00 PM - 9:00 PM',
                'Sábado': '8:00 AM - 12:00 PM'
            }
        },
        camila: {
            name: 'Camila Vargas',
            title: 'Instructora de Yoga y Pilates',
            image: 'images/trainer-camila.jpg',
            experience: '5 años',
            clients: '300+',
            rating: 4.8,
            reviews: 156,
            specialties: ['Hatha Yoga', 'Pilates', 'Meditación'],
            bio: 'Camila combina su formación en yoga tradicional con técnicas modernas de Pilates para ofrecer sesiones equilibradas que fortalecen tanto el cuerpo como la mente. Su enfoque holístico ha ayudado a cientos de personas a encontrar balance y bienestar.',
            certifications: [
                'Yoga Alliance RYT-500',
                'Pilates Method Alliance Certification',
                'Mindfulness Meditation Teacher'
            ],
            achievements: [
                'Formada en India - Rishikesh Yoga Academy',
                '300+ estudiantes transformados',
                'Especialista en yoga terapéutico'
            ],
            schedule: {
                'Lunes': '7:00 AM - 11:00 AM, 4:00 PM - 8:00 PM',
                'Martes': '7:00 AM - 11:00 AM',
                'Miércoles': '7:00 AM - 11:00 AM, 4:00 PM - 8:00 PM',
                'Jueves': '7:00 AM - 11:00 AM',
                'Viernes': '7:00 AM - 11:00 AM, 4:00 PM - 8:00 PM',
                'Domingo': '8:00 AM - 12:00 PM'
            }
        },
        ricardo: {
            name: 'Ricardo Luna',
            title: 'Nutricionista Deportivo',
            image: 'images/trainer-ricardo.jpg',
            experience: '7 años',
            clients: '250+',
            rating: 4.9,
            reviews: 78,
            specialties: ['Nutrición Deportiva', 'Pérdida de Peso', 'Suplementación'],
            bio: 'Ricardo es un nutricionista especializado en deportistas con amplia experiencia en la creación de planes alimentarios personalizados. Su enfoque científico y personalizado ha ayudado a atletas y personas comunes a alcanzar sus objetivos de composición corporal.',
            certifications: [
                'Licenciado en Nutrición y Dietética',
                'Sports Nutrition Specialist',
                'Certified Nutrition Coach'
            ],
            achievements: [
                'Nutricionista oficial de atletas de élite',
                '250+ planes nutricionales exitosos',
                'Especialista en composición corporal'
            ],
            schedule: {
                'Lunes': '8:00 AM - 4:00 PM',
                'Martes': '8:00 AM - 4:00 PM',
                'Miércoles': '8:00 AM - 4:00 PM',
                'Jueves': '8:00 AM - 4:00 PM',
                'Viernes': '8:00 AM - 2:00 PM'
            }
        },
        diana: {
            name: 'Diana Flores',
            title: 'Entrenadora Personal Especializada',
            image: 'images/trainer-diana.jpg',
            experience: '4 años',
            clients: '180+',
            rating: 4.8,
            reviews: 92,
            specialties: ['Pérdida de Peso', 'Cardio', 'Funcional'],
            bio: 'Diana se especializa en transformaciones corporales, especialmente para mujeres que buscan perder peso y tonificar. Su enfoque empático y motivador, combinado con rutinas efectivas, ha logrado resultados extraordinarios en sus clientes.',
            certifications: [
                'NASM - Certified Personal Trainer',
                'Weight Management Specialist',
                'Functional Movement Screen Certified'
            ],
            achievements: [
                '180+ transformaciones exitosas',
                'Especialista en entrenamiento femenino',
                'Creadora del programa "Fit & Strong Women"'
            ],
            schedule: {
                'Lunes': '6:00 AM - 2:00 PM, 4:00 PM - 8:00 PM',
                'Martes': '6:00 AM - 2:00 PM',
                'Miércoles': '6:00 AM - 2:00 PM, 4:00 PM - 8:00 PM',
                'Jueves': '6:00 AM - 2:00 PM',
                'Viernes': '6:00 AM - 2:00 PM, 4:00 PM - 8:00 PM',
                'Sábado': '8:00 AM - 1:00 PM'
            }
        },
        miguel: {
            name: 'Miguel Torres',
            title: 'Instructor de CrossFit',
            image: 'images/trainer-miguel.jpg',
            experience: '6 años',
            clients: '400+',
            rating: 4.9,
            reviews: 134,
            specialties: ['CrossFit', 'Funcional', 'Resistencia'],
            bio: 'Miguel es un instructor de CrossFit certificado con experiencia en competencias nacionales. Su pasión por el entrenamiento funcional y su habilidad para motivar a los atletas lo han convertido en uno de los instructores más respetados del gimnasio.',
            certifications: [
                'CrossFit Level 2 Trainer',
                'Olympic Weightlifting Certified',
                'Functional Movement Specialist'
            ],
            achievements: [
                'Competidor nacional de CrossFit',
                '400+ atletas entrenados',
                'Especialista en movimientos olímpicos'
            ],
            schedule: {
                'Lunes': '5:00 AM - 9:00 AM, 5:00 PM - 9:00 PM',
                'Martes': '5:00 AM - 9:00 AM, 5:00 PM - 9:00 PM',
                'Miércoles': '5:00 AM - 9:00 AM, 5:00 PM - 9:00 PM',
                'Jueves': '5:00 AM - 9:00 AM, 5:00 PM - 9:00 PM',
                'Viernes': '5:00 AM - 9:00 AM, 5:00 PM - 9:00 PM',
                'Sábado': '6:00 AM - 12:00 PM'
            }
        }
    };

    // Trainer Modal Functions
    window.openTrainerModal = function(trainerId) {
        const trainer = trainerData[trainerId];
        if (!trainer) return;

        const modal = document.getElementById('trainerModal');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = `
            <div class="trainer-profile">
                <div class="profile-header">
                    <img src="${trainer.image}" alt="${trainer.name}" class="profile-image">
                    <div class="profile-info">
                        <h2>${trainer.name}</h2>
                        <p class="profile-title">${trainer.title}</p>
                        <div class="profile-rating">
                            <div class="stars">
                                ${generateStars(trainer.rating)}
                            </div>
                            <span>${trainer.rating} (${trainer.reviews} reseñas)</span>
                        </div>
                        <div class="profile-stats">
                            <div class="stat">
                                <i class="fas fa-certificate"></i>
                                <span>${trainer.experience} experiencia</span>
                            </div>
                            <div class="stat">
                                <i class="fas fa-users"></i>
                                <span>${trainer.clients} clientes</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="profile-content">
                    <div class="profile-section">
                        <h3>Especialidades</h3>
                        <div class="specialties-list">
                            ${trainer.specialties.map(spec => `<span class="specialty-tag">${spec}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="profile-section">
                        <h3>Biografía</h3>
                        <p>${trainer.bio}</p>
                    </div>
                    
                    <div class="profile-section">
                        <h3>Certificaciones</h3>
                        <ul class="certifications-list">
                            ${trainer.certifications.map(cert => `<li><i class="fas fa-award"></i> ${cert}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="profile-section">
                        <h3>Logros</h3>
                        <ul class="achievements-list">
                            ${trainer.achievements.map(achieve => `<li><i class="fas fa-trophy"></i> ${achieve}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="profile-section">
                        <h3>Horarios Disponibles</h3>
                        <div class="schedule-grid">
                            ${Object.entries(trainer.schedule).map(([day, hours]) => `
                                <div class="schedule-item">
                                    <strong>${day}:</strong>
                                    <span>${hours}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="profile-actions">
                        <button onclick="bookTrainer('${trainerId}')" class="book-btn">
                            <i class="fas fa-calendar-plus"></i>
                            Agendar Sesión
                        </button>
                        <button onclick="contactTrainer('${trainerId}')" class="contact-btn">
                            <i class="fas fa-envelope"></i>
                            Contactar
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    window.closeTrainerModal = function() {
        document.getElementById('trainerModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let starsHtml = '';
        
        for (let i = 0; i < fullStars; i++) {
            starsHtml += '<i class="fas fa-star"></i>';
        }
        if (hasHalfStar) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        }
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            starsHtml += '<i class="far fa-star"></i>';
        }
        
        return starsHtml;
    }

    // Booking System
    window.showBookingForm = function() {
        document.getElementById('bookingModal').style.display = 'flex';
        setMinDate();
        document.body.style.overflow = 'hidden';
    }

    window.closeBookingModal = function() {
        document.getElementById('bookingModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    window.bookTrainer = function(trainerId) {
        closeTrainerModal();
        showBookingForm();
        
        // Pre-select trainer
        const trainerSelect = document.getElementById('trainerSelect');
        if (trainerSelect) {
            trainerSelect.value = trainerId;
            updateAvailableHours();
        }
    }

    window.contactTrainer = function(trainerId) {
        const trainer = trainerData[trainerId];
        window.location.href = `contacto.html?trainer=${trainerId}&name=${encodeURIComponent(trainer.name)}`;
    }

    function setMinDate() {
        const dateInput = document.getElementById('bookingDate');
        if (dateInput) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            dateInput.min = tomorrow.toISOString().split('T')[0];
        }
    }

    // Booking form handling
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmission();
        });
    }

    const trainerSelect = document.getElementById('trainerSelect');
    const dateInput = document.getElementById('bookingDate');
    
    if (trainerSelect) {
        trainerSelect.addEventListener('change', updateAvailableHours);
    }
    
    if (dateInput) {
        dateInput.addEventListener('change', updateAvailableHours);
    }

    function updateAvailableHours() {
        const trainerId = trainerSelect.value;
        const selectedDate = new Date(dateInput.value);
        const dayName = selectedDate.toLocaleDateString('es-ES', { weekday: 'long' });
        const dayNameCapitalized = dayName.charAt(0).toUpperCase() + dayName.slice(1);
        
        const timeSelect = document.getElementById('bookingTime');
        timeSelect.innerHTML = '<option value="">Seleccionar hora</option>';
        
        if (trainerId && trainerData[trainerId] && trainerData[trainerId].schedule[dayNameCapitalized]) {
            const schedule = trainerData[trainerId].schedule[dayNameCapitalized];
            
            // Parse schedule and generate available times
            const availableTimes = generateAvailableTimes(schedule);
            
            availableTimes.forEach(time => {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = formatTime(time);
                timeSelect.appendChild(option);
            });
        }
    }

    function generateAvailableTimes(schedule) {
        const times = [];
        const scheduleRanges = schedule.split(', ');
        
        scheduleRanges.forEach(range => {
            const [start, end] = range.split(' - ');
            const startTime = parseTime(start);
            const endTime = parseTime(end);
            
            let current = startTime;
            while (current < endTime) {
                times.push(formatTime24(current));
                current += 60; // 60 minutes intervals
            }
        });
        
        return times;
    }

    function parseTime(timeStr) {
        const [time, period] = timeStr.split(' ');
        const [hours, minutes] = time.split(':').map(Number);
        let totalMinutes = hours * 60 + minutes;
        
        if (period === 'PM' && hours !== 12) {
            totalMinutes += 12 * 60;
        } else if (period === 'AM' && hours === 12) {
            totalMinutes = minutes;
        }
        
        return totalMinutes;
    }

    function formatTime24(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    }

    function formatTime(time) {
        const [hours, minutes] = time.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
        return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
    }

    function handleBookingSubmission() {
        const formData = new FormData(bookingForm);
        const bookingData = {};
        
        for (let [key, value] of formData.entries()) {
            bookingData[key] = value;
        }
        
        // Simulate booking API call
        const submitBtn = bookingForm.querySelector('.booking-submit');
        submitBtn.textContent = 'Procesando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showBookingConfirmation(bookingData);
            bookingForm.reset();
            closeBookingModal();
            
            submitBtn.textContent = 'Confirmar Cita';
            submitBtn.disabled = false;
        }, 2000);
    }

    function showBookingConfirmation(data) {
        const trainer = trainerData[data.trainerSelect];
        const confirmation = document.createElement('div');
        confirmation.className = 'booking-confirmation';
        confirmation.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                        background: rgba(0, 0, 0, 0.8); z-index: 3000; display: flex; 
                        align-items: center; justify-content: center;">
                <div style="background: white; border-radius: 12px; padding: 2rem; 
                           max-width: 500px; width: 90%; text-align: center;">
                    <div style="width: 80px; height: 80px; background: #28a745; border-radius: 50%; 
                               display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;">
                        <i class="fas fa-check" style="font-size: 2rem; color: white;"></i>
                    </div>
                    <h3 style="color: var(--dark-color); margin-bottom: 1rem;">¡Cita Agendada!</h3>
                    <p style="margin-bottom: 1rem; color: var(--text-light);">
                        Tu sesión con <strong>${trainer.name}</strong> ha sido programada para:
                    </p>
                    <div style="background: var(--light-color); padding: 1rem; border-radius: 8px; margin-bottom: 2rem;">
                        <p><strong>Fecha:</strong> ${new Date(data.bookingDate).toLocaleDateString('es-ES')}</p>
                        <p><strong>Hora:</strong> ${formatTime(data.bookingTime)}</p>
                        <p><strong>Entrenador:</strong> ${trainer.name}</p>
                    </div>
                    <p style="margin-bottom: 2rem; color: var(--text-light); font-size: 0.9rem;">
                        Te enviaremos un recordatorio 24 horas antes de tu sesión.
                    </p>
                    <button onclick="this.closest('.booking-confirmation').remove()" 
                            style="background: var(--primary-color); color: white; padding: 12px 30px; 
                                   border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">
                        Perfecto
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(confirmation);
    }

    // Video testimonials enhancement
    const videos = document.querySelectorAll('.video-container video');
    videos.forEach(video => {
        // Play/pause on click
        video.addEventListener('click', function() {
            if (this.paused) {
                // Pause all other videos
                videos.forEach(v => {
                    if (v !== this && !v.paused) {
                        v.pause();
                    }
                });
                this.play();
            } else {
                this.pause();
            }
        });

        // Add loading indicator
        video.addEventListener('loadstart', function() {
            const container = this.closest('.video-item');
            container.style.position = 'relative';
            
            const loader = document.createElement('div');
            loader.className = 'video-loader';
            loader.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 40px;
                height: 40px;
                border: 4px solid rgba(255, 255, 255, 0.3);
                border-top: 4px solid var(--primary-color);
                border-radius: 50%;
                animation: spin 1s linear infinite;
                z-index: 10;
            `;
            
            container.appendChild(loader);
        });

        video.addEventListener('canplay', function() {
            const loader = this.closest('.video-item').querySelector('.video-loader');
            if (loader) loader.remove();
        });
    });

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('trainer-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                if (entry.target.classList.contains('program-card') ||
                    entry.target.classList.contains('video-item') ||
                    entry.target.classList.contains('story-item')) {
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
    document.querySelectorAll('.trainer-card, .program-card, .video-item, .story-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Search functionality
    function addSearchFeature() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <div style="text-align: center; margin-bottom: 2rem;">
                <input type="text" id="trainerSearch" placeholder="Buscar entrenador..." 
                       style="padding: 12px 20px; border: 2px solid var(--light-color); 
                              border-radius: 25px; width: 100%; max-width: 400px; 
                              font-size: 1rem; outline: none; transition: all 0.3s ease;">
                <i class="fas fa-search" style="position: absolute; right: 20px; top: 50%; 
                   transform: translateY(-50%); color: var(--text-light);"></i>
            </div>
        `;
        
        const filterSection = document.querySelector('.filter-section .container');
        filterSection.appendChild(searchContainer);
        
        const searchInput = document.getElementById('trainerSearch');
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterTrainersBySearch(searchTerm);
        });
    }

    function filterTrainersBySearch(searchTerm) {
        trainerCards.forEach(card => {
            const trainerName = card.querySelector('h3').textContent.toLowerCase();
            const trainerTitle = card.querySelector('.trainer-title').textContent.toLowerCase();
            const specialties = Array.from(card.querySelectorAll('.specialty-tag'))
                .map(tag => tag.textContent.toLowerCase()).join(' ');
            
            const matchesSearch = trainerName.includes(searchTerm) || 
                                trainerTitle.includes(searchTerm) || 
                                specialties.includes(searchTerm);
            
            if (matchesSearch) {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                card.style.opacity = '0.3';
            }
        });
    }

    // Add search feature
    addSearchFeature();

    // Social media sharing for trainers
    function addSocialSharing() {
        document.querySelectorAll('.trainer-card').forEach(card => {
            const shareBtn = document.createElement('button');
            shareBtn.className = 'share-btn';
            shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
            shareBtn.style.cssText = `
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: rgba(255, 255, 255, 0.9);
                border: none;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                cursor: pointer;
                opacity: 0;
                transition: all 0.3s ease;
                z-index: 5;
            `;
            
            card.style.position = 'relative';
            card.appendChild(shareBtn);
            
            card.addEventListener('mouseenter', () => {
                shareBtn.style.opacity = '1';
            });
            
            card.addEventListener('mouseleave', () => {
                shareBtn.style.opacity = '0';
            });
            
            shareBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const trainerName = card.querySelector('h3').textContent;
                shareTrainer(trainerName);
            });
        });
    }

    function shareTrainer(trainerName) {
        if (navigator.share) {
            navigator.share({
                title: `Conoce a ${trainerName} - FitZone`,
                text: `Descubre a nuestro increíble entrenador ${trainerName} en FitZone`,
                url: window.location.href
            });
        } else {
            // Fallback to copy link
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Enlace copiado al portapapeles');
            });
        }
    }

    addSocialSharing();

    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('trainer-modal')) {
            closeTrainerModal();
        }
        if (e.target.classList.contains('booking-modal')) {
            closeBookingModal();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeTrainerModal();
            closeBookingModal();
        }
    });

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Performance optimization
    function optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
            
            // Add intersection observer for better loading
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const image = entry.target;
                        if (image.dataset.src) {
                            image.src = image.dataset.src;
                            image.classList.add('loaded');
                        }
                        imageObserver.unobserve(image);
                    }
                });
            });
            
            imageObserver.observe(img);
        });
    }

    optimizeImages();

    // Analytics tracking (simulation)
    function trackInteraction(action, data = {}) {
        console.log('Analytics:', {
            action,
            timestamp: new Date().toISOString(),
            page: 'trainers',
            ...data
        });
    }

    // Track filter usage
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            trackInteraction('filter_used', { filter: this.getAttribute('data-filter') });
        });
    });

    // Track trainer profile views
    document.querySelectorAll('.trainer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const trainerCard = this.closest('.trainer-card');
            const trainerName = trainerCard.querySelector('h3').textContent;
            trackInteraction('trainer_profile_view', { trainer: trainerName });
        });
    });
});