// ===================================
// ACCESSIBLE E-COMMERCE JAVASCRIPT
// Designed for visually impaired users
// ===================================

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    initAccessibilityControls();
    initCart();
    initProductInteractions();
    initKeyboardNavigation();
    initAudioFeedback();
    loadUserPreferences();
});

// ===================================
// ACCESSIBILITY CONTROLS
// ===================================

let audioEnabled = true;
let fontSize = 'normal'; // normal, large, xlarge

function initAccessibilityControls() {
    // High Contrast Toggle
    const contrastBtn = document.getElementById('toggle-contrast');
    if (contrastBtn) {
        contrastBtn.addEventListener('click', toggleHighContrast);
    }

    // Font Size Controls
    const increaseFontBtn = document.getElementById('increase-font');
    const decreaseFontBtn = document.getElementById('decrease-font');

    if (increaseFontBtn) {
        increaseFontBtn.addEventListener('click', increaseFontSize);
    }

    if (decreaseFontBtn) {
        decreaseFontBtn.addEventListener('click', decreaseFontSize);
    }

    // Audio Feedback Toggle
    const audioBtn = document.getElementById('toggle-audio');
    if (audioBtn) {
        audioBtn.addEventListener('click', toggleAudioFeedback);
    }

    // Read Page Button
    const readPageBtn = document.getElementById('read-page');
    if (readPageBtn) {
        readPageBtn.addEventListener('click', readPageContent);
    }
}

function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');

    announce(isHighContrast ? 'High contrast mode enabled' : 'High contrast mode disabled');
    playSound(isHighContrast ? 'on' : 'off');

    // Save preference
    localStorage.setItem('highContrast', isHighContrast);

    // Update button state
    const btn = document.getElementById('toggle-contrast');
    if (btn) {
        btn.classList.toggle('active', isHighContrast);
        btn.setAttribute('aria-pressed', isHighContrast);
    }
}

function increaseFontSize() {
    if (fontSize === 'normal') {
        fontSize = 'large';
        document.body.classList.add('font-large');
        announce('Font size increased to large');
    } else if (fontSize === 'large') {
        fontSize = 'xlarge';
        document.body.classList.remove('font-large');
        document.body.classList.add('font-xlarge');
        announce('Font size increased to extra large');
    } else {
        announce('Font size is already at maximum');
        playSound('error');
        return;
    }

    playSound('success');
    localStorage.setItem('fontSize', fontSize);
}

function decreaseFontSize() {
    if (fontSize === 'xlarge') {
        fontSize = 'large';
        document.body.classList.remove('font-xlarge');
        document.body.classList.add('font-large');
        announce('Font size decreased to large');
    } else if (fontSize === 'large') {
        fontSize = 'normal';
        document.body.classList.remove('font-large');
        announce('Font size decreased to normal');
    } else {
        announce('Font size is already at minimum');
        playSound('error');
        return;
    }

    playSound('success');
    localStorage.setItem('fontSize', fontSize);
}

function toggleAudioFeedback() {
    audioEnabled = !audioEnabled;
    const btn = document.getElementById('toggle-audio');

    if (btn) {
        btn.classList.toggle('active', audioEnabled);
        btn.setAttribute('aria-pressed', audioEnabled);
    }

    announce(audioEnabled ? 'Audio feedback enabled' : 'Audio feedback disabled');
    localStorage.setItem('audioEnabled', audioEnabled);
}

// ===================================
// TEXT-TO-SPEECH
// ===================================

let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

function readPageContent() {
    if (!speechSynthesis) {
        announce('Text-to-speech is not supported in your browser');
        return;
    }

    // Stop any ongoing speech
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        announce('Stopped reading');
        return;
    }

    // Get main content
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Extract text content
    let textToRead = '';

    // Get headings and paragraphs
    const elements = mainContent.querySelectorAll('h1, h2, h3, p, li, .product-title, .product-description');
    elements.forEach(element => {
        const text = element.textContent.trim();
        if (text) {
            textToRead += text + '. ';
        }
    });

    if (!textToRead) {
        announce('No content to read');
        return;
    }

    // Create utterance
    currentUtterance = new SpeechSynthesisUtterance(textToRead);
    currentUtterance.rate = 1.1; // Normal to slightly faster for efficiency
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;

    currentUtterance.onstart = function () {
        announce('Started reading page content');
    };

    currentUtterance.onend = function () {
        announce('Finished reading page content');
    };

    currentUtterance.onerror = function (event) {
        announce('Error reading content: ' + event.error);
    };

    speechSynthesis.speak(currentUtterance);
}

function speak(text, priority = false) {
    if (!speechSynthesis || !audioEnabled) return;

    if (priority && speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1; // Slightly faster for responsiveness
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.speak(utterance);
}

// ===================================
// CART FUNCTIONALITY
// ===================================

let cart = [];

function initCart() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }

    // Add event listeners to all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

function handleAddToCart(event) {
    const button = event.currentTarget;
    const productId = button.getAttribute('data-product-id');
    const productName = button.getAttribute('data-product-name');
    const productPrice = parseFloat(button.getAttribute('data-product-price'));

    // Add to cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
        announce(`Increased quantity of ${productName} to ${existingItem.quantity}`);
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
        announce(`Added ${productName} to cart. Price: ₹${productPrice.toFixed(2)}`);
    }

    // Save cart
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update UI
    updateCartCount();

    // Visual feedback
    button.textContent = 'Added!';
    button.style.background = 'var(--success-color)';
    playSound('success');

    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.background = '';
    }, 2000);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        cartCountElement.setAttribute('aria-label', `${totalItems} items in cart`);
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ===================================
// PRODUCT INTERACTIONS
// ===================================

function initProductInteractions() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        // Add keyboard interaction
        card.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                const addToCartBtn = card.querySelector('.add-to-cart');
                if (addToCartBtn) {
                    addToCartBtn.click();
                }
            }
        });

        // Announce product details on focus
        card.addEventListener('focus', function () {
            const title = card.querySelector('.product-title')?.textContent;
            const price = card.querySelector('.product-price')?.textContent;
            const rating = card.querySelector('.product-rating .sr-only')?.textContent;

            if (title && price) {
                const announcement = `${title}. ${price}. ${rating || ''}`;
                announce(announcement);
            }
        });
    });

    // Feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                const heading = card.querySelector('h3')?.textContent;
                const description = card.querySelector('p')?.textContent;

                if (heading && description) {
                    speak(`${heading}. ${description}`);
                }
            }
        });
    });
}

// ===================================
// KEYBOARD NAVIGATION
// ===================================

function initKeyboardNavigation() {
    // Global keyboard shortcuts
    document.addEventListener('keydown', function (event) {
        // Alt + H: Go to home
        if (event.altKey && event.key === 'h') {
            event.preventDefault();
            window.location.href = 'index.html';
            announce('Navigating to home page');
        }

        // Alt + P: Go to products
        if (event.altKey && event.key === 'p') {
            event.preventDefault();
            window.location.href = 'products.html';
            announce('Navigating to products page');
        }

        // Alt + C: Go to cart
        if (event.altKey && event.key === 'c') {
            event.preventDefault();
            window.location.href = 'cart.html';
            announce('Navigating to cart page');
        }

        // Alt + 1: Toggle high contrast
        if (event.altKey && event.key === '1') {
            event.preventDefault();
            toggleHighContrast();
        }

        // Alt + 2: Increase font size
        if (event.altKey && event.key === '2') {
            event.preventDefault();
            increaseFontSize();
        }

        // Alt + 3: Decrease font size
        if (event.altKey && event.key === '3') {
            event.preventDefault();
            decreaseFontSize();
        }

        // Alt + R: Read page
        if (event.altKey && event.key === 'r') {
            event.preventDefault();
            readPageContent();
        }
    });

    // Announce keyboard shortcuts on first visit in the session
    if (!sessionStorage.getItem('shortcutsAnnounced')) {
        setTimeout(() => {
            announce('Quick shortcuts: Alt plus H for Home, P for Products, C for Cart, R to Read. Full instructions available in the accessibility menu.', 'assertive');
            sessionStorage.setItem('shortcutsAnnounced', 'true');
        }, 1500);
    }
}

// ===================================
// AUDIO FEEDBACK
// ===================================

// Web Audio API for sound effects
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioContext;

function initAudioFeedback() {
    // Initialize audio context on first user interaction
    document.addEventListener('click', function initAudio() {
        if (!audioContext) {
            audioContext = new AudioContext();
        }
        document.removeEventListener('click', initAudio);
    }, { once: true });
}

function playSound(type) {
    if (!audioEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Different sounds for different actions
    switch (type) {
        case 'success':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;

        case 'error':
            oscillator.frequency.value = 200;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
            break;

        case 'on':
            oscillator.frequency.value = 600;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
            break;

        case 'off':
            oscillator.frequency.value = 400;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
            break;

        default:
            oscillator.frequency.value = 500;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
    }
}

// ===================================
// ANNOUNCEMENTS (ARIA Live Region)
// ===================================

function announce(message, priority = 'polite') {
    const announcementDiv = document.getElementById('announcements');
    if (!announcementDiv) return;

    // Update aria-live priority
    announcementDiv.setAttribute('aria-live', priority);

    // Clear previous announcement
    announcementDiv.textContent = '';

    // Add new announcement after a brief delay to ensure screen readers pick it up
    setTimeout(() => {
        announcementDiv.textContent = message;
    }, 100);

    // Also speak it if audio is enabled
    if (audioEnabled) {
        speak(message);
    }
}

// ===================================
// USER PREFERENCES
// ===================================

function loadUserPreferences() {
    // Load high contrast preference
    const highContrast = localStorage.getItem('highContrast') === 'true';
    if (highContrast) {
        document.body.classList.add('high-contrast');
        const btn = document.getElementById('toggle-contrast');
        if (btn) {
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        }
    }

    // Load font size preference
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        fontSize = savedFontSize;
        if (fontSize === 'large') {
            document.body.classList.add('font-large');
        } else if (fontSize === 'xlarge') {
            document.body.classList.add('font-xlarge');
        }
    }

    // Load audio preference
    const savedAudioEnabled = localStorage.getItem('audioEnabled');
    if (savedAudioEnabled !== null) {
        audioEnabled = savedAudioEnabled === 'true';
        const btn = document.getElementById('toggle-audio');
        if (btn) {
            btn.classList.toggle('active', audioEnabled);
            btn.setAttribute('aria-pressed', audioEnabled);
        }
    }
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

function formatPrice(price) {
    return `₹${price.toFixed(2)}`;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// ===================================
// FORM VALIDATION (for future pages)
// ===================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Export functions for use in other pages
window.AccessShop = {
    announce,
    speak,
    playSound,
    formatPrice,
    formatCurrency,
    validateEmail,
    validatePhone,
    cart,
    getCartTotal,
    updateCartCount
};
