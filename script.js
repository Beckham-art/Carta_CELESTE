/* ═══════════════════════════════════════════════════════════════
   🌹 Carta de Amor para Celeste — JavaScript
   Animaciones, efectos interactivos y magia ✨
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Preloader ──
  initPreloader();

  // ── Background Effects ──
  createStars();
  createFloatingParticles();

  // ── Scroll Animations ──
  initScrollAnimations();

  // ── Interactive Elements ──
  initLightbox();
  initHeartButton();
  initMusicToggle();

  // ── Parallax Effect ──
  initParallax();
});

/* ═══════════════════════════════════════
   PRELOADER
   ═══════════════════════════════════════ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 800);
    }, 2000);
  });
}

/* ═══════════════════════════════════════
   STARRY BACKGROUND
   ═══════════════════════════════════════ */
function createStars() {
  const container = document.getElementById('stars');
  const starCount = window.innerWidth < 768 ? 60 : 120;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');

    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 2 + 1;
    const duration = Math.random() * 4 + 2;
    const delay = Math.random() * 4;

    star.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      --duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;

    // Some stars with color tints
    if (Math.random() > 0.7) {
      const colors = ['#f4a5b5', '#d4a574', '#b8a9d4', '#e8778a'];
      star.style.background = colors[Math.floor(Math.random() * colors.length)];
    }

    container.appendChild(star);
  }
}

/* ═══════════════════════════════════════
   FLOATING PARTICLES (Petals & Hearts)
   ═══════════════════════════════════════ */
function createFloatingParticles() {
  const container = document.getElementById('particles');
  const particleCount = window.innerWidth < 768 ? 15 : 25;

  function spawnParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const isHeart = Math.random() > 0.5;
    const x = Math.random() * 100;
    const size = Math.random() * 8 + 6;
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 5;

    if (isHeart) {
      particle.innerHTML = ['💖', '💗', '💕', '🌸', '🩷', '✨', '🌹'][Math.floor(Math.random() * 7)];
      particle.style.cssText = `
        left: ${x}%;
        font-size: ${size + 6}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
    } else {
      const colors = [
        'rgba(232, 119, 138, 0.6)',
        'rgba(184, 51, 106, 0.5)',
        'rgba(212, 165, 116, 0.5)',
        'rgba(244, 165, 181, 0.6)',
        'rgba(184, 169, 212, 0.4)'
      ];
      particle.style.cssText = `
        left: ${x}%;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
    }

    container.appendChild(particle);

    // Remove and re-spawn after animation completes
    setTimeout(() => {
      particle.remove();
      spawnParticle();
    }, (duration + delay) * 1000);
  }

  for (let i = 0; i < particleCount; i++) {
    setTimeout(() => spawnParticle(), Math.random() * 5000);
  }
}

/* ═══════════════════════════════════════
   SCROLL ANIMATIONS (Intersection Observer)
   ═══════════════════════════════════════ */
function initScrollAnimations() {
  // Sections fade-in
  const sections = document.querySelectorAll('.section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  sections.forEach(section => sectionObserver.observe(section));

  // Reason items staggered animation
  const reasonItems = document.querySelectorAll('.reason-item');
  const reasonObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Find the index of this item in the list for stagger
        const allItems = Array.from(reasonItems);
        const itemIndex = allItems.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, itemIndex * 150);
        reasonObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reasonItems.forEach(item => reasonObserver.observe(item));

  // Dividers fade-in
  const dividers = document.querySelectorAll('.divider');
  const dividerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1)';
        dividerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  dividers.forEach(div => {
    div.style.opacity = '0';
    div.style.transform = 'scale(0.8)';
    div.style.transition = 'all 0.8s ease';
    dividerObserver.observe(div);
  });
}

/* ═══════════════════════════════════════
   LIGHTBOX (Photo Gallery)
   ═══════════════════════════════════════ */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-lightbox');
      lightboxImg.src = imgSrc;
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ═══════════════════════════════════════
   HEART BUTTON (Hearts Explosion)
   ═══════════════════════════════════════ */
function initHeartButton() {
  const button = document.getElementById('heartBtn');
  const container = document.getElementById('heartsExplosion');
  let clickCount = 0;

  const messages = [
    '¡Sabía que sonreirías! 😊💖',
    '¡Tu sonrisa es hermosa, Celeste! 🌹',
    '¡Cada sonrisa tuya es un regalo! ✨',
    '¡Me haces el más feliz! 💫',
    '¡Eres increíble, Celeste! 🦋',
    '¡Mi corazón late por ti! 💗'
  ];

  button.addEventListener('click', () => {
    // Create heart explosion
    createHeartsExplosion(container);

    // Update button text
    clickCount++;
    button.textContent = messages[clickCount % messages.length];

    // Button animation
    button.style.transform = 'scale(1.15)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 300);

    // Haptic feedback for mobile
    if (navigator.vibrate) {
      navigator.vibrate([50, 30, 50]);
    }
  });
}

function createHeartsExplosion(container) {
  const hearts = ['💖', '💗', '💕', '❤️', '💝', '🩷', '🌹', '✨', '💫', '🦋', '🌸'];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.classList.add('explosion-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;
    const angle = (Math.PI * 2 * i) / count;
    const distance = Math.random() * 300 + 100;
    const endX = startX + Math.cos(angle) * distance;
    const endY = startY + Math.sin(angle) * distance;

    heart.style.cssText = `
      left: ${startX}px;
      top: ${startY}px;
      font-size: ${Math.random() * 24 + 16}px;
      animation-duration: ${Math.random() * 1.5 + 1}s;
      animation-delay: ${Math.random() * 0.3}s;
    `;

    // Custom animation endpoint
    heart.animate([
      {
        transform: 'scale(0) rotate(0deg)',
        opacity: 1,
        left: `${startX}px`,
        top: `${startY}px`
      },
      {
        transform: `scale(1.3) rotate(${Math.random() * 360}deg)`,
        opacity: 1,
        left: `${endX}px`,
        top: `${endY}px`,
        offset: 0.6
      },
      {
        transform: `scale(0) rotate(${Math.random() * 720}deg)`,
        opacity: 0,
        left: `${endX + (Math.random() - 0.5) * 100}px`,
        top: `${endY - 100}px`
      }
    ], {
      duration: Math.random() * 1500 + 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });

    container.appendChild(heart);

    // Cleanup
    setTimeout(() => heart.remove(), 2500);
  }
}

/* ═══════════════════════════════════════
   MUSIC TOGGLE
   ═══════════════════════════════════════ */
function initMusicToggle() {
  const toggle = document.getElementById('musicToggle');
  let audioContext = null;
  let isPlaying = false;
  let oscillators = [];

  // Simple melody notes (frequency, duration, delay)
  const melody = [
    // Beautiful romantic melody pattern
    { freq: 523.25, dur: 0.6, delay: 0 },     // C5
    { freq: 659.25, dur: 0.6, delay: 0.7 },   // E5
    { freq: 783.99, dur: 0.8, delay: 1.4 },   // G5
    { freq: 880.00, dur: 1.0, delay: 2.3 },   // A5
    { freq: 783.99, dur: 0.6, delay: 3.4 },   // G5
    { freq: 659.25, dur: 0.8, delay: 4.1 },   // E5
    { freq: 698.46, dur: 0.6, delay: 5.0 },   // F5
    { freq: 659.25, dur: 1.2, delay: 5.7 },   // E5
    { freq: 523.25, dur: 0.6, delay: 7.0 },   // C5
    { freq: 587.33, dur: 0.6, delay: 7.7 },   // D5
    { freq: 659.25, dur: 0.8, delay: 8.4 },   // E5
    { freq: 783.99, dur: 1.0, delay: 9.3 },   // G5
    { freq: 698.46, dur: 0.6, delay: 10.4 },  // F5
    { freq: 659.25, dur: 0.6, delay: 11.1 },  // E5
    { freq: 587.33, dur: 0.8, delay: 11.8 },  // D5
    { freq: 523.25, dur: 1.5, delay: 12.7 },  // C5
  ];

  const MELODY_DURATION = 14.5; // Total melody cycle in seconds

  function playMelody() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    function scheduleMelody(startTime) {
      melody.forEach(note => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.value = note.freq;

        filter.type = 'lowpass';
        filter.frequency.value = 2000;

        // Soft envelope
        const noteStart = startTime + note.delay;
        gain.gain.setValueAtTime(0, noteStart);
        gain.gain.linearRampToValueAtTime(0.08, noteStart + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.04, noteStart + note.dur * 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, noteStart + note.dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(noteStart);
        osc.stop(noteStart + note.dur + 0.1);
        oscillators.push(osc);
      });
    }

    // Schedule multiple repetitions
    const now = audioContext.currentTime;
    for (let i = 0; i < 10; i++) {
      scheduleMelody(now + i * MELODY_DURATION);
    }
  }

  function stopMusic() {
    oscillators.forEach(osc => {
      try { osc.stop(); } catch(e) { /* already stopped */ }
    });
    oscillators = [];
    if (audioContext) {
      audioContext.close();
      audioContext = null;
    }
  }

  toggle.addEventListener('click', () => {
    if (isPlaying) {
      stopMusic();
      toggle.classList.remove('playing');
      toggle.textContent = '🎵';
    } else {
      playMelody();
      toggle.classList.add('playing');
      toggle.textContent = '🎶';
    }
    isPlaying = !isPlaying;
  });
}

/* ═══════════════════════════════════════
   PARALLAX EFFECT
   ═══════════════════════════════════════ */
function initParallax() {
  const stars = document.getElementById('stars');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (stars) {
      stars.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });

  // Mouse parallax on hero
  const hero = document.getElementById('hero');
  if (hero && window.innerWidth > 768) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const heroHeart = hero.querySelector('.hero-heart');
      if (heroHeart) {
        heroHeart.style.transform = `translate(${x * 20}px, ${y * 15}px)`;
      }
    });
  }
}

/* ═══════════════════════════════════════
   SMOOTH SCROLL for any anchor links
   ═══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ═══════════════════════════════════════
   EASTER EGG — Konami Code
   ═══════════════════════════════════════ */
(() => {
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        // Secret: Extra large hearts explosion!
        const container = document.getElementById('heartsExplosion');
        for (let i = 0; i < 5; i++) {
          setTimeout(() => createHeartsExplosion(container), i * 500);
        }
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });
})();
