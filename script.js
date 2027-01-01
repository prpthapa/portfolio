// ==========================================
// Site Configuration & Data
// ==========================================
const SITE_CONFIG = {
  name: 'Pradeep',
  title: 'Computer Engineering Student | AI/ML Enthusiast | Full-Stack Developer',
  about:
    'I build intelligent systems, web applications, and practical software projects while exploring the intersection of AI, software engineering, and cloud technologies.',
  email: 'prpthapa0301@gmail.com',
  github: 'prpthapa',
  linkedin: 'https://www.linkedin.com/in/pradeep-thapa-1aa216277/',
  cvUrl: './cv.pdf',
};

const INTERESTS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Development',
  'Cloud Computing',
  'Software Engineering',
];

const SKILLS = [
  { title: 'Programming', data: ['Python', 'C++', 'JavaScript'] },
  {
    title: 'AI / Machine Learning',
    data: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  },
  {
    title: 'Web Development',
    data: ['React', 'FastAPI', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Tools & Technologies',
    data: ['Git', 'GitHub', 'VS Code', 'Jupyter', 'Linux', 'Postman'],
  },
];

// Add featured projects here if you want them highlighted above the GitHub repositories
const FEATURED_PROJECTS = [];

const EDUCATION = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: 'Pokhara Engineering College',
    university: 'Pokhara University',
    graduationYear: '2029',
  },
];

const EXPERIENCE = [
  {
    title: 'AWS Student Builder Group Member',
    organization: 'Pokhara Engineering College',
    description: 'Active member exploring cloud technologies and community activities.',
    period: '2026 - Present',
  },
  {
    title: 'Open Source Contributor',
    organization: 'GitHub',
    description: 'Building and contributing to various AI/ML and Full-stack projects.',
    period: '2023 - Present',
  },
];

const LEARNING_JOURNEY = [
  'Machine Learning',
  'Deep Learning',
  'React',
  'FastAPI',
  'Full-Stack Development',
  'Cloud Computing',
  'System Design',
  'Data Structures & Algorithms',
];

// ==========================================
// Inline SVG Icons
// ==========================================
const ICONS = {
  github: (size = 24) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>`,
  linkedin: (size = 24) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect width="4" height="12" x="2" y="9"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>`,
  mail: (size = 24) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>`,
  externalLink: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 3h6v6"></path>
      <path d="M10 14 21 3"></path>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    </svg>`,
  star: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>`,
  gitFork: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="18" r="3"></circle>
      <circle cx="6" cy="6" r="3"></circle>
      <circle cx="18" cy="6" r="3"></circle>
      <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path>
      <path d="M12 12v3"></path>
    </svg>`,
  graduationCap: (size = 32) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
      <path d="M22 10v6"></path>
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
    </svg>`,
  briefcase: (size = 24) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      <rect width="20" height="14" x="2" y="6" rx="2"></rect>
    </svg>`,
};

// Escape HTML to safely render external API data
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==========================================
// Scroll Reveal Observer
// ==========================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

function observeReveals(root = document) {
  root.querySelectorAll('.reveal, .reveal-line').forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

// ==========================================
// Navbar & Mobile Menu
// ==========================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  const setMenuOpen = (open) => {
    menuToggle.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('is-open');
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

// ==========================================
// Static Sections Rendering
// ==========================================
function renderSocialLinks() {
  const links = [
    { icon: ICONS.github(24), href: `https://github.com/${SITE_CONFIG.github}`, label: 'GitHub' },
    { icon: ICONS.linkedin(24), href: SITE_CONFIG.linkedin, label: 'LinkedIn' },
    { icon: ICONS.mail(24), href: `mailto:${SITE_CONFIG.email}`, label: 'Email' },
  ];

  const html = links
    .map(
      (link) => `
      <a
        href="${escapeHtml(link.href)}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-link"
        aria-label="${escapeHtml(link.label)}"
      >
        ${link.icon}
      </a>`
    )
    .join('');

  document.querySelectorAll('[data-social-links]').forEach((container) => {
    container.innerHTML = html;
  });
}

function renderAbout() {
  const container = document.getElementById('interests-grid');
  container.innerHTML = INTERESTS.map(
    (interest) => `
      <div class="interest-card glass">
        <div class="interest-card-text">${escapeHtml(interest)}</div>
      </div>`
  ).join('');
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  container.innerHTML = SKILLS.map(
    (cat, idx) => `
      <div class="skill-category reveal reveal-up" style="transition-delay: ${idx * 0.1}s">
        <h3 class="skill-category-title">
          <span class="dot"></span>
          ${escapeHtml(cat.title)}
        </h3>
        <div class="skill-list">
          ${cat.data.map((skill) => `<div class="skill-card glass">${escapeHtml(skill)}</div>`).join('')}
        </div>
      </div>`
  ).join('');
}

function createProjectCard(project, delay = 0) {
  const media = project.image
    ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" />`
    : `<div class="project-placeholder">No Preview Available</div>`;

  const techBadges = (project.tech || [])
    .map((t) => `<span class="tech-badge">${escapeHtml(t)}</span>`)
    .join('');

  const hasStats = project.stars !== undefined || project.forks !== undefined;
  const stats = hasStats
    ? `
      <div class="project-stats">
        ${project.stars !== undefined ? `<div class="project-stat">${ICONS.star(14)} ${project.stars}</div>` : ''}
        ${project.forks !== undefined ? `<div class="project-stat">${ICONS.gitFork(14)} ${project.forks}</div>` : ''}
      </div>`
    : '';

  const demoBtn = project.demo
    ? `
      <a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        ${ICONS.externalLink(16)} Demo
      </a>`
    : '';

  return `
    <div class="reveal reveal-up" style="transition-delay: ${delay}s">
      <article class="project-card glass">
        <div class="project-media">
          ${media}
          <div class="project-media-overlay"></div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-description">${escapeHtml(project.description)}</p>
          <div class="project-tech">${techBadges}</div>
          ${stats}
          <div class="project-actions">
            <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              ${ICONS.github(16)} GitHub
            </a>
            ${demoBtn}
          </div>
        </div>
      </article>
    </div>`;
}

function renderFeaturedProjects() {
  const container = document.getElementById('featured-projects-grid');
  container.innerHTML = FEATURED_PROJECTS.map((project, idx) =>
    createProjectCard(project, idx * 0.1)
  ).join('');
}

function renderEducation() {
  const container = document.getElementById('education-list');
  container.innerHTML = EDUCATION.map(
    (edu, idx) => `
      <div class="education-card glass reveal reveal-left" style="transition-delay: ${idx * 0.1}s">
        <div class="education-icon">${ICONS.graduationCap(32)}</div>
        <div class="education-body">
          <div>
            <h3 class="education-degree">${escapeHtml(edu.degree)}</h3>
            <p class="education-institution">${escapeHtml(edu.institution)} | ${escapeHtml(edu.university)}</p>
          </div>
          <div class="education-year">Expected ${escapeHtml(edu.graduationYear)}</div>
        </div>
      </div>`
  ).join('');
}

function renderExperience() {
  const container = document.getElementById('experience-grid');
  container.innerHTML = EXPERIENCE.map(
    (exp, idx) => `
      <div class="experience-card glass reveal reveal-up" style="transition-delay: ${idx * 0.1}s">
        <div class="experience-header">
          <div class="experience-icon">${ICONS.briefcase(24)}</div>
          <div>
            <h3 class="experience-title">${escapeHtml(exp.title)}</h3>
            <p class="experience-org">${escapeHtml(exp.organization)}</p>
          </div>
        </div>
        <p class="experience-description">${escapeHtml(exp.description)}</p>
        <div class="experience-period">${escapeHtml(exp.period)}</div>
      </div>`
  ).join('');
}

function renderLearningJourney() {
  const container = document.getElementById('learning-list');
  container.innerHTML = LEARNING_JOURNEY.map(
    (item, idx) => `
      <div class="learning-pill glass reveal reveal-scale" style="transition-delay: ${idx * 0.05}s">
        <span class="dot dot-sm"></span>
        ${escapeHtml(item)}
      </div>`
  ).join('');
}

function renderContactInfo() {
  const container = document.getElementById('contact-info-list');
  const items = [
    {
      icon: ICONS.mail(20),
      label: 'Email',
      text: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
    },
    {
      icon: ICONS.github(20),
      label: 'GitHub',
      text: `github.com/${SITE_CONFIG.github}`,
      href: `https://github.com/${SITE_CONFIG.github}`,
      external: true,
    },
    {
      icon: ICONS.linkedin(20),
      label: 'LinkedIn',
      text: 'View Profile',
      href: SITE_CONFIG.linkedin,
      external: true,
    },
  ];

  container.innerHTML = items
    .map(
      (item) => `
      <div class="contact-info-item">
        <div class="contact-info-icon">${item.icon}</div>
        <div>
          <p class="contact-info-label">${escapeHtml(item.label)}</p>
          <a
            href="${escapeHtml(item.href)}"
            ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
            class="contact-info-value"
          >
            ${escapeHtml(item.text)}
          </a>
        </div>
      </div>`
    )
    .join('');
}

function renderFooter() {
  const footerCopy = document.getElementById('footer-copy');
  footerCopy.textContent = `© ${new Date().getFullYear()} ${SITE_CONFIG.name}. Built with HTML, CSS & JavaScript.`;
}

// ==========================================
// GitHub Repositories Section
// ==========================================
async function initGitHubRepos() {
  const container = document.getElementById('repos-container');
  const searchInput = document.getElementById('repo-search');
  const filtersContainer = document.getElementById('language-filters');

  let repos = [];
  let searchQuery = '';
  let filterLanguage = 'All';

  const renderFilters = (languages) => {
    filtersContainer.innerHTML = languages
      .map(
        (lang) => `
        <button
          type="button"
          class="filter-chip ${lang === filterLanguage ? 'active' : ''}"
          data-lang="${escapeHtml(lang)}"
        >
          ${escapeHtml(lang)}
        </button>`
      )
      .join('');

    filtersContainer.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterLanguage = btn.dataset.lang;
        renderFilters(languages);
        renderRepos();
      });
    });
  };

  const renderRepos = () => {
    const query = searchQuery.toLowerCase();
    const filtered = repos.filter((repo) => {
      const matchesSearch =
        repo.title.toLowerCase().includes(query) ||
        repo.description.toLowerCase().includes(query);
      const matchesLang = filterLanguage === 'All' || repo.tech.includes(filterLanguage);
      return matchesSearch && matchesLang;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-message">No projects found matching your search.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="projects-grid">
        ${filtered.map((repo, idx) => createProjectCard(repo, (idx % 3) * 0.1)).join('')}
      </div>`;

    observeReveals(container);
  };

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderRepos();
  });

  try {
    const response = await fetch(
      `https://api.github.com/users/${SITE_CONFIG.github}/repos?sort=updated&per_page=100`
    );
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const data = await response.json();
    repos = data
      .map((repo) => ({
        title: repo.name,
        description: repo.description || 'No description provided.',
        tech: repo.language ? [repo.language] : [],
        github: repo.html_url,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        topics: repo.topics || [],
      }))
      .sort((a, b) => b.stars - a.stars || new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 3);

    const languages = ['All', ...new Set(repos.flatMap((r) => r.tech))];
    renderFilters(languages);
    renderRepos();
  } catch (error) {
    console.error('Failed to fetch GitHub repos:', error);
    container.innerHTML = `
      <div class="status-message glass">
        Could not load GitHub projects. Please check back later.
      </div>`;
  }
}

// ==========================================
// Interactive Actions
// ==========================================
function initActions() {
  const viewProjectsBtn = document.getElementById('view-projects-btn');
  viewProjectsBtn.addEventListener('click', () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  });

  const downloadCvBtn = document.getElementById('download-cv-btn');
  downloadCvBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = SITE_CONFIG.cvUrl;
    link.download = `CV_${SITE_CONFIG.name}.pdf`;
    link.click();
  });

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const successMsg = document.getElementById('form-success');
  let hideTimer;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    submitBtn.disabled = false;
    submitBtn.classList.remove('is-loading');
    form.reset();
    successMsg.hidden = false;

    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      successMsg.hidden = true;
    }, 5000);
  });
}

// ==========================================
// Initialize App
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderSocialLinks();
  renderAbout();
  renderSkills();
  renderFeaturedProjects();
  renderEducation();
  renderExperience();
  renderLearningJourney();
  renderContactInfo();
  renderFooter();
  initActions();
  observeReveals();
  initGitHubRepos();
});
