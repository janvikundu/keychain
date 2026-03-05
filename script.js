/* =============================================
   KeyChain World — Main JavaScript
   =============================================
   Handles:
   1. Interactive particle background (canvas)
   2. Sticky navbar + scroll effects
   3. Mobile navigation toggle
   4. Smooth scroll + active link tracking
   5. Counter animation (hero stats)
   6. Scroll-reveal animations
   7. Gallery filtering
   8. Lightbox functionality
   9. Customize form + live preview
   10. Toast notifications
   11. Parallax mouse tracking
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // =============================================
  // 1. INTERACTIVE PARTICLE BACKGROUND (Canvas)
  // =============================================
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let mouseX = 0;
  let mouseY = 0;
  let particles = [];

  /** Resize canvas to fill the window */
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /** Particle class — floating keychain-themed shapes */
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;

      // Random color from palette
      const colors = [
        'rgba(139, 92, 246,',   // purple
        'rgba(236, 72, 153,',    // pink
        'rgba(245, 158, 11,',    // amber
        'rgba(6, 182, 212,',     // cyan
        'rgba(34, 197, 94,',     // green
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];

      // Shape: 0 = circle, 1 = ring, 2 = diamond, 3 = key-dot
      this.shape = Math.floor(Math.random() * 4);
    }

    update() {
      // Slight attraction towards cursor
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 200) {
        this.x += dx * 0.002;
        this.y += dy * 0.002;
      }

      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around edges
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = `${this.color} ${this.opacity})`;
      ctx.strokeStyle = `${this.color} ${this.opacity})`;

      switch (this.shape) {
        case 0: // Filled circle
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 1: // Ring
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
          ctx.stroke();
          break;
        case 2: // Diamond
          ctx.beginPath();
          ctx.moveTo(this.x, this.y - this.size * 2);
          ctx.lineTo(this.x + this.size, this.y);
          ctx.lineTo(this.x, this.y + this.size * 2);
          ctx.lineTo(this.x - this.size, this.y);
          ctx.closePath();
          ctx.fill();
          break;
        case 3: // Glowing dot
          const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 3
          );
          gradient.addColorStop(0, `${this.color} ${this.opacity})`);
          gradient.addColorStop(1, `${this.color} 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          ctx.fill();
          break;
      }
      ctx.restore();
    }
  }

  /** Create connection lines between nearby particles */
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.save();
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  /** Main animation loop */
  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    drawConnections();
    requestAnimationFrame(animateCanvas);
  }

  /** Initialize particles */
  function initParticles() {
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  // Track mouse position for parallax effect
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Initialize canvas
  resizeCanvas();
  initParticles();
  animateCanvas();

  // Debounced resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resizeCanvas();
      initParticles();
    }, 250);
  });

  // =============================================
  // 2. STICKY NAVBAR + SCROLL EFFECTS
  // =============================================
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // =============================================
  // 3. MOBILE NAVIGATION TOGGLE
  // =============================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu when clicking a link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // =============================================
  // 4. SMOOTH SCROLL + ACTIVE LINK TRACKING
  // =============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const id = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // =============================================
  // 5. COUNTER ANIMATION (Hero Stats)
  // =============================================
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  let statsCounted = false;

  function animateCounters() {
    if (statsCounted) return;

    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(target * eased);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(step);
    });

    statsCounted = true;
  }

  // =============================================
  // 6. SCROLL-REVEAL ANIMATIONS
  // =============================================
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger the animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe about cards and type cards
  document.querySelectorAll('[data-aos]').forEach(el => {
    revealObserver.observe(el);
  });

  // Observe hero section for counter animation
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) heroObserver.observe(heroStats);

  // =============================================
  // 7. GALLERY FILTERING
  // =============================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeDown 0.4s ease-out forwards';
        } else {
          item.classList.add('hidden');
          item.style.animation = '';
        }
      });
    });
  });

  // =============================================
  // 8. LIGHTBOX FUNCTIONALITY
  // =============================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentLightboxIndex = 0;
  let visibleGalleryItems = [];

  /** Open the lightbox at a specific index */
  function openLightbox(index) {
    // Get currently visible items
    visibleGalleryItems = Array.from(galleryItems).filter(
      item => !item.classList.contains('hidden')
    );

    currentLightboxIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  /** Update the lightbox image based on current index */
  function updateLightboxImage() {
    const item = visibleGalleryItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const label = item.querySelector('.gallery-label');

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = label ? label.textContent : '';
  }

  /** Close the lightbox */
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  /** Navigate to previous image */
  function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
    updateLightboxImage();
  }

  /** Navigate to next image */
  function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleGalleryItems.length;
    updateLightboxImage();
  }

  // Attach click handlers to gallery items
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const visibleItems = Array.from(galleryItems).filter(
        i => !i.classList.contains('hidden')
      );
      const index = visibleItems.indexOf(item);
      openLightbox(index >= 0 ? index : 0);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
  lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // =============================================
  // 9. CUSTOMIZE FORM + LIVE PREVIEW
  // =============================================
  const customName = document.getElementById('customName');
  const charCount = document.getElementById('charCount');
  const previewText = document.getElementById('previewText');
  const previewBody = document.getElementById('previewBody');
  const previewRing = document.querySelector('.preview-ring');
  const customColor = document.getElementById('customColor');
  const customizeForm = document.getElementById('customizeForm');
  const materialInputs = document.querySelectorAll('input[name="material"]');
  const shapeInputs = document.querySelectorAll('input[name="shape"]');

  // Material styling maps
  const materialStyles = {
    metal: {
      background: 'linear-gradient(145deg, #c0c0c0, #888)',
      textColor: '#333',
      ringColor: '#aaa'
    },
    wood: {
      background: 'linear-gradient(145deg, #d4a574, #8B6914)',
      textColor: '#3d1f00',
      ringColor: '#8B6914'
    },
    acrylic: {
      background: 'linear-gradient(145deg, #a78bfa, #7c3aed)',
      textColor: '#fff',
      ringColor: '#7c3aed'
    }
  };

  // Shape styling maps
  const shapeStyles = {
    rectangle: { borderRadius: '14px', width: '200px', height: '120px' },
    circle: { borderRadius: '50%', width: '160px', height: '160px' },
    heart: { borderRadius: '14px', width: '160px', height: '150px' }
  };

  /** Update the live preview */
  function updatePreview() {
    // Text
    const text = customName.value.trim() || 'Your Text';
    previewText.textContent = text;
    charCount.textContent = customName.value.length;

    // Material
    const material = document.querySelector('input[name="material"]:checked').value;
    const matStyle = materialStyles[material];
    previewBody.style.background = matStyle.background;
    previewText.style.color = matStyle.textColor;
    previewRing.style.borderColor = matStyle.ringColor;

    // Shape
    const shape = document.querySelector('input[name="shape"]:checked').value;
    const shpStyle = shapeStyles[shape];
    previewBody.style.borderRadius = shpStyle.borderRadius;
    previewBody.style.width = shpStyle.width;
    previewBody.style.height = shpStyle.height;

    // Accent color — subtle border glow
    const color = customColor.value;
    previewBody.style.boxShadow = `0 8px 30px rgba(0,0,0,0.4), 0 0 30px ${color}55`;
  }

  // Attach event listeners for real-time preview
  customName.addEventListener('input', updatePreview);
  customColor.addEventListener('input', updatePreview);
  materialInputs.forEach(input => input.addEventListener('change', updatePreview));
  shapeInputs.forEach(input => input.addEventListener('change', updatePreview));

  // Form submission
  customizeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('🎉 Custom keychain added to cart!');

    // Quick celebration animation
    previewBody.style.transform = 'scale(1.1)';
    setTimeout(() => { previewBody.style.transform = 'scale(1)'; }, 300);
  });

  // =============================================
  // 10. TOAST NOTIFICATIONS
  // =============================================
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('📧 Subscribed! You\'ll get the latest designs.');
    newsletterForm.reset();
  });

  // =============================================
  // 11. PARALLAX MOUSE TRACKING (Hero shapes)
  // =============================================
  const heroShapes = document.querySelectorAll('.hero-bg-shapes .shape');

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroShapes.forEach((shape, i) => {
      const speed = (i + 1) * 15;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });
});
