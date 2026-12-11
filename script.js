/* ========================================
   Grand Luxe Hotel - Main JavaScript
   ======================================== */

// ==========================================
// Utility Functions
// ==========================================

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
};

const throttle = (fn, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// ==========================================
// Data
// ==========================================

const roomData = [
  {
    id: 'deluxe',
    name: 'Deluxe King Room',
    category: 'Deluxe',
    description: 'Spacious 450 sq ft room with king bed, marble bathroom, and city views. Features original 1924 architectural details.',
    features: ['King Bed', '450 sq ft', 'City View', 'Marble Bath', 'Work Desk'],
    price: 450,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80'
  },
  {
    id: 'premier',
    name: 'Premier Suite',
    category: 'Suite',
    description: 'Elegant 700 sq ft suite with separate living area, king bedroom, and premium amenities. Perfect for extended stays.',
    features: ['King Bed', '700 sq ft', 'Living Area', 'City View', 'Butler Service'],
    price: 850,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'
  },
  {
    id: 'grand',
    name: 'Grand Luxe Suite',
    category: 'Signature',
    description: 'Our flagship 1,200 sq ft suite with panoramic views, dining room, library, and dedicated butler service.',
    features: ['King Bed', '1,200 sq ft', 'Panoramic View', 'Dining Room', '24/7 Butler'],
    price: 2200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    category: 'Signature',
    description: 'The ultimate luxury: 2,500 sq ft across two floors, private terrace, grand piano, and full security detail available.',
    features: ['King + Twin', '2,500 sq ft', 'Private Terrace', 'Grand Piano', 'Security Detail'],
    price: 5500,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'
  }
];

const diningData = [
  {
    id: 'le-grand',
    name: 'Le Grand Restaurant',
    cuisine: 'Three Michelin Stars • French Contemporary',
    description: 'Chef Pierre Dubois orchestrates an unforgettable gastronomic journey through seasonal tasting menus paired with rare vintages from our 15,000-bottle cellar.',
    highlights: ['Tasting Menu', 'Wine Pairing', 'Private Dining', 'Chef\'s Table'],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    badge: '3★ MICHELIN'
  },
  {
    id: 'terrace',
    name: 'The Terrace Grill',
    cuisine: 'Modern American • Rooftop Dining',
    description: 'Open-flame cooking with panoramic city views. Premium steaks, sustainable seafood, and craft cocktails under the stars.',
    highlights: ['Rooftop Seating', 'Open Kitchen', 'Sunset Hours', 'Weekend Brunch'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    badge: 'ROOFTOP'
  },
  {
    id: 'library',
    name: 'The Library Bar',
    cuisine: 'Craft Cocktails • Afternoon Tea',
    description: 'Intimate speakeasy atmosphere with 500+ rare spirits, signature cocktails, and the city\'s most celebrated afternoon tea service.',
    highlights: ['Rare Spirits', 'Afternoon Tea', 'Live Jazz', 'Cigar Lounge'],
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
    badge: 'SPEAKEASY'
  }
];

const amenityData = [
  {
    icon: '🚗',
    title: 'Valet & Limousine',
    description: '24-hour valet parking with luxury car service and complimentary charging stations for electric vehicles.'
  },
  {
    icon: '🏊',
    title: 'Rooftop Pool',
    description: 'Heated infinity pool with panoramic city skyline views, poolside service, and private cabanas available.'
  },
  {
    icon: '💼',
    title: 'Business Center',
    description: 'Fully equipped executive business center with private meeting rooms, high-speed fiber internet, and concierge support.'
  },
  {
    icon: '🐕',
    title: 'Pet-Friendly Luxury',
    description: 'Luxury pet amenities including custom beds, gourmet treats, walking services, and pet-sitting on request.'
  },
  {
    icon: '🛍️',
    title: 'Personal Shopping',
    description: 'Dedicated personal shopper for luxury boutiques, with private viewing rooms and in-suite trunk shows.'
  },
  {
    icon: '🎭',
    title: 'Concierge Theater',
    description: 'Exclusive access to sold-out shows, backstage tours, and private box seating at premier venues.'
  }
];

const testimonialData = [
  {
    rating: 5,
    text: 'An absolutely transcendent experience. The attention to detail, the warmth of the staff, and the sheer beauty of the property left us speechless. This isn\'t just a hotel—it\'s a masterpiece of hospitality.',
    author: 'Margaret & James Chen',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80'
  },
  {
    rating: 5,
    text: 'The Grand Luxe Suite exceeded every expectation. Waking up to panoramic city views, the butler service anticipating our every need, and the most comfortable bed we\'ve ever slept in. Pure perfection.',
    author: 'Dr. Robert&king',
    location: 'London, UK',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    rating: 5,
    text: 'Le Grand Restaurant alone is worth the trip. Three Michelin stars that feel entirely earned—each course was a revelation. Combined with the spa\'s signature treatment, this was the most restorative weekend of my life.',
    author: 'Isabelle Dubois',
    location: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    rating: 5,
    text: 'We hosted our daughter\'s wedding here and it was flawless. The events team handled 200 guests with grace, the ballroom was breathtaking, and every detail was executed perfectly. A dream venue.',
    author: 'The Anderson Family',
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80'
  }
];

// ==========================================
// State Management
// ==========================================

const state = {
  currentSlide: 0,
  heroSlides: null,
  heroInterval: null,
  testimonialIndex: 0,
  isModalOpen: false,
  bookingData: {}
};

// ==========================================
// Hero Slider
// ==========================================

function initHeroSlider() {
  state.heroSlides = $$('.hero-slide');
  if (state.heroSlides.length === 0) return;

  // Auto-advance
  state.heroInterval = setInterval(nextHeroSlide, 5000);

  // Pause on hover
  const hero = $('.hero');
  if (hero) {
    hero.addEventListener('mouseenter', () => clearInterval(state.heroInterval));
    hero.addEventListener('mouseleave', () => {
      state.heroInterval = setInterval(nextHeroSlide, 5000);
    });
  }
}

function nextHeroSlide() {
  state.heroSlides[state.currentSlide].classList.remove('active');
  state.currentSlide = (state.currentSlide + 1) % state.heroSlides.length;
  state.heroSlides[state.currentSlide].classList.add('active');
}

function prevHeroSlide() {
  state.heroSlides[state.currentSlide].classList.remove('active');
  state.currentSlide = (state.currentSlide - 1 + state.heroSlides.length) % state.heroSlides.length;
  state.heroSlides[state.currentSlide].classList.add('active');
}

// ==========================================
// Counter Animation
// ==========================================

function animateCounters() {
  const counters = $$('.stat-number[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count, 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };
        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// AOS (Animate On Scroll)
// ==========================================

function initAOS() {
  const elements = $$('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ==========================================
// Navigation
// ==========================================

function initNavigation() {
  const header = $('#header');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const navLinks = $('#navLinks');
  const bookingBtn = $('#bookingBtn');
  const checkAvailabilityBtn = $('#checkAvailabilityBtn');
  const virtualTourBtn = $('#virtualTourBtn');

  // Header scroll effect
  const handleScroll = throttle(() => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, 100);

  window.addEventListener('scroll', handleScroll);

  // Mobile menu toggle
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
    });

    // Close on link click
    $$('.nav-link', navLinks).forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on overlay click
    navLinks.addEventListener('click', (e) => {
      if (e.target === navLinks) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Smooth scroll for anchor links
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = $(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // Booking buttons open modal
  [bookingBtn, checkAvailabilityBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => openBookingModal());
    }
  });

  // Virtual tour button
  if (virtualTourBtn) {
    virtualTourBtn.addEventListener('click', () => {
      showToast('Virtual tour coming soon!', 'info');
    });
  }
}

// ==========================================
// Room Cards Rendering
// ==========================================

function renderRoomCards() {
  const container = $('#roomCategories');
  if (!container) return;

  container.innerHTML = roomData.map(room => `
    <article class="room-card" data-aos="fade-up">
      <div class="room-card-image">
        <img src="${room.image}" alt="${room.name}" loading="lazy">
        <span class="room-category-badge">${room.category}</span>
      </div>
      <div class="room-card-content">
        <h3 class="room-card-title">${room.name}</h3>
        <p class="room-card-description">${room.description}</p>
        <div class="room-card-features">
          ${room.features.map(feature => `
            <span class="room-feature">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              ${feature}
            </span>
          `).join('')}
        </div>
        <div class="room-card-footer">
          <span class="room-price">$${room.price}<span>/night</span></span>
          <a href="#" class="btn btn-outline" data-room="${room.id}">Reserve</a>
        </div>
      </div>
    </article>
  `).join('');

  // Add click handlers for reserve buttons
  $$('.room-card .btn-outline').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const roomId = btn.dataset.room;
      const room = roomData.find(r => r.id === roomId);
      if (room) {
        openBookingModal(room);
      }
    });
  });
}

// ==========================================
// Dining Cards Rendering
// ==========================================

function renderDiningCards() {
  const container = $('#diningVenues');
  if (!container) return;

  container.innerHTML = diningData.map((venue, index) => `
    <article class="dining-card" data-aos="fade-up" data-aos-delay="${index * 100}">
      <div class="dining-card-image">
        <img src="${venue.image}" alt="${venue.name}" loading="lazy">
        <span class="dining-card-badge">${venue.badge}</span>
      </div>
      <div class="dining-card-content">
        <h3 class="dining-card-title">${venue.name}</h3>
        <p class="dining-card-cuisine">${venue.cuisine}</p>
        <p class="dining-card-description">${venue.description}</p>
        <div class="dining-card-highlights">
          ${venue.highlights.map(highlight => `
            <span class="dining-highlight">${highlight}</span>
          `).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

// ==========================================
// Amenities Rendering
// ==========================================

function renderAmenities() {
  const container = $('#amenitiesGrid');
  if (!container) return;

  container.innerHTML = amenityData.map((amenity, index) => `
    <article class="amenity-card" data-aos="fade-up" data-aos-delay="${index * 100}">
      <div class="amenity-icon">${amenity.icon}</div>
      <h3>${amenity.title}</h3>
      <p>${amenity.description}</p>
    </article>
  `).join('');
}

// ==========================================
// Testimonials Slider
// ==========================================

function initTestimonials() {
  const track = $('.testimonials-track');
  const prevBtn = $('.slider-btn.prev');
  const nextBtn = $('.slider-btn.next');
  const dotsContainer = $('#sliderDots');

  if (!track) return;

  // Render testimonials
  track.innerHTML = testimonialData.map((testimonial, index) => `
    <div class="testimonial-card">
      <div class="testimonial-content">
        <div class="testimonial-rating">
          ${'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'.repeat(testimonial.rating)}
        </div>
        <p class="testimonial-text">"${testimonial.text}"</p>
        <div class="testimonial-author">
          <img src="${testimonial.avatar}" alt="${testimonial.author}" class="author-avatar" loading="lazy">
          <div class="author-info">
            <div class="author-name">${testimonial.author}</div>
            <div class="author-location">${testimonial.location}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Create dots
  if (dotsContainer) {
    dotsContainer.innerHTML = testimonialData.map((_, index) => `
      <button class="slider-dot ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Go to testimonial ${index + 1}"></button>
    `).join('');
  }

  const cards = $$('.testimonial-card');
  const dots = $$('.slider-dot');

  function goToSlide(index) {
    state.testimonialIndex = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${state.testimonialIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === state.testimonialIndex));
  }

  function nextSlide() {
    goToSlide(state.testimonialIndex + 1);
  }

  function prevSlide() {
    goToSlide(state.testimonialIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index, 10)));
  });

  // Auto-advance
  let testimonialInterval = setInterval(nextSlide, 6000);

  track.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
  track.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(nextSlide, 6000);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });
}

// ==========================================
// Booking Modal
// ==========================================

function openBookingModal(room = null) {
  const modal = $('#bookingModal');
  if (!modal) return;

  // Populate summary if room provided
  const summary = $('#modalSummary');
  if (room && summary) {
    summary.innerHTML = `
      <div class="modal-summary-title">${room.name}</div>
      <div class="modal-summary-detail">$${room.price}/night • ${room.category} Category</div>
    `;
    summary.style.display = 'block';
    state.bookingData.room = room;
  } else if (summary) {
    summary.style.display = 'none';
    state.bookingData.room = null;
  }

  // Set min dates
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const checkin = $('#checkin');
  const checkout = $('#checkout');
  if (checkin) checkin.min = today;
  if (checkout) checkout.min = tomorrow;

  // Sync with hero form
  const heroCheckin = $('#checkin');
  const heroCheckout = $('#checkout');
  const heroGuests = $('#guests');
  const heroRooms = $('#rooms');
  const modalCheckin = $('#firstName').form?.checkin || $('#checkin');
  const modalCheckout = $('#lastName').form?.checkout || $('#checkout');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  state.isModalOpen = true;

  // Focus trap
  setTimeout(() => {
    const firstInput = modal.querySelector('input, select, textarea');
    if (firstInput) firstInput.focus();
  }, 100);

  // Event listeners
  modal.addEventListener('click', handleModalClick);
  document.addEventListener('keydown', handleModalKeydown);
}

function closeBookingModal() {
  const modal = $('#bookingModal');
  if (!modal) return;

  modal.hidden = true;
  document.body.style.overflow = '';
  state.isModalOpen = false;
  state.bookingData = {};

  // Reset form
  const form = $('#modalForm');
  if (form) form.reset();

  const summary = $('#modalSummary');
  if (summary) summary.style.display = 'none';

  modal.removeEventListener('click', handleModalClick);
  document.removeEventListener('keydown', handleModalKeydown);
}

function handleModalClick(e) {
  const modal = $('#bookingModal');
  if (e.target === modal || e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close')) {
    closeBookingModal();
  }
}

function handleModalKeydown(e) {
  if (e.key === 'Escape' && state.isModalOpen) {
    closeBookingModal();
  }

  // Focus trap
  if (e.key === 'Tab' && state.isModalOpen) {
    const modal = $('#bookingModal');
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  }
}

// ==========================================
// Forms
// ==========================================

function initForms() {
  // Hero booking form
  const heroForm = $('#bookingForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(heroForm);
      state.bookingData.checkin = formData.get('checkin');
      state.bookingData.checkout = formData.get('checkout');
      state.bookingData.guests = formData.get('guests');
      state.bookingData.rooms = formData.get('rooms');
      openBookingModal();
    });
  }

  // Modal booking form
  const modalForm = $('#modalForm');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(modalForm);
      const booking = {
        ...state.bookingData,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        specialRequests: formData.get('specialRequests')
      };
      submitBooking(booking);
    });
  }

  // Newsletter form
  const newsletterForm = $('#newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#email').value;
      if (validateEmail(email)) {
        submitNewsletter(email);
        newsletterForm.reset();
      } else {
        showToast('Please enter a valid email address', 'error');
      }
    });
  }

  // Date validation
  const checkin = $('#checkin');
  const checkout = $('#checkout');
  if (checkin && checkout) {
    checkin.addEventListener('change', () => {
      const minCheckout = new Date(checkin.value);
      minCheckout.setDate(minCheckout.getDate() + 1);
      checkout.min = minCheckout.toISOString().split('T')[0];
      if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = checkout.min;
      }
    });
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function submitBooking(booking) {
  const submitBtn = $('#modalForm button[type="submit"]');
  const originalText = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Processing...';

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In production, this would be an actual API call
  console.log('Booking submitted:', booking);

  closeBookingModal();
  showToast('Reservation confirmed! A confirmation email has been sent.', 'success');

  submitBtn.disabled = false;
  submitBtn.textContent = originalText;
}

async function submitNewsletter(email) {
  const submitBtn = $('#newsletterForm button[type="submit"]');
  const originalText = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Subscribing...';

  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Newsletter subscription:', email);
  showToast('Successfully subscribed to our newsletter!', 'success');

  submitBtn.disabled = false;
  submitBtn.textContent = originalText;
}

// ==========================================
// Toast Notifications
// ==========================================

function showToast(message, type = 'info') {
  // Remove existing toasts
  $$('.toast').forEach(toast => toast.remove());

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Dismiss">&times;</button>
  `;

  // Styles
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    padding: '1rem 1.5rem',
    background: type === 'success' ? 'var(--color-success)' : type === 'error' ? 'var(--color-error)' : 'var(--color-primary)',
    color: 'var(--color-white)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    zIndex: 'var(--z-tooltip)',
    animation: 'slideIn 0.3s ease',
    maxWidth: '400px'
  });

  document.body.appendChild(toast);

  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  });

  // Auto dismiss
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }
  }, 5000);
}

// Add toast animations
const toastStyles = document.createElement('style');
toastStyles.textContent = `
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(100%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideOut {
    from { opacity: 1; transform: translateX(0); }
    to { opacity: 0; transform: translateX(100%); }
  }
`;
document.head.appendChild(toastStyles);

// ==========================================
// Map Markers Interaction
// ==========================================

function initMapMarkers() {
  const markers = $$('.map-marker');
  markers.forEach(marker => {
    marker.addEventListener('click', () => {
      const tooltip = marker.dataset.tooltip;
      showToast(tooltip, 'info');
    });

    marker.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        marker.click();
      }
    });

    // Make focusable
    marker.setAttribute('tabindex', '0');
    marker.setAttribute('role', 'button');
  });
}

// ==========================================
// Parallax Effect
// ==========================================

function initParallax() {
  const heroBackground = $('.hero-background');
  const spaBackground = $('.spa-background');

  if (!heroBackground && !spaBackground) return;

  const handleScroll = throttle(() => {
    const scrolled = window.scrollY;

    if (heroBackground) {
      const heroSlides = $$('.hero-slide');
      heroSlides.forEach(slide => {
        slide.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
      });
    }

    if (spaBackground) {
      spaBackground.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
  }, 16);

  window.addEventListener('scroll', handleScroll);
}

// ==========================================
// Performance: Lazy Loading Images
// ==========================================

function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '50px 0px' });

    $$('img[data-src]').forEach(img => imageObserver.observe(img));
  }
}

// ==========================================
// Keyboard Navigation Enhancement
// ==========================================

function initKeyboardNavigation() {
  // Skip link
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.className = 'skip-link';
  skipLink.textContent = 'Skip to main content';
  document.body.insertBefore(skipLink, document.body.firstChild);

  // Add main content ID
  const main = $('main');
  if (main) main.id = 'main-content';

  // Ensure all interactive elements are focusable
  $$('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])').forEach(el => {
    if (!el.hasAttribute('tabindex') && el.tagName !== 'A' && el.tagName !== 'BUTTON' && el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA') {
      el.setAttribute('tabindex', '0');
    }
  });
}

// ==========================================
// Initialize All
// ==========================================

function init() {
  // Render dynamic content
  renderRoomCards();
  renderDiningCards();
  renderAmenities();

  // Initialize components
  initHeroSlider();
  animateCounters();
  initAOS();
  initNavigation();
  initTestimonials();
  initForms();
  initMapMarkers();
  initParallax();
  initLazyLoading();
  initKeyboardNavigation();

  // Set initial dates for booking form
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const checkin = $('#checkin');
  const checkout = $('#checkout');
  if (checkin) checkin.valueAsDate = today;
  if (checkout) checkout.valueAsDate = tomorrow;

  console.log('Grand Luxe Hotel website initialized');
}

// DOM Ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for testing
window.GrandLuxe = {
  roomData,
  diningData,
  amenityData,
  testimonialData,
  openBookingModal,
  closeBookingModal,
  showToast
};