// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.add('active');
    });
}

function closeMobileNav() {
    if (mobileNav) {
        mobileNav.classList.remove('active');
    }
}

// Scroll Reveal
const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// Testimonials Data
const testimonialsData = [
    { name: "Aarav Sharma", role: "School Student", text: "Digital Era has been a blessing. I earn enough during my summer breaks to buy my own gadgets!" },
    { name: "Priya Patel", role: "Housewife", text: "I never thought I could earn from home while taking care of my kids. The training is so easy to follow." },
    { name: "Rahul Verma", role: "Job Seeker", text: "While looking for a full-time job, this platform gave me the stability I needed. 100% genuine." },
    { name: "Sneha Reddy", role: "College Student", text: "The affiliate marketing tasks are my favorite. I've already earned my first ₹10,000!" },
    { name: "Ishaan Gupta", role: "Freelancer", text: "Digital Era is the most professional platform I've used. Payments are always on time." },
    { name: "Ananya Iyer", role: "Student", text: "I started with data entry and now I'm doing social media promotions. Highly recommended!" },
    { name: "Arjun Singh", role: "Competitive Exam Aspirant", text: "Flexible hours allow me to study and earn. Just 2 hours a day is enough." },
    { name: "Meera Das", role: "Home Maker", text: "The support team is amazing. They guided me through every step of the registration." },
    { name: "Vikram Malhotra", role: "Student", text: "My friends and I all work together on Digital Era. It's a great community." },
    { name: "Kavya Nair", role: "Content Creator", text: "Content sharing tasks helped me understand digital marketing better. Valuable experience." }
];

// Generate 50+ testimonials by repeating and slightly varying
function generateTestimonials(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const names = ["Aditya", "Riya", "Sahil", "Tanya", "Vivek", "Sanya", "Karan", "Nisha", "Rohan", "Pooja", "Siddharth", "Ishita", "Yash", "Divya", "Abhishek", "Roshni"];
    const roles = ["Student", "Young Professional", "Digital Marketer", "Part-timer", "College Student"];
    const feedbacks = [
        "Amazing platform for beginners!",
        "Very easy to use and reliable.",
        "I earned my first payment within a month.",
        "The best work from home opportunity in India.",
        "Daily mentorship is a game changer.",
        "Sustainable income with just 1-2 hours of work.",
        "Professional and trustworthy. Highly satisfied!",
        "Finally a genuine site that actually pays.",
        "Great support on WhatsApp. 24/7 available.",
        "Flexible timings are great for my schedule."
    ];

    let html = '';
    // First add the initial 10
    testimonialsData.forEach(t => {
        html += createTestimonialCard(t.name, t.role, t.text);
    });

    // Add 40+ more
    for (let i = 0; i < 45; i++) {
        const randomName = names[Math.floor(Math.random() * names.length)] + " " + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + ".";
        const randomRole = roles[Math.floor(Math.random() * roles.length)];
        const randomText = feedbacks[Math.floor(Math.random() * feedbacks.length)] + " Digital Era is " + (i % 2 === 0 ? "awesome" : "life changing") + "!";
        html += createTestimonialCard(randomName, randomRole, randomText);
    }

    container.innerHTML = html;
}

function createTestimonialCard(name, role, text) {
    return `
        <div class="testimonial-card" data-aos="fade-up">
            <div class="testimonial-header">
                <div class="testimonial-avatar">${name.charAt(0)}</div>
                <div class="testimonial-info">
                    <h4>${name}</h4>
                    <p>${role}</p>
                </div>
            </div>
            <p class="testimonial-text">"${text}"</p>
            <div style="color: #fbbf24; margin-top: 10px;">
                <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24;"></i>
                <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24;"></i>
                <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24;"></i>
                <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24;"></i>
                <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24;"></i>
            </div>
        </div>
    `;
}

// FAQ Toggles
function setupFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            item.classList.toggle('active');
            
            // Close other FAQs
            document.querySelectorAll('.faq-item').forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
        });
    });
}

// Initialize based on page
document.addEventListener('DOMContentLoaded', () => {
    generateTestimonials('testimonials-container');
    setupFAQ();
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
