let currentSection = 'bakery';

document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('loaded');
    
    setTimeout(() => {
        showSection('bakery');
    }, 300);
});

function showSection(sectionId) {
    const sections = document.querySelectorAll('.food-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeButton = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        setTimeout(() => {
            targetSection.classList.add('active');
            
            const cards = targetSection.querySelectorAll('.product-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }
    
    currentSection = sectionId;
    smoothScrollToTop();
}

function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function vibrate() {
    if ('vibrate' in navigator) {
        navigator.vibrate(50);
    }
}

document.addEventListener('click', (event) => {
    if (event.target.matches('button') || event.target.closest('button')) {
        vibrate();
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const sections = ['bakery', 'dumplings', 'salads', 'main', 'desserts', 'snacks'];
    const currentIndex = sections.indexOf(currentSection);
    const swipeThreshold = 50;
    
    if (touchEndX < touchStartX - swipeThreshold) {
        if (currentIndex < sections.length - 1) {
            showSection(sections[currentIndex + 1]);
        }
    }
    
    if (touchEndX > touchStartX + swipeThreshold) {
        if (currentIndex > 0) {
            showSection(sections[currentIndex - 1]);
        }
    }
}