// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Animate numbers counter
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    
    numbers.forEach(number => {
        const target = parseFloat(number.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            number.textContent = current.toFixed(current === Math.floor(current) ? 0 : 2);
        }, 30);
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate skill bars
            if (entry.target.classList.contains('skill-progress')) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
            }
            
            // Animate hero stats
            if (entry.target.closest('.hero')) {
                animateNumbers();
            }
            
            // Add animation class
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.skill-progress, .hero, .project-card, .highlight, .skill-category').forEach(el => {
    observer.observe(el);
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// AI Chat Widget Functionality
const aiChatToggle = document.getElementById('aiChatToggle');
const aiChatContainer = document.getElementById('aiChatContainer');
const aiChatClose = document.getElementById('aiChatClose');
const aiChatInput = document.getElementById('aiChatInput');
const aiChatSend = document.getElementById('aiChatSend');
const aiChatMessages = document.getElementById('aiChatMessages');

// Toggle AI Chat
aiChatToggle.addEventListener('click', () => {
    aiChatContainer.classList.toggle('active');
});

// Close AI Chat
aiChatClose.addEventListener('click', () => {
    aiChatContainer.classList.remove('active');
});

// AI Chat responses database (based on your resume)
const aiResponses = {
    // Technical Skills
    'java': "Arnnav has strong proficiency in Java (90% skill level). He's used it for the Airport Management System project with MySQL integration.",
    'python': "Arnnav is proficient in Python (85% skill level) with good understanding of OOP concepts and problem-solving.",
    'c++': "Arnnav has completed C++ internship training at ICSM Institute, Bhubaneswar. He learned variables, loops, functions, and OOP concepts.",
    'html': "Arnnav has HTML training from ICSM Institute. He can create web pages with forms, tables, lists, and proper structure.",
    'mysql': "Arnnav has worked with MySQL in the Airport Management System for flight scheduling, passenger registration, and ticket booking.",
    'skills': "Arnnav's key skills: Java, Python, C/C++, HTML/JavaScript, MySQL/Oracle, Data Structures & Algorithms, OOP, Linux basics.",

    // Projects
    'weather': "Weather Monitoring System (2024): IoT project using Arduino, DHT11 sensor, ESP8266. Real-time temperature/humidity monitoring with web dashboard.",
    'airport': "Airport Management System (2025): Java + MySQL application for flight scheduling, passenger registration, ticket booking. Improves operational efficiency.",
    'projects': "Arnnav's projects: 1) Weather Monitoring System (IoT) 2) Airport Management System (Java/MySQL)",

    // Education & Experience
    'education': "B.Tech CSE from NIST University, Bharampur, Odisha (2024-2028, CGPA 7.41). Class XII: 68%, Class X: 84%.",
    'internship': "Software Development Intern at ICSM, Bhubaneswar. Learned C++ programming and HTML web development fundamentals.",
    'certifications': "C++ & HTML Internship Training from ICSM Institute, Bhubaneswar (2025).",

    // Achievements
    'leetcode': "Solved 500+ problems on LeetCode, demonstrating strong problem-solving and DSA skills.",
    'hackathon': "Secured 10th rank in SIMS Hackathon.",
    'achievements': "500+ LeetCode problems, 10th rank in SIMS Hackathon.",

    // Contact & Personal
    'contact': "Phone: +91-6371132482 | Email: arnnavpanda@gmail.com | LinkedIn: linkedin.com/in/arnnav-panda-583a85324 | Location: Bharampur, Odisha",
    'phone': "+91-6371132482",
    'email': "arnnavpanda@gmail.com",

    // Default responses
    'default': "I'm Arnnav's AI assistant. Ask me about his skills (Java/Python/C++), projects (Weather System/Airport Management), LeetCode (500+ problems), education (B.Tech CSE, CGPA 7.41), or contact details!",
    'hello': "Hi! Ask me about Arnnav's technical skills, projects, LeetCode achievements, or anything from his resume!",
    'help': "I can answer about: skills, projects, education, internships, LeetCode, hackathons, or contact info. Try: 'Tell me about Java skills' or 'What projects has he done?'"
};

// AI Chat send message
function sendAIMessage() {
    const message = aiChatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    aiChatInput.value = '';

    // Generate AI response
    setTimeout(() => {
        const response = getAIResponse(message.toLowerCase());
        addMessage(response, 'bot');
    }, 1000);
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            ${sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>'}
        </div>
        <div class="message-content">${text}</div>
    `;
    
    aiChatMessages.appendChild(messageDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

// Get AI response based on keywords
function getAIResponse(message) {
    const keywords = Object.keys(aiResponses);
    
    for (let keyword of keywords) {
        if (message.includes(keyword)) {
            return aiResponses[keyword];
        }
    }
    
    return aiResponses.default;
}

// Event listeners for AI Chat
aiChatSend.addEventListener('click', sendAIMessage);
aiChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendAIMessage();
    }
});

// Close chat when clicking outside
document.addEventListener('click', (e) => {
    if (!aiChatWidget.contains(e.target)) {
        aiChatContainer.classList.remove('active');
    }
});

// Preload animations on page load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Initialize skill bars at 0%
    document.querySelectorAll('.skill-progress').forEach(bar => {
        bar.style.width = '0%';
    });
});

// Typewriter effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Uncomment below for typewriter effect
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     const fullText = heroTitle.textContent;
//     typeWriter(heroTitle, fullText, 80);
// });

// Scroll reveal animations
const scrollReveal = {
    distance: '20px',
    duration: 800,
    delay: 200,
    easing: 'cubic-bezier(0.5, 0, 0.5, 1)'
};

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Performance optimization - throttle scroll events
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

window.addEventListener('scroll', throttle(() => {
    // Navbar and parallax handled here
}, 16));

// Export for potential external use
window.ArnnavPortfolio = {
    animateNumbers,
    sendAIMessage,
    getAIResponse
};

console.log('🎉 Arnnav Panda Portfolio loaded successfully!');
console.log('💼 AI Interview Assistant ready for recruiters!');