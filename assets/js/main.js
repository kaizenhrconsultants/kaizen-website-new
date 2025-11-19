// 1. Mobile Menu Logic
const btn = document.getElementById('menu-btn');
const nav = document.getElementById('menu');

if(btn && nav) {
    btn.addEventListener('click', () => {
        nav.classList.toggle('hidden');
        nav.classList.toggle('flex');
    });
}

// 2. FAQ Accordion Logic
document.querySelectorAll('.faq-toggle').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const icon = button.querySelector('.faq-icon');
        
        // Close others
        document.querySelectorAll('.faq-answer').forEach(item => {
            if(item !== answer) item.classList.add('hidden');
        });
        document.querySelectorAll('.faq-icon').forEach(i => {
            if(i !== icon) i.style.transform = 'rotate(0deg)';
        });

        // Toggle current
        if (answer.classList.contains('hidden')) {
            answer.classList.remove('hidden');
            if(icon) icon.style.transform = 'rotate(180deg)';
        } else {
            answer.classList.add('hidden');
            if(icon) icon.style.transform = 'rotate(0deg)';
        }
    });
});

// 3. Scroll Reveal Observer (The Animation Engine)
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before bottom
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Watch all elements with 'reveal' class
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
});