/**
 * Club 26 Street - Main JavaScript
 * Modern, interactive functionality
 */

// ============================================
// Preloader
// ============================================
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ============================================
// Navigation
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

const updateActiveLink = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.add('active');
        } else {
            document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', updateActiveLink);

// ============================================
// Smooth Scrolling
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Events Filter
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.event-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        eventCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ============================================
// Gallery Lightbox
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
const images = [];

// Collect all gallery images
galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    images.push({
        src: img.src,
        alt: img.alt
    });

    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    lightbox.classList.add('active');
    updateLightboxImage();
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    if (images.length > 0) {
        lightboxImage.src = images[currentImageIndex].src;
        lightboxImage.alt = images[currentImageIndex].alt;
    }
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
}

// Lightbox controls
lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ============================================
// Booking System
// ============================================

// Sample class schedule data
const classSchedule = {
    'Lunes': [
        { id: 1, name: 'Lagree Full Body', time: '06:00', duration: 50, instructor: 'Sarah González', spots: 8, type: 'full-body' },
        { id: 2, name: 'Lagree Core', time: '07:30', duration: 50, instructor: 'María López', spots: 10, type: 'core' },
        { id: 3, name: 'Lagree Lower Body', time: '09:00', duration: 50, instructor: 'Sarah González', spots: 12, type: 'lower-body' },
        { id: 4, name: 'Lagree Upper Body', time: '12:00', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'upper-body' },
        { id: 5, name: 'Lagree Full Body', time: '17:00', duration: 50, instructor: 'María López', spots: 6, type: 'full-body' },
        { id: 6, name: 'Lagree Core', time: '18:30', duration: 50, instructor: 'Sarah González', spots: 4, type: 'core' },
        { id: 7, name: 'Lagree Full Body', time: '20:00', duration: 50, instructor: 'Ana Rodríguez', spots: 10, type: 'full-body' }
    ],
    'Martes': [
        { id: 8, name: 'Lagree Core', time: '06:00', duration: 50, instructor: 'María López', spots: 8, type: 'core' },
        { id: 9, name: 'Lagree Full Body', time: '07:30', duration: 50, instructor: 'Sarah González', spots: 12, type: 'full-body' },
        { id: 10, name: 'Lagree Upper Body', time: '09:00', duration: 50, instructor: 'Ana Rodríguez', spots: 10, type: 'upper-body' },
        { id: 11, name: 'Lagree Lower Body', time: '12:00', duration: 50, instructor: 'María López', spots: 8, type: 'lower-body' },
        { id: 12, name: 'Lagree Full Body', time: '17:00', duration: 50, instructor: 'Sarah González', spots: 5, type: 'full-body' },
        { id: 13, name: 'Lagree Core', time: '18:30', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'core' },
        { id: 14, name: 'Lagree Full Body', time: '20:00', duration: 50, instructor: 'María López', spots: 10, type: 'full-body' }
    ],
    'Miércoles': [
        { id: 15, name: 'Lagree Full Body', time: '06:00', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'full-body' },
        { id: 16, name: 'Lagree Lower Body', time: '07:30', duration: 50, instructor: 'Sarah González', spots: 10, type: 'lower-body' },
        { id: 17, name: 'Lagree Core', time: '09:00', duration: 50, instructor: 'María López', spots: 12, type: 'core' },
        { id: 18, name: 'Lagree Full Body', time: '12:00', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'full-body' },
        { id: 19, name: 'Lagree Upper Body', time: '17:00', duration: 50, instructor: 'Sarah González', spots: 6, type: 'upper-body' },
        { id: 20, name: 'Lagree Full Body', time: '18:30', duration: 50, instructor: 'María López', spots: 8, type: 'full-body' },
        { id: 21, name: 'Lagree Core', time: '20:00', duration: 50, instructor: 'Ana Rodríguez', spots: 10, type: 'core' }
    ],
    'Jueves': [
        { id: 22, name: 'Lagree Core', time: '06:00', duration: 50, instructor: 'María López', spots: 8, type: 'core' },
        { id: 23, name: 'Lagree Full Body', time: '07:30', duration: 50, instructor: 'Sarah González', spots: 12, type: 'full-body' },
        { id: 24, name: 'Lagree Lower Body', time: '09:00', duration: 50, instructor: 'Ana Rodríguez', spots: 10, type: 'lower-body' },
        { id: 25, name: 'Lagree Upper Body', time: '12:00', duration: 50, instructor: 'María López', spots: 8, type: 'upper-body' },
        { id: 26, name: 'Lagree Full Body', time: '17:00', duration: 50, instructor: 'Sarah González', spots: 4, type: 'full-body' },
        { id: 27, name: 'Lagree Core', time: '18:30', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'core' },
        { id: 28, name: 'Lagree Full Body', time: '20:00', duration: 50, instructor: 'María López', spots: 10, type: 'full-body' }
    ],
    'Viernes': [
        { id: 29, name: 'Lagree Full Body', time: '06:00', duration: 50, instructor: 'Sarah González', spots: 8, type: 'full-body' },
        { id: 30, name: 'Lagree Core', time: '07:30', duration: 50, instructor: 'María López', spots: 10, type: 'core' },
        { id: 31, name: 'Lagree Upper Body', time: '09:00', duration: 50, instructor: 'Ana Rodríguez', spots: 12, type: 'upper-body' },
        { id: 32, name: 'Lagree Full Body', time: '12:00', duration: 50, instructor: 'Sarah González', spots: 8, type: 'full-body' },
        { id: 33, name: 'Lagree Lower Body', time: '17:00', duration: 50, instructor: 'María López', spots: 6, type: 'lower-body' },
        { id: 34, name: 'Lagree Full Body', time: '18:30', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'full-body' }
    ],
    'Sábado': [
        { id: 35, name: 'Lagree Full Body', time: '08:00', duration: 50, instructor: 'Sarah González', spots: 10, type: 'full-body' },
        { id: 36, name: 'Lagree Core', time: '09:30', duration: 50, instructor: 'María López', spots: 12, type: 'core' },
        { id: 37, name: 'Lagree Lower Body', time: '11:00', duration: 50, instructor: 'Ana Rodríguez', spots: 10, type: 'lower-body' },
        { id: 38, name: 'Lagree Full Body', time: '12:30', duration: 50, instructor: 'Sarah González', spots: 8, type: 'full-body' }
    ],
    'Domingo': [
        { id: 39, name: 'Lagree Full Body', time: '09:00', duration: 50, instructor: 'María López', spots: 10, type: 'full-body' },
        { id: 40, name: 'Lagree Core', time: '10:30', duration: 50, instructor: 'Sarah González', spots: 12, type: 'core' },
        { id: 41, name: 'Lagree Full Body', time: '12:00', duration: 50, instructor: 'Ana Rodríguez', spots: 8, type: 'full-body' }
    ]
};

// Booking state
let currentWeekStart = new Date();
let selectedDate = new Date();
let selectedClass = null;

// DOM elements
const weekDaysContainer = document.getElementById('weekDays');
const classScheduleContainer = document.getElementById('classSchedule');
const currentMonthEl = document.getElementById('currentMonth');
const prevWeekBtn = document.getElementById('prevWeek');
const nextWeekBtn = document.getElementById('nextWeek');
const bookingModal = document.getElementById('bookingModal');
const closeModalBtn = document.getElementById('closeModal');
const bookingForm = document.getElementById('bookingForm');

// Utility functions
function getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
    return new Date(d.setDate(diff));
}

function formatDate(date) {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDateLong(date) {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function getDayName(date) {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[date.getDay()];
}

function isSameDay(date1, date2) {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
}

// Generate week days
function generateWeekDays() {
    weekDaysContainer.innerHTML = '';
    const weekStart = getWeekStart(currentWeekStart);

    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + i);

        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        if (isSameDay(date, selectedDate)) {
            dayCard.classList.add('active');
        }

        const dayName = getDayName(date).substring(0, 3).toUpperCase();

        dayCard.innerHTML = `
            <div class="day-name">${dayName}</div>
            <div class="day-number">${date.getDate()}</div>
        `;

        dayCard.addEventListener('click', () => {
            selectedDate = new Date(date);
            generateWeekDays();
            generateClassSchedule();
        });

        weekDaysContainer.appendChild(dayCard);
    }

    // Update month display
    currentMonthEl.textContent = formatDate(currentWeekStart);
}

// Generate class schedule
function generateClassSchedule() {
    classScheduleContainer.innerHTML = '';
    const dayName = getDayName(selectedDate);
    const classes = classSchedule[dayName] || [];

    if (classes.length === 0) {
        classScheduleContainer.innerHTML = `
            <div class="no-classes">
                <i class="fas fa-calendar-times"></i>
                <p>No hay clases disponibles para este día</p>
            </div>
        `;
        return;
    }

    classes.forEach(classItem => {
        const classCard = document.createElement('div');
        classCard.className = 'class-card';

        const isLowSpots = classItem.spots <= 3;
        const isFull = classItem.spots === 0;

        classCard.innerHTML = `
            <div class="class-time">
                <div class="time-start">${classItem.time}</div>
                <div class="time-duration">${classItem.duration} min</div>
            </div>
            <div class="class-info">
                <h4 class="class-name">${classItem.name}</h4>
                <div class="class-meta">
                    <span><i class="fas fa-user"></i> ${classItem.instructor}</span>
                    <span><i class="fas fa-clock"></i> ${classItem.duration} minutos</span>
                </div>
            </div>
            <div class="class-action">
                <span class="spots-available ${isLowSpots ? 'low' : ''}">
                    ${isFull ? 'Clase llena' : `${classItem.spots} espacios disponibles`}
                </span>
                <button class="book-btn" ${isFull ? 'disabled' : ''}>
                    ${isFull ? 'Agotado' : 'Reservar'}
                </button>
            </div>
        `;

        if (!isFull) {
            classCard.querySelector('.book-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                openBookingModal(classItem);
            });
        }

        classScheduleContainer.appendChild(classCard);
    });
}

// Open booking modal
function openBookingModal(classItem) {
    selectedClass = classItem;

    // Update modal content
    document.getElementById('modalClassName').textContent = classItem.name;
    document.getElementById('modalClassDate').textContent = formatDateLong(selectedDate);
    document.getElementById('modalClassTime').textContent = classItem.time;
    document.getElementById('modalInstructor').textContent = classItem.instructor;
    document.getElementById('modalDuration').textContent = `${classItem.duration} minutos`;
    document.getElementById('modalSpots').textContent = `${classItem.spots} espacios disponibles`;

    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close booking modal
function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = '';
    bookingForm.reset();
}

// Navigation handlers
if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
        currentWeekStart.setDate(currentWeekStart.getDate() - 7);
        generateWeekDays();
        generateClassSchedule();
    });
}

if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
        currentWeekStart.setDate(currentWeekStart.getDate() + 7);
        generateWeekDays();
        generateClassSchedule();
    });
}

// Modal close handlers
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeBookingModal);
}

if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });
}

// Handle booking form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(bookingForm);
        const bookingData = {
            class: selectedClass,
            date: formatDateLong(selectedDate),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            notes: formData.get('notes')
        };

        // In a real application, send this to a server
        console.log('Booking Data:', bookingData);

        // Show success message
        alert(`¡Reservación confirmada!\\n\\nClase: ${selectedClass.name}\\nFecha: ${formatDateLong(selectedDate)}\\nHora: ${selectedClass.time}\\n\\nTe hemos enviado un email de confirmación.`);

        // Close modal and reset
        closeBookingModal();

        // Reduce available spots (for demo purposes)
        selectedClass.spots = Math.max(0, selectedClass.spots - 1);
        generateClassSchedule();
    });
}

// Initialize booking system
if (weekDaysContainer && classScheduleContainer) {
    // Set initial date to today
    currentWeekStart = getWeekStart(new Date());
    selectedDate = new Date();

    // Generate initial calendar and schedule
    generateWeekDays();
    generateClassSchedule();
}

// ============================================
// Newsletter Form
// ============================================
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = e.target.querySelector('input[type="email"]').value;

    // In a real application, you would send this to a server
    console.log('Newsletter Subscription:', email);

    // Show success message
    alert('¡Gracias por suscribirte! Te mantendremos informado de nuestros eventos exclusivos.');

    // Reset form
    newsletterForm.reset();
});

// ============================================
// Scroll to Top Button
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// AOS (Animate On Scroll) Initialization
// ============================================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}

// ============================================
// Parallax Effect for Hero Section
// ============================================
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / 700);
        }
    }
});

// ============================================
// Counter Animation
// ============================================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.ceil(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(current);
        }
    }, 16);
}

// Observe counters and animate when in viewport
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
            counterObserver.unobserve(counter);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-target]').forEach(counter => {
    counterObserver.observe(counter);
});

// ============================================
// Loading Animation for Images
// ============================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ============================================
// Dynamic Copyright Year
// ============================================
const currentYear = new Date().getFullYear();
const copyrightElements = document.querySelectorAll('[data-year]');
copyrightElements.forEach(element => {
    element.textContent = currentYear;
});

// ============================================
// Video Background Auto-play Fix
// ============================================
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
    // Ensure video plays on mobile devices
    heroVideo.play().catch(error => {
        console.log('Video autoplay prevented:', error);
    });
}

// ============================================
// Form Validation Enhancement
// ============================================
const formInputs = document.querySelectorAll('input, textarea, select');

formInputs.forEach(input => {
    // Add focus effect
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');

        // Add validation feedback
        if (input.required && !input.value) {
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '';
        }
    });

    // Real-time validation
    input.addEventListener('input', () => {
        if (input.validity.valid) {
            input.style.borderColor = '#27ae60';
        } else {
            input.style.borderColor = '#e74c3c';
        }
    });
});

// ============================================
// Lazy Loading for Background Images
// ============================================
const lazyBackgrounds = document.querySelectorAll('[data-bg]');

const bgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const bg = element.getAttribute('data-bg');
            element.style.backgroundImage = `url(${bg})`;
            bgObserver.unobserve(element);
        }
    });
});

lazyBackgrounds.forEach(bg => {
    bgObserver.observe(bg);
});

// ============================================
// Cursor Effect (Optional - for desktop)
// ============================================
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .gallery-item');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });

        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// ============================================
// Console Message
// ============================================
console.log('%c🎉 Welcome to Club 26 Street! 🎉', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%cWebsite developed with ❤️', 'color: #999; font-size: 12px;');

// ============================================
// Performance Optimization
// ============================================
// Debounce function for scroll events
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

// Apply debounce to scroll handlers
const debouncedScrollHandler = debounce(() => {
    updateActiveLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ============================================
// Page Visibility API - Pause video when tab is hidden
// ============================================
document.addEventListener('visibilitychange', () => {
    if (heroVideo) {
        if (document.hidden) {
            heroVideo.pause();
        } else {
            heroVideo.play().catch(error => {
                console.log('Video play prevented:', error);
            });
        }
    }
});

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Club 26 Street - Initialized');

    // Add any initialization code here
    updateActiveLink();
});
