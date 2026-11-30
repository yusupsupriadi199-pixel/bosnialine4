/* ========================================
   DigiSkill Center - Main JavaScript
   ======================================== */

'use strict';

/* === Loading Screen === */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if (loader) loader.classList.add('hidden');
  }, 2200);
});

/* === Dark/Light Mode === */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* === Progress Bar === */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight * 100) + '%';
});

/* === Sticky Navbar === */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* === Hamburger Menu === */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });
}

/* === Active Nav Link on Scroll === */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) link.classList.add('active');
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

/* === Typing Animation === */
const typingEl = document.getElementById('typing-text');
const phrases = [
  'Wujudkan Karir Digital Impianmu',
  'Kuasai Skill Teknologi Masa Depan',
  'Belajar. Berkembang. Berprestasi.'
];

let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typeWrite() {
  if (!typingEl) return;
  const current = phrases[phraseIdx];
  typingEl.textContent = isDeleting
    ? current.substring(0, charIdx - 1)
    : current.substring(0, charIdx + 1);

  isDeleting ? charIdx-- : charIdx++;

  if (!isDeleting && charIdx === current.length) {
    setTimeout(() => { isDeleting = true; typeWrite(); }, 2000);
    return;
  }
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
  }
  setTimeout(typeWrite, isDeleting ? 60 : 90);
}

setTimeout(typeWrite, 2500);

/* === Counter Animation === */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    requestAnimationFrame(update);
  };
  update();
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* === Scroll Reveal === */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* === Program Filter Tabs === */
const filterTabs = document.querySelectorAll('.filter-tab');
const programCards = document.querySelectorAll('[data-category]');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.getAttribute('data-filter');

    programCards.forEach(card => {
      if (cat === 'all' || card.getAttribute('data-category') === cat) {
        card.style.display = '';
        card.style.animation = 'fadeInUp 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* === FAQ Accordion === */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* === Testimonial Slider === */
let slideIndex = 0;
const track = document.getElementById('testimonial-track');
const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
  if (!track) return;
  const total = track.children.length;
  slideIndex = (n + total) % total;
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}

dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

let autoSlide = setInterval(() => goToSlide(slideIndex + 1), 5000);

if (track) {
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goToSlide(slideIndex + 1), 5000);
  });
}

/* === Gallery Lightbox === */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    if (!lightbox) return;
    const bg = item.querySelector('.grad-img') || item;
    const title = item.getAttribute('data-title') || 'Gallery';
    if (lightboxImg) {
      lightboxImg.style.background = item.querySelector('.grad-img')
        ? window.getComputedStyle(item.querySelector('.grad-img')).background
        : 'linear-gradient(135deg, #6C63FF, #3B82F6)';
      lightboxImg.style.width = '600px';
      lightboxImg.style.height = '400px';
      lightboxImg.style.display = 'flex';
      lightboxImg.style.alignItems = 'center';
      lightboxImg.style.justifyContent = 'center';
      lightboxImg.style.fontSize = '4rem';
      lightboxImg.style.borderRadius = '16px';
      lightboxImg.textContent = item.querySelector('.grad-img')
        ? item.querySelector('.grad-img').textContent
        : '🖼️';
    }
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* === Form Validation & Toast === */
const form = document.getElementById('registration-form');
const toast = document.getElementById('toast');

function showToast(msg, isError = false) {
  if (!toast) return;
  toast.innerHTML = `<i class="fas fa-${isError ? 'times-circle' : 'check-circle'}"></i> ${msg}`;
  toast.style.background = isError
    ? 'linear-gradient(135deg, #EF4444, #DC2626)'
    : 'linear-gradient(135deg, #6C63FF, #3B82F6)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="nama"]');
    const email = form.querySelector('[name="email"]');
    const wa = form.querySelector('[name="whatsapp"]');
    const program = form.querySelector('[name="program"]');
    const schedule = form.querySelector('[name="jadwal"]');
    const message = form.querySelector('[name="pesan"]');

    if (!name?.value.trim()) { showToast('Nama lengkap wajib diisi!', true); name.focus(); return; }
    if (!email?.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { showToast('Format email tidak valid!', true); email.focus(); return; }
    if (!wa?.value.match(/^[0-9]{10,14}$/)) { showToast('Nomor WhatsApp tidak valid (10-14 digit)!', true); wa.focus(); return; }
    if (!program?.value) { showToast('Pilih program kursus yang diminati!', true); program.focus(); return; }

    const registrationMessage = [
      'Halo, saya ingin mendaftar kursus di LKPKom BOSNIALine.',
      '',
      `Nama Lengkap: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Nomor WhatsApp: ${wa.value.trim()}`,
      `Program Kursus: ${program.value}`,
      `Pilihan Jadwal: ${schedule?.value || 'Belum dipilih'}`,
      `Pesan / Pertanyaan: ${message?.value.trim() || 'Tidak ada'}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/6285716444966?text=${encodeURIComponent(registrationMessage)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    showToast('Data pendaftaran siap dikirim. Silakan tekan Kirim di WhatsApp.');
  });
}

/* === Back to Top === */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTop) return;
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* === Canvas Particles === */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const PARTICLE_COUNT = 70;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: ['#6C63FF', '#3B82F6', '#F59E0B', '#10B981'][Math.floor(Math.random() * 4)]
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,99,255,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

initParticles();

/* === AOS (Animate On Scroll) Init === */
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });
}

console.log('%c DigiSkill Center 🚀', 'color:#6C63FF;font-size:18px;font-weight:bold;');
console.log('%c Website by DigiSkill Dev Team', 'color:#3B82F6;');
