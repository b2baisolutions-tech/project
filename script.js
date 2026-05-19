// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===================================
// Header Scroll Effect
// ===================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===================================
// Chat Widget Functionality
// ===================================
const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');
const chatMessages = document.getElementById('chatMessages');

// Bot responses
const botResponses = {
    greeting: [
        "Welcome! What brings you here today?",
        "Great to meet you! How can I assist you?"
    ],
    interest: [
        "That's great! Tell me more about your needs.",
        "Interesting! I can definitely help with that.",
        "I'd love to help! Can you provide more details?"
    ],
    default: [
        "That sounds good! What else can I help with?",
        "Absolutely! Tell me more.",
        "Got it! Anything else you'd like to know?"
    ],
    features: [
        "Yes! We support 24/7 availability, lead qualification, and appointment booking.",
        "Our system uses AI to qualify leads and handle customer inquiries automatically."
    ],
    pricing: [
        "We have flexible plans starting at $99/month for small businesses, up to custom enterprise solutions.",
        "Our Professional plan at $299/month is great for growing teams with advanced features."
    ]
};

// Get bot response based on keywords
function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return botResponses.greeting[Math.floor(Math.random() * botResponses.greeting.length)];
    } 
    else if (lowerMessage.includes('interested') || lowerMessage.includes('interested') || lowerMessage.includes('feature')) {
        return botResponses.interest[Math.floor(Math.random() * botResponses.interest.length)];
    }
    else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('plan')) {
        return botResponses.pricing[Math.floor(Math.random() * botResponses.pricing.length)];
    }
    else if (lowerMessage.includes('feature') || lowerMessage.includes('capability') || lowerMessage.includes('how')) {
        return botResponses.features[Math.floor(Math.random() * botResponses.features.length)];
    }
    else {
        return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
    }
}

// Add message to chat
function addMessage(content, isBot = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isBot ? 'bot-message' : 'user-message'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
function sendMessage() {
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, false);
    chatInput.value = '';
    
    // Disable send button during bot response
    sendButton.disabled = true;
    
    // Simulate bot typing delay
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, true);
        sendButton.disabled = false;
        chatInput.focus();
    }, 800);
}

// Event listeners for sending messages
sendButton.addEventListener('click', sendMessage);

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !sendButton.disabled) {
        sendMessage();
    }
});

// Focus chat input when page loads
window.addEventListener('load', () => {
    chatInput.focus();
});

// ===================================
// Scroll Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.step-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// Pricing Card Hover Effects
// ===================================
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// ===================================
// Button Ripple Effect
// ===================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Get button position
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create ripple element
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Form Validation (if form is added later)
// ===================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
    return re.test(phone);
}

// ===================================
// Console Easter Egg
// ===================================
console.log('%c🤖 Olivia AI', 'font-size: 24px; font-weight: bold; color: #00d9a3;');
console.log('%cYour 24/7 Lead Qualification Agent', 'font-size: 14px; color: #999;');
console.log('%cBuilt with ❤️ and AI', 'font-size: 12px; color: #00d9a3;');

// ===================================
// Performance Monitoring
// ===================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page load time: ${pageLoadTime}ms`);
        }, 0);
    });
}

// ===================================
// Mobile Menu Toggle (expandable in future)
// ===================================
function handleMobileMenu() {
    if (window.innerWidth <= 768) {
        // Mobile menu logic can be added here
        console.log('Mobile view detected');
    }
}

window.addEventListener('resize', handleMobileMenu);
handleMobileMenu();

// ===================================
// Initialize on DOM Load
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Olivia AI website loaded successfully!');
    
    // Add any initialization code here
    // - Load external data
    // - Initialize third-party libraries
    // - Set up event listeners
});

// ===================================
// Utility Functions
// ===================================

// Copy to clipboard
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    console.log('Copied to clipboard:', text);
}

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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Track user interactions (for analytics)
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    
    // Send to analytics service
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('button_click', {
            button_text: this.textContent,
            button_class: this.className
        });
    });
});

// ===================================
// Service Worker Registration (PWA)
// ===================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you have a service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ===================================
// Intersection Observer for images (lazy loading)
// ===================================
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// Error Handling
// ===================================
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Send error to error tracking service
    // Sentry.captureException(event.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled rejection:', event.reason);
    // Send to error tracking service
});
