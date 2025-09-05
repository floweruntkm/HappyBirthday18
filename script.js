// DOM Elements
const startBtn = document.getElementById('startBtn');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const messageSection = document.getElementById('messageSection');
const gallerySection = document.getElementById('gallerySection');
const wishesSection = document.getElementById('wishesSection');
const birthdayDate = document.getElementById('birthdayDate');
const photoCards = document.querySelectorAll('.photo-card');

// State
let musicPlaying = false;
let sectionsRevealed = false;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    setupIntersectionObserver();
    displayBirthdayDate();
});

function initializePage() {
    // Hide sections initially
    messageSection.style.display = 'none';
    gallerySection.style.display = 'none';
    wishesSection.style.display = 'none';
    
    // Set up music
    backgroundMusic.volume = 0.3;
    
    console.log('Birthday website initialized successfully!');
}

function setupEventListeners() {
    // Start button
    startBtn.addEventListener('click', revealSections);
    
    // Music toggle
    musicToggle.addEventListener('click', toggleMusic);
    
    // Photo cards
    photoCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            showPhotoMessage(index + 1);
        });
    });
    
    // Keyboard events
    document.addEventListener('keydown', handleKeyPress);
}

function revealSections() {
    if (sectionsRevealed) return;
    
    sectionsRevealed = true;
    startBtn.textContent = 'Maacihh Sayang 💖';
    startBtn.disabled = true;
    startBtn.style.opacity = '0.7';
    
    // Reveal sections with delay
    setTimeout(() => {
        messageSection.style.display = 'block';
        messageSection.classList.add('section-visible', 'fade-in');
    }, 800);
    
    setTimeout(() => {
        gallerySection.style.display = 'block';
        gallerySection.classList.add('section-visible', 'fade-in');
    }, 1600);
    
    setTimeout(() => {
        wishesSection.style.display = 'block';
        wishesSection.classList.add('section-visible', 'fade-in');
    }, 2400);
    
    // Auto-play music
    if (!musicPlaying) {
        setTimeout(() => {
            toggleMusic();
        }, 1000);
    }
    
    // Smooth scroll to message section
    setTimeout(() => {
        messageSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 1200);
    
    console.log('Birthday sections revealed!');
}

function toggleMusic() {
    const musicIcon = document.querySelector('.music-icon');
    const musicText = document.querySelector('.music-text');
    
    if (musicPlaying) {
        backgroundMusic.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        musicPlaying = false;
        console.log('Music paused');
    } else {
        backgroundMusic.currentTime = 0;
        backgroundMusic.play();
        musicIcon.textContent = '🎶';
        musicText.textContent = 'Stop Music';
        musicPlaying = true;
        console.log('Music playing');
    }
}

function playBirthdayTune() {
    // Simple birthday melody using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Birthday song notes (simplified)
    const notes = [
        { freq: 261.63, duration: 0.5 }, // C
        { freq: 261.63, duration: 0.5 }, // C
        { freq: 293.66, duration: 1.0 }, // D
        { freq: 261.63, duration: 1.0 }, // C
        { freq: 349.23, duration: 1.0 }, // F
        { freq: 329.63, duration: 2.0 }, // E
    ];
    
    let currentTime = audioContext.currentTime;
    
    notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(note.freq, currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
        
        oscillator.start(currentTime);
        oscillator.stop(currentTime + note.duration);
        
        currentTime += note.duration;
    });
    
    // Loop the tune
    setTimeout(() => {
        if (musicPlaying) {
            playBirthdayTune();
        }
    }, currentTime * 1000);
}

function showPhotoMessage(photoNumber) {
    const messages = [
        "Foto kita di saat jadian! 😊📸💕",
        "Senyumanmu di foto ini selalu membuatku bahagia 😊✨",
        "Momen ter gong saat pdktan tapi berasa pacaran🌟💖",
        "Calon masa depan nya andre nih seng🎈💫",
        "Calon masa depan kamu nih seng 🌈💕",
        "Lucu, Cantik, Gemezzz 💖🌹"
    ];
    
    const message = messages[photoNumber - 1];
    
    // Create modal-like alert
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-emoji">📷</div>
            <p class="modal-message">${message}</p>
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">Tutup ❤️</button>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(20px);
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        margin: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    `;
    
    const modalEmoji = modal.querySelector('.modal-emoji');
    modalEmoji.style.cssText = `
        font-size: 3rem;
        margin-bottom: 1rem;
    `;
    
    const modalMessage = modal.querySelector('.modal-message');
    modalMessage.style.cssText = `
        font-size: 1.2rem;
        color: #333;
        margin-bottom: 2rem;
        line-height: 1.6;
        font-weight: 500;
    `;
    
    const modalClose = modal.querySelector('.modal-close');
    modalClose.style.cssText = `
        background: linear-gradient(45deg, #ff6b9d, #ff8e8e);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(modal);
    
    console.log(`Photo ${photoNumber} clicked - message displayed`);
}

function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
            }
        });
    }, observerOptions);
    
    // Observe sections when they're visible
    setTimeout(() => {
        if (messageSection.style.display !== 'none') {
            observer.observe(messageSection);
        }
        if (gallerySection.style.display !== 'none') {
            observer.observe(gallerySection);
        }
        if (wishesSection.style.display !== 'none') {
            observer.observe(wishesSection);
        }
    }, 3000);
}

function displayBirthdayDate() {
    birthdayDate.textContent = "Hari Spesial: Senin, 29-September-2007";
}

function handleKeyPress(event) {
    switch(event.key) {
        case ' ':
        case 'Enter':
            if (!sectionsRevealed) {
                event.preventDefault();
                revealSections();
            }
            break;
        case 'm':
        case 'M':
            event.preventDefault();
            toggleMusic();
            break;
        case 'Escape':
            // Close any open modals
            const modals = document.querySelectorAll('.photo-modal');
            modals.forEach(modal => modal.remove());
            break;
    }
}

// Add some fun interactions
function createRandomHearts() {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
        position: fixed;
        font-size: 1.5rem;
        pointer-events: none;
        z-index: 1000;
        animation: heartFloat 3s ease-out forwards;
    `;
    
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 3000);
}

// Add heart animation CSS
const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes heartFloat {
        to {
            transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyle);

// Create hearts periodically after sections are revealed
setInterval(() => {
    if (sectionsRevealed && Math.random() > 0.8) {
        createRandomHearts();
    }
}, 2000);

// Console birthday message
console.log(`
    🎂✨ SELAMAT ULANG TAHUN! ✨🎂
    
    Website ini dibuat khusus dengan cinta ❤️
    Semoga hari spesialmu penuh kebahagiaan!
    
    Kontrol:
    - Spasi/Enter: Mulai kejutan
    - M: Toggle musik
    - Escape: Tutup modal
    - Klik foto: Lihat pesan khusus
    
    🎈🎉🎁💕
`);