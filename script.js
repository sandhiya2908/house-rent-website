/* ============================================
   SMARTRENT AI - HOUSE RENT PREDICTION SYSTEM
   Premium Futuristic SaaS Style JavaScript
   ============================================ */

// ===== DOM ELEMENTS =====
const loadingScreen = document.getElementById('loadingScreen');
const particlesContainer = document.getElementById('particles');
const scrollTopBtn = document.getElementById('scrollTop');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const predictionForm = document.getElementById('predictionForm');
const resultSection = document.getElementById('resultSection');
const closeResultBtn = document.getElementById('closeResult');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// ===== PARTICLE BACKGROUND =====
function createParticles() {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ===== SCROLL TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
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

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE HAMBURGER MENU =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== TYPING ANIMATION =====
const typingText = document.querySelector('.typing-text');
const phrases = ['House Rent with AI', 'Property Value Instantly', 'Market Trends Today'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}

setTimeout(typeEffect, 1000);

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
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
    });
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// ===== SCROLL REVEAL ANIMATION =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Add reveal classes to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal');
});

document.querySelectorAll('.feature-card').forEach(card => {
    card.classList.add('reveal');
});

document.querySelectorAll('.testimonial-card').forEach(card => {
    card.classList.add('reveal');
});

// ===== PREDICTION LOGIC =====
const cityBaseRates = {
    'mumbai': 35000,
    'delhi': 28000,
    'bangalore': 32000,
    'chennai': 25000,
    'hyderabad': 27000,
    'pune': 22000,
    'kolkata': 20000,
    'ahmedabad': 18000
};

const bhkMultiplier = {
    '1': 0.6,
    '2': 1,
    '3': 1.5,
    '4': 2,
    '5': 2.5
};

const furnishingMultiplier = {
    'unfurnished': 1,
    'semi-furnished': 1.2,
    'fully-furnished': 1.5
};

const parkingMultiplier = {
    'none': 1,
    '2-wheeler': 1.05,
    '4-wheeler': 1.15,
    'both': 1.2
};

const floorMultiplier = {
    'ground': 0.95,
    '1-5': 1,
    '6-10': 1.05,
    '11-20': 1.1,
    '20+': 1.15
};

const propertyAgeMultiplier = {
    '0-5': 1.1,
    '5-10': 1,
    '10-20': 0.95,
    '20+': 0.9
};

const tenantMultiplier = {
    'family': 1.1,
    'bachelor': 0.95,
    'any': 1
};

const amenityBonus = {
    'gym': 2000,
    'pool': 3500,
    'parking': 1500,
    'security': 1000,
    'power-backup': 800,
    'club-house': 1500
};

function calculateRent(formData) {
    let baseRent = cityBaseRates[formData.city] || 25000;
    
    // BHK multiplier
    baseRent *= bhkMultiplier[formData.bhk] || 1;
    
    // Area factor (per sq ft rate varies by city)
    const areaFactor = formData.area / 1000;
    baseRent *= areaFactor;
    
    // Bathrooms
    baseRent += (parseInt(formData.bathrooms) - 1) * 2000;
    
    // Furnishing
    baseRent *= furnishingMultiplier[formData.furnishing] || 1;
    
    // Parking
    baseRent *= parkingMultiplier[formData.parking] || 1;
    
    // Floor
    baseRent *= floorMultiplier[formData.floor] || 1;
    
    // Property age
    baseRent *= propertyAgeMultiplier[formData.propertyAge] || 1;
    
    // Tenant preference
    baseRent *= tenantMultiplier[formData.tenant] || 1;
    
    // Amenities bonus
    if (formData.amenities && formData.amenities.length > 0) {
        formData.amenities.forEach(amenity => {
            baseRent += amenityBonus[amenity] || 0;
        });
    }
    
    // Add some randomness for realism
    const randomFactor = 0.9 + Math.random() * 0.2;
    baseRent *= randomFactor;
    
    return Math.round(baseRent);
}

function generatePredictionResult(formData) {
    const estimatedRent = calculateRent(formData);
    const minRent = Math.round(estimatedRent * 0.85);
    const maxRent = Math.round(estimatedRent * 1.15);
    const confidenceScore = Math.round(92 + Math.random() * 7);
    
    // Determine demand status
    let demandStatus = 'Medium';
    if (estimatedRent > 30000) demandStatus = 'High';
    else if (estimatedRent < 15000) demandStatus = 'Low';
    
    // Determine listing velocity
    let listingVelocity = 'Medium';
    if (demandStatus === 'High') listingVelocity = 'Fast';
    else if (demandStatus === 'Low') listingVelocity = 'Slow';
    
    // Area trend
    const areaTrend = (Math.random() * 20 - 5).toFixed(1);
    
    // Recommendation
    let recommendation = 'Fair Market Value';
    if (estimatedRent < cityBaseRates[formData.city] * 0.9) {
        recommendation = 'Great Value - Below Market Average';
    } else if (estimatedRent > cityBaseRates[formData.city] * 1.1) {
        recommendation = 'Premium Pricing - Above Market Average';
    }
    
    return {
        estimatedRent,
        minRent,
        maxRent,
        confidenceScore,
        demandStatus,
        listingVelocity,
        areaTrend,
        recommendation
    };
}

// ===== FORM SUBMISSION =====
predictionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        city: document.getElementById('city').value,
        bhk: document.getElementById('bhk').value,
        area: parseInt(document.getElementById('area').value),
        bathrooms: document.getElementById('bathrooms').value,
        furnishing: document.getElementById('furnishing').value,
        parking: document.getElementById('parking').value,
        floor: document.getElementById('floor').value,
        propertyAge: document.getElementById('propertyAge').value,
        tenant: document.getElementById('tenant').value,
        amenities: []
    };
    
    // Get checked amenities
    document.querySelectorAll('.amenity-checkbox input:checked').forEach(checkbox => {
        formData.amenities.push(checkbox.value);
    });
    
    // Show loading animation on button
    const predictBtn = document.querySelector('.btn-predict');
    const originalText = predictBtn.innerHTML;
    predictBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    predictBtn.disabled = true;
    
    // Simulate AI processing
    setTimeout(() => {
        // Generate prediction
        const result = generatePredictionResult(formData);
        
        // Update result display
        document.getElementById('rentAmount').textContent = '₹' + result.estimatedRent.toLocaleString();
        document.getElementById('minRent').textContent = '₹' + result.minRent.toLocaleString();
        document.getElementById('maxRent').textContent = '₹' + result.maxRent.toLocaleString();
        document.getElementById('confidenceScore').textContent = result.confidenceScore + '%';
        document.getElementById('demandStatus').textContent = result.demandStatus;
        document.getElementById('listingVelocity').textContent = result.listingVelocity;
        document.getElementById('areaTrend').textContent = (result.areaTrend >= 0 ? '+' : '') + result.areaTrend + '%';
        document.getElementById('recommendation').innerHTML = '<i class="fas fa-star"></i> ' + result.recommendation;
        
        // Update progress circle
        const progressCircle = document.querySelector('.progress-ring-circle');
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (result.confidenceScore / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
        
        // Show result section
        resultSection.style.display = 'block';
        
        // Scroll to result
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Save to history
        saveToHistory(formData, result);
        
        // Reset button
        predictBtn.innerHTML = originalText;
        predictBtn.disabled = false;
    }, 2000);
});

// ===== CLOSE RESULT =====
closeResultBtn.addEventListener('click', () => {
    resultSection.style.display = 'none';
});

// ===== PREDICTION HISTORY =====
function saveToHistory(formData, result) {
    const history = JSON.parse(localStorage.getItem('predictionHistory') || '[]');
    
    const historyItem = {
        id: Date.now(),
        city: formData.city,
        bhk: formData.bhk,
        area: formData.area,
        rent: result.estimatedRent,
        date: new Date().toLocaleDateString()
    };
    
    history.unshift(historyItem);
    
    // Keep only last 10 predictions
    if (history.length > 10) {
        history.pop();
    }
    
    localStorage.setItem('predictionHistory', JSON.stringify(history));
    displayHistory();
}

function displayHistory() {
    const history = JSON.parse(localStorage.getItem('predictionHistory') || '[]');
    
    if (history.length === 0) {
        historySection.style.display = 'none';
        return;
    }
    
    historySection.style.display = 'block';
    historyList.innerHTML = '';
    
    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-info">
                <span><strong>City:</strong> ${item.city.charAt(0).toUpperCase() + item.city.slice(1)}</span>
                <span><strong>BHK:</strong> ${item.bhk}</span>
                <span><strong>Area:</strong> ${item.area.toLocaleString()} sq.ft</span>
                <span><strong>Date:</strong> ${item.date}</span>
            </div>
            <div class="history-price">₹${item.rent.toLocaleString()}</div>
        `;
        historyList.appendChild(historyItem);
    });
}

// Load history on page load
displayHistory();

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===== CONTACT FORM =====
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success message
    const submitBtn = e.target.querySelector('button');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    submitBtn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
    
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        e.target.reset();
    }, 3000);
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ===== CURSOR GLOW EFFECT =====
function createCursorGlow(e) {
    const glow = document.createElement('div');
    glow.style.position = 'fixed';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    glow.style.width = '20px';
    glow.style.height = '20px';
    glow.style.background = 'radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)';
    glow.style.borderRadius = '50%';
    glow.style.pointerEvents = 'none';
    glow.style.zIndex = '9999';
    glow.style.transform = 'translate(-50%, -50%)';
    glow.style.transition = 'opacity 0.5s ease';
    
    document.body.appendChild(glow);
    
    setTimeout(() => {
        glow.style.opacity = '0';
        setTimeout(() => {
            glow.remove();
        }, 500);
    }, 100);
}

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) {
        createCursorGlow(e);
    }
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    animationObserver.observe(el);
});

// ===== FLOATING ANIMATION FOR HERO CARDS =====
function animateFloatingCards() {
    const cards = document.querySelectorAll('.floating-card');
    
    cards.forEach((card, index) => {
        const duration = 4 + index;
        const delay = index * 0.5;
        card.style.animation = `floatCard ${duration}s ease-in-out ${delay}s infinite`;
    });
}

animateFloatingCards();

// ===== DYNAMIC GRADIENT ANIMATION =====
function animateGradients() {
    const gradientElements = document.querySelectorAll('.gradient-text');
    
    gradientElements.forEach(el => {
        el.style.backgroundSize = '200% 200%';
        el.style.animation = 'gradientMove 5s ease infinite';
    });
}

// Add gradient animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes gradientMove {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
`;
document.head.appendChild(style);

animateGradients();

// ===== FORM VALIDATION =====
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value) {
            isValid = false;
            input.style.borderColor = '#ff6b6b';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Add input event listeners for validation
document.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('input', () => {
        input.style.borderColor = '';
    });
});

// ===== LAZY LOADING FOR IMAGES =====
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

lazyLoadImages();

// ===== PERFORMANCE OPTIMIZATION =====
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

// Apply debounce to scroll event
const debouncedScroll = debounce(() => {
    // Scroll-related operations
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c SmartRent AI ', 'background: linear-gradient(135deg, #7b2cbf, #00d4ff); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Premium House Rent Prediction System ', 'color: #00d4ff; font-size: 14px;');

// ===== INITIALIZATION COMPLETE =====
console.log('SmartRent AI initialized successfully!');
