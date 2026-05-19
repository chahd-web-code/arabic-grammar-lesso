
function createStars() {
    const container = document.getElementById('stars-container');
    const starCount = 150; 

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 5 + 's'; 
        container.appendChild(star);
    }
}

function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = progress + '%';
}


function mouseTrail() {
    const trail = document.getElementById('mouse-trail');
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateTrail() {
        
        trailX += (mouseX - trailX) * 0.1; 
        trailY += (mouseY - trailY) * 0.1;

        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';

        requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // تكبير التأثير عند النقر
    window.addEventListener('mousedown', () => {
        trail.style.width = '20px';
        trail.style.height = '20px';
        trail.style.background = 'rgba(255, 204, 0, 0.5)'; // ذهبي عند النقر
    });
    window.addEventListener('mouseup', () => {
        trail.style.width = '10px';
        trail.style.height = '10px';
        trail.style.background = 'rgba(245, 245, 220, 0.3)';
    });
}


const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            
            const typewriter = entry.target.querySelector('.typewriter-text');
            if (typewriter && !typewriter.classList.contains('typed')) {
                typewriterEffect(typewriter);
            }
        }
    });
}, observerOptions);

// تفعيل تأثير التميل (Tilt) على العناصر المحددة
function initTilt() {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
}

// --- تأثيرات تفاعلية محددة ---

// وظيفة قلب البطاقة
function flipCard(card) {
    card.classList.toggle('flipped');
}

// وظيفة إظهار تفاصيل الإعراب
function toggleGrammarDetails() {
    const details = document.getElementById('grammar-details');
    const arrow = document.querySelector('.details-toggle .arrow');
    
    details.classList.toggle('show');
    arrow.textContent = details.classList.contains('show') ? '▲' : '▼';
}


function typewriterEffect(element) {
    const text = element.getAttribute('data-text');
    let i = 0;
    element.textContent = ''; 
    element.classList.add('typed');

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}



function heroAnimations() {
    const subtitle = document.querySelector('.subtitle');
    const btn = document.querySelector('.scroll-down-btn');
    
    setTimeout(() => {
        subtitle.style.opacity = '1';
        subtitle.style.transition = 'opacity 1s';
    }, 1000);

    setTimeout(() => {btn.style.opacity = '1';
        btn.style.transition = 'opacity 1s, var(--transition-smooth)';
    }, 2000);
}



document.addEventListener('DOMContentLoaded', () => {
    createStars();
    mouseTrail();
    initTilt();
    heroAnimations();

   
    document.querySelectorAll('.reveal-on-scroll').forEach((section) => {
        observer.observe(section);
    });

    window.addEventListener('scroll', updateProgressBar);
});

const style = document.createElement('style');
style.textContent = `
    .star {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        opacity: 0.3;
        animation: twinkle 5s infinite;
    }
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.2); }
    }
`;
document.head.appendChild(style);