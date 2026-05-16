// =============================================
// SKYLAND BAND — MAIN JAVASCRIPT
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- MEMBER DATA ---
  const members = [
    {
      name: 'Yunita',
      role: 'BASSIST',
      quote: '"Dentuman bass adalah detak jantung musik kami."',
      imgBg: 'image/member1bg.png',
      imgPop: 'image/member1nobg.png',
      social: '@yunita.skyland'
    },
    {
      name: 'April',
      role: 'DRUMMER',
      quote: '"Ritme memberikan arah bagi setiap lagu."',
      imgBg: 'image/member2bg.png',
      imgPop: 'image/member2nobg.png',
      social: '@april.skyland'
    },
    {
      name: 'Yoshe',
      role: 'KEYBOARDIST',
      quote: '"Melodi manis tercipta dari tuts ini."',
      imgBg: 'image/member3bg.png',
      imgPop: 'image/member3nobg.png',
      social: '@yoshe.skyland'
    }
  ];

  // --- PRELOAD IMAGES ---
  // Preloading images prevents the "stuck image" bug on slow networks (mobile)
  members.forEach(m => {
    if (m.imgBg) new Image().src = m.imgBg;
    if (m.imgPop) new Image().src = m.imgPop;
  });

  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('nav-scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  // --- MOBILE TOGGLE ---
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('hidden');
    navLinks.classList.toggle('flex');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (!navLinks.classList.contains('hidden')) {
        navLinks.classList.add('hidden');
        navLinks.classList.remove('flex');
      }
    });
  });

  // --- ACTIVE NAV LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  // --- MEMBER SWITCHER ---
  const memberPhotoBg = document.getElementById('memberPhotoBg');
  const memberPhotoPop = document.getElementById('memberPhotoPop');
  const memberName  = document.getElementById('memberName');
  const memberRole  = document.getElementById('memberRole');
  const memberQuote = document.getElementById('memberQuote');
  const memberCard  = document.getElementById('memberCard');
  const thumbBtns   = document.querySelectorAll('.thumb-btn');

  thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      const m = members[idx];

      // Update active thumbnail
      thumbBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Animate card content
      memberCard.classList.remove('member-fade');
      void memberCard.offsetWidth; // reflow
      memberCard.classList.add('member-fade');

      memberPhotoBg.src = m.imgBg || m.img;
      memberPhotoBg.alt = `${m.name} - Background`;
      
      if (m.imgPop) {
        memberPhotoPop.src = m.imgPop;
        memberPhotoPop.alt = m.name;
        memberPhotoPop.style.display = 'block';
      } else {
        memberPhotoPop.style.display = 'none';
      }

      memberName.textContent = m.name;
      memberRole.textContent = m.role;
      memberQuote.textContent = m.quote;
    });
  });

  // --- REVEAL ON SCROLL ---
  const revealEls = document.querySelectorAll('.section-header, .member-showcase, .gallery-item, .music-card, .contact-wrap');
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // Stagger gallery items
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item, i) => {
    item.style.transitionDelay = `${i * 80}ms`;
  });


  // --- GALLERY LIGHTBOX (simple) ---
  const galleryLightbox = document.createElement('div');
  galleryLightbox.id = 'lightbox';
  galleryLightbox.style.cssText = `
    display:none;position:fixed;inset:0;z-index:2000;
    background:rgba(0,0,0,0.92);align-items:center;justify-content:center;
    cursor:zoom-out;
  `;
  const lbImg = document.createElement('img');
  lbImg.style.cssText = 'max-width:90vw;max-height:88vh;object-fit:contain;border-radius:16px;';
  galleryLightbox.appendChild(lbImg);
  document.body.appendChild(galleryLightbox);

  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      galleryLightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  galleryLightbox.addEventListener('click', () => {
    galleryLightbox.style.display = 'none';
    document.body.style.overflow = '';
  });

  // ESC key closes lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      galleryLightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // --- STITCH-STYLE CURSOR GLOW ---
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(253, 86, 167, 0.05) 40%, rgba(0,0,0,0) 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    filter: blur(60px);
    mix-blend-mode: screen;
    will-change: transform;
  `;
  document.body.appendChild(glow);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX;
  let glowY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    // Lerp for smooth following
    glowX += (mouseX - glowX) * 0.06;
    glowY += (mouseY - glowY) * 0.06;
    
    glow.style.transform = `translate(calc(-50% + ${glowX}px), calc(-50% + ${glowY}px))`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

});
