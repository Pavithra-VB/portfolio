/**
 * PAVITHRA V B - CERTIFICATIONS DECK & FLYING LOGO ENGINE
 * Features:
 * 1. Physical Card Deck with subtle 3D breathing animation
 * 2. FLIP-based Curved Logo Flight: Front card logos fly to card corners
 * 3. Smooth Spring Grid Deal & Reverse Stack animations
 * 4. Staggered "What I learned" slide-in points
 * 5. Fullscreen Lightbox Modal with zoom animation & keyboard support
 * 6. Responsive 4-col / 3-col / 2-col / 1-col layout with resize stability
 * 7. Prefers-reduced-motion accessibility support
 * 8. Fallback dataset for direct file:// execution without CORS issues
 */

// Fallback dataset in case fetch is blocked on local file:// origin
const FALLBACK_CERTIFICATIONS = [
  {
    id: "ibm-machine-learning",
    title: "Introduction to Machine Learning",
    issuer: "IBM SkillsBuild",
    issuerCode: "IBM",
    issuerLogo: "assets/certifications/logos/ibm.svg",
    image: "assets/certifications/ibm_ml.png",
    issueDate: "November 2026",
    credentialId: "ALM-COURSE_4058865",
    category: "AI & Machine Learning",
    skills: [
      "Foundational principles of supervised, unsupervised, and reinforcement learning",
      "Key algorithms including linear regression, decision trees, and k-means clustering",
      "Model evaluation metrics, train-test splitting, and bias-variance tradeoff",
      "Practical workflows for deploying end-to-end ML pipelines in Python"
    ]
  },
  {
    id: "kaggle-computer-vision",
    title: "Computer Vision",
    issuer: "Kaggle",
    issuerCode: "Kaggle",
    issuerLogo: "assets/certifications/logos/kaggle.svg",
    image: "assets/certifications/kaggle_opencv.png",
    issueDate: "November 2026",
    credentialId: "Kaggle Verified",
    category: "Computer Vision",
    skills: [
      "Convolutional neural networks (CNNs) for automated visual feature extraction",
      "Designing custom kernels and convolutional filters for edge detection",
      "Sliding windows, maximum pooling, and feature-map invariant representations",
      "Transfer learning leveraging modern pre-trained deep vision backbones"
    ]
  },
  {
    id: "opencv-bootcamp",
    title: "OpenCV Bootcamp",
    issuer: "OpenCV University",
    issuerCode: "OpenCV",
    issuerLogo: "assets/certifications/logos/opencv.svg",
    image: "assets/certifications/opencv_bootcamp.png",
    issueDate: "November 2026",
    credentialId: "33996c2e0ed340769214e6dca29a60e8",
    category: "Computer Vision",
    skills: [
      "Real-time video processing, thresholding, and morphological filtering",
      "Color space manipulation across RGB, HSV, and Grayscale representations",
      "Contour extraction, spatial bounding boxes, and multi-object tracking",
      "High-throughput computer vision utilizing OpenCV Python and C++ backends"
    ]
  },
  {
    id: "oracle-dbms",
    title: "Applied Database Systems 23ai",
    issuer: "Oracle Academy",
    issuerCode: "Oracle",
    issuerLogo: "assets/certifications/logos/oracle.svg",
    image: "assets/certifications/oracle_DBMS.png",
    issueDate: "December 2025",
    credentialId: "Oracle Academy",
    category: "Database Engineering",
    skills: [
      "Relational database architecture, entity-relationship modeling, and schema design",
      "Advanced SQL mastery: complex joins, nested subqueries, and analytical functions",
      "Database normalization (1NF through BCNF) to ensure data consistency",
      "Transaction concurrency control, rollback mechanisms, and ACID compliance"
    ]
  },
  {
    id: "redhat-python",
    title: "Python Programming with Red Hat",
    issuer: "Red Hat",
    issuerCode: "Red Hat",
    issuerLogo: "assets/certifications/logos/redhat.svg",
    image: "assets/certifications/redhat_python_programming.png",
    issueDate: "September 2025",
    credentialId: "AD141 - RHA Ver. 9.0",
    category: "Software Engineering",
    skills: [
      "Enterprise Python scripting, object-oriented architecture, and custom packages",
      "Efficient file streaming, JSON/CSV parsing, and automated data pipelines",
      "Defensive programming with comprehensive exception handling and unit tests",
      "Automated system administration and task orchestration in Linux environments"
    ]
  },
  {
    id: "infosys-ai-chatgpt",
    title: "Artificial Intelligence",
    issuer: "Infosys Springboard",
    issuerCode: "Infosys",
    issuerLogo: "assets/certifications/logos/infosys.svg",
    image: "assets/certifications/infosys_springboard_AI.png",
    issueDate: "November 2025",
    credentialId: "Infosys Springboard",
    category: "AI & Machine Learning",
    skills: [
      "Core AI theory, neural network foundations, and deep learning architectures",
      "Generative AI paradigms, transformer models, and prompt engineering methods",
      "Practical deployment considerations for NLP and intelligent computer vision",
      "Responsible AI governance, privacy standards, and ethical deployment guidelines"
    ]
  },
  {
    id: "infosys-cognitive-pm",
    title: "Cognitive Project Management in AI",
    issuer: "Infosys Springboard",
    issuerCode: "Infosys",
    issuerLogo: "assets/certifications/logos/infosys.svg",
    image: "assets/certifications/infosys_springboard_cognitive project management.png",
    issueDate: "December 2025",
    credentialId: "Infosys Springboard",
    category: "Management & AI",
    skills: [
      "Full lifecycle management for cognitive and non-deterministic AI solutions",
      "Data discovery, feasibility assessment, and success criteria benchmarking",
      "Agile ML sprint structures adapted for ongoing experimentation and retraining",
      "Cross-functional stakeholder alignment, ethical risk audits, and ROI analysis"
    ]
  },
  {
    id: "codechef-500",
    title: "500-Difficulty Rating Practice Problems",
    "issuer": "CodeChef",
    "issuerCode": "CodeChef",
    "issuerLogo": "assets/certifications/logos/codechef.svg",
    "image": "assets/certifications/code_chef_50problems.png",
    "issueDate": "April 2026",
    "credentialId": "331ab89",
    "category": "Algorithms & Problem Solving",
    "skills": [
      "Algorithmic problem-solving logic and procedural efficiency in competitive coding",
      "Core data structures implementation: dynamic arrays, stacks, and search loops",
      "Asymptotic time and space complexity optimization under strict test limits",
      "Rapid debugging of edge-case scenarios and standard input/output parsing"
    ]
  },
  {
    id: "simplilearn-ml-beginners",
    title: "Machine Learning for Beginners",
    issuer: "Simplilearn SkillUp",
    issuerCode: "Simplilearn",
    issuerLogo: "assets/certifications/logos/simplilearn.svg",
    image: "assets/certifications/simpli_learn_ML.png",
    issueDate: "November 2026",
    credentialId: "11032482",
    category: "AI & Machine Learning",
    skills: [
      "Statistical foundations and exploratory data analysis (EDA) techniques",
      "Predictive modeling using classification and regression tree ensembles",
      "Feature engineering, scaling, and handling imbalanced datasets",
      "Performance evaluation through confusion matrices, F1-score, and ROC curves"
    ]
  },
  {
    id: "simplilearn-business-analysis",
    title: "Business Analysis Basics",
    issuer: "Simplilearn SkillUp",
    issuerCode: "Simplilearn",
    issuerLogo: "assets/certifications/logos/simplilearn.svg",
    image: "assets/certifications/simplilearn_business analysis basics.png",
    issueDate: "November 2026",
    credentialId: "10986711",
    category: "Professional Development",
    skills: [
      "Eliciting and documenting business requirements from diverse stakeholders",
      "User story writing, acceptance criteria formulation, and backlog prioritization",
      "Business process modeling (BPMN), workflow mapping, and gap analysis",
      "Collaborative requirements bridging between engineering teams and clients"
    ]
  },
  {
    id: "simplilearn-communication",
    title: "Communication Skills Course",
    issuer: "Simplilearn SkillUp",
    issuerCode: "Simplilearn",
    issuerLogo: "assets/certifications/logos/simplilearn.svg",
    image: "assets/certifications/simplilearn_communication_skill.png",
    issueDate: "November 2026",
    credentialId: "10987736",
    category: "Professional Development",
    skills: [
      "Clear, persuasive verbal and written communication in professional tech teams",
      "Active listening frameworks to capture critical feedback and requirements",
      "Visual storytelling and structuring impactful technical presentations",
      "Cross-functional team synergy, empathy, and collaborative conflict resolution"
    ]
  },
  {
    id: "simplilearn-interview-prep",
    title: "Getting Started with Interview Preparation",
    issuer: "Simplilearn SkillUp",
    issuerCode: "Simplilearn",
    issuerLogo: "assets/certifications/logos/simplilearn.svg",
    image: "assets/certifications/simplilearn_interview preparation.png",
    issueDate: "November 2026",
    credentialId: "10987964",
    category: "Professional Development",
    skills: [
      "Mastering behavioral and technical interview questions using the STAR framework",
      "Portfolio presentation and articulating project architecture clearly",
      "Resume optimization highlighting technical impact and quantifiable achievements",
      "Strategic interview presence, question formulation, and professional follow-up"
    ]
  }
];

class CertificationsDeckApp {
  constructor() {
    this.certifications = FALLBACK_CERTIFICATIONS;
    this.isGridMode = false;
    this.isAnimating = false;
    this.activeFilter = 'All';

    // DOM Elements
    this.deckStage = document.getElementById('deckStackStage');
    this.deckAnchor = document.getElementById('deckStackAnchor');
    this.frontLogoCluster = document.getElementById('frontLogoCluster');
    this.gridStage = document.getElementById('certGridStage');
    this.dealBtn = document.getElementById('dealDeckBtn');
    this.stackBtn = document.getElementById('stackDeckBtn');
    this.filterPillsContainer = document.getElementById('certFilterPills');

    // Lightbox Elements
    this.lightboxModal = document.getElementById('certLightboxModal');
    this.lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
    this.lightboxMainImg = document.getElementById('lightboxMainImg');
    this.lightboxTitle = document.getElementById('lightboxTitle');
    this.lightboxIssuer = document.getElementById('lightboxIssuer');
    this.lightboxIssuerLogo = document.getElementById('lightboxIssuerLogo');
    this.lightboxDate = document.getElementById('lightboxDate');
    this.lightboxId = document.getElementById('lightboxId');
    this.lightboxCategory = document.getElementById('lightboxCategory');
    this.lightboxSkillsList = document.getElementById('lightboxSkillsList');

    this.init();
  }

  async init() {
    // 1. Immediately render fallback data synchronously so page is NEVER blank or uninitialized
    this.renderFrontCardCluster();
    this.renderGridCards();
    this.bindEvents();

    // 2. Try loading fresh JSON if on http/https
    try {
      if (window.location.protocol.startsWith('http')) {
        const response = await fetch('assets/data/certifications.json');
        if (response.ok) {
          const freshData = await response.json();
          if (Array.isArray(freshData) && freshData.length > 0) {
            this.certifications = freshData;
            this.renderFrontCardCluster();
            this.renderGridCards();
          }
        }
      }
    } catch (e) {
      // Fallback already rendered
    }

    // 3. Auto-open the 3D deck into the responsive grid so the user sees everything immediately!
    setTimeout(() => {
      if (!this.isGridMode && !this.isAnimating) {
        this.dealCards();
      }
    }, 600);
  }

  // Render the badge cluster / mosaic on the front deck card
  renderFrontCardCluster() {
    if (!this.frontLogoCluster) return;
    this.frontLogoCluster.innerHTML = '';

    this.certifications.forEach((cert, idx) => {
      const slot = document.createElement('div');
      slot.className = 'cluster-logo-slot';
      slot.setAttribute('data-cert-id', cert.id);
      slot.setAttribute('title', `${cert.title} (${cert.issuer})`);
      slot.innerHTML = `
        <img 
          src="${cert.issuerLogo}" 
          alt="${cert.issuer} Logo" 
          class="cluster-logo-img" 
          id="frontLogo-${cert.id}"
        >
      `;
      this.frontLogoCluster.appendChild(slot);
    });
  }

  // Pre-render the full certification cards into the grid
  renderGridCards() {
    if (!this.gridStage) return;
    this.gridStage.innerHTML = '';

    this.certifications.forEach(cert => {
      const card = document.createElement('article');
      card.className = 'cert-card';
      card.setAttribute('data-cert-id', cert.id);
      card.setAttribute('data-category', cert.category);

      const skillsHTML = cert.skills.map(skill => `
        <li class="learning-item">
          <span class="learning-bullet">&#9670;</span>
          <span>${skill}</span>
        </li>
      `).join('');

      card.innerHTML = `
        <!-- Certificate Image Container with Top-Right Badge Slot -->
        <div class="cert-card-media">
          <img 
            src="${cert.image}" 
            alt="${cert.title} Certificate" 
            class="cert-card-img" 
            loading="lazy"
          >
          <div class="cert-media-overlay">
            <span class="overlay-pill">
              <i class="fa-solid fa-expand"></i> View Certificate
            </span>
          </div>

          <!-- Target Landing Badge for Flying Logo -->
          <div class="cert-issuer-badge-slot" id="targetBadgeSlot-${cert.id}" data-badge-id="${cert.id}" title="${cert.issuer}">
            <img src="${cert.issuerLogo}" alt="${cert.issuer} Logo" class="cert-badge-logo" id="cardLogo-${cert.id}">
          </div>
        </div>

        <!-- Body Details -->
        <div class="cert-card-body">
          <div class="cert-card-meta-top">
            <span class="cert-category-tag">${cert.category}</span>
            <span class="cert-date-text">${cert.issueDate}</span>
          </div>
          <h3 class="cert-card-title">${cert.title}</h3>
          <div class="cert-issuer-name">${cert.issuer}</div>

          <!-- What I Learned Section -->
          <div class="cert-learnings-wrap">
            <div class="learnings-header">
              <i class="fa-solid fa-graduation-cap"></i> What I Learned
            </div>
            <ul class="learnings-list">
              ${skillsHTML}
            </ul>
          </div>
        </div>
      `;

      // Click to open lightbox
      card.addEventListener('click', () => {
        this.openLightbox(cert);
      });

      this.gridStage.appendChild(card);
    });
  }

  bindEvents() {
    // Click on deck to deal
    if (this.deckAnchor) {
      this.deckAnchor.addEventListener('click', () => {
        if (!this.isGridMode && !this.isAnimating) {
          this.dealCards();
        }
      });
    }

    if (this.dealBtn) {
      this.dealBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!this.isGridMode && !this.isAnimating) {
          this.dealCards();
        }
      });
    }

    // Stack them back button
    if (this.stackBtn) {
      this.stackBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.isGridMode && !this.isAnimating) {
          this.stackCardsBack();
        }
      });
    }

    // Lightbox modal listeners
    if (this.lightboxCloseBtn) {
      this.lightboxCloseBtn.addEventListener('click', () => this.closeLightbox());
    }

    if (this.lightboxModal) {
      this.lightboxModal.addEventListener('click', (e) => {
        if (e.target === this.lightboxModal) {
          this.closeLightbox();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightboxModal && this.lightboxModal.classList.contains('active')) {
        this.closeLightbox();
      }
    });

    // Filter pills
    if (this.filterPillsContainer) {
      this.filterPillsContainer.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        const category = pill.getAttribute('data-filter');
        this.filterCards(category);
      });
    }

    // Window resize handler
    window.addEventListener('resize', () => {
      // If in grid mode, ensure cards stay cleanly aligned
      if (this.isGridMode && !this.isAnimating) {
        // Clear any leftover manual inline transforms
        const cards = document.querySelectorAll('.cert-card');
        cards.forEach(c => {
          c.style.transform = '';
          c.style.opacity = '1';
        });
      }
    });
  }

  // ================= THE LOGO FLIGHT & DECK DEAL ANIMATION =================
  dealCards() {
    if (this.isAnimating) return;
    this.isAnimating = true;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stop deck breathing
    this.deckAnchor.classList.remove('breathing');

    // 1. Capture starting positions of logos on the front card
    const flightMap = [];
    this.certifications.forEach(cert => {
      const frontSlot = document.getElementById(`frontLogo-${cert.id}`);
      if (frontSlot) {
        const startRect = frontSlot.getBoundingClientRect();
        flightMap.push({
          id: cert.id,
          logoSrc: cert.issuerLogo,
          startRect
        });
      }
    });

    // 2. Hide front card logos during flight
    flightMap.forEach(item => {
      const frontImg = document.getElementById(`frontLogo-${item.id}`);
      if (frontImg) frontImg.style.visibility = 'hidden';
    });

    // 3. Make grid active and compute layout
    const deckRect = this.deckAnchor.getBoundingClientRect();
    this.deckStage.style.display = 'none';
    this.gridStage.classList.add('active');

    // Reveal filter pills and switch buttons
    if (this.filterPillsContainer) this.filterPillsContainer.classList.add('visible');
    if (this.dealBtn) this.dealBtn.style.display = 'none';
    if (this.stackBtn) this.stackBtn.style.display = 'inline-flex';

    const cards = Array.from(document.querySelectorAll('.cert-card'));

    if (prefersReducedMotion) {
      // Instant graceful reveal
      cards.forEach(c => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      document.querySelectorAll('.learning-item').forEach(item => {
        item.classList.add('revealed');
      });
      this.isGridMode = true;
      this.isAnimating = false;
      return;
    }

    // 4. Capture target positions of corner badges on cards
    flightMap.forEach(item => {
      const targetSlot = document.getElementById(`targetBadgeSlot-${item.id}`);
      const cardLogo = document.getElementById(`cardLogo-${item.id}`);
      if (targetSlot) {
        item.targetRect = targetSlot.getBoundingClientRect();
        if (cardLogo) cardLogo.style.visibility = 'hidden';
      }
    });

    // 5. Animate cards flying out from deck center to grid slots
    const deckCenterX = deckRect.left + deckRect.width / 2;
    const deckCenterY = deckRect.top + deckRect.height / 2;

    cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2;
      const cardCenterY = cardRect.top + cardRect.height / 2;

      const deltaX = deckCenterX - cardCenterX;
      const deltaY = deckCenterY - cardCenterY;
      const randomRot = (Math.random() - 0.5) * 16;

      // Initial placement at deck center
      card.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.65) rotate(${randomRot}deg)`;
      card.style.opacity = '0';
      card.style.transition = 'none';

      // Animate with stagger
      setTimeout(() => {
        card.style.transition = 'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease';
        card.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
        card.style.opacity = '1';
      }, index * 40);
    });

    // 6. Flying Logo Animation along a smooth curved path
    flightMap.forEach((item, index) => {
      if (!item.targetRect) return;

      const ghost = document.createElement('div');
      ghost.className = 'flying-logo-ghost';
      ghost.innerHTML = `<img src="${item.logoSrc}" alt="Flying Logo">`;

      const startW = item.startRect.width || 44;
      const startH = item.startRect.height || 44;
      const targetW = item.targetRect.width || 44;
      const targetH = item.targetRect.height || 44;

      ghost.style.left = `${item.startRect.left}px`;
      ghost.style.top = `${item.startRect.top}px`;
      ghost.style.width = `${startW}px`;
      ghost.style.height = `${startH}px`;
      ghost.style.opacity = '1';

      document.body.appendChild(ghost);

      // Arc calculation: midpoint elevation
      const deltaX = item.targetRect.left - item.startRect.left;
      const deltaY = item.targetRect.top - item.startRect.top;
      const arcLift = -Math.min(100, Math.abs(deltaX) * 0.25);

      const startTime = performance.now();
      const duration = 750 + index * 30; // Staggered landing

      function animateGhost(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Easing: cubic-bezier-like smooth step
        const ease = 1 - Math.pow(1 - progress, 3);

        const currentX = item.startRect.left + deltaX * ease;
        // Parabolic arc curve
        const curveOffset = Math.sin(progress * Math.PI) * arcLift;
        const currentY = item.startRect.top + deltaY * ease + curveOffset;

        const currentW = startW + (targetW - startW) * ease;
        const currentH = startH + (targetH - startH) * ease;
        const currentRot = Math.sin(progress * Math.PI) * 12;

        ghost.style.left = `${currentX}px`;
        ghost.style.top = `${currentY}px`;
        ghost.style.width = `${currentW}px`;
        ghost.style.height = `${currentH}px`;
        ghost.style.transform = `rotate(${currentRot}deg)`;

        if (progress < 1) {
          requestAnimationFrame(animateGhost);
        } else {
          // Reached target badge slot: tiny landing bounce
          const cardLogo = document.getElementById(`cardLogo-${item.id}`);
          const targetSlot = document.getElementById(`targetBadgeSlot-${item.id}`);

          if (cardLogo) cardLogo.style.visibility = 'visible';
          if (targetSlot) {
            targetSlot.style.transform = 'scale(1.22)';
            setTimeout(() => {
              targetSlot.style.transform = 'scale(1)';
            }, 180);
          }
          ghost.remove();
        }
      }

      requestAnimationFrame(animateGhost);
    });

    // 7. Staggered reveal of "What I learned" points after cards land
    setTimeout(() => {
      cards.forEach((card, cIdx) => {
        const points = card.querySelectorAll('.learning-item');
        points.forEach((pt, pIdx) => {
          setTimeout(() => {
            pt.classList.add('revealed');
          }, cIdx * 30 + pIdx * 60);
        });
      });

      this.isGridMode = true;
      this.isAnimating = false;
    }, 850);
  }

  stackCards() {
    return this.stackCardsBack();
  }

  // ================= STACK CARDS BACK (REVERSE ANIMATION) =================
  stackCardsBack() {
    if (this.isAnimating) return;
    this.isAnimating = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Fade out learning points first
    document.querySelectorAll('.learning-item').forEach(item => {
      item.classList.remove('revealed');
    });

    // 2. Hide filter pills
    if (this.filterPillsContainer) this.filterPillsContainer.classList.remove('visible');

    const cards = Array.from(document.querySelectorAll('.cert-card'));

    if (prefersReducedMotion) {
      this.gridStage.classList.remove('active');
      this.deckStage.style.display = 'flex';
      this.deckAnchor.classList.add('breathing');
      if (this.dealBtn) this.dealBtn.style.display = 'inline-flex';
      if (this.stackBtn) this.stackBtn.style.display = 'none';
      this.isGridMode = false;
      this.isAnimating = false;
      return;
    }

    // 3. Show deck stage in background to measure targets
    this.deckStage.style.display = 'flex';
    this.deckStage.style.opacity = '0';
    const deckRect = this.deckAnchor.getBoundingClientRect();
    const deckCenterX = deckRect.left + deckRect.width / 2;
    const deckCenterY = deckRect.top + deckRect.height / 2;

    // 4. Reverse Flying Logos: from corner badges back to front card cluster
    this.certifications.forEach((cert, index) => {
      const targetSlot = document.getElementById(`targetBadgeSlot-${cert.id}`);
      const frontSlot = document.getElementById(`frontLogo-${cert.id}`);
      const cardLogo = document.getElementById(`cardLogo-${cert.id}`);

      if (!targetSlot || !frontSlot) return;

      const startRect = targetSlot.getBoundingClientRect();
      const endRect = frontSlot.getBoundingClientRect();

      if (cardLogo) cardLogo.style.visibility = 'hidden';

      const ghost = document.createElement('div');
      ghost.className = 'flying-logo-ghost';
      ghost.innerHTML = `<img src="${cert.issuerLogo}" alt="Returning Logo">`;

      ghost.style.left = `${startRect.left}px`;
      ghost.style.top = `${startRect.top}px`;
      ghost.style.width = `${startRect.width}px`;
      ghost.style.height = `${startRect.height}px`;

      document.body.appendChild(ghost);

      const deltaX = endRect.left - startRect.left;
      const deltaY = endRect.top - startRect.top;
      const arcLift = -Math.min(90, Math.abs(deltaX) * 0.2);

      const startTime = performance.now();
      const duration = 650 + index * 25;

      function animateReturn(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - progress, 3);

        const currentX = startRect.left + deltaX * ease;
        const curveOffset = Math.sin(progress * Math.PI) * arcLift;
        const currentY = startRect.top + deltaY * ease + curveOffset;

        const currentW = startRect.width + (endRect.width - startRect.width) * ease;
        const currentH = startRect.height + (endRect.height - startRect.height) * ease;

        ghost.style.left = `${currentX}px`;
        ghost.style.top = `${currentY}px`;
        ghost.style.width = `${currentW}px`;
        ghost.style.height = `${currentH}px`;

        if (progress < 1) {
          requestAnimationFrame(animateReturn);
        } else {
          frontSlot.style.visibility = 'visible';
          ghost.remove();
        }
      }

      requestAnimationFrame(animateReturn);
    });

    // 5. Cards fly back into the deck stack
    cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2;
      const cardCenterY = cardRect.top + cardRect.height / 2;

      const deltaX = deckCenterX - cardCenterX;
      const deltaY = deckCenterY - cardCenterY;
      const randomRot = (Math.random() - 0.5) * 16;

      card.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease';
      card.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.65) rotate(${randomRot}deg)`;
      card.style.opacity = '0';
    });

    // 6. Complete transition back to deck
    setTimeout(() => {
      this.gridStage.classList.remove('active');
      this.deckStage.style.display = 'flex';
      this.deckStage.style.opacity = '1';
      this.deckAnchor.classList.add('breathing');

      if (this.dealBtn) this.dealBtn.style.display = 'inline-flex';
      if (this.stackBtn) this.stackBtn.style.display = 'none';

      // Reset card transforms for next deal
      cards.forEach(c => {
        c.style.transform = '';
        c.style.opacity = '1';
        c.style.transition = '';
      });

      this.isGridMode = false;
      this.isAnimating = false;
    }, 750);
  }

  // ================= FILTER CARDS IN GRID MODE =================
  filterCards(category) {
    this.activeFilter = category;

    // Update active filter pill
    const pills = document.querySelectorAll('.filter-pill');
    pills.forEach(p => {
      if (p.getAttribute('data-filter') === category) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });

    const cards = document.querySelectorAll('.cert-card');
    cards.forEach(card => {
      const cardCat = card.getAttribute('data-category');
      if (category === 'All' || cardCat === category) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px) scale(0.95)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }

  // ================= FULLSCREEN LIGHTBOX MODAL =================
  openLightbox(cert) {
    if (!this.lightboxModal) return;

    this.lightboxMainImg.src = cert.image;
    this.lightboxMainImg.alt = `${cert.title} Certificate Full View`;
    this.lightboxTitle.textContent = cert.title;
    this.lightboxIssuer.textContent = cert.issuer;
    this.lightboxIssuerLogo.src = cert.issuerLogo;
    this.lightboxDate.textContent = cert.issueDate;
    this.lightboxId.textContent = cert.credentialId || 'Verified';
    this.lightboxCategory.textContent = cert.category;

    // Skills
    this.lightboxSkillsList.innerHTML = cert.skills.map(skill => `
      <div class="lightbox-skill-point">
        <span class="learning-bullet">&#9670;</span>
        <span>${skill}</span>
      </div>
    `).join('');

    this.lightboxModal.classList.add('active');
    this.lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    if (!this.lightboxModal) return;
    this.lightboxModal.classList.remove('active');
    this.lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// ================= SCREEN RECORDER & 3D DECK AUTO-PLAY ENGINE =================
class CertScreenRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.stream = null;
    this.isRecording = false;
  }

  async start(onStopCallback) {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        return false;
      }

      this.stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser', frameRate: { ideal: 30, max: 60 } },
        audio: false
      });

      this.stream.getVideoTracks()[0].addEventListener('ended', () => {
        if (this.isRecording) this.stop();
      });

      let mimeType = 'video/webm;codecs=vp9';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
      }

      this.recordedChunks = [];
      this.mediaRecorder = new MediaRecorder(this.stream, { mimeType });

      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
      };

      this.mediaRecorder.onstop = () => {
        this.saveLocally();
        if (typeof onStopCallback === 'function') onStopCallback();
      };

      this.mediaRecorder.start(1000);
      this.isRecording = true;
      return true;
    } catch (err) {
      console.warn('Screen recording cancelled or unavailable:', err);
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
      console.error('Error stopping recorder:', e);
    }
  }

  saveLocally(filename = 'Pavithra_VB_Certifications_Deck.webm') {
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
  }
}

class CertDeckTourEngine {
  constructor(deckApp) {
    this.app = deckApp;
    this.recorder = new CertScreenRecorder();

    // DOM Elements
    this.recordBtn = document.getElementById('certRecordBtn');
    this.liveIndicator = document.getElementById('certLiveIndicator');
    this.liveStatus = document.getElementById('certLiveStatus');
    this.liveStopBtn = document.getElementById('certLiveStopBtn');

    this.isRunning = false;
    this.isRecordingLocally = false;
    this.currentTimeout = null;

    this.initEvents();
    this.checkUrlAutoStart();
  }

  initEvents() {
    if (this.recordBtn) {
      this.recordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.startShowcase();
      });
    }

    if (this.liveStopBtn) {
      this.liveStopBtn.addEventListener('click', () => this.stopShowcase());
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isRunning) {
        this.stopShowcase();
      }
    });
  }

  checkUrlAutoStart() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tour') === 'true' || params.get('autoplay') === '1') {
      setTimeout(() => this.startShowcase(false), 900);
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

  async startShowcase(promptToRecord = true) {
    if (this.isRunning) return;

    if (promptToRecord && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      const wantToRecord = confirm("Would you like to record and save a video of the 3D Flying Logos animation to your computer?");
      if (wantToRecord) {
        const streamStarted = await this.recorder.start(() => {
          this.stopShowcase(false);
        });
        this.isRecordingLocally = streamStarted;
      }
    }

    this.isRunning = true;
    if (this.liveIndicator) {
      this.liveIndicator.style.display = 'flex';
      if (this.liveStatus) {
        this.liveStatus.textContent = this.isRecordingLocally ? 'REC & 3D Deck Play' : '3D Deck Auto-Play';
      }
    }

    try {
      // 1. Deck Floating Stack Intro
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!await this.sleep(2600)) return;

      // 2. Deal Cards with Curved Flying Logos!
      if (!this.app.isGridMode) {
        this.app.dealCards();
      }
      if (!await this.sleep(4000)) return;

      // 3. Smooth Grid Showcase Scroll
      window.scrollBy({ top: 480, behavior: 'smooth' });
      if (!await this.sleep(3000)) return;
      window.scrollBy({ top: 480, behavior: 'smooth' });
      if (!await this.sleep(3000)) return;

      // 4. Fullscreen Lightbox Showcase
      window.scrollTo({ top: 150, behavior: 'smooth' });
      if (!await this.sleep(1200)) return;

      if (this.app.certifications && this.app.certifications.length > 0) {
        this.app.openLightbox(this.app.certifications[0]);
      }
      if (!await this.sleep(4500)) return;
      this.app.closeLightbox();
      if (!await this.sleep(1400)) return;

      // 5. Dynamic Category Filtering
      this.app.filterCards('AI & Machine Learning');
      if (!await this.sleep(3000)) return;

      this.app.filterCards('Computer Vision');
      if (!await this.sleep(3000)) return;

      this.app.filterCards('All');
      if (!await this.sleep(2500)) return;

      // 6. Reverse Stack Animation back into 3D Deck
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!await this.sleep(1200)) return;

      if (this.app.isGridMode) {
        this.app.stackCards();
      }
      if (!await this.sleep(3000)) return;

      this.stopShowcase();

    } catch (err) {
      console.error('Showcase error:', err);
      this.stopShowcase();
    }
  }

  stopShowcase(resetScroll = false) {
    if (!this.isRunning) return;
    this.isRunning = false;

    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
      this.currentTimeout = null;
    }

    if (this.isRecordingLocally && this.recorder.isRecording) {
      this.recorder.stop();
    }

    if (this.app && typeof this.app.closeLightbox === 'function') {
      this.app.closeLightbox();
    }

    if (this.liveIndicator) {
      this.liveIndicator.style.display = 'none';
    }

    if (resetScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.certDeckApp = new CertificationsDeckApp();
  window.certTourEngine = new CertDeckTourEngine(window.certDeckApp);
});

