// Background Hearts Generator
function createHearts() {
    const container = document.getElementById('bg-hearts');
    const heartSymbols = ['❤️', '💜', '💖', '💗'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        
        container.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 6000);
    }, 400);
}

// Navigation Logic
function nextScreen(num) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });

    const target = document.getElementById(`screen-${num}`);
    if (target) {
        target.classList.add('active');
        target.style.display = 'flex';
        
        // Force a reflow to ensure animations trigger properly
        void target.offsetWidth; 
    }
}

// Runaway Button Logic
function moveButton(btn) {
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.position = 'fixed';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

// Final Celebration
function celebrate() {
    nextScreen(5);
    
    // Initial big burst
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Continuous "Falling Stars" (ends after 5 seconds)
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 2,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ffcc00', '#ffffff']
        });
        confetti({
            particleCount: 2,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ffcc00', '#ffffff']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Initialize
createHearts();