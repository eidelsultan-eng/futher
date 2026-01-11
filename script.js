// Order Now Function
function orderNow(productName) {
    alert(`شكراً لاهتمامك بمنتج: ${productName}. سيتم توجيهك الآن لقسم التواصل مع قصر الإمام لإتمام طلبك.`);
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href');
        document.querySelector(sectionId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Window Scroll Header Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.8rem 5%';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        header.style.padding = '1.5rem 5%';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for Reveal Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .category-card, .section-title').forEach(el => {
    el.style.opacity = '0'; // Initial state for observer
    observer.observe(el);
});

// Dynamic hover effect for buttons (extra polish)
const buttons = document.querySelectorAll('.btn, .whatsapp-btn');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker Registered'))
            .catch(err => console.log('Service Worker registration failed: ', err));
    });
}

