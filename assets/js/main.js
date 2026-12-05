/**
 * PAVITHRA V B - EDITORIAL PORTFOLIO ENGINE
 * Modern Vanilla ES6 JavaScript
 * Matches the editorial landing page reference with interactive slides,
 * search engine, project specs modal, clipboard actions, and smooth micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. HERO (static - no carousel) =================

    // ================= 2. GLOBAL SEARCH ENGINE =================
  const searchIndex = [
    // Skills
    { title: 'Python', category: 'Skill', desc: 'Core programming, NumPy, OOP, scripting', anchor: '#skills' },
    { title: 'C Programming', category: 'Skill', desc: 'Procedural logic, Cisco C Essentials certified', anchor: '#skills' },
    { title: 'Java', category: 'Skill', desc: 'Object-oriented programming language', anchor: '#skills' },
    { title: 'React & Vite', category: 'Skill', desc: 'Component architecture, modern frontend bundling', anchor: '#skills' },
    { title: 'Tailwind CSS', category: 'Skill', desc: 'Utility-first modern styling', anchor: '#skills' },
    { title: 'Node.js & Express.js', category: 'Skill', desc: 'Backend REST API architecture', anchor: '#skills' },
    { title: 'MongoDB & Compass', category: 'Skill', desc: 'NoSQL document database and GUI management', anchor: '#skills' },
    { title: 'MySQL & SQL', category: 'Skill', desc: 'Relational database management, Oracle certified', anchor: '#skills' },
    { title: 'Docker & Compose', category: 'Skill', desc: 'Multi-service container orchestration', anchor: '#skills' },
    { title: 'Machine Learning', category: 'Skill', desc: 'ML fundamentals, Computer Vision, AI models', anchor: '#skills' },
    { title: 'Data Structures & Algorithms', category: 'Skill', desc: 'Stacks, trees, problem solving, CodeChef 500-level', anchor: '#skills' },
    { title: 'Git & GitHub', category: 'Skill', desc: 'Version control workflows and collaboration', anchor: '#skills' },

    // Projects
    { title: 'Zero Hunger: Food Donation', category: 'Project', desc: 'Full-stack platform connecting food donors with organizations', anchor: '#projects' },
    { title: 'Mini Attendance Tracker', category: 'Project', desc: 'Python OOP application for attendance calculation', anchor: '#projects' },
    { title: 'Browser History Navigation', category: 'Project', desc: 'C stack-based model for browser navigation', anchor: '#projects' },
    { title: 'Smart Classroom & Timetable Scheduler', category: 'Project', desc: 'AI/ML constraint-based automated timetable optimization system', anchor: '#projects' },
    { title: 'Multi-Species Animal & Breed Recognition', category: 'Project', desc: 'Computer Vision AI breed classification using OpenCV & PyTorch', anchor: '#projects' },

    // Experience & Education Roadmap
    { title: 'Sri Dhakshina Kashi Vidya Samsthe', category: 'Education', desc: 'Schooling: Lesson reading, typing interest, carroms', anchor: '#education' },
    { title: 'Toppers Pre-University College', category: 'Education', desc: 'Intermediate (2022–2024): 95% marks, good points in Mains', anchor: '#education' },
    { title: 'Nagarjuna College of Engineering & Technology (NCET)', category: 'Education', desc: 'B.E. in AI & ML (2024–2028): CGPA 8.31, typing, 3+ certificates', anchor: '#education' },
    { title: 'Torii Minds Student Trainee', category: 'Experience', desc: 'Student trainee role held since September 2024 in Bengaluru', anchor: '#education' },
    { title: 'Good at Typing & Special Interest', category: 'Skill', desc: 'High accuracy typing skills practiced through schooling and engineering', anchor: '#education' },
    { title: 'Carroms & Sports', category: 'Activity', desc: 'Proficient at playing carroms from foundational school days', anchor: '#education' },
    { title: 'CGPA 8.31', category: 'Academic Metric', desc: 'Current academic score at NCET Bengaluru', anchor: '#education' },

    // Certifications Deck & Credentials
    { title: 'Interactive Certifications Deck', category: 'Gallery', desc: '12 verified credentials in 3D animated card deck with flying logos', anchor: 'certifications.html' },
    { title: 'IBM Machine Learning', category: 'Certification', desc: 'IBM SkillsBuild: Supervised & unsupervised learning, Python ML pipelines', anchor: 'certifications.html' },
    { title: 'Kaggle Computer Vision', category: 'Certification', desc: 'Deep learning CNNs, feature extraction, convolutional filters', anchor: 'certifications.html' },
    { title: 'OpenCV Bootcamp', category: 'Certification', desc: 'Real-time computer vision, contour analysis, video processing', anchor: 'certifications.html' },
    { title: 'Oracle DBMS Certification', category: 'Certification', desc: 'Relational database schema, normalization, SQL certified', anchor: 'certifications.html' },
    { title: 'Red Hat Python Programming', category: 'Certification', desc: 'Red Hat enterprise Python scripting, OOP, Linux automation', anchor: 'certifications.html' },
    { title: 'Infosys Springboard AI & ChatGPT', category: 'Certification', desc: 'Generative AI, transformer models, LLM integration', anchor: 'certifications.html' },
    { title: 'Infosys Springboard Cognitive PM', category: 'Certification', desc: 'Cognitive Project Management in AI lifecycle', anchor: 'certifications.html' },
    { title: 'CodeChef 500-Difficulty', category: 'Certification', desc: 'Algorithmic problem solving, dynamic arrays, stacks', anchor: 'certifications.html' },
    { title: 'Simplilearn Machine Learning', category: 'Certification', desc: 'ML foundations, regression, classification, model evaluation', anchor: 'certifications.html' },
    { title: 'Simplilearn Business Analysis', category: 'Certification', desc: 'Requirements elicitation, BPMN, gap analysis, agile workflows', anchor: 'certifications.html' },
    { title: 'Simplilearn Communication Skills', category: 'Certification', desc: 'Professional communication, technical articulation, stakeholder collaboration', anchor: 'certifications.html' },
    { title: 'Simplilearn Interview Preparation', category: 'Certification', desc: 'STAR technique, technical interview strategy, portfolio showcase', anchor: 'certifications.html' },
    { title: 'Cisco C Essentials', category: 'Certification', desc: 'Cisco certified in C programming syntax and memory', anchor: '#certifications' },

    // Contact
    { title: 'Email: pavithrabasavaraju206@gmail.com', category: 'Contact', desc: 'Direct email communication', anchor: '#contact' },
    { title: 'Phone: +91-7411145503', category: 'Contact', desc: 'Direct phone contact', anchor: '#contact' },
    { title: 'LinkedIn Profile', category: 'Contact', desc: 'linkedin.com/in/pavithra-vb-39445332a', anchor: '#contact' },
    { title: 'GitHub Profile', category: 'Contact', desc: 'github.com/Pavithra-VB', anchor: '#contact' },
    { title: 'Bengaluru North, Karnataka, India', category: 'Location', desc: 'Current resident location', anchor: '#contact' }
  ];

  const searchModal = document.getElementById('searchModal');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const searchResultsList = document.getElementById('searchResultsList');
  const quickTagPills = document.querySelectorAll('.quick-tag-pill');

  function openSearch(query = '') {
    searchModal.classList.add('active');
    searchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    globalSearchInput.value = query;
    globalSearchInput.focus();
    renderSearchResults(query);
  }

  function closeSearch() {
    searchModal.classList.remove('active');
    searchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderSearchResults(query = '') {
    const q = query.trim().toLowerCase();
    searchResultsList.innerHTML = '';

    const filtered = q === '' 
      ? searchIndex.slice(0, 8) 
      : searchIndex.filter(item => 
          item.title.toLowerCase().includes(q) || 
          item.desc.toLowerCase().includes(q) || 
          item.category.toLowerCase().includes(q)
        );

    if (filtered.length === 0) {
      searchResultsList.innerHTML = `
        <div style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">
          No matching information found for "${escapeHTML(query)}".
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const a = document.createElement('a');
      a.className = 'search-result-item';
      a.href = item.anchor;
      a.innerHTML = `
        <div class="result-main">
          <span class="result-title">${escapeHTML(item.title)}</span>
          <span class="result-desc">${escapeHTML(item.desc)}</span>
        </div>
        <span class="result-type">${escapeHTML(item.category)}</span>
      `;
      a.addEventListener('click', (e) => {
        closeSearch();
        // Allow default anchor jump or smooth scroll
      });
      searchResultsList.appendChild(a);
    });
  }

  if (openSearchBtn) openSearchBtn.addEventListener('click', () => openSearch());
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

  // Close when clicking modal backdrop
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }

  // Quick tag pills in search modal
  quickTagPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const term = pill.getAttribute('data-search-term');
      globalSearchInput.value = term;
      renderSearchResults(term);
    });
  });



  // Search input typing listener
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }

  // Keyboard shortcut: Cmd/Ctrl + K or / to open search, Escape to close
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    } else if (e.key === 'Escape') {
      if (searchModal.classList.contains('active')) closeSearch();
      if (projectModal.classList.contains('active')) closeProjectModal();
    }
  });

  // ================= 3. PROJECT DETAIL SPECS MODAL =================
  const projectSpecs = [
    {
      title: 'Zero Hunger: Food Donation & Management System',
      badge: 'FULL STACK WEB • SDLC',
      stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      overview: 'A web-based platform that connects food donors with organizations serving people in need, engineered following rigorous Software Development Life Cycle (SDLC) principles.',
      highlights: [
        'Implemented comprehensive CRUD operations, client-side & server-side form validation, RESTful API endpoints, and MongoDB-based persistent data management.',
        'Designed a responsive, accessible frontend with semantic HTML, modern CSS, and JavaScript.',
        'Engineered an Express.js and Node.js backend handling secure data transfers, status tracking, and donor dispatch notifications.',
        'Streamlined the surplus food collection workflow to reduce wastage and support community welfare.'
      ]
    },
    {
      title: 'Mini Attendance Tracker',
      badge: 'PYTHON • OOP • DATA STRUCTURES',
      stack: ['Python', 'Object-Oriented Programming', 'Data Structures', 'Unit Testing'],
      overview: 'A focused Python software application designed to record student attendance, compute absence ratios, and generate structured present/absent roster metrics.',
      highlights: [
        'Applied Object-Oriented Programming (OOP) paradigms with class inheritance, encapsulation, and modular design.',
        'Employed core data structures (dictionaries, sets, lists) for instant record lookup and aggregation.',
        'Integrated rigorous debugging and boundary condition testing to ensure precision in academic attendance records.'
      ]
    },
    {
      title: 'Browser History Navigation',
      badge: 'C LANGUAGE • DATA STRUCTURES',
      stack: ['C', 'Stack Data Structure', 'Memory Allocation', 'Algorithmic Modeling'],
      overview: 'A software implementation replicating standard web browser back and forward navigation using stack-based data structures in C.',
      highlights: [
        'Applied core data-structure logic to model how browser history operations work in real-world browsers.',
        'Implemented dual-stack architecture: a "Back Stack" and a "Forward Stack" with strict LIFO mechanics.',
        'Handled stack push, pop, clear-on-new-URL visit, and manual dynamic memory management in C without leaks.'
      ]
    },
    {
      title: 'Smart Classroom and Timetable Scheduler (AI/ML)',
      badge: 'AI / ML • CONSTRAINT OPTIMIZATION',
      stack: ['Python', 'Constraint Satisfaction', 'AI/ML', 'Optimization Algorithms', 'Streamlit'],
      overview: 'An automated timetable generation and classroom scheduling system using constraint-based optimization to minimize faculty and classroom conflicts.',
      highlights: [
        'Formulated scheduling parameters as a Constraint Satisfaction Problem (CSP) factoring in teacher availability, hall capacities, course credits, and lab constraints.',
        'Engineered an intelligent heuristic backtracking and conflict minimization optimization engine in Python.',
        'Developed an interactive Streamlit administrative dashboard allowing coordinators to upload course loads, visualize timetables, and export conflict-free schedules.',
        'Significantly reduced manual scheduling hours and eliminated double-booking errors across departments.'
      ]
    },
    {
      title: 'Multi-Species Animal Identification and Breed Recognition Using Computer Vision',
      badge: 'COMPUTER VISION • DEEP LEARNING • PYTORCH',
      stack: ['Python', 'OpenCV', 'PyTorch', 'Computer Vision', 'Streamlit', 'Deep Learning'],
      overview: 'An AI-powered computer vision system for automated animal species identification and fine-grained breed classification.',
      highlights: [
        'Curated and augmented multi-species animal image datasets utilizing OpenCV for image normalization, bounding, and noise filtering.',
        'Implemented and fine-tuned a deep Convolutional Neural Network (CNN) in PyTorch for robust feature extraction and multi-class breed discrimination.',
        'Constructed a real-time web application using Streamlit providing instant visual predictions, confidence score overlays, and breed taxonomic information.',
        'Evaluated model performance using top-1 and top-5 accuracy metrics, confusion matrices, and cross-validation.'
      ]
    }
  ];

  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectModalBtn = document.getElementById('closeProjectModalBtn');
  const projectDetailBtns = document.querySelectorAll('.project-detail-btn');

  function openProjectModal(index) {
    const p = projectSpecs[index];
    if (!p) return;

    projectModalBody.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span style="font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; color: var(--accent-amber); font-weight: 600;">
          ${escapeHTML(p.badge)}
        </span>
        <h2 style="font-family: var(--font-serif); font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin: 0.4rem 0 1rem; line-height: 1.2;">
          ${escapeHTML(p.title)}
        </h2>
        <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1.5rem;">
          ${p.stack.map(s => `<span class="tech-badge">${escapeHTML(s)}</span>`).join('')}
        </div>
      </div>
      
      <div style="border-top: 1px solid var(--border-light); padding-top: 1.5rem; margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; font-family: var(--font-mono); color: var(--text-muted); margin-bottom: 0.6rem;">
          Project Overview
        </h4>
        <p style="font-size: 1.02rem; line-height: 1.7; color: #35332f;">
          ${escapeHTML(p.overview)}
        </p>
      </div>

      <div style="border-top: 1px solid var(--border-light); padding-top: 1.5rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; font-family: var(--font-mono); color: var(--text-muted); margin-bottom: 0.85rem;">
          Technical Highlights & Engineering Architecture
        </h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.85rem;">
          ${p.highlights.map(h => `
            <li style="display: flex; gap: 0.75rem; font-size: 0.95rem; line-height: 1.6; color: #42403b;">
              <i class="fa-solid fa-check" style="color: var(--accent-green); margin-top: 0.35rem; flex-shrink: 0;"></i>
              <span>${escapeHTML(h)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectDetailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-project-idx'), 10);
      openProjectModal(idx);
    });
  });



  if (closeProjectModalBtn) closeProjectModalBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // ================= 4. SKILLS FILTERING =================
  const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });



  // ================= 5. CLIPBOARD COPY & TOAST =================
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  const copyBtns = document.querySelectorAll('.copy-btn');
  let toastTimeout = null;

  function showToast(message) {
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toastNotification.classList.add('show');
    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  }

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (navigator.clipboard && textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`);
        }).catch(() => {
          showToast('Failed to copy. Please copy manually.');
        });
      }
    });
  });



  // ================= 6. INTERACTIVE CONTACT FORM =================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value;
      const email = document.getElementById('senderEmail').value;
      const subject = document.getElementById('senderSubject').value;
      const message = document.getElementById('senderMessage').value;

      // Construct mailto url as a clean direct fallback
      const mailtoUrl = `mailto:pavithrabasavaraju206@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Pavithra,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      showToast('Opening your email client to send message to Pavithra...');
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 700);
    });
  }

  // ================= 7. NAVIGATION BAR SMOOTH SCROLLING & SCROLLSPY =================
  const desktopNavLinks = document.querySelectorAll('.nav-links-desktop .nav-link');
  const drawerNavLinks = document.querySelectorAll('.drawer-links .drawer-link');
  const subnavLinks = document.querySelectorAll('.subnav-link');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  // Mobile Drawer Open / Close Functions
  function openMobileDrawer() {
    if (mobileNavDrawer && drawerBackdrop) {
      mobileNavDrawer.classList.add('active');
      drawerBackdrop.classList.add('active');
      mobileNavDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileDrawer() {
    if (mobileNavDrawer && drawerBackdrop) {
      mobileNavDrawer.classList.remove('active');
      drawerBackdrop.classList.remove('active');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (menuToggleBtn) menuToggleBtn.addEventListener('click', openMobileDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileDrawer);

  // Smooth Scrolling for All Navigation Links
  const allNavLinks = document.querySelectorAll('a[href^="#"]');
  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        closeMobileDrawer();

        const navHeight = 76;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Explicit Direct Navigation for 3D Certifications Deck
  const deckLaunchBtn = document.getElementById('deckLaunchBtn');
  if (deckLaunchBtn) {
    deckLaunchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'certifications.html';
    });
  }

  // ScrollSpy Active Link Tracking
  const observedSectionIds = ['home', 'skills', 'education', 'projects', 'achievements', 'contact'];
  const observedElements = observedSectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function setActiveNavLink(activeId) {
    // Update Desktop Nav Links
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Drawer Links
    drawerNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Subnav Links
    subnavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // IntersectionObserver for active section
  const observerOptions = {
    root: null,
    rootMargin: '-80px 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveNavLink(id);
      }
    });
  }, observerOptions);

  observedElements.forEach(el => navObserver.observe(el));

  // Also support window scroll check for hero stage at top
  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) {
      setActiveNavLink('home');
    }
  }, { passive: true });

  // ================= 8. UTILITY: ESCAPE HTML =================
  function escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Touch Swipe for Mobile on Hero Stage
  const heroStage = document.getElementById('heroStage') || document.getElementById('home');
  let touchStartX = 0;
  let touchEndX = 0;

  if (heroStage) {
    heroStage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroStage.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleGesture();
    }, { passive: true });
  }

  // Smooth scroll for more button
  if (typeof moreBtn !== 'undefined' && moreBtn) {
    moreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('skills') || document.getElementById('dossier');
      if (target) {
        const navHeight = 76;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  }

  // ================= 9. EDUCATIONAL ROADMAP ENGINE (BABJI NEELAM REPLICA) =================
  const roadmapSection = document.getElementById('education');
  const stageCards = document.querySelectorAll('.roadmap-card-cell');
  const stageNodes = document.querySelectorAll('.roadmap-node-cell');
  const stepPills = document.querySelectorAll('.roadmap-step-pill');
  const spineActiveLine = document.getElementById('spineActiveLine');
  const roadmapReplayBtn = document.getElementById('roadmapReplayBtn');
  const milestoneButtons = document.querySelectorAll('.spine-milestone-circle');

  let currentRoadmapStep = 1;
  let roadmapAnimationTimer = null;
  let hasAutoPlayed = false;

  // Percentage widths for each milestone stage along the horizontal line (4 Milestones)
  const progressMap = {
    1: '12%',
    2: '38%',
    3: '65%',
    4: '100%'
  };

  function centerRoadmapCard(step) {
    const card = document.getElementById(`stageCard${step}`);
    const viewport = document.getElementById('roadmapViewport');
    if (card && viewport) {
      const cardLeft = card.offsetLeft;
      const cardWidth = card.offsetWidth;
      const viewportWidth = viewport.clientWidth;
      const targetScrollLeft = cardLeft - (viewportWidth / 2) + (cardWidth / 2);
      viewport.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: 'smooth'
      });
      try {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } catch (e) {}
    }
  }

  function setRoadmapStep(step, autoCenter = false) {
    currentRoadmapStep = step;

    // Update active pill in controls bar
    stepPills.forEach(pill => {
      const pStep = parseInt(pill.getAttribute('data-step'), 10);
      if (pStep === step) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    // Update stages & cards reveal state
    const allStageElements = [...stageCards, ...stageNodes];
    allStageElements.forEach(el => {
      const nStage = parseInt(el.getAttribute('data-stage'), 10);
      if (nStage <= step) {
        el.classList.add('is-revealed');
      } else {
        el.classList.remove('is-revealed');
      }
      if (nStage === step) {
        el.classList.add('is-active');
      } else {
        el.classList.remove('is-active');
      }
    });

    // Update spine active line progress
    if (spineActiveLine) {
      const isMobile = window.innerWidth <= 991;
      const targetPercent = progressMap[step] || '100%';
      if (isMobile) {
        spineActiveLine.style.width = '100%';
        spineActiveLine.style.height = targetPercent;
      } else {
        spineActiveLine.style.height = '100%';
        spineActiveLine.style.width = targetPercent;
      }
    }

    if (autoCenter) {
      centerRoadmapCard(step);
    }
  }

  function playStepByStepJourney(tourPacing = false) {
    clearTimeout(roadmapAnimationTimer);

    // Reset all stages to initial state
    const allStageElements = [...stageCards, ...stageNodes];
    allStageElements.forEach(el => {
      el.classList.remove('is-active', 'is-revealed');
    });
    if (spineActiveLine) {
      spineActiveLine.style.width = '0%';
      spineActiveLine.style.height = '0%';
    }

    const stepDelay = tourPacing ? 3200 : 1600;

    // Step 1: Schooling (Sri Dhakshina Kashi Vidya Samsthe)
    setRoadmapStep(1, true);

    // Step 2: Intermediate (Toppers Pre-University College)
    roadmapAnimationTimer = setTimeout(() => {
      setRoadmapStep(2, true);

      // Step 3: Engineering (Nagarjuna College of Engineering and Technology)
      roadmapAnimationTimer = setTimeout(() => {
        setRoadmapStep(3, true);

        // Step 4: Industry Trainee (Torii Minds)
        roadmapAnimationTimer = setTimeout(() => {
          setRoadmapStep(4, true);

          // Highlight all and pan back after journey finishes
          roadmapAnimationTimer = setTimeout(() => {
            allStageElements.forEach(el => {
              el.classList.add('is-revealed', 'is-active');
            });
            const viewport = document.getElementById('roadmapViewport');
            if (viewport) {
              viewport.scrollTo({ left: 0, behavior: 'smooth' });
            }
          }, 1000);
        }, stepDelay);
      }, stepDelay);
    }, stepDelay);
  }

  // Click on step pills
  stepPills.forEach(pill => {
    pill.addEventListener('click', () => {
      clearTimeout(roadmapAnimationTimer);
      const step = parseInt(pill.getAttribute('data-step'), 10);
      setRoadmapStep(step, true);
    });
  });



  // Click on milestone spine circles
  milestoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      clearTimeout(roadmapAnimationTimer);
      const targetStep = parseInt(btn.getAttribute('data-stage-target'), 10);
      setRoadmapStep(targetStep, true);
    });
  });



  // Replay button
  if (roadmapReplayBtn) {
    roadmapReplayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      playStepByStepJourney();
    });
  }

  // Auto trigger animation when user scrolls into the Education section
  if (roadmapSection) {
    const roadmapObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAutoPlayed) {
          hasAutoPlayed = true;
          playStepByStepJourney();
        }
      });
    }, {
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.15
    });

    roadmapObserver.observe(roadmapSection);
  }

  // Ensure initial render is set if already visible on load
  setTimeout(() => {
    if (!hasAutoPlayed) {
      setRoadmapStep(1);
    }
  }, 300);

  // ================= 10. LOCAL SCREEN RECORDER & AUTOMATIC TOUR ENGINE =================
  class LocalScreenRecorder {
    constructor() {
      this.mediaRecorder = null;
      this.recordedChunks = [];
      this.stream = null;
      this.isRecording = false;
    }

    async start(onStopCallback) {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
          alert('Screen recording is not supported in this browser environment. Using auto-scroll mode instead.');
          return false;
        }

        this.stream = await navigator.mediaDevices.getDisplayMedia({
          video: {
            displaySurface: 'browser',
            frameRate: { ideal: 30, max: 60 }
          },
          audio: false
        });

        // User clicked browser's native "Stop sharing" button
        this.stream.getVideoTracks()[0].addEventListener('ended', () => {
          if (this.isRecording) {
            this.stop();
          }
        });

        let mimeType = 'video/webm;codecs=vp9';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/webm';
        }

        this.recordedChunks = [];
        this.mediaRecorder = new MediaRecorder(this.stream, { mimeType });

        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            this.recordedChunks.push(e.data);
          }
        };

        this.mediaRecorder.onstop = () => {
          this.saveLocally();
          if (typeof onStopCallback === 'function') onStopCallback();
        };

        this.mediaRecorder.start(1000);
        this.isRecording = true;
        return true;
      } catch (err) {
        console.warn('Screen recording access cancelled or blocked:', err);
        return false;
      }
    }

    stop() {
      if (!this.isRecording) return;
      this.isRecording = false;
      try {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.stop();
        }
        if (this.stream) {
          this.stream.getTracks().forEach(track => track.stop());
        }
      } catch (e) {
        console.error('Error stopping screen recorder:', e);
      }
    }

    saveLocally(filename = 'Pavithra_VB_Portfolio_Walkthrough.webm') {
      if (this.recordedChunks.length === 0) return;
      const blob = new Blob(this.recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 1000);
      showToast('Video recording saved locally to your Downloads folder!');
    }
  }

  class PortfolioTourEngine {
    constructor() {
      this.recorder = new LocalScreenRecorder();

      // Modal & Controls
      this.walkthroughModal = document.getElementById('walkthroughModal');
      this.closeModalBtn = document.getElementById('closeWalkthroughModalBtn');
      this.startRecordAndSaveBtn = document.getElementById('startRecordAndSaveBtn');
      this.startAutoScrollOnlyBtn = document.getElementById('startAutoScrollOnlyBtn');
      
      this.navTourBtn = document.getElementById('startTourNavBtn');
      this.drawerTourBtn = document.getElementById('drawerTourBtn');

      this.liveIndicator = document.getElementById('tourLiveIndicator');
      this.liveStatus = document.getElementById('tourLiveStatus');
      this.liveStopBtn = document.getElementById('liveTourStopBtn');

      this.isRunning = false;
      this.recordLocally = false;
      this.currentTimeout = null;

      this.initEvents();
      this.checkUrlAutoStart();
    }

    initEvents() {
      if (this.navTourBtn) {
        this.navTourBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.openModal();
        });
      }

      if (this.drawerTourBtn) {
        this.drawerTourBtn.addEventListener('click', (e) => {
          e.preventDefault();
          closeMobileDrawer();
          this.openModal();
        });
      }

      if (this.closeModalBtn) {
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
      }

      if (this.walkthroughModal) {
        this.walkthroughModal.addEventListener('click', (e) => {
          if (e.target === this.walkthroughModal) this.closeModal();
        });
      }

      if (this.startRecordAndSaveBtn) {
        this.startRecordAndSaveBtn.addEventListener('click', () => {
          this.closeModal();
          this.startTour(true);
        });
      }

      if (this.startAutoScrollOnlyBtn) {
        this.startAutoScrollOnlyBtn.addEventListener('click', () => {
          this.closeModal();
          this.startTour(false);
        });
      }

      if (this.liveStopBtn) {
        this.liveStopBtn.addEventListener('click', () => this.stopTour());
      }

      // Keyboard: Esc stops tour immediately
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this.walkthroughModal && this.walkthroughModal.classList.contains('active')) {
            this.closeModal();
          } else if (this.isRunning) {
            this.stopTour();
          }
        }
      });
    }

    openModal() {
      if (this.walkthroughModal) {
        this.walkthroughModal.classList.add('active');
        this.walkthroughModal.setAttribute('aria-hidden', 'false');
      }
    }

    closeModal() {
      if (this.walkthroughModal) {
        this.walkthroughModal.classList.remove('active');
        this.walkthroughModal.setAttribute('aria-hidden', 'true');
      }
    }

    checkUrlAutoStart() {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tour') === 'true' || params.get('record') === 'true' || params.get('autoplay') === '1') {
        setTimeout(() => this.startTour(false), 800);
      }
    }

    async sleep(ms) {
      let remaining = ms;
      const slice = 100;
      while (remaining > 0) {
        if (!this.isRunning) return false;
        await new Promise(resolve => {
          this.currentTimeout = setTimeout(resolve, Math.min(remaining, slice));
        });
        remaining -= slice;
      }
      return this.isRunning;
    }

    scrollToElement(elementOrSelector, offset = 80) {
      const el = typeof elementOrSelector === 'string' ? document.querySelector(elementOrSelector) : elementOrSelector;
      if (!el) return;
      const targetTop = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });
    }

    async startTour(recordLocally = false) {
      if (this.isRunning) return;
      this.recordLocally = recordLocally;

      if (recordLocally) {
        const streamStarted = await this.recorder.start(() => {
          this.stopTour(false);
        });
        if (!streamStarted) {
          // If cancelled, proceed with auto-scroll only
          this.recordLocally = false;
        }
      }

      this.isRunning = true;
      if (this.liveIndicator) {
        this.liveIndicator.style.display = 'flex';
        if (this.liveStatus) {
          this.liveStatus.textContent = this.recordLocally ? 'REC & Tour Active' : 'Auto Tour Active';
        }
      }

      try {
        // STEP 1: Hero Showcase
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!await this.sleep(3800)) return;

        // STEP 2: Technical Skills (Two-pass scroll to show all 6 categories clearly)
        this.scrollToElement('#skills', 75);
        if (!await this.sleep(3500)) return;

        // Smoothly pan down so Databases, AI/ML, Core CS, and Tools are completely centered
        window.scrollBy({ top: 400, behavior: 'smooth' });
        if (!await this.sleep(3800)) return;

        // STEP 3: Education & Experience Roadmap
        this.scrollToElement('#education', 65);
        if (!await this.sleep(2000)) return;

        // Reset stages
        const allStageElements = [...stageCards, ...stageNodes];
        allStageElements.forEach(el => el.classList.remove('is-active', 'is-revealed'));
        if (spineActiveLine) {
          spineActiveLine.style.width = '0%';
          spineActiveLine.style.height = '0%';
        }

        // Milestone 1: Schooling (Sri Dhakshina Kashi Vidya Samsthe)
        setRoadmapStep(1, true);
        if (!await this.sleep(3500)) return;

        // Milestone 2: Intermediate (Toppers Pre-University College)
        setRoadmapStep(2, true);
        if (!await this.sleep(3500)) return;

        // Milestone 3: Engineering (Nagarjuna College of Engineering & Technology)
        setRoadmapStep(3, true);
        if (!await this.sleep(3500)) return;

        // Milestone 4: Industry Trainee (Torii Minds)
        setRoadmapStep(4, true);
        if (!await this.sleep(3800)) return;

        // Whole Roadmap Overview Glow
        allStageElements.forEach(el => el.classList.add('is-revealed', 'is-active'));
        const roadmapViewport = document.getElementById('roadmapViewport');
        if (roadmapViewport) {
          roadmapViewport.scrollTo({ left: 0, behavior: 'smooth' });
        }
        if (!await this.sleep(2200)) return;

        // STEP 4: Featured Engineering Projects (Clean milestone walkthrough without modal lock)
        this.scrollToElement('#projects', 75);
        if (!await this.sleep(2200)) return;

        const milestones = document.querySelectorAll('.project-v-milestone');
        for (let i = 0; i < milestones.length; i++) {
          const m = milestones[i];
          this.scrollToElement(m, 110);
          const duration = (i === 3 || i === 4) ? 3600 : 2800;
          if (!await this.sleep(duration)) return;
        }

        // STEP 5: Achievements & Interactive Certifications Deck
        this.scrollToElement('#achievements', 75);
        if (!await this.sleep(3800)) return;

        // STEP 6: Contact & Connect
        this.scrollToElement('#contact', 75);
        if (!await this.sleep(3500)) return;

        // Finished cleanly
        this.stopTour(false);

      } catch (err) {
        console.error('Walkthrough error:', err);
        this.stopTour(false);
      }
    }

    stopTour(resetScroll = false) {
      if (!this.isRunning) return;
      this.isRunning = false;

      if (this.currentTimeout) {
        clearTimeout(this.currentTimeout);
        this.currentTimeout = null;
      }

      if (this.recordLocally && this.recorder.isRecording) {
        this.recorder.stop();
      }

      if (this.liveIndicator) {
        this.liveIndicator.style.display = 'none';
      }

      if (resetScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  // Initialize Portfolio Tour Engine
  window.portfolioTour = new PortfolioTourEngine();
  window.playStepByStepJourney = playStepByStepJourney;
  window.setRoadmapStep = setRoadmapStep;

});
