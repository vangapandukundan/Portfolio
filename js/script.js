// ═══════════════════════════════════════════════════════════════
//  KUNDAN PORTFOLIO — JS (Figma Reference Match)
//  Custom Cursor · Marquee · Skill Bars · Filter · Nav
// ═══════════════════════════════════════════════════════════════

'use strict';

// ─── Custom Cursor ────────────────────────────────────────────
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot    = document.getElementById('cursor-dot');
  if (!cursor || !dot) return;

  let mx = -100, my = -100;
  let cx = -100, cy = -100;
  let firstMove = true;
  let isTouchDevice = false;

  // Touch detection to instantly disable custom cursor on touch devices (phones/tablets)
  function disableCursorForTouch() {
    if (isTouchDevice) return;
    isTouchDevice = true;
    document.body.classList.add('touch-device');
    cursor.style.display = 'none';
    dot.style.display = 'none';
  }

  // Check if browser reports touch support initially
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0) {
    disableCursorForTouch();
  }

  // Backup listener in case of dynamic touch interaction
  window.addEventListener('touchstart', disableCursorForTouch, { passive: true });

  // Track mouse
  document.addEventListener('mousemove', (e) => {
    if (isTouchDevice) return;
    
    mx = e.clientX;
    my = e.clientY;
    
    // Position dot instantly
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    
    if (firstMove) {
      cx = mx;
      cy = my;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      firstMove = false;
    }
  });

  // Smooth cursor follow (outer circle lerping)
  // High lerp (0.85) = almost real-time → click position visually matches actual mouse
  function animateCursor() {
    if (isTouchDevice) return;
    
    if (!firstMove) {
      cx += (mx - cx) * 0.85;
      cy += (my - cy) * 0.85;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover grow effect (flicker-free interactive element detection)
  const interactives = 'a, button, .ftab, .proj-card, .project-featured, .stat-chip, .comp-card, .fact-item, .skill-bar-item, .marquee-item, .social-btn';

  document.addEventListener('mouseover', (e) => {
    if (isTouchDevice) return;
    if (e.target.closest(interactives)) {
      // Snap ring exactly to mouse when entering interactive — no lag on hover
      cx = mx;
      cy = my;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      cursor.classList.add('hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (isTouchDevice) return;
    const currentInteractive = e.target.closest(interactives);
    if (currentInteractive) {
      const nextInteractive = (e.relatedTarget && typeof e.relatedTarget.closest === 'function')
        ? e.relatedTarget.closest(interactives)
        : null;
      // Only remove the hover class if we're not moving to another interactive element (or nested child)
      if (!nextInteractive) {
        cursor.classList.remove('hover');
      }
    }
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    dot.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    dot.style.opacity = '1';
  });
})();

// ─── Navbar scroll effect ─────────────────────────────────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ─── Mobile Navigation ────────────────────────────────────────
(function initMobileNav() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const backdrop   = document.getElementById('navBackdrop');
  const closeBtn   = document.getElementById('mobileClose');
  if (!hamburger || !mobileNav) return;

  function open() {
    mobileNav.classList.add('open');
    backdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    mobileNav.classList.remove('open');
    backdrop?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () =>
    mobileNav.classList.contains('open') ? close() : open()
  );
  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();

// ─── Smooth Scroll + Active Nav ──────────────────────────────
(function initSmoothScroll() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const navHeight = 70;

  // Click smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - navHeight,
        behavior: 'smooth'
      });
    });
  });

  // Active state on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });

  sections.forEach(s => observer.observe(s));
})();

// ─── Hero Role Typewriter ─────────────────────────────────────
(function initTypewriter() {
  const el = document.getElementById('hero-role');
  if (!el) return;

  const roles = [
    'Data Scientist',
    'ML Developer',
    'Python Engineer',
    'AI Enthusiast',
    'Data Analyst',
  ];

  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = roles[wi];
    el.textContent = deleting
      ? word.substring(0, ci - 1)
      : word.substring(0, ci + 1);

    deleting ? ci-- : ci++;

    let delay = deleting ? 55 : 95;

    if (!deleting && ci === word.length) {
      delay = 1800; deleting = true;
    } else if (deleting && ci === 0) {
      deleting = false;
      wi = (wi + 1) % roles.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  // Blinking cursor effect via CSS border
  el.style.borderRight = '3px solid var(--accent)';
  el.style.paddingRight = '4px';
  el.style.animation = 'blink-caret 1s step-end infinite';

  const style = document.createElement('style');
  style.textContent = `@keyframes blink-caret { 0%,100%{border-right-color:var(--accent)} 50%{border-right-color:transparent} }`;
  document.head.appendChild(style);

  type();
})();

// ─── Scroll Reveal ────────────────────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
})();

// ─── Skill Bar Animation ──────────────────────────────────────
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.dataset.w;
        setTimeout(() => {
          e.target.style.width = w + '%';
        }, 200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => obs.observe(b));
})();

// ─── Project Filter ───────────────────────────────────────────
(function initFilter() {
  const container = document.getElementById('filterTabs');
  if (!container) return;

  const tabs     = container.querySelectorAll('.ftab');
  const featured = document.getElementById('proj-featured');
  const cards    = document.querySelectorAll('#projGrid .proj-card');

  container.addEventListener('click', (e) => {
    const tab = e.target.closest('.ftab');
    if (!tab) return;

    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const f = tab.dataset.f;

    // Featured card
    if (featured) {
      const cat = featured.dataset.cat;
      const show = f === 'all' || cat === f;
      featured.style.display = show ? 'grid' : 'none';
      featured.style.opacity = show ? '1' : '0';
    }

    // Small cards
    cards.forEach(card => {
      const cat = card.dataset.cat;
      const show = f === 'all' || cat === f;
      card.style.display = show ? 'flex' : 'none';

      if (show) {
        requestAnimationFrame(() => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        });
      }
    });
  });
})();

// ─── Stats Counter Animation ──────────────────────────────────
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el   = e.target;
        const text = el.textContent;
        const num  = parseFloat(text);
        if (isNaN(num)) return;

        const suffix = text.replace(/[\d.]/g, '');
        let start = 0;
        const dur = 1200;
        const step = 16;
        const total = Math.ceil(dur / step);
        let cur = 0;

        const tick = () => {
          cur++;
          const val = Math.round(num * (cur / total));
          el.textContent = val + suffix;
          if (cur < total) setTimeout(tick, step);
          else el.textContent = text;
        };

        tick();
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  nums.forEach(n => obs.observe(n));
})();

// ─── Contact Form ─────────────────────────────────────────────
(function initForm() {
  const form = document.getElementById('contact-form');
  const btn  = document.getElementById('submit-btn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    const name    = document.getElementById('name')?.value.trim();
    const email   = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
      e.preventDefault();
      showToast('Please fill all required fields.', 'error');
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      e.preventDefault();
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    if (btn) {
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
    }
  });
})();

// ─── Toast Notifications ──────────────────────────────────────
function showToast(msg, type = 'success') {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    const style = document.createElement('style');
    style.textContent = `
      .toast-wrap { position:fixed; top:80px; right:20px; z-index:9999; display:flex; flex-direction:column; gap:10px; }
      .toast { padding:13px 20px; border-radius:10px; font-size:0.875rem; font-weight:500; display:flex; align-items:center; gap:10px; animation:toastIn 0.35s ease; max-width:340px; }
      @keyframes toastIn { from{transform:translateX(120%);opacity:0} to{transform:translateX(0);opacity:1} }
      .toast-error { background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.25); color:#f87171; }
      .toast-success { background:rgba(34,197,94,0.12); border:1px solid rgba(34,197,94,0.25); color:#22c55e; }
    `;
    document.head.appendChild(style);
    document.body.appendChild(wrap);
  }

  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `${type === 'error' ? '<i class="fas fa-circle-exclamation"></i>' : '<i class="fas fa-circle-check"></i>'} ${msg}`;
  wrap.appendChild(t);

  setTimeout(() => {
    t.style.transition = 'all 0.3s';
    t.style.opacity = '0';
    t.style.transform = 'translateX(120%)';
    setTimeout(() => t.remove(), 300);
  }, 3800);
}


// ─── Parallax on hero orbs ────────────────────────────────────
(function initParallax() {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    const statsEl = document.querySelector('.hero-stats');
    if (statsEl) {
      statsEl.style.transform = `translateY(calc(-50% + ${dy * -8}px))`;
    }
  });
})();

// ─── Interactive Pipeline Skills Flow ─────────────────────────
(function initPipelineSkills() {
  const container = document.querySelector('.pipeline-layout');
  if (!container) return;

  const stages = container.querySelectorAll('.pipeline-stage');
  const displayPane = document.getElementById('pipelineSkillsPane');
  const dot = document.getElementById('pipelineDot');
  if (!stages.length || !displayPane || !dot) return;

  const pipelineData = {
    ingestion: [
      { name: 'Python', use: 'Scripting feature transformations & pipelines', icon: '<i class="fab fa-python" style="color: #38bdf8;"></i>' },
      { name: 'Pandas', use: 'Structuring data tables, EDA & cleaning logs', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="color: #818cf8;"><path d="M4 2h4v20H4V2zm6 4h4v16h-4V6zm6 6h4v10h-4V12z"/></svg>' },
      { name: 'NumPy', use: 'Matrix operations & multi-dimensional array math', icon: '<i class="fas fa-calculator" style="color: #6366f1;"></i>' },
      { name: 'SQL / Databases', use: 'Aggregating records & optimization queries', icon: '<i class="fas fa-database" style="color: #10b981;"></i>' }
    ],
    modeling: [
      { name: 'Scikit-learn', use: 'Evaluating classifier pipelines & regression models', icon: '<i class="fas fa-brain" style="color: #34d399;"></i>' },
      { name: 'XGBoost', use: 'Building tree ensemble models on structured datasets', icon: '<i class="fas fa-bolt" style="color: #fbbf24;"></i>' },
      { name: 'TensorFlow', use: 'Fitting sentiment classifier nets & sequence models', icon: '<i class="fas fa-network-wired" style="color: #f97316;"></i>' },
      { name: 'PyTorch', use: 'Deep neural research & model tuning loops', icon: '<i class="fas fa-fire" style="color: #ef4444;"></i>' }
    ],
    deployment: [
      { name: 'FastAPI', use: 'Developing async prediction APIs for DevPulse', icon: '<i class="fas fa-bolt" style="color: #0ea5e9;"></i>' },
      { name: 'Flask', use: 'Serving ML models via simple web endpoints', icon: '<i class="fas fa-flask" style="color: #f8fafc;"></i>' },
      { name: 'Git & GitHub', use: 'Managing repository versions & CI/CD workflow hooks', icon: '<i class="fab fa-github" style="color: #f8fafc;"></i>' }
    ],
    interface: [
      { name: 'React.js', use: 'Building the DevPulse interactive analytics dashboard', icon: '<i class="fab fa-react" style="color: #14b8a6;"></i>' },
      { name: 'Streamlit', use: 'Coding interactive AI reviewer & threat detection interfaces', icon: '<i class="fas fa-chart-line" style="color: #ff4b4b;"></i>' },
      { name: 'Tailwind CSS', use: 'Styling dashboard interfaces with fluid layouts', icon: '<i class="fab fa-css3" style="color: #38bdf8;"></i>' },
      { name: 'Figma', use: 'Mapping user flows & high-fidelity prototype layouts', icon: '<i class="fab fa-figma" style="color: #a259ff;"></i>' }
    ]
  };

  // Dynamically draw an animated canvas background inside cards on hover
  function drawCardSparkline(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = 140;
    let height = canvas.height = 45;
    let points = [];
    for (let i = 0; i <= 6; i++) {
      points.push({
        x: (width / 6) * i,
        y: height - (Math.random() * (height - 10) + 5)
      });
    }

    let offset = 0;
    let animId;

    function render() {
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#C9A84C';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.moveTo(points[0].x, points[0].y + Math.sin(offset) * 4);
      for (let i = 1; i < points.length; i++) {
        const py = points[i].y + Math.sin(offset + i) * 3;
        ctx.lineTo(points[i].x, py);
      }
      ctx.stroke();

      offset += 0.04;
      animId = requestAnimationFrame(render);
    }
    
    canvas.addEventListener('mouseenter', () => {
      render();
    });
    
    canvas.addEventListener('mouseleave', () => {
      cancelAnimationFrame(animId);
      ctx.clearRect(0, 0, width, height);
    });
  }

  function renderPane(stageId) {
    displayPane.innerHTML = '';
    const skills = pipelineData[stageId];
    if (!skills) return;

    skills.forEach((skill, index) => {
      const card = document.createElement('div');
      card.className = 'skill-flow-card';
      
      // Canvas background element
      const hasGraph = stageId === 'modeling' || stageId === 'ingestion';
      const graphHtml = hasGraph ? `<canvas class="skill-card-bg-graph"></canvas>` : '';

      card.innerHTML = `
        <div class="skill-card-main">
          <div class="skill-card-icon">${skill.icon}</div>
          <div class="skill-card-info">
            <span class="skill-card-name">${skill.name}</span>
            <span class="skill-card-use">${skill.use}</span>
          </div>
        </div>
        ${graphHtml}
      `;
      
      displayPane.appendChild(card);

      if (hasGraph) {
        const cv = card.querySelector('.skill-card-bg-graph');
        drawCardSparkline(cv);
      }

      // Stagger fade-in transition
      setTimeout(() => {
        card.classList.add('show');
      }, index * 75);
    });
  }

  function updateActiveStage(selectedStage) {
    stages.forEach(stage => {
      stage.classList.toggle('active', stage === selectedStage);
    });

    // Move the glowing dot along the vertical track (approx positions)
    const stageIndex = Array.from(stages).indexOf(selectedStage);
    const totalStages = stages.length;
    
    // Only adjust dot position if track exists on desktop screens
    if (window.innerWidth > 900) {
      const percent = (stageIndex / (totalStages - 1)) * 90; // range 0 to 90%
      dot.style.top = `calc(${percent}% + 18px)`;
    }

    renderPane(selectedStage.dataset.id);
  }

  // Click events
  stages.forEach(stage => {
    stage.addEventListener('click', () => {
      updateActiveStage(stage);
    });
  });

  // Default load
  updateActiveStage(stages[0]);
})();

console.log('✨ Portfolio loaded — Kundan V.');

// ─── Theme Accent Color Switcher ──────────────────────────────
(function initThemeSwitcher() {
  const colorThemes = {
    gold: { accent: '#C9A84C', dim: 'rgba(201, 168, 76, 0.12)', glow: 'rgba(201, 168, 76, 0.28)' },
    purple: { accent: '#6366F1', dim: 'rgba(99, 102, 241, 0.12)', glow: 'rgba(99, 102, 241, 0.28)' },
    pink: { accent: '#EC4899', dim: 'rgba(236, 72, 153, 0.12)', glow: 'rgba(236, 72, 153, 0.28)' },
    green: { accent: '#10B981', dim: 'rgba(16, 185, 129, 0.12)', glow: 'rgba(16, 185, 129, 0.28)' },
    blue: { accent: '#3B82F6', dim: 'rgba(59, 130, 246, 0.12)', glow: 'rgba(59, 130, 246, 0.28)' }
  };

  function applyTheme(color) {
    const theme = colorThemes[color];
    if (!theme) return;
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--accent-dim', theme.dim);
    document.documentElement.style.setProperty('--accent-glow', theme.glow);
  }

  // Always load saved preference
  const savedColor = localStorage.getItem('kundan-accent-theme');
  if (savedColor && colorThemes[savedColor]) {
    applyTheme(savedColor);
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  const dropdown = document.getElementById('theme-dropdown');
  if (!toggleBtn || !dropdown) return;

  // Sync dropdown active state if there is a saved color
  if (savedColor && colorThemes[savedColor]) {
    const options = dropdown.querySelectorAll('.theme-opt-color');
    options.forEach(o => {
      o.classList.toggle('active', o.dataset.color === savedColor);
    });
  }

  // Toggle Dropdown
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && e.target !== toggleBtn) {
      dropdown.classList.remove('open');
    }
  });

  // Handle color option click
  const options = dropdown.querySelectorAll('.theme-opt-color');
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const color = opt.dataset.color;
      applyTheme(color);

      // Update active class on dropdown buttons
      options.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');

      // Save user preference
      localStorage.setItem('kundan-accent-theme', color);

      dropdown.classList.remove('open');
      showToast(`Accent theme set to ${opt.title}!`, 'success');
    });
  });
})();

// ─── Kundan-AI Chatbot Assistant (v2 — Full Upgrade) ─────────
(function initAiAssistant() {

  // ── Inject AI Assistant DOM on subpages if not present ───────
  if (!document.getElementById('ai-assistant')) {
    const wrapper = document.createElement('div');
    wrapper.id = 'ai-assistant';
    wrapper.innerHTML = `
      <div id="ai-btn" role="button" tabindex="0" aria-label="Open AI Assistant">
        <div class="robot-speech-bubble">Ask Me! 💬</div>
        <div class="robot-unread-badge" id="robot-unread-badge"></div>
        <div class="robot-inner">
          <div class="robot-antenna"><div class="antenna-ball"></div></div>
          <div class="robot-head">
            <div class="robot-eye left"><div class="robot-pupil"></div></div>
            <div class="robot-eye right"><div class="robot-pupil"></div></div>
            <div class="robot-mouth"></div>
          </div>
          <div class="robot-body"><div class="robot-screen">VK</div></div>
          <div class="robot-arm left"></div>
          <div class="robot-arm right"></div>
          <div class="robot-legs">
            <div class="robot-leg left"></div>
            <div class="robot-leg right"></div>
          </div>
          <div class="robot-boosters">
            <div class="booster-flame left"></div>
            <div class="booster-flame right"></div>
          </div>
        </div>
        <div class="robot-shadow"></div>
      </div>

      <div id="ai-chat-window" class="hidden">
        <div class="ai-header" id="ai-header">
          <div class="ai-header-profile">
            <div class="ai-avatar"><i class="fas fa-robot"></i></div>
            <div>
              <div class="ai-name">Kundan AI</div>
              <div class="ai-status"><span class="status-dot"></span> Online &amp; Ready</div>
            </div>
          </div>
          <div class="ai-header-actions">
            <button class="ai-hdr-btn" id="ai-tts-btn" title="Voice Output: On" aria-label="Toggle voice output">
              <i class="fas fa-volume-up"></i>
            </button>
            <button class="ai-hdr-btn" id="ai-clear-btn" title="Clear chat" aria-label="Clear chat history">
              <i class="fas fa-trash-can"></i>
            </button>
            <button class="ai-hdr-btn" id="ai-minimize-btn" title="Minimize" aria-label="Minimize chat">
              <i class="fas fa-minus"></i>
            </button>
            <button id="ai-close-btn" aria-label="Close Chat"><i class="fas fa-times"></i></button>
          </div>
        </div>
        <div class="ai-body" id="ai-body">
          <div class="ai-date-divider"><span>Today</span></div>
          <div class="ai-msg bot">
            <div class="ai-msg-content">
              Hey there! I'm Kundan's virtual helper. Tap the <strong>mic</strong> to talk with me or give voice commands, or type below! 🚀<br><br>
              Here's what I can help with:
              <ul>
                <li>🎙️ <strong>Voice Commands</strong> ("Open projects page", "Go to skills")</li>
                <li>💻 Explore his projects (like <strong>DevPulse</strong>)</li>
                <li>⚡ Detail his skills &amp; tech stack</li>
                <li>🎓 Check out his certifications</li>
                <li>✉️ Find out how to get in touch</li>
              </ul>
              What would you like to know?
            </div>
            <div class="ai-msg-time" id="ai-welcome-time"></div>
          </div>
        </div>
        <div class="ai-options" id="ai-options">
          <button class="ai-opt" data-query="about">About Kundan</button>
          <button class="ai-opt" data-query="projects">Show Projects</button>
          <button class="ai-opt" data-query="skills">Technical Skills</button>
          <button class="ai-opt" data-query="contact">Get in Touch</button>
        </div>
        <div class="ai-suggestions" id="ai-suggestions"></div>
        <div class="ai-voice-bar hidden" id="ai-voice-bar">
          <div class="voice-wave">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <span class="voice-transcript" id="ai-voice-transcript">Listening... speak a command</span>
          <button type="button" class="voice-stop-btn" id="ai-voice-stop-btn" aria-label="Stop listening">Stop</button>
        </div>
        <form id="ai-form">
          <button type="button" id="ai-mic-btn" title="Voice Command (Click to Speak)" aria-label="Voice Command">
            <i class="fas fa-microphone"></i>
          </button>
          <input type="text" id="ai-input" placeholder="Ask or tap mic to speak..." autocomplete="off" maxlength="200">
          <button type="submit" id="ai-send-btn" aria-label="Send Message" disabled><i class="fas fa-paper-plane"></i></button>
        </form>
      </div>
    `;
    document.body.appendChild(wrapper);
  }

  // ── Element Refs ─────────────────────────────────────────────
  const aiBtn        = document.getElementById('ai-btn');
  const chatWindow   = document.getElementById('ai-chat-window');
  const closeBtn     = document.getElementById('ai-close-btn');
  const clearBtn     = document.getElementById('ai-clear-btn');
  const minimizeBtn  = document.getElementById('ai-minimize-btn');
  const aiHeader     = document.getElementById('ai-header');
  const chatForm     = document.getElementById('ai-form');
  const chatInput    = document.getElementById('ai-input');
  const sendBtn      = document.getElementById('ai-send-btn');
  const chatBody     = document.getElementById('ai-body');
  const optionsEl    = document.getElementById('ai-options');
  const suggestionsEl= document.getElementById('ai-suggestions');
  const unreadBadge  = document.getElementById('robot-unread-badge');
  const welcomeTime  = document.getElementById('ai-welcome-time');
  const micBtn       = document.getElementById('ai-mic-btn');
  const ttsBtn       = document.getElementById('ai-tts-btn');
  const voiceBar     = document.getElementById('ai-voice-bar');
  const voiceTrans   = document.getElementById('ai-voice-transcript');
  const voiceStopBtn = document.getElementById('ai-voice-stop-btn');
  const robotInner   = aiBtn ? aiBtn.querySelector('.robot-inner') : null;
  const speechBubble = aiBtn ? aiBtn.querySelector('.robot-speech-bubble') : null;
  const aiStatusEl   = chatWindow ? chatWindow.querySelector('.ai-status') : null;

  if (!aiBtn || !chatWindow || !chatBody) return;

  // ── State ─────────────────────────────────────────────────────
  let isMinimized = false;
  let unreadCount = 0;
  let isOpen = false;
  let ttsEnabled = true;
  let isListening = false;
  let voiceHandsFree = false;
  let recognition = null;
  let isHoveringRobot = false;
  let roamTimer = null;
  let activityTimeout = null;
  let bubbleTimeout = null;
  let currentRightPx = 0;
  let currentBottomPx = 0;
  const defaultBubbleText = speechBubble ? speechBubble.textContent : 'Ask Me! 💬';

  // ── Set welcome message timestamp ────────────────────────────
  if (welcomeTime) welcomeTime.textContent = getTimeStr();

  // ── Web Audio: subtle send beep ──────────────────────────────
  function playBeep(type = 'send') {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(type === 'send' ? 880 : 660, ac.currentTime);
      gain.gain.setValueAtTime(0.06, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
      osc.start(ac.currentTime);
      osc.stop(ac.currentTime + 0.18);
    } catch (e) { /* AudioContext not available */ }
  }

  // ── Helpers ───────────────────────────────────────────────────
  function getTimeStr() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  function scrollToBottom() {
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // ── Badge ─────────────────────────────────────────────────────
  function showBadge(count) {
    if (!unreadBadge) return;
    if (count > 0 && !isOpen) {
      unreadBadge.textContent = count > 9 ? '9+' : count;
      unreadBadge.classList.add('visible');
    } else {
      unreadBadge.classList.remove('visible');
    }
  }

  function clearBadge() {
    unreadCount = 0;
    showBadge(0);
  }

  // ── Open / Close ──────────────────────────────────────────────
  function openChat() {
    stopRoaming();
    returnRobotHome();
    chatWindow.classList.remove('hidden');
    isOpen = true;
    clearBadge();
    if (isMinimized) expandChat();
    chatInput.focus();
    scrollToBottom();
    sitDown();
    // Hide quick options once user has started chatting
    if (chatBody.querySelectorAll('.ai-msg.user').length > 0 && optionsEl) {
      optionsEl.style.display = 'none';
    }
  }

  function closeChat() {
    chatWindow.classList.add('hidden');
    isOpen = false;
    voiceHandsFree = false;
    stopListening();
    stopSpeaking();
    standUp();
    scheduleNextRoam(1800);
  }

  function minimizeChat() {
    isMinimized = true;
    chatWindow.classList.add('minimized');
    minimizeBtn.querySelector('i').className = 'fas fa-expand-alt';
    minimizeBtn.title = 'Expand';
  }

  function expandChat() {
    isMinimized = false;
    chatWindow.classList.remove('minimized');
    minimizeBtn.querySelector('i').className = 'fas fa-minus';
    minimizeBtn.title = 'Minimize';
    scrollToBottom();
  }

  // ── Robot States, Roaming, Boosters & Comedy Activities ────────
  const activityClasses = [
    'walking',
    'boosting',
    'activity-scanning',
    'activity-jumping',
    'activity-dancing',
    'activity-napping',
    'activity-waving',
    'activity-misfire',
    'activity-spin',
    'activity-glitch',
    'activity-flex',
  ];

  function clearActivities() {
    aiBtn.classList.remove(...activityClasses);
  }

  function showRobotBubble(text, duration = 2600) {
    if (!speechBubble) return;
    clearTimeout(bubbleTimeout);
    speechBubble.textContent = text;
    speechBubble.classList.add('auto-show');
    bubbleTimeout = setTimeout(() => {
      speechBubble.classList.remove('auto-show');
      speechBubble.textContent = defaultBubbleText;
    }, duration);
  }

  function returnRobotHome() {
    clearActivities();
    if (robotInner) robotInner.classList.remove('facing-left');
    const wasAway = currentRightPx > 10 || currentBottomPx > 10;
    currentRightPx = 0;
    currentBottomPx = 0;
    if (wasAway) {
      aiBtn.classList.add('boosting');
      setTimeout(() => aiBtn.classList.remove('boosting'), 1100);
    }
    aiBtn.style.right = '0px';
    aiBtn.style.bottom = '0px';
  }

  function stopRoaming() {
    clearTimeout(roamTimer);
    clearTimeout(activityTimeout);
    clearActivities();
  }

  function getMaxRoamPx() {
    return Math.max(40, window.innerWidth - 105);
  }

  function getMaxUpPx() {
    return Math.max(40, window.innerHeight - 150);
  }

  // ── Collision Avoidance (Boxes, Cards, Forms & Text/Letters) ──
  const OBSTACLE_SELECTOR = [
    '.contact-form-wrap', '.contact-info-card', '.pipeline-flow', '.pipeline-display-pane',
    '.project-featured', '.proj-card', '.stat-chip', '.fact-item', '.about-photo',
    '.hero-photo-wrap', '.navbar', '.marquee-row', '.avail-badge', '.hero-cta',
    '.filter-tabs', '.footer-links', '.social-row', '.comp-card', '.skill-bar-item',
    '.edu-card', '.info-card', '.contact-form-wrap', '.cert-card',
    'h1', 'h2', 'h3', 'p', '.section-h', '.section-sub', '.section-badge',
    '.hero-name', '.hero-role', '.hero-bio', '.hero-greeting', '.hero-meta',
    '.about-text', '.marquee-label', 'footer'
  ].join(', ');

  function getRobotRect(rightPx, bottomPx, pad = 10) {
    const r = window.innerWidth - 25 - rightPx;
    const l = r - 64;
    const b = window.innerHeight - 25 - bottomPx;
    const t = b - 90;
    return { left: l - pad, right: r + pad, top: t - pad, bottom: b + pad };
  }

  function getObstacleRects() {
    const els = document.querySelectorAll(OBSTACLE_SELECTOR);
    const rects = [];
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (el.closest('#ai-assistant')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (rect.bottom < 0 || rect.top > vh || rect.right < 0 || rect.left > vw) continue;
      rects.push(rect);
    }
    return rects;
  }

  function rectsOverlap(a, b) {
    return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
  }

  function hasCollision(rightPx, bottomPx, obstacles) {
    const robot = getRobotRect(rightPx, bottomPx, 10);
    for (let i = 0; i < obstacles.length; i++) {
      if (rectsOverlap(robot, obstacles[i])) return true;
    }
    return false;
  }

  function findNearestSafeSpot(desiredRight, desiredBottom) {
    const maxR = getMaxRoamPx();
    const maxB = getMaxUpPx();
    const clampR = (v) => Math.max(0, Math.min(maxR, Math.round(v)));
    const clampB = (v) => Math.max(0, Math.min(maxB, Math.round(v)));

    const r0 = clampR(desiredRight);
    const b0 = clampB(desiredBottom);
    const obstacles = getObstacleRects();

    if (!hasCollision(r0, b0, obstacles)) {
      return { right: r0, bottom: b0, dodged: false };
    }

    // Search outward in expanding rings to park safely beside boxes/letters
    for (let radius = 36; radius <= 360; radius += 36) {
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
        const cr = clampR(r0 + Math.cos(angle) * radius);
        const cb = clampB(b0 + Math.sin(angle) * radius);
        if (!hasCollision(cr, cb, obstacles)) {
          return { right: cr, bottom: cb, dodged: true };
        }
      }
    }

    // Fallback: sample across the whole viewport
    for (let i = 0; i < 40; i++) {
      const cr = clampR(Math.random() * maxR);
      const cb = clampB(Math.random() * maxB);
      if (!hasCollision(cr, cb, obstacles)) {
        return { right: cr, bottom: cb, dodged: true };
      }
    }

    return { right: 0, bottom: 0, dodged: true };
  }

  function findRandomSafeSpot() {
    const maxR = getMaxRoamPx();
    const maxB = getMaxUpPx();
    const obstacles = getObstacleRects();
    for (let i = 0; i < 50; i++) {
      const cr = Math.round(Math.random() * maxR);
      const cb = Math.round(Math.random() * maxB);
      if (!hasCollision(cr, cb, obstacles)) {
        return { right: cr, bottom: cb };
      }
    }
    return { right: 0, bottom: 0 };
  }

  function performRandomActivity() {
    if (isOpen || isHoveringRobot) return;
    clearActivities();

    const activities = [
      { cls: 'activity-misfire',  text: 'Oops! Booster misfire! 😅', dur: 2600 },
      { cls: 'activity-spin',     text: 'Wheee! 360° spin! 🌀',       dur: 2400 },
      { cls: 'activity-glitch',   text: 'Achoo! System sneeze! 🤧',  dur: 1900 },
      { cls: 'activity-flex',     text: '100% Python power! 💪',     dur: 2500 },
      { cls: 'activity-dancing',  text: 'Disco mode activated! 🕺',  dur: 2800 },
      { cls: 'activity-jumping',  text: 'Boing boing boing! 🎉',     dur: 2200 },
      { cls: 'activity-scanning', text: 'Hunting for bugs... 🔍',    dur: 2600 },
      { cls: 'activity-napping',  text: 'Dreaming of GPUs... 💤',    dur: 2800 },
    ];
    const act = activities[Math.floor(Math.random() * activities.length)];
    if (robotInner) robotInner.classList.remove('facing-left');
    aiBtn.classList.add(act.cls);
    showRobotBubble(act.text, act.dur);

    activityTimeout = setTimeout(() => {
      clearActivities();
      scheduleNextRoam(1500 + Math.random() * 1500);
    }, act.dur);
  }

  function flyToCoords(targetRight, targetBottom, bubbleText) {
    clearTimeout(roamTimer);
    clearTimeout(activityTimeout);
    clearActivities();

    const movingLeft = targetRight > currentRightPx;
    if (robotInner) {
      robotInner.classList.toggle('facing-left', movingLeft);
    }

    aiBtn.classList.add('boosting');
    currentRightPx = targetRight;
    currentBottomPx = targetBottom;
    aiBtn.style.right = `${targetRight}px`;
    aiBtn.style.bottom = `${targetBottom}px`;

    if (bubbleText) showRobotBubble(bubbleText, 2200);

    activityTimeout = setTimeout(() => {
      aiBtn.classList.remove('boosting');
      if (robotInner) robotInner.classList.remove('facing-left');
      if (!isOpen && !isHoveringRobot) {
        if (Math.random() < 0.55) {
          performRandomActivity();
        } else {
          scheduleNextRoam(2000 + Math.random() * 1500);
        }
      }
    }, 1450);
  }

  function walkToRandomSpot() {
    if (isOpen || isHoveringRobot) return;
    clearActivities();

    const safe = findRandomSafeSpot();
    const targetRight = safe.right;
    const targetBottom = safe.bottom;

    // If the safe spot is elevated above the floor, fire boosters to fly there
    if (targetBottom > 18 || Math.random() < 0.45) {
      const quips = ['Booster check! 🚀', 'Exploring the portfolio! 🔍', 'Going up! ⬆️', 'Dodging boxes like a pro! 😎'];
      flyToCoords(targetRight, targetBottom, quips[Math.floor(Math.random() * quips.length)]);
      return;
    }

    const movingLeft = targetRight > currentRightPx;
    if (robotInner) {
      robotInner.classList.toggle('facing-left', movingLeft);
    }

    aiBtn.classList.add('walking');
    currentRightPx = targetRight;
    currentBottomPx = 0;
    aiBtn.style.right = `${targetRight}px`;
    aiBtn.style.bottom = '0px';

    activityTimeout = setTimeout(() => {
      aiBtn.classList.remove('walking');
      if (robotInner) robotInner.classList.remove('facing-left');
      if (!isOpen && !isHoveringRobot && Math.random() < 0.75) {
        performRandomActivity();
      } else {
        scheduleNextRoam(1600 + Math.random() * 1500);
      }
    }, 1600);
  }

  function scheduleNextRoam(delay = 2500) {
    clearTimeout(roamTimer);
    if (isOpen || isHoveringRobot) return;
    roamTimer = setTimeout(() => {
      if (isOpen || isHoveringRobot) return;
      if (Math.random() < 0.6) walkToRandomSpot();
      else performRandomActivity();
    }, delay);
  }

  // Dodge out of the way if scrolling puts a box or text underneath the robot
  let scrollDodgeTimer = null;
  window.addEventListener('scroll', () => {
    if (isOpen || isHoveringRobot) return;
    clearTimeout(scrollDodgeTimer);
    scrollDodgeTimer = setTimeout(() => {
      if (isOpen || isHoveringRobot) return;
      const obstacles = getObstacleRects();
      if (hasCollision(currentRightPx, currentBottomPx, obstacles)) {
        const safe = findNearestSafeSpot(currentRightPx, currentBottomPx);
        flyToCoords(safe.right, safe.bottom, 'Whoa, dodging a box! 💨');
      }
    }, 180);
  }, { passive: true });

  // Click anywhere on empty screen to make the robot fire boosters & fly near there (without colliding!)
  document.addEventListener('click', (e) => {
    if (isOpen) return;
    if (e.target.closest('#ai-assistant')) return;
    if (e.target.closest('a, button, input, textarea, select, label, .ftab, .proj-card, .project-featured, .pipeline-stage, .theme-menu-container, .hamburger, .mobile-nav, .nav-links')) {
      return;
    }

    const desiredRight = window.innerWidth - 25 - e.clientX - 32;
    const desiredBottom = window.innerHeight - 25 - e.clientY - 45;
    const safe = findNearestSafeSpot(desiredRight, desiredBottom);

    const movingUp = safe.bottom > currentBottomPx + 20;
    const movingDown = safe.bottom < currentBottomPx - 20;
    let quipPool = ['Weeeee! 🚀', 'Turbo mode! 🔥', 'Incoming! 💨', 'Hold my Python! 🐍'];
    if (safe.dodged) {
      quipPool = ['Parking safely beside this! 🅿️', 'No colliding with boxes! 😎', 'Safe landing! 🚀'];
    } else if (movingUp) {
      quipPool = ['To the moon! 🌕', 'Blast off! 🚀', 'Up, up & away! ⬆️', 'Excuse me, flying through! 😂'];
    } else if (movingDown) {
      quipPool = ['Coming in hot! 🔥', 'Brace for impact! 💥', 'Dropping down! ⬇️', 'Landing gear? Optional! 😅'];
    }

    const quip = quipPool[Math.floor(Math.random() * quipPool.length)];
    flyToCoords(safe.right, safe.bottom, quip);
  });

  aiBtn.addEventListener('mouseenter', () => {
    isHoveringRobot = true;
    clearTimeout(roamTimer);
    clearTimeout(activityTimeout);
    clearActivities();
    if (robotInner) robotInner.classList.remove('facing-left');
  });

  aiBtn.addEventListener('mouseleave', () => {
    isHoveringRobot = false;
    if (!isOpen) scheduleNextRoam(1800);
  });

  // Start autonomous roaming shortly after page load
  scheduleNextRoam(3200);

  function sitDown()   { aiBtn.classList.add('sitting'); }
  function standUp()   { aiBtn.classList.remove('sitting'); }

  // ── Voice Synthesis (Text-to-Speech) ──────────────────────────
  function cleanTextForSpeech(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    // Remove link arrows and raw URLs
    let txt = tmp.textContent || tmp.innerText || '';
    txt = txt.replace(/↗/g, '')
             .replace(/https?:\/\/\S+/g, '')
             .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
             .replace(/\s+/g, ' ')
             .trim();
    return txt;
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    aiBtn.classList.remove('speaking');
  }

  function speakText(html, onDone) {
    if (!ttsEnabled || !('speechSynthesis' in window)) {
      if (onDone) onDone();
      return;
    }
    stopSpeaking();
    const text = cleanTextForSpeech(html);
    if (!text) {
      if (onDone) onDone();
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.04;
    utter.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => /en/i.test(v.lang) && /google|natural|samantha|aria|zira/i.test(v.name))
                   || voices.find(v => /en/i.test(v.lang));
    if (preferred) utter.voice = preferred;

    utter.onstart = () => aiBtn.classList.add('speaking');
    utter.onend = () => {
      aiBtn.classList.remove('speaking');
      if (onDone) onDone();
    };
    utter.onerror = () => {
      aiBtn.classList.remove('speaking');
      if (onDone) onDone();
    };

    window.speechSynthesis.speak(utter);
  }

  // ── Voice Recognition (Speech-to-Text) ────────────────────────
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  function setStatusText(text) {
    if (!aiStatusEl) return;
    aiStatusEl.innerHTML = `<span class="status-dot"></span> ${escapeHTML(text)}`;
  }

  function startListening(handsFree = true) {
    if (!SpeechRecognition) {
      showToast('Voice recognition is supported in Chrome, Edge, or Safari.', 'error');
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }

    stopSpeaking();
    voiceHandsFree = handsFree;

    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      micBtn?.classList.add('listening');
      aiBtn.classList.add('listening');
      voiceBar?.classList.remove('hidden');
      if (voiceTrans) voiceTrans.textContent = 'Listening... speak a command';
      setStatusText('Listening...');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let finalStr = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalStr += transcript;
        else interim += transcript;
      }
      if (voiceTrans && (interim || finalStr)) {
        voiceTrans.textContent = finalStr || interim;
      }
      if (finalStr.trim()) {
        stopListening(true);
        sendMessage(finalStr.trim(), true);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
        showToast('Microphone permission denied. Please allow mic access.', 'error');
        voiceHandsFree = false;
      }
      stopListening(true);
    };

    recognition.onend = () => {
      isListening = false;
      micBtn?.classList.remove('listening');
      aiBtn.classList.remove('listening');
      voiceBar?.classList.add('hidden');
      setStatusText('Online & Ready');
    };

    try {
      recognition.start();
    } catch (e) {
      stopListening(true);
    }
  }

  function stopListening(keepHandsFree = false) {
    if (!keepHandsFree) voiceHandsFree = false;
    if (recognition && isListening) {
      try { recognition.stop(); } catch (e) {}
    }
    isListening = false;
    micBtn?.classList.remove('listening');
    aiBtn.classList.remove('listening');
    voiceBar?.classList.add('hidden');
    setStatusText('Online & Ready');
  }

  micBtn?.addEventListener('click', () => {
    if (isListening) stopListening(false);
    else startListening(true);
  });

  voiceStopBtn?.addEventListener('click', () => stopListening(false));

  ttsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    ttsEnabled = !ttsEnabled;
    ttsBtn.classList.toggle('muted', !ttsEnabled);
    ttsBtn.querySelector('i').className = ttsEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    ttsBtn.title = ttsEnabled ? 'Voice Output: On' : 'Voice Output: Off';
    if (!ttsEnabled) stopSpeaking();
  });

  // ── Event Listeners ──────────────────────────────────────────
  aiBtn.addEventListener('click', () => isOpen ? closeChat() : openChat());
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeChat(); });

  minimizeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMinimized ? expandChat() : minimizeChat();
  });

  // Clicking header minimizes/expands (but not on action buttons)
  aiHeader && aiHeader.addEventListener('click', (e) => {
    if (!e.target.closest('.ai-header-actions')) {
      isMinimized ? expandChat() : minimizeChat();
    }
  });

  // Clear chat
  clearBtn && clearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    // Keep only the date divider and welcome message
    const msgs = chatBody.querySelectorAll('.ai-msg');
    msgs.forEach((m, i) => { if (i > 0) m.remove(); });
    // Reset suggestions
    if (suggestionsEl) suggestionsEl.innerHTML = '';
    // Show quick options again
    if (optionsEl) optionsEl.style.display = '';
    // Confirm with a bot message
    addBotMessage('Chat history cleared! Feel free to ask me anything. 🗑️✨');
  });

  // Keyboard shortcut: Alt+K to toggle chatbot
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      isOpen ? closeChat() : openChat();
    }
    if (e.key === 'Escape' && isOpen) closeChat();
  });

  // Enable/disable send button
  chatInput.addEventListener('input', () => {
    sendBtn.disabled = !chatInput.value.trim();
  });

  // Handle form submit
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;
    sendMessage(query);
  });

  // Handle quick option clicks + suggestion chips
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.ai-opt');
    const chip = e.target.closest('.ai-suggestion-chip');

    if (opt) {
      const query = opt.dataset.query;
      addUserMessage(opt.textContent.trim());
      // Scroll to section shortcut
      const sectionMap = { projects: 'work', skills: 'skills', contact: 'contact' };
      const secId = sectionMap[query];
      if (secId) {
        const section = document.getElementById(secId);
        if (section) window.scrollTo({ top: section.offsetTop - 70, behavior: 'smooth' });
      }
      // Hide quick options after first use
      if (optionsEl) optionsEl.style.display = 'none';
      respondToQuery(query);
    }

    if (chip) {
      const q = chip.dataset.query || chip.textContent.trim();
      sendMessage(q);
    }
  });

  function sendMessage(query, fromVoice = false) {
    addUserMessage(query);
    chatInput.value = '';
    sendBtn.disabled = true;
    playBeep('send');
    if (optionsEl) optionsEl.style.display = 'none';
    respondToQuery(query, fromVoice);
  }

  // ── Message Rendering ─────────────────────────────────────────
  function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg user';
    msg.innerHTML = `
      <div class="ai-msg-content">${escapeHTML(text)}</div>
      <div class="ai-msg-time">${getTimeStr()}</div>
    `;
    chatBody.appendChild(msg);
    scrollToBottom();
  }

  function addBotMessage(html, suggestions = []) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg bot';
    msg.innerHTML = `
      <div class="ai-msg-content">${html}</div>
      <div class="ai-msg-time">${getTimeStr()}</div>
    `;
    chatBody.appendChild(msg);
    scrollToBottom();

    // Unread badge if chat is closed
    if (!isOpen) { unreadCount++; showBadge(unreadCount); }

    // Show follow-up suggestions
    if (suggestionsEl) {
      suggestionsEl.innerHTML = '';
      suggestions.forEach(s => {
        const chip = document.createElement('button');
        chip.className = 'ai-suggestion-chip';
        chip.dataset.query = s.query || s.label;
        chip.textContent = s.label;
        suggestionsEl.appendChild(chip);
      });
    }
    playBeep('recv');
  }

  function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'ai-msg bot typing-indicator';
    indicator.innerHTML = `
      <div class="ai-msg-content">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    chatBody.appendChild(indicator);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    chatBody.querySelectorAll('.typing-indicator').forEach(i => i.remove());
  }

  // ── Respond to a query ────────────────────────────────────────
  function respondToQuery(query, fromVoice = false) {
    showTypingIndicator();
    const delay = fromVoice ? 400 : 700 + Math.random() * 600;
    setTimeout(() => {
      removeTypingIndicator();
      const { reply, suggestions } = getBotReply(query);
      addBotMessage(reply, suggestions);
      if (fromVoice || ttsEnabled) {
        speakText(reply, () => {
          if (fromVoice && voiceHandsFree && isOpen) {
            setTimeout(() => {
              if (voiceHandsFree && isOpen && !isListening) startListening(true);
            }, 350);
          }
        });
      }
    }, delay);
  }

  // ── Voice / Navigation Command Handler ────────────────────────
  function handleActionCommand(q) {
    // Subpage navigation commands
    const pageTargets = [
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(projects|work)\s*page/, url: 'projects.html', label: 'Projects page' },
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(education|academic)\s*page/, url: 'education.html', label: 'Education page' },
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(certificates|certifications)\s*page/, url: 'certificates.html', label: 'Certificates page' },
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(about)\s*page/, url: 'about.html', label: 'About page' },
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(contact)\s*page/, url: 'contact.html', label: 'Contact page' },
      { re: /(open|go to|navigate to|show)\s*(the\s*)?(home|main)\s*page/, url: 'index.html', label: 'Home page' },
    ];
    for (const page of pageTargets) {
      if (page.re.test(q)) {
        setTimeout(() => { window.location.href = page.url; }, 1100);
        return {
          reply: `Opening the <strong>${page.label}</strong>! 🚀`,
          suggestions: [],
        };
      }
    }

    // Scroll to section commands (with fallback to index.html#<id> from subpages)
    const navTargets = [
      { re: /(go to|scroll to|show|open)\s*(the\s*)?(home|top)/, id: 'home', label: 'Home section' },
      { re: /(go to|scroll to|open)\s*(the\s*)?(projects|work)/, id: 'work', label: 'Projects section' },
      { re: /(go to|scroll to|open)\s*(the\s*)?(certifications|certificates)/, id: 'certifications', label: 'Certifications section' },
      { re: /(go to|scroll to|open)\s*(the\s*)?(skills|tech stack)/, id: 'skills', label: 'Skills section' },
      { re: /(go to|scroll to|open)\s*(the\s*)?(about)/, id: 'about', label: 'About section' },
      { re: /(go to|scroll to|open)\s*(the\s*)?(contact)/, id: 'contact', label: 'Contact section' },
    ];
    for (const target of navTargets) {
      if (target.re.test(q)) {
        const el = document.getElementById(target.id);
        if (el) {
          window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
          return {
            reply: `Scrolling to the <strong>${target.label}</strong>! 📍`,
            suggestions: [
              { label: '🚀 Show projects', query: 'projects' },
              { label: '⚡ View skills', query: 'skills' },
            ],
          };
        } else {
          setTimeout(() => { window.location.href = `index.html#${target.id}`; }, 1100);
          return {
            reply: `Taking you to the <strong>${target.label}</strong> on the homepage! 🚀`,
            suggestions: [],
          };
        }
      }
    }

    // Theme color switching
    const themeMatch = q.match(/(?:theme|color|switch to|change to)\s*(gold|purple|indigo|pink|green|emerald|blue)/);
    if (themeMatch) {
      const alias = { indigo: 'purple', emerald: 'green' };
      const color = alias[themeMatch[1]] || themeMatch[1];
      const opt = document.querySelector(`.theme-opt-color[data-color="${color}"]`);
      if (opt) {
        opt.click();
        return {
          reply: `Switched the portfolio accent theme to <strong>${color}</strong>! 🎨`,
          suggestions: [
            { label: '🚀 Show projects', query: 'projects' },
            { label: '📞 Contact', query: 'contact' },
          ],
        };
      }
    }

    // Download CV / Resume
    if (/(download|get|open)\s*(the\s*)?(resume|cv)/.test(q)) {
      const dlBtn = document.getElementById('hire-btn');
      if (dlBtn) dlBtn.click();
      return {
        reply: `Starting your download of <strong>Kundan's Resume (PDF)</strong>! 📄`,
        suggestions: [
          { label: '💼 Internships', query: 'experience' },
          { label: '📞 Contact', query: 'contact' },
        ],
      };
    }

    // Stop listening / Close chat
    if (/^(stop listening|stop|mute|quiet|be quiet)$/.test(q)) {
      voiceHandsFree = false;
      stopListening(false);
      stopSpeaking();
      return {
        reply: `Voice mode paused. Tap the mic anytime you want to talk again! 🎙️`,
        suggestions: [],
      };
    }

    if (/(close chat|bye|goodbye|exit chat)/.test(q)) {
      voiceHandsFree = false;
      setTimeout(() => closeChat(), 1400);
      return {
        reply: `See you around! I'll be patrolling the portfolio if you need me. 👋`,
        suggestions: [],
      };
    }

    return null;
  }

  // ── Bot Brain ─────────────────────────────────────────────────
  function getBotReply(query) {
    const q = query.toLowerCase().trim();

    const actionResult = handleActionCommand(q);
    if (actionResult) return actionResult;

    let reply = '';
    let suggestions = [];

    // ── GREETINGS
    if (/\b(hello|hi|hey|yo|greetings|good morning|good afternoon|good evening)\b/.test(q)) {
      reply = `Hello there! 👋 I'm Kundan AI. I can tell you all about Vangapandu Kundan's projects, skills, and experience. What would you like to explore?`;
      suggestions = [
        { label: '🚀 Show projects', query: 'projects' },
        { label: '⚡ View skills', query: 'skills' },
        { label: '📞 Contact info', query: 'contact' },
      ];
      return { reply, suggestions };
    }

    // ── ABOUT
    if (/about|kundan|who is|resume|bio|background/.test(q)) {
      reply = `<strong>Vangapandu Kundan</strong> is a 4th-year B.Tech student in Computer Data Science at <strong>GITAM University, Hyderabad</strong> (2023–27).<br><br>
      He's passionate about turning complex data into real-world impact — building everything from prediction dashboards to AI agents like <strong>DevPulse</strong>. He has completed 3 internships and holds 8+ certifications.<br><br>
      Outside coding: Badminton 🏸, Trekking 🏔️, Online games 🎮.`;
      suggestions = [
        { label: '💼 Internships', query: 'experience' },
        { label: '🎓 Education', query: 'education' },
        { label: '🏆 Certifications', query: 'certifications' },
      ];
      return { reply, suggestions };
    }

    // ── SPECIFIC PROJECTS ────────────────────────────────────────

    if (/devpulse|dev.pulse/.test(q)) {
      reply = `<strong>DevPulse</strong> — AI Developer Advocacy & Burnout Agent 🤖<br>
      ▸ Tracks code velocity & captures unrecorded "Invisible Work" (mentoring, reviews)<br>
      ▸ Analyzes burnout risk factors with ML models<br>
      ▸ Auto-blocks focus time on Google Calendar via API<br>
      ▸ <strong>Stack:</strong> React.js · FastAPI · Python · Google Calendar API · AI Agents<br><br>
      <a href="https://github.com/vangapandukundan/DevPulse" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://dev-pulse-sigma-taupe.vercel.app/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🌿 Green DC Project', query: 'green data center' },
        { label: '🔒 Campus Auth', query: 'campus auth' },
        { label: '🛡️ Threat Detection', query: 'threat detection' },
      ];
      return { reply, suggestions };
    }

    if (/green|quantum|data.center|energy|pue/.test(q)) {
      reply = `<strong>Green Quantum Data Center Optimization</strong> 🌿<br>
      ▸ Optimizes data center PUE (Power Usage Effectiveness) with ensemble ML<br>
      ▸ Uses Isolation Forests to flag infrastructure anomalies in real-time<br>
      ▸ <strong>Stack:</strong> Python · Pandas · Scikit-learn · Matplotlib<br><br>
      <a href="https://github.com/vangapandukundan/green_dc_project" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://green-dc-predictor.streamlit.app/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🤖 DevPulse', query: 'devpulse' },
        { label: '💬 Emotion Tracker', query: 'emotional feedback' },
        { label: '🛡️ Threat Detection', query: 'threat detection' },
      ];
      return { reply, suggestions };
    }

    if (/emotional|feedback|sentiment|emotion tracker/.test(q)) {
      reply = `<strong>Emotional Feedback Tracker</strong> 💬<br>
      ▸ Real-time sentiment dashboard powered by deep learning<br>
      ▸ Tracks sentiment distributions and user wellbeing trends<br>
      ▸ <strong>Stack:</strong> Python · TensorFlow · Flask · Chart.js<br><br>
      <a href="https://github.com/vangapandukundan/EmotionalFeedbackTracker" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://lumina-emotion-tracker.vercel.app/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🤖 DevPulse', query: 'devpulse' },
        { label: '🔒 Campus Auth', query: 'campus auth' },
        { label: '🛡️ Threat Detection', query: 'threat detection' },
      ];
      return { reply, suggestions };
    }

    if (/campus|auth|biometric|webauthn/.test(q)) {
      reply = `<strong>Campus Auth</strong> 🔒<br>
      ▸ Secure campus authentication with facial & biometric recognition<br>
      ▸ Built on WebAuthn standards for passwordless login<br>
      ▸ <strong>Stack:</strong> React · Node.js · WebAuthn · CSS<br><br>
      <a href="https://github.com/vangapandukundan/campus-auth" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://campus-auth.vercel.app/login" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🤖 DevPulse', query: 'devpulse' },
        { label: '🖼️ Image Resizer', query: 'image resizer' },
        { label: 'See all projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    if (/code.review|flake8|reviewer/.test(q)) {
      reply = `<strong>AI Code Reviewer</strong> 🛠️<br>
      ▸ Built during Elevate Labs internship<br>
      ▸ Combines Flake8 static analysis with AI suggestions for code improvements<br>
      ▸ <strong>Stack:</strong> Python · Streamlit · Flake8 · Generative AI APIs<br><br>
      <a href="https://github.com/vangapandukundan/ai-code-reviewer" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://jgmqxoaptndlsravfmjpxg.streamlit.app/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🛡️ Threat Detection', query: 'threat detection' },
        { label: '💼 Elevate Labs', query: 'elevate labs internship' },
      ];
      return { reply, suggestions };
    }

    if (/threat|detection|cybersecurity|network.log/.test(q)) {
      reply = `<strong>Threat Detection AI</strong> 🛡️<br>
      ▸ ML classification pipeline detecting malicious activity in server logs<br>
      ▸ Combines feature engineering, model evaluation & live Streamlit dashboard<br>
      ▸ <strong>Stack:</strong> Python · Scikit-learn · Pandas · Streamlit · Matplotlib<br><br>
      <a href="https://github.com/vangapandukundan/Threat-Detection-AI" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://threat-detection-ai-sfmyghe6azj9pr29x8yaon.streamlit.app/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🤖 DevPulse', query: 'devpulse' },
        { label: '🌿 Green DC', query: 'green data center' },
        { label: 'See all projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    if (/image.resi|canvas|resizer/.test(q)) {
      reply = `<strong>Browser Image Resizer</strong> 🖼️<br>
      ▸ Fully client-side — no server processing needed<br>
      ▸ Uses HTML5 Canvas API for instant image resizing<br>
      ▸ <strong>Stack:</strong> HTML5 Canvas · Vanilla JavaScript · CSS3<br><br>
      <a href="https://github.com/vangapandukundan/Image_Resizer" target="_blank">GitHub Repo ↗</a> &nbsp;|&nbsp; <a href="https://vangapandukundan.github.io/Image_Resizer/" target="_blank">Live Demo ↗</a>`;
      suggestions = [
        { label: '🔒 Campus Auth', query: 'campus auth' },
        { label: 'See all projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    // ── ALL PROJECTS
    if (/project|work|portfolio|all project|github|build/.test(q)) {
      reply = `Here are all of Kundan's projects:<br>
      <ul>
        <li>🤖 <strong>DevPulse</strong> — AI Developer Advocacy & Burnout Agent</li>
        <li>🌿 <strong>Green Quantum DC</strong> — Energy optimizer for data centers</li>
        <li>💬 <strong>Emotional Feedback Tracker</strong> — Sentiment AI dashboard</li>
        <li>🔒 <strong>Campus Auth</strong> — Biometric authentication system</li>
        <li>🛠️ <strong>AI Code Reviewer</strong> — Automated static analysis tool</li>
        <li>🛡️ <strong>Threat Detection AI</strong> — Cybersecurity log classifier</li>
        <li>🖼️ <strong>Browser Image Resizer</strong> — Client-side Canvas resizer</li>
      </ul>
      Ask me about any specific one, or <a href="projects.html" target="_blank">view full Projects page ↗</a>`;
      suggestions = [
        { label: '🤖 DevPulse details', query: 'devpulse' },
        { label: '🛡️ Threat Detection', query: 'threat detection' },
        { label: '⚡ His skills', query: 'skills' },
      ];
      return { reply, suggestions };
    }

    // ── SKILLS & TECH
    if (/python|pandas|numpy|sql|scikit|tensorflow|pytorch|ml|machine.learning|ai|deep.learning|skill|stack|tool/.test(q)) {
      reply = `Kundan's technical stack:<br>
      <strong>Languages:</strong> Python (primary) · SQL · JavaScript · HTML · CSS<br>
      <strong>ML & Data:</strong> Scikit-learn · Pandas · NumPy · XGBoost · TensorFlow · PyTorch<br>
      <strong>Web / APIs:</strong> React.js · FastAPI · Flask · Streamlit · Node.js<br>
      <strong>Tools:</strong> Git/GitHub · Figma · Firebase · Jupyter · VS Code<br><br>
      Explore the interactive <a href="index.html#skills">Skills Pipeline ↗</a> on the homepage!`;
      suggestions = [
        { label: '🚀 See projects', query: 'all projects' },
        { label: '💼 Internships', query: 'experience' },
        { label: '🏆 Certifications', query: 'certifications' },
      ];
      return { reply, suggestions };
    }

    // ── INTERNSHIPS / EXPERIENCE
    if (/intern|experience|job|work experience/.test(q)) {
      reply = `Kundan has completed <strong>3 internships</strong>:<br>
      <ul>
        <li>💼 <strong>Data Science Intern @ Intrainz</strong> (2025) — Feature pipelines & predictive models</li>
        <li>💼 <strong>Python Developer @ Elevate Labs</strong> (2025) — Built AI Code Reviewer & automation tools</li>
        <li>💼 <strong>Web Developer @ VBLP Tech Solutions</strong> (2025) — Responsive UI development</li>
      </ul>`;
      suggestions = [
        { label: '🎓 Education', query: 'education' },
        { label: '🏆 Certifications', query: 'certifications' },
        { label: '🚀 Projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    // ── EDUCATION
    if (/school|college|university|gitam|education|study|degree/.test(q)) {
      reply = `🎓 <strong>Education:</strong><br>
      ▸ <strong>B.Tech Computer Data Science</strong> — GITAM University, Hyderabad (2023–27)<br>
      ▸ Intermediate — Sri Chaitanya Bhaskar Bhavan<br>
      ▸ High School — Nalanda Vidya Nikethan`;
      suggestions = [
        { label: '💼 Internships', query: 'experience' },
        { label: '🏆 Certifications', query: 'certifications' },
      ];
      return { reply, suggestions };
    }

    // ── CERTIFICATIONS
    if (/cert|credential|achieve|badge|course|coursera|google|ibm|deloitte/.test(q)) {
      reply = `Kundan holds <strong>8+ professional certifications</strong>:<br>
      <ol>
        <li>☁️ <strong>Google Cloud</strong> — Engineer AI Agent with Dev Kit (2026)</li>
        <li>📊 <strong>Google</strong> — Data Analytics Certificate (2025)</li>
        <li>🎨 <strong>Google</strong> — UI/UX Design Certificate (2025)</li>
        <li>🏢 <strong>Deloitte</strong> — Data Analytics Job Simulation (2025)</li>
        <li>🌤️ <strong>GITAM</strong> — AI Weather Forecasting Workshop (2025)</li>
        <li>🐍 <strong>Naresh i Tech</strong> — Python Course Certificate (2025)</li>
        <li>💼 <strong>Intrainz</strong> — Data Science Internship (2025)</li>
        <li>💻 <strong>Elevate Labs</strong> — Python Developer Internship (2025)</li>
      </ol>
      <a href="certificates.html" target="_blank">View all certificates ↗</a>`;
      suggestions = [
        { label: '⚡ Skills', query: 'skills' },
        { label: '💼 Internships', query: 'experience' },
      ];
      return { reply, suggestions };
    }

    // ── CONTACT
    if (/contact|email|phone|hire|reach|linkedin|social/.test(q)) {
      reply = `You can reach Kundan through:<br>
      <ul>
        <li>✉️ <a href="mailto:vangapandukundan@gmail.com">vangapandukundan@gmail.com</a></li>
        <li>🔗 <a href="https://www.linkedin.com/in/kundan-student" target="_blank">LinkedIn ↗</a></li>
        <li>🖥️ <a href="https://github.com/vangapandukundan" target="_blank">GitHub ↗</a></li>
      </ul>
      Or use the <a href="index.html#contact">Contact Form ↗</a> on the homepage!`;
      suggestions = [
        { label: '📄 Download CV', query: 'resume' },
        { label: '🚀 See projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    // ── RESUME / CV
    if (/resume|cv|download/.test(q)) {
      reply = `You can download Kundan's latest CV here:<br><br>
      <a href="files/Vangapandu_Kundan_Resume.pdf" download>📄 Download CV (PDF) ↗</a>`;
      suggestions = [
        { label: '📞 Contact', query: 'contact' },
        { label: '🚀 Projects', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    // ── LOCATION
    if (/location|live|hyderabad|where/.test(q)) {
      reply = `📍 Kundan is based in <strong>KPHB, Hyderabad, Telangana, India</strong> and is open to remote opportunities worldwide.`;
      suggestions = [
        { label: '📞 Get in touch', query: 'contact' },
        { label: '💼 Hire him', query: 'hire' },
      ];
      return { reply, suggestions };
    }

    // ── HIRE
    if (/hire|available|opportunit|open to work|freelance/.test(q)) {
      reply = `✅ Yes! Kundan is currently <strong>open to opportunities</strong> — internships, full-time roles, and freelance data science/ML projects.<br><br>
      Best way to reach him: <a href="mailto:vangapandukundan@gmail.com">vangapandukundan@gmail.com</a> or <a href="https://www.linkedin.com/in/kundan-student" target="_blank">LinkedIn ↗</a>`;
      suggestions = [
        { label: '📄 Download CV', query: 'resume' },
        { label: '🚀 See his work', query: 'all projects' },
      ];
      return { reply, suggestions };
    }

    // ── THANKS
    if (/thank|thanks|appreciate|great|awesome|nice/.test(q)) {
      const replies = [
        `You're welcome! 😊 Is there anything else you'd like to know about Kundan?`,
        `Happy to help! Feel free to ask about projects, skills, or anything else! 🚀`,
        `Glad I could help! Don't forget to check out the <a href="projects.html">projects page ↗</a>! 🎉`,
      ];
      reply = replies[Math.floor(Math.random() * replies.length)];
      suggestions = [
        { label: '🚀 Projects', query: 'all projects' },
        { label: '📞 Contact', query: 'contact' },
      ];
      return { reply, suggestions };
    }

    // ── HELP
    if (/help|what can you|can you do/.test(q)) {
      reply = `I can help you explore Kundan's profile! Try asking:<br>
      <ul>
        <li>"Tell me about DevPulse"</li>
        <li>"What are his skills?"</li>
        <li>"Show me his certifications"</li>
        <li>"How can I contact him?"</li>
        <li>"Is he available for hire?"</li>
      </ul>`;
      return { reply, suggestions: [] };
    }

    // ── FALLBACK
    const fallbacks = [
      `Hmm, I'm not sure about that one! Try asking about his <strong>projects</strong>, <strong>skills</strong>, <strong>certifications</strong>, or <strong>contact info</strong>. 🤔`,
      `I didn't quite get that. You can ask me things like <em>"What is DevPulse?"</em> or <em>"What tech stack does he use?"</em>`,
      `That's beyond my training data 😄 — but ask me about Kundan's <strong>ML projects</strong>, <strong>internships</strong>, or how to <strong>hire him</strong>!`,
    ];
    reply = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    suggestions = [
      { label: '🚀 Show projects', query: 'all projects' },
      { label: '⚡ View skills', query: 'skills' },
      { label: '📞 Contact', query: 'contact' },
    ];
    return { reply, suggestions };
  }

})();



// ─── Dynamic Particle Canvas & Accent Sync ────────────────────

// Dynamic Particle Canvas
(function initParticles() {
  // Dynamically inject canvas if not present
  let canvas = document.getElementById('particle-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    // Critical: fixed positioning + no pointer events so canvas never intercepts clicks
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;';
    document.body.insertBefore(canvas, document.body.firstChild);
  } else {
    // Ensure existing canvas also has the correct styles
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;';
  }

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  let particles = [];
  const particleCount = Math.min(65, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  let mouse = { x: null, y: null, radius: 150 };

  // Sync mouse position
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Helper to fetch current accent color
  function getAccentColor() {
    const style = getComputedStyle(document.documentElement);
    return style.getPropertyValue('--accent').trim() || '#C9A84C';
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 2.5 + 1.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off bounds
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      // Mouse repulsion (butter smooth movement)
      if (mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = getAccentColor();
      ctx.fill();
    }
  }

  function init() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    // Draw connections
    const accentColor = getAccentColor();
    // Parse Hex to RGB to use alpha opacity safely
    let r = 201, g = 168, b = 76;
    if (accentColor.startsWith('#')) {
      const hex = accentColor.substring(1);
      if (hex.length === 6) {
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
      }
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (130 - dist) / 130 * 0.35;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  init();
  animate();
})();

// Add global CSS class jitter-hover to project tags or menu items
document.querySelectorAll('.proj-badge, .logo-avatar, .stat-chip').forEach(el => {
  el.classList.add('jitter-hover');
});

// ─── Preloader Welcome Screen Controller ────────────────────────
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const pctEl     = document.getElementById('preloader-pct');
  const barEl     = document.getElementById('preloader-progress');
  const statusEl  = document.getElementById('preloader-status');
  if (!preloader || !pctEl || !barEl || !statusEl) return;

  // Prevent scrollbar on page load
  document.body.style.overflow = 'hidden';

  const statuses = [
    { limit: 20,  text: 'Importing intelligence...' },
    { limit: 45,  text: 'Preparing datasets...' },
    { limit: 70,  text: 'Fine-tuning models...' },
    { limit: 90,  text: 'Formatting dashboard...' },
    { limit: 100, text: 'Almost ready...' }
  ];

  let count = 0;
  const duration = 1800; // total preloader count time in ms
  const interval = 16;   // update tick rate
  const step = 100 / (duration / interval);

  const timer = setInterval(() => {
    count += step;
    if (count >= 100) {
      count = 100;
      clearInterval(timer);
      
      // Update UI to completed state
      pctEl.textContent = '100%';
      barEl.style.width = '100%';
      statusEl.textContent = 'Welcome!';
      
      // Smooth fade-out transition
      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.style.overflow = ''; // unlock scrollbars
      }, 350);
    } else {
      const rounded = Math.floor(count);
      pctEl.textContent = (rounded < 10 ? '0' : '') + rounded + '%';
      barEl.style.width = rounded + '%';

      // Update current text status dynamically
      const current = statuses.find(s => rounded <= s.limit);
      if (current) {
        statusEl.textContent = current.text;
      }
    }
  }, interval);
})();