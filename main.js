// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click', () => navLinks.classList.toggle('open'));

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Contact form
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const status    = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  status.textContent = '';
  status.className = 'form-status';

  try {
    // submitContactForm is defined in firebase.js (loaded as module)
    await window.submitContactForm(name, email, message);
    status.textContent = '✓ Message sent! I\'ll get back to you soon.';
    status.className = 'form-status success';
    form.reset();
  } catch (err) {
    console.error(err);
    status.textContent = '✗ Something went wrong. Please try again.';
    status.className = 'form-status error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});

// Fade-in on scroll (re-run after dynamic content is injected)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeFadeIns(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

observeFadeIns('.skill-card, .section-title');

// ── Skill detail modal ──
const skillOverlay     = document.getElementById('skillModalOverlay');
const skillModalIcon   = document.getElementById('skillModalIcon');
const skillModalTitle  = document.getElementById('skillModalTitle');
const skillModalDesc   = document.getElementById('skillModalDesc');
const skillModalClose  = document.getElementById('skillModalClose');

function openSkillModal(card) {
  skillModalIcon.textContent  = card.querySelector('.skill-icon')?.textContent || '';
  skillModalTitle.textContent = card.querySelector('.skill-name')?.textContent || '';
  skillModalDesc.textContent  = card.dataset.desc || '';
  skillOverlay.classList.add('active');
}

function closeSkillModal() {
  skillOverlay.classList.remove('active');
}

document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('click', () => openSkillModal(card));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSkillModal(card);
    }
  });
});

skillModalClose.addEventListener('click', closeSkillModal);
skillOverlay.addEventListener('click', (e) => {
  if (e.target === skillOverlay) closeSkillModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSkillModal();
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

// ── Dynamic Projects ──
// Static fallback so real projects show even before any are added via admin.html/Firestore.
// Anything added in the admin panel will take priority over this list automatically.
const fallbackProjects = [
  {
    emoji: '📦',
    title: 'Agentic AI CRM — AI-Powered Inventory Management',
    description: 'AI-driven inventory management system that automates stock tracking, categorization, and reorder decisions using LLMs and OpenAI GPT, with real-time monitoring, predictive alerts, and automated reporting.',
    tags: ['LLM', 'OpenAI GPT', 'AI Automation', 'Inventory Management'],
    liveUrl: 'https://agentic-ai-crm.vercel.app',
    githubUrl: 'https://github.com/askulkarni029/agentic_ai_crm',
  },
  {
    emoji: '🏠',
    title: 'Real Estate Web Scraping Automation Bot',
    description: 'UiPath RPA bot that scrapes real estate listings from Zillow by city, extracting prices, beds, baths, area, and addresses, calculating price per sq ft, and exporting clean results to Excel.',
    tags: ['UiPath', 'RPA', 'Web Scraping', 'Data Extraction'],
    videoUrl: 'media/real-estate-scraping-demo.mp4',
    githubUrl: 'https://github.com/askulkarni029/Real-Estate-Web-Scraping-Automation-Bot',
  },
  {
    emoji: '🌦️',
    title: 'WeatherWear Advisor Bot',
    description: 'UiPath RPA solution that fetches live weather data from Google and recommends suitable clothing based on predefined rules, showcasing UI automation, selectors, and decision-making logic.',
    tags: ['UiPath', 'RPA', 'Automation', 'Decision Logic'],
    videoUrl: 'media/weather-advisor-demo.mp4',
    githubUrl: 'https://github.com/askulkarni029/WeatherWear-Advisor-Bot',
  },
  {
    emoji: '🤖',
    title: 'AI-Robot Warehouse Simulator',
    description: 'AI-generated robotics simulation depicting autonomous warehouse intralogistics, a robot transporting and shelving packages, produced entirely with AI image and video generation.',
    tags: ['AI Video Generation', 'Robotics Simulation', 'Prompt Engineering'],
    videoUrl: 'media/ai-robot-warehouse-demo.mp4',
    githubUrl: 'https://github.com/askulkarni029/AI-Robot-Warehouse-Simulator',
  },
  {
    emoji: '💧',
    title: 'Journey of Wastewater — ETP/STP & PCB Compliance',
    description: 'A visual explainer project using AI-generated imagery and voiceover to demonstrate industrial wastewater treatment (ETP/STP) and Pollution Control Board compliance.',
    tags: ['AI Visual Explainer', 'Environmental Compliance', 'Infographic'],
    videoUrl: 'media/wastewater-etp-stp-demo.mp4',
    githubUrl: 'https://github.com/askulkarni029/Journey-of-Wastewater-ETP-STP-and-PCB-Compliance.',
  },
  {
    emoji: '📝',
    title: 'Technical Content Project — Help Center Documentation',
    description: 'AI-assisted technical writing workflow producing a multi-level approval workflow help center article, covering prompt design, draft analysis, and human validation of AI-generated content.',
    tags: ['Technical Writing', 'AI-Assisted Content', 'Documentation'],
    githubUrl: 'https://github.com/askulkarni029/Technical-Content-Project',
  },
  {
    emoji: '🏭',
    title: 'AI-Powered 3D Industrial Water Treatment System Visualization',
    description: 'A collection of AI-generated 3D engineering visualizations that simplify industrial water treatment systems — covering ETP, RO, wet scrubber systems, complete plant layouts, and real-world implementation — for technical communication and client presentations.',
    tags: ['AI 3D Visualization', 'Prompt Engineering', 'Industrial Engineering', 'Canva'],
    images: [
      { src: 'media/water-treatment-viz/01-effluent-treatment-plant.jpg', caption: 'Effluent Treatment Plant (ETP) — reaction, settling, filtration, sludge handling & effluent collection' },
      { src: 'media/water-treatment-viz/02-etp-ro-system.jpg', caption: 'Integrated ETP + RO System — wastewater recycling and water recovery' },
      { src: 'media/water-treatment-viz/03-wet-scrubber-system.jpg', caption: 'Wet Scrubber System — acid fume extraction and air pollution control' },
      { src: 'media/water-treatment-viz/04-complete-plant-layout.jpg', caption: 'Complete Water Treatment Plant Layout — ETP, RO, storage tanks, reject management & evaporation' },
      { src: 'media/water-treatment-viz/05-real-plant-implementation.jpg', caption: 'Real Plant Implementation — AI concept connected to real industrial infrastructure' },
    ],
  },
  {
    emoji: '📢',
    title: 'AI-Powered Recruitment Campaign Design',
    description: 'Designed a complete AI-powered recruitment poster series for multiple job roles at Shreeji Aqua Treatment Pvt. Ltd. The objective was to create visually consistent hiring campaigns that strengthened employer branding while clearly communicating job responsibilities, qualifications, key skills, and company values across digital platforms. By integrating AI-assisted content generation with professional graphic design tools, the project significantly streamlined the creative workflow and improved recruitment marketing efficiency.',
    tags: ['Canva', 'Adobe Photoshop', 'ChatGPT', 'Recruitment Marketing'],
    images: [
      { src: 'media/recruitment-poster-campaign/01-hr-manager-poster.png', caption: 'HR Manager recruitment poster — role requirements, key skills & company overview' },
      { src: 'media/recruitment-poster-campaign/02-proposal-engineer-poster.png', caption: 'Proposal Engineer recruitment poster — role requirements, key skills & company overview' },
    ],
  },
  {
    emoji: '📰',
    title: 'AI News Agent (built in n8n)',
    description: 'A conversational AI agent that fetches the latest tech/AI news on request and can email a summary to the user, built entirely as a no-code automation workflow. A user chat message triggers an AI Agent node that decides which tool to call and drafts a response; on a follow-up request, the agent emails the news summary via Gmail. n8n handles orchestration, OpenAI handles language understanding/generation, and News API/RSS plus Gmail act as the agent\'s tools for fetching and delivering information.',
    tags: ['n8n', 'AI Agent', 'OpenAI', 'No-Code Automation', 'Gmail API'],
    videoUrl: 'media/n8n-ai-news-agent-demo.mp4',
    githubUrl: 'https://github.com/askulkarni029/AI-News-Agent-n8n',
  },
  {
    emoji: '✍️',
    title: 'AI Blog Series — "AI Tools for Small Business"',
    description: 'A 3-part blog series written with Claude AI for small business owners and entrepreneurs, covering practical AI tools, a real-world time-savings case study, and 10 copy-paste prompt templates. The project showcases the full content workflow — documented prompt iterations from first draft to final version, Midjourney image prompts (including rejected attempts), and a step-by-step publishing guide for Medium and Substack.',
    tags: ['Claude AI', 'Prompt Engineering', 'Content Strategy', 'Midjourney', 'SEO'],
    liveUrl: 'https://askulkarni029.github.io/my_portfolio/projects/ai-blog-portfolio-series.html',
  },
];

// Network blips on static hosting can cause an <img>/<video> request to
// fail (ERR_CONNECTION_RESET, timeouts, etc.) even though the file is fine.
// Browsers don't retry failed media loads automatically, so without this a
// single hiccup leaves a permanently broken thumbnail/video for the visitor.
// This retries with backoff, then calls onGiveUp() once retries are exhausted.
function attachMediaRetry(el, { attr = 'src', maxRetries = 2, baseDelay = 900, onGiveUp } = {}) {
  const originalSrc = el.getAttribute(attr);
  let attempts = 0;
  el.addEventListener('error', function handleError() {
    attempts += 1;
    if (attempts <= maxRetries) {
      setTimeout(() => {
        el.setAttribute(attr, `${originalSrc}${originalSrc.includes('?') ? '&' : '?'}retry=${Date.now()}`);
      }, baseDelay * attempts);
    } else if (onGiveUp) {
      onGiveUp(el);
    }
  });
}

function renderProjectCards(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => `
    <div class="project-card">
      <div class="project-img ${p.images && p.images.length ? 'has-gallery' : ''}" ${p.images && p.images.length ? `data-project-index="${i}"` : ''}>
        ${p.images && p.images.length
          ? `<img class="project-img-cover" src="${escapeHtml(p.images[0].src)}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async" />
             <span class="project-emoji project-img-fallback" style="display:none">${escapeHtml(p.emoji || '🖼️')}</span>
             <span class="project-gallery-badge">🖼️ ${p.images.length} Photos</span>`
          : `<span class="project-emoji">${escapeHtml(p.emoji || '💻')}</span>`
        }
      </div>
      <div class="project-info">
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <div class="project-tags">
          ${(p.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.liveUrl ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" class="btn btn-sm">Live Demo</a>` : ''}
          ${p.videoUrl ? `<button type="button" class="btn btn-sm btn-video" data-video="${escapeHtml(p.videoUrl)}">▶ Watch Demo</button>` : ''}
          ${p.images && p.images.length ? `<button type="button" class="btn btn-sm btn-video" data-gallery-index="${i}">🖼️ View Gallery</button>` : ''}
          ${p.githubUrl ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" class="btn btn-sm btn-ghost">GitHub</a>` : ''}
        </div>
      </div>
    </div>
  `).join('');
  observeFadeIns('#projectsGrid .project-card');

  grid.querySelectorAll('.project-img-cover').forEach(img => {
    attachMediaRetry(img, {
      onGiveUp: () => {
        img.style.display = 'none';
        const fallback = img.parentElement.querySelector('.project-img-fallback');
        if (fallback) fallback.style.display = 'flex';
      },
    });
  });

  grid.querySelectorAll('.btn-video').forEach(btn => {
    btn.addEventListener('click', () => openVideoModal(btn.dataset.video));
  });

  grid.querySelectorAll('[data-gallery-index]').forEach(btn => {
    btn.addEventListener('click', () => openGalleryModal(projects[btn.dataset.galleryIndex].images));
  });
  grid.querySelectorAll('.project-img[data-project-index]').forEach(el => {
    el.addEventListener('click', () => openGalleryModal(projects[el.dataset.projectIndex].images));
  });
}

async function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  // Render the known-good fallback list immediately so the section is never
  // blank while Firestore loads (or if it fails/hangs silently).
  renderProjectCards(fallbackProjects);

  if (!window.PortfolioData) return;
  try {
    const fetched = await window.PortfolioData.fetchProjects();
    if (fetched.length) renderProjectCards(fetched);
  } catch (err) {
    console.error('Failed to load projects from Firestore, kept fallback list', err);
  }
}

// ── Dynamic Experience ──
// Static fallback so real experience shows even before any are added via admin.html/Firestore.
// Anything added in the admin panel will take priority over this list automatically.
const fallbackExperience = [
  {
    role: 'AI Automation Executive',
    company: 'Shreeji Aqua Treatment Pvt. Ltd.',
    duration: 'Apr 2026 – Present',
    bullets: [
      'Manage company social media platforms — LinkedIn, Facebook, Instagram, and YouTube — to grow brand visibility.',
      'Plan and create regular marketing content, social media posts, and promotional campaigns.',
      'Produce website content, SEO-friendly blogs, product images, banners, and marketing materials using AI tools.',
      'Research competitors, market trends, and potential customers to support business growth and lead generation.',
      'Plan Google Ads and Meta Ads campaigns, including audience targeting and advertising strategy.',
      'Build custom AI agents using ChatGPT and Claude to simplify and speed up daily departmental work.',
      'Develop automated workflows using n8n to cut down repetitive tasks, manual effort, and turnaround time.',
      'Use AI tools to simplify document preparation, data extraction, report checking, and information analysis.',
      'Convert 2D drawings and technical layouts into 3D visualizations using AI for clearer presentations and better stakeholder understanding.',
      'Collaborate with multiple departments to understand requirements, implement AI solutions, and improve overall productivity.',
    ],
  },
  {
    role: 'AI Automation Intern',
    company: 'Pradisys Technologies',
    duration: 'Jul 2025 – Jan 2026',
    bullets: [
      'Used ChatGPT for prompt engineering, content generation, text summarization, data analysis, and AI-assisted document processing.',
      'Developed RPA workflows using UiPath Studio to automate repetitive Excel operations, web data extraction, email handling, and document-based tasks.',
      'Explored AI and RPA integration to improve business workflows, reduce manual effort, and increase operational efficiency.',
    ],
  },
  {
    role: 'Automation Engineer',
    company: 'RG Electricals and Services',
    duration: 'Jun 2023 – Nov 2025',
    bullets: [
      'Used ChatGPT and AI agents to analyse solar performance data from online portals, dashboards, weather sources, and Excel, and generate reports and operational documentation.',
      'Developed AI-assisted workflows using ChatGPT to support daily energy reporting, maintenance tracking, service scheduling, and operational alerts.',
      'Used AI-powered analysis to identify underperforming solar panels, monitor performance variations, and generate insights for maintenance planning and reporting.',
      'Used UiPath RPA to automate repetitive invoice data entry, document processing, and vendor invoice management.',
      'Created AI-generated social media content, promotional posts, marketing captions, and business creatives using ChatGPT and Canva.',
      'Managed social media activities, including content planning, post creation, publishing, audience engagement, and performance monitoring.',
    ],
  },
  {
    role: 'Operation Engineer',
    company: 'Aubotz Peppermint Labs Pvt. Ltd.',
    duration: 'Oct 2021 – Nov 2022',
    bullets: [
      'Performed installation, configuration, testing, and maintenance of Peppermint autonomous mobile robots (AMRs) at customer locations.',
      'Managed robot deployment, demonstrations, and on-site operations, including basic programming, system setup, and team coordination.',
      'Provided technical support by troubleshooting robot issues, monitoring system performance, and ensuring smooth operations.',
      'Prepared service reports and documented troubleshooting activities, maintenance records, and spare parts usage.',
      'Worked with robotics technologies and simulation tools, including ROS, Linux, and Python.',
      'Gained hands-on experience with robot navigation, path planning, LiDAR, sensors, IoT devices, and image processing tools.',
      'Supported customer training and provided technical guidance to ensure effective robot operation.',
    ],
  },
  {
    role: 'Trainee Engineer',
    company: 'Wikas Pvt. Ltd.',
    duration: 'May 2019 – Aug 2020',
    bullets: [
      'Assisted in printing machine setup and maintenance, defect identification and reporting, and recording of daily production and maintenance reports.',
    ],
  },
  {
    role: 'BMS Engineer',
    company: 'Tenon FM',
    duration: 'Sep 2018 – Mar 2019',
    bullets: [
      'Installed, configured, and maintained BMS components including HVAC controls, sensors, and energy-monitoring devices, and prepared related technical documentation.',
    ],
  },
];

function renderExperienceItems(items) {
  const list = document.getElementById('experienceList');
  if (!list) return;

  list.innerHTML = items.map(e => {
    const bullets = Array.isArray(e.bullets) ? e.bullets : (e.description ? [e.description] : []);
    return `
    <div class="experience-item">
      <div class="experience-header">
        <h3>${escapeHtml(e.role)}</h3>
        <span class="experience-duration">${escapeHtml(e.duration)}</span>
      </div>
      <p class="experience-company">${escapeHtml(e.company)}</p>
      <ul class="experience-desc">
        ${bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
      </ul>
    </div>
  `;
  }).join('');
  observeFadeIns('#experienceList .experience-item');
}

async function renderExperience() {
  const list = document.getElementById('experienceList');
  if (!list) return;

  renderExperienceItems(fallbackExperience);

  if (!window.PortfolioData) return;
  try {
    const fetched = await window.PortfolioData.fetchExperience();
    if (fetched.length) renderExperienceItems(fetched);
  } catch (err) {
    console.error('Failed to load experience from Firestore, kept fallback list', err);
  }
}

// ── Dynamic Testimonials ──
async function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  const section = document.getElementById('testimonials');
  if (!grid || !window.PortfolioData) return;
  try {
    const items = await window.PortfolioData.fetchTestimonials();
    if (!items.length) {
      if (section) section.style.display = 'none';
      return;
    }
    grid.innerHTML = items.map(t => `
      <div class="testimonial-card">
        <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
        <div class="testimonial-author">
          <span class="testimonial-avatar">${escapeHtml(t.avatar || '🧑')}</span>
          <div>
            <p class="testimonial-name">${escapeHtml(t.name)}</p>
            <p class="testimonial-role">${escapeHtml(t.role || '')}</p>
          </div>
        </div>
      </div>
    `).join('');
    observeFadeIns('#testimonialsGrid .testimonial-card');
  } catch (err) {
    console.error('Failed to load testimonials', err);
  }
}

// ── Project video modal ──
const videoOverlay = document.getElementById('videoModalOverlay');
const videoPlayer   = document.getElementById('videoModalPlayer');
const videoClose    = document.getElementById('videoModalClose');

let videoRetryAttempts = 0;
const videoMaxRetries = 2;

function openVideoModal(src) {
  if (!videoOverlay || !videoPlayer) return;
  videoRetryAttempts = 0;
  videoOverlay.classList.remove('video-modal-error');
  videoPlayer.dataset.currentSrc = src;
  videoPlayer.src = src;
  videoOverlay.classList.add('active');
  videoPlayer.play().catch(() => {});
}

function closeVideoModal() {
  if (!videoOverlay || !videoPlayer) return;
  videoPlayer.pause();
  videoPlayer.removeAttribute('src');
  videoPlayer.load();
  videoOverlay.classList.remove('active', 'video-modal-error');
}

if (videoPlayer) {
  // A large file on a slow/flaky connection can fail mid-stream
  // (connection reset, timeout). Retry a couple of times with backoff
  // before telling the visitor it couldn't load.
  videoPlayer.addEventListener('error', () => {
    const src = videoPlayer.dataset.currentSrc || videoPlayer.getAttribute('src');
    if (!src) return;
    videoRetryAttempts += 1;
    if (videoRetryAttempts <= videoMaxRetries) {
      setTimeout(() => {
        videoPlayer.src = src;
        videoPlayer.play().catch(() => {});
      }, 900 * videoRetryAttempts);
    } else {
      videoOverlay.classList.add('video-modal-error');
    }
  });
}

if (videoClose) videoClose.addEventListener('click', closeVideoModal);
if (videoOverlay) {
  videoOverlay.addEventListener('click', (e) => {
    if (e.target === videoOverlay) closeVideoModal();
  });
  const retryBtn = document.getElementById('videoModalRetry');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      videoRetryAttempts = 0;
      videoOverlay.classList.remove('video-modal-error');
      const src = videoPlayer.dataset.currentSrc;
      if (src) {
        videoPlayer.src = src;
        videoPlayer.play().catch(() => {});
      }
    });
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeVideoModal();
});

// ── Project image gallery modal ──
const galleryOverlay = document.getElementById('galleryModalOverlay');
const galleryImg     = document.getElementById('galleryModalImg');
const galleryCaption = document.getElementById('galleryCaption');
const galleryCounter = document.getElementById('galleryCounter');
const galleryClose   = document.getElementById('galleryModalClose');
const galleryPrevBtn = document.getElementById('galleryPrev');
const galleryNextBtn = document.getElementById('galleryNext');

let galleryImages = [];
let galleryIndex = 0;
let galleryRetryAttempts = 0;
const galleryMaxRetries = 2;

if (galleryImg) {
  // Same transient-network protection as the project cover images: retry a
  // failed load a couple of times before telling the visitor.
  galleryImg.addEventListener('error', () => {
    const src = galleryImg.dataset.currentSrc;
    if (!src) return;
    galleryRetryAttempts += 1;
    if (galleryRetryAttempts <= galleryMaxRetries) {
      setTimeout(() => {
        galleryImg.src = `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`;
      }, 900 * galleryRetryAttempts);
    } else if (galleryCaption) {
      galleryCaption.textContent = "Couldn't load this image — tap to retry.";
      galleryCaption.classList.add('gallery-caption-error');
      galleryImg.style.cursor = 'pointer';
      galleryImg.addEventListener('click', function retryClick() {
        galleryRetryAttempts = 0;
        galleryCaption.classList.remove('gallery-caption-error');
        galleryImg.style.cursor = '';
        galleryImg.src = `${src}?retry=${Date.now()}`;
        galleryImg.removeEventListener('click', retryClick);
      }, { once: true });
    }
  });
}

function showGalleryImage() {
  const item = galleryImages[galleryIndex];
  if (!item) return;
  galleryRetryAttempts = 0;
  if (galleryCaption) galleryCaption.classList.remove('gallery-caption-error');
  galleryImg.dataset.currentSrc = item.src;
  galleryImg.src = item.src;
  galleryImg.alt = item.caption || '';
  galleryCaption.textContent = item.caption || '';
  const hint = galleryImages.length > 1 ? '  ·  swipe or tap ‹ › to browse' : '';
  galleryCounter.textContent = `${galleryIndex + 1} / ${galleryImages.length}${hint}`;
}

function openGalleryModal(images) {
  if (!galleryOverlay || !images || !images.length) return;
  galleryImages = images;
  galleryIndex = 0;
  showGalleryImage();
  galleryOverlay.classList.add('active');
}

function closeGalleryModal() {
  if (!galleryOverlay) return;
  galleryOverlay.classList.remove('active');
}

function galleryPrev() {
  galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
  showGalleryImage();
}

function galleryNext() {
  galleryIndex = (galleryIndex + 1) % galleryImages.length;
  showGalleryImage();
}

if (galleryClose) galleryClose.addEventListener('click', closeGalleryModal);
if (galleryPrevBtn) galleryPrevBtn.addEventListener('click', galleryPrev);
if (galleryNextBtn) galleryNextBtn.addEventListener('click', galleryNext);
if (galleryOverlay) {
  galleryOverlay.addEventListener('click', (e) => {
    if (e.target === galleryOverlay) closeGalleryModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (!galleryOverlay || !galleryOverlay.classList.contains('active')) return;
  if (e.key === 'Escape') closeGalleryModal();
  if (e.key === 'ArrowLeft') galleryPrev();
  if (e.key === 'ArrowRight') galleryNext();
});

// Swipe support — the nav arrows are small, so on touch devices let people
// just swipe the photo left/right to move through the gallery.
if (galleryImg) {
  let touchStartX = null;
  galleryImg.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  galleryImg.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    const swipeThreshold = 40;
    if (deltaX > swipeThreshold) galleryPrev();
    else if (deltaX < -swipeThreshold) galleryNext();
  }, { passive: true });
}

renderProjects();
renderExperience();
renderTestimonials();
