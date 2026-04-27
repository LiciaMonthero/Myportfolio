// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Contact Button Toast Notification
    const contactBtn = document.getElementById('contactBtn');
    const toast = document.getElementById('toast');

    if (contactBtn && toast) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Set toast message and show it
            toast.textContent = "Thanks for reaching out! Opening mail client...";
            toast.classList.add('show');
            
            // Try to open mailto after a short delay
            setTimeout(() => {
                window.location.href = "mailto:licia@example.com";
            }, 1000);

            // Hide toast after 3 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    }

    // Smooth Scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple scroll animation for skill cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.skill-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });
});

// For backward compatibility with inline onclick
window.showMessage = function(e) {
    if(e) e.preventDefault();
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = "Redirecting to LinkedIn...";
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
};
