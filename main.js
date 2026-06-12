/* ═══════════════════════════════════════════════
   VELORA — Digital Entity JavaScript
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ════════════════════════════════════════════
  // CUSTOM CURSOR
  // ════════════════════════════════════════════
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ════════════════════════════════════════════
  // INTRO SCREEN
  // ════════════════════════════════════════════
  const introScreen = document.getElementById('intro-screen');
  const introLine1 = document.getElementById('intro-line-1');
  const introLine2 = document.getElementById('intro-line-2');
  const introLine3 = document.getElementById('intro-line-3');
  const introEnterBtn = document.getElementById('intro-enter-btn');
  const introStatusText = document.getElementById('intro-status-text');
  const mainSite = document.getElementById('main-site');

  // Hide main site initially
  if (mainSite) mainSite.style.display = 'none';

  // Intro canvas — grid lines effect
  const introCanvas = document.getElementById('intro-canvas');
  if (introCanvas) {
    const ctx = introCanvas.getContext('2d');
    function resizeIntroCanvas() {
      introCanvas.width = window.innerWidth;
      introCanvas.height = window.innerHeight;
    }
    resizeIntroCanvas();
    window.addEventListener('resize', resizeIntroCanvas);

    let introFrame = 0;
    function drawIntroGrid() {
      if (introScreen.classList.contains('hidden')) return;
      ctx.clearRect(0, 0, introCanvas.width, introCanvas.height);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.04)';
      ctx.lineWidth = 1;
      const spacing = 60;
      const offsetY = (introFrame * 0.3) % spacing;
      for (let y = -spacing + offsetY; y < introCanvas.height + spacing; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(introCanvas.width, y);
        ctx.stroke();
      }
      for (let x = 0; x < introCanvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, introCanvas.height);
        ctx.stroke();
      }
      introFrame++;
      requestAnimationFrame(drawIntroGrid);
    }
    drawIntroGrid();
  }

  // Typewriter effect
  function typeWriter(el, text, speed = 50) {
    return new Promise(resolve => {
      let i = 0;
      el.textContent = '';
      function type() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        } else {
          resolve();
        }
      }
      type();
    });
  }

  // Run intro sequence
  async function runIntro() {
    await new Promise(r => setTimeout(r, 600));
    introStatusText.textContent = 'INITIALIZING';

    await typeWriter(introLine1, 'INITIALIZING VELORA...', 60);
    await new Promise(r => setTimeout(r, 800));

    introLine1.style.opacity = '0.3';
    introStatusText.textContent = 'ONLINE';

    await typeWriter(introLine2, 'HELLO.', 100);
    await new Promise(r => setTimeout(r, 500));

    await typeWriter(introLine3, 'I HELP BRANDS GROW.', 50);
    await new Promise(r => setTimeout(r, 400));

    introEnterBtn.style.display = 'inline-flex';
    introEnterBtn.style.opacity = '0';
    introEnterBtn.style.transform = 'translateY(16px)';
    requestAnimationFrame(() => {
      introEnterBtn.style.transition = 'opacity 0.6s, transform 0.6s';
      introEnterBtn.style.opacity = '1';
      introEnterBtn.style.transform = 'translateY(0)';
    });
  }
  runIntro();

  // Enter button
  introEnterBtn?.addEventListener('click', () => {
    introScreen.classList.add('hidden');
    if (mainSite) {
      mainSite.style.display = 'block';
      mainSite.style.opacity = '0';
      requestAnimationFrame(() => {
        mainSite.style.transition = 'opacity 0.8s ease';
        mainSite.style.opacity = '1';
      });
    }
    document.body.style.overflow = '';
    initParticles();
  });

  // Block scrolling during intro
  document.body.style.overflow = 'hidden';

  // ════════════════════════════════════════════
  // PARTICLE CANVAS (Hero)
  // ════════════════════════════════════════════
  const particleCanvas = document.getElementById('particle-canvas');
  let particles = [];
  let pCtx, pW, pH;

  function initParticles() {
    if (!particleCanvas) return;
    pCtx = particleCanvas.getContext('2d');
    function resize() {
      pW = particleCanvas.width = particleCanvas.parentElement.offsetWidth;
      pH = particleCanvas.height = particleCanvas.parentElement.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    particles = [];
    const count = Math.min(80, Math.floor((pW * pH) / 18000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * pW,
        y: Math.random() * pH,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.5,
        color: Math.random() > 0.5
          ? `rgba(168, 85, 247, ${Math.random() * 0.4 + 0.15})`
          : `rgba(6, 182, 212, ${Math.random() * 0.3 + 0.1})`
      });
    }
    animateParticles();
  }

  function animateParticles() {
    if (!pCtx) return;
    pCtx.clearRect(0, 0, pW, pH);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = pW;
      if (p.x > pW) p.x = 0;
      if (p.y < 0) p.y = pH;
      if (p.y > pH) p.y = 0;

      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pCtx.fillStyle = p.color;
      pCtx.fill();
    });

    // Draw faint connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          pCtx.beginPath();
          pCtx.moveTo(particles[i].x, particles[i].y);
          pCtx.lineTo(particles[j].x, particles[j].y);
          pCtx.strokeStyle = `rgba(168, 85, 247, ${0.06 * (1 - dist / 140)})`;
          pCtx.lineWidth = 0.5;
          pCtx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  // ════════════════════════════════════════════
  // NAVBAR
  // ════════════════════════════════════════════
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Mobile hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        active?.classList.add('active');
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach(s => activeObserver.observe(s));

  // ════════════════════════════════════════════
  // SCROLL REVEAL
  // ════════════════════════════════════════════
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // ════════════════════════════════════════════
  // STAT COUNTER (Meet Velora)
  // ════════════════════════════════════════════
  const statNums = document.querySelectorAll('.meet-stat-num[data-count]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const end = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(end / 50));
        const timer = setInterval(() => {
          current = Math.min(current + step, end);
          el.textContent = current;
          if (current >= end) clearInterval(timer);
        }, 30);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => counterObserver.observe(el));

  // ════════════════════════════════════════════
  // INTERACTIVE VELORA AVATAR
  // ════════════════════════════════════════════
  const avatarOrb = document.querySelector('.avatar-orb');
  const avatarSpeechText = document.getElementById('avatar-speech-text');
  const avatarHint = document.querySelector('.avatar-hint');

  const avatarPhrases = [
    "I can build your website.",
    "I can grow your audience.",
    "I can automate your business.",
    "I can turn clicks into customers.",
    "I analyze, strategize, and execute.",
    "I never sleep. I never stop.",
    "Your brand deserves better. I'm better.",
    "Tell me your mission."
  ];
  let phraseIndex = 0;
  let avatarHovered = false;

  function cycleAvatarPhrase() {
    if (!avatarHovered) return;
    avatarSpeechText.style.opacity = '0';
    setTimeout(() => {
      avatarSpeechText.textContent = avatarPhrases[phraseIndex];
      avatarSpeechText.style.opacity = '1';
      phraseIndex = (phraseIndex + 1) % avatarPhrases.length;
    }, 250);
  }

  let avatarInterval;
  avatarOrb?.addEventListener('mouseenter', () => {
    avatarHovered = true;
    if (avatarHint) avatarHint.style.opacity = '0';
    cycleAvatarPhrase();
    avatarInterval = setInterval(cycleAvatarPhrase, 2200);
  });
  avatarOrb?.addEventListener('mouseleave', () => {
    avatarHovered = false;
    clearInterval(avatarInterval);
    avatarSpeechText.style.opacity = '0';
    setTimeout(() => {
      avatarSpeechText.textContent = 'Hover to interact.';
      avatarSpeechText.style.opacity = '1';
    }, 250);
    if (avatarHint) avatarHint.style.opacity = '0.5';
  });

  // ════════════════════════════════════════════
  // AI TERMINAL DEMO
  // ════════════════════════════════════════════
  const terminalInput = document.getElementById('terminal-input');
  const terminalSend = document.getElementById('terminal-send');
  const terminalBody = document.getElementById('terminal-body');

  const aiResponses = {
    'default': [
      "I'd analyze your brand's digital footprint, identify growth vectors, and build a strategic execution plan within 48 hours.",
      "Every brand is different. Tell me more about your industry and I'll generate a custom growth blueprint.",
      "That's exactly the kind of challenge I was built for. Let's start with a discovery call.",
      "I process thousands of data points to find the optimal path. Your competitors won't know what hit them.",
      "Interesting question. My approach combines AI precision with human creativity — the best of both worlds."
    ],
    'website': [
      "I build high-conversion websites that load in under 2 seconds, score 95+ on Core Web Vitals, and look like they cost $50,000. Shall I show you examples?"
    ],
    'social': [
      "Social growth is a system, not a hack. I'll build your content engine, optimize posting schedules via AI analysis, and engineer viral loops. Average result: 10x follower growth in 90 days."
    ],
    'funnel': [
      "I design full-stack conversion funnels: lead magnet → nurture sequence → sales page → upsell. Typical improvement: 3-5x conversion rate. Want me to audit your current funnel?"
    ],
    'price': [
      "Investments start at $2,000 for focused sprints. Full digital transformation packages range $5,000–$15,000. Every dollar is tied to measurable outcomes."
    ],
    'seo': [
      "SEO is a long game — but I play it well. Technical audits, content clusters, backlink engineering, and schema markup. Average first-page ranking in 4-6 months."
    ],
    'ai': [
      "I integrate AI into your business operations: automated lead scoring, smart email sequences, chatbots that actually convert, and predictive analytics dashboards."
    ]
  };

  function getAIResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes('website') || lower.includes('web') || lower.includes('site') || lower.includes('build'))
      return aiResponses['website'][0];
    if (lower.includes('social') || lower.includes('instagram') || lower.includes('tiktok') || lower.includes('follower') || lower.includes('grow'))
      return aiResponses['social'][0];
    if (lower.includes('funnel') || lower.includes('convert') || lower.includes('lead'))
      return aiResponses['funnel'][0];
    if (lower.includes('price') || lower.includes('cost') || lower.includes('invest') || lower.includes('budget') || lower.includes('how much'))
      return aiResponses['price'][0];
    if (lower.includes('seo') || lower.includes('search') || lower.includes('google') || lower.includes('rank'))
      return aiResponses['seo'][0];
    if (lower.includes('ai') || lower.includes('automat') || lower.includes('chatbot'))
      return aiResponses['ai'][0];
    const defaults = aiResponses['default'];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  function addTerminalLine(prompt, text, isUser = false) {
    const line = document.createElement('div');
    line.className = 'terminal-line' + (isUser ? ' user-line' : '');
    line.innerHTML = `<span class="t-prompt">${prompt}</span><span class="t-text"></span>`;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    const textEl = line.querySelector('.t-text');
    if (isUser) {
      textEl.textContent = ' ' + text;
      return Promise.resolve();
    }

    // Typing effect for AI response
    return new Promise(resolve => {
      let i = 0;
      const cursor = document.createElement('span');
      cursor.className = 't-cursor';
      textEl.appendChild(cursor);
      function typeChar() {
        if (i < text.length) {
          textEl.insertBefore(document.createTextNode(text.charAt(i)), cursor);
          i++;
          terminalBody.scrollTop = terminalBody.scrollHeight;
          setTimeout(typeChar, 15 + Math.random() * 25);
        } else {
          cursor.remove();
          resolve();
        }
      }
      setTimeout(typeChar, 400);
    });
  }

  let terminalBusy = false;

  async function handleTerminalSubmit() {
    const value = terminalInput.value.trim();
    if (!value || terminalBusy) return;
    terminalBusy = true;
    terminalInput.value = '';

    await addTerminalLine('YOU &gt;', value, true);
    const response = getAIResponse(value);
    await addTerminalLine('VELORA &gt;', ' ' + response, false);
    terminalBusy = false;
    terminalInput.focus();
  }

  terminalSend?.addEventListener('click', handleTerminalSubmit);
  terminalInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleTerminalSubmit();
  });

  // ════════════════════════════════════════════
  // EASTER EGG — type "velora"
  // ════════════════════════════════════════════
  const easterEggOverlay = document.getElementById('easter-egg-overlay');
  const eeClose = document.getElementById('ee-close');
  let easterEggBuffer = '';
  const easterEggCode = 'velora';
  let easterEggTriggered = false;

  document.addEventListener('keydown', (e) => {
    // Don't trigger if typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    if (easterEggTriggered) return;
    if (e.key.length === 1) {
      easterEggBuffer += e.key.toLowerCase();
      if (easterEggBuffer.length > easterEggCode.length) {
        easterEggBuffer = easterEggBuffer.slice(-easterEggCode.length);
      }
      if (easterEggBuffer === easterEggCode) {
        triggerEasterEgg();
      }
    }
  });

  function triggerEasterEgg() {
    easterEggTriggered = true;

    // Glitch the page
    document.body.classList.add('glitch-active');
    setTimeout(() => document.body.classList.remove('glitch-active'), 600);

    // Show overlay
    setTimeout(() => {
      easterEggOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }, 300);
  }

  eeClose?.addEventListener('click', () => {
    easterEggOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // ════════════════════════════════════════════
  // CONTACT FORM
  // ════════════════════════════════════════════
  const form = document.getElementById('mission-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');
  const submitText = document.getElementById('submit-text');
  const submitSpinner = document.getElementById('submit-spinner');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        valid = false;
        setTimeout(() => { input.style.borderColor = ''; }, 2500);
      }
    });
    if (!valid) return;

    submitText.hidden = true;
    submitSpinner.hidden = false;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    await new Promise(r => setTimeout(r, 2000));

    form.style.display = 'none';
    formSuccess.hidden = false;
    formSuccess.style.display = 'block';
  });

  // ════════════════════════════════════════════
  // CAPABILITY CARD GLOW ON HOVER
  // ════════════════════════════════════════════
  document.querySelectorAll('.cap-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(168,85,247,0.06), rgba(22,22,29,1) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ════════════════════════════════════════════
  // MISSION CARD TILT
  // ════════════════════════════════════════════
  document.querySelectorAll('.mission-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ════════════════════════════════════════════
  // HERO ORB MOUSE INTERACTION
  // ════════════════════════════════════════════
  const heroOrb = document.getElementById('hero-orb');
  if (heroOrb) {
    document.addEventListener('mousemove', (e) => {
      const rect = heroOrb.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.015;
      const dy = (e.clientY - cy) * 0.015;
      heroOrb.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  }

  // ════════════════════════════════════════════
  // SCROLL HIDE HERO HINT
  // ════════════════════════════════════════════
  const heroScrollHint = document.querySelector('.hero-scroll-hint');
  window.addEventListener('scroll', () => {
    if (heroScrollHint) {
      heroScrollHint.style.opacity = window.scrollY > 100 ? '0' : '';
    }
  }, { passive: true });

  // ════════════════════════════════════════════
  // 3D GEOMETRY PARALLAX
  // ════════════════════════════════════════════
  const geoShapes = document.querySelector('.geo-shapes');
  if (geoShapes) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      geoShapes.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // ════════════════════════════════════════════
  // CAP CARD 3D TILT
  // ════════════════════════════════════════════
  document.querySelectorAll('.cap-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(600px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

});
