/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.15;
  followerY += (mouseY - followerY) * 0.15;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* Mobile menu */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ===== TYPED TEXT ===== */
const phrases = [
  'Full Stack Developer',
  'Flutter Developer',
  'Laravel Expert',
  'UI/UX Designer',
  'App & Web Developer',
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }
  let speed = isDeleting ? 50 : 90;
  if (!isDeleting && charIndex === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }
  setTimeout(type, speed);
}
type();

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  let current = 0;
  const step = Math.max(1, Math.floor(target / 50));
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(interval);
  }, 30);
}

/* ===== INTERSECTION OBSERVER ===== */
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };

// Reveal cards
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Skill bars
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

// Counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

/* ===== GITHUB LIVE REPOS — AUTO LOAD ON PAGE START ===== */
const GH_USER = 'Jonathaneldokusuma';
const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', PHP: '#4F5D95',
  Dart: '#00B4AB', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5',
  Java: '#b07219', Kotlin: '#A97BFF', Swift: '#F05138',
  'C++': '#f34b7d', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584',
  Ruby: '#701516', Shell: '#89e051', Vue: '#41b883', Blade: '#f7523f',
};

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)}mo ago`;
  return `${Math.floor(diff / 31536000)}y ago`;
}

function buildRepoCard(repo) {
  const langColor = LANG_COLORS[repo.language] || '#64748b';
  const topics = (repo.topics || []).slice(0, 3);
  const desc = repo.description
    ? `<p class="repo-desc">${repo.description}</p>`
    : `<p class="repo-desc empty">No description provided.</p>`;
  const lang = repo.language
    ? `<span class="repo-lang"><span class="lang-dot" style="background:${langColor}"></span>${repo.language}</span>`
    : '';
  const topicsHtml = topics.length
    ? `<div class="repo-topics">${topics.map(t => `<span class="repo-topic">${t}</span>`).join('')}</div>`
    : '';

  const card = document.createElement('div');
  card.className = 'repo-card glass-card';
  card.dataset.lang = repo.language || 'Other';
  card.innerHTML = `
    <div class="repo-header">
      <span class="repo-name">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
        ${repo.name}
      </span>
      <span class="repo-visibility ${repo.private ? 'private' : 'public'}">${repo.private ? 'Private' : 'Public'}</span>
    </div>
    ${desc}
    ${topicsHtml}
    <div class="repo-meta">
      ${lang}
      <span class="repo-stat">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        ${repo.stargazers_count}
      </span>
      <span class="repo-stat">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 01-9 9"/></svg>
        ${repo.forks_count}
      </span>
      <span class="repo-updated">Updated ${timeAgo(repo.updated_at)}</span>
    </div>
    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-link">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
      View on GitHub
    </a>
  `;
  return card;
}

async function loadGitHubRepos() {
  const grid = document.getElementById('githubGrid');
  const profileBar = document.getElementById('ghProfileBar');
  const skeletonGrid = document.getElementById('skeletonGrid');
  const langFilter = document.getElementById('langFilter');

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`, { headers: { 'Accept': 'application/vnd.github+json' } }),
      fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=30&sort=updated`, { headers: { 'Accept': 'application/vnd.github+json' } })
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error');
    const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);

    // Profile bar
    profileBar.innerHTML = `
      <img class="gh-avatar" src="${user.avatar_url}" alt="${user.login}" />
      <div class="gh-profile-info">
        <h4>${user.name || user.login}</h4>
        <p>${user.bio || 'Full Stack Developer · App & Web Developer'}</p>
      </div>
      <div class="gh-profile-stats">
        <div class="gh-stat"><strong>${user.public_repos}</strong><span>Repos</span></div>
        <div class="gh-stat"><strong>${user.followers}</strong><span>Followers</span></div>
        <div class="gh-stat"><strong>${user.following}</strong><span>Following</span></div>
      </div>
    `;

    // Sort by stars then updated
    const sorted = repos.sort((a, b) =>
      (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at))
    );

    // Build language filter dynamically
    const langs = ['All', ...new Set(sorted.map(r => r.language).filter(Boolean))];
    langFilter.innerHTML = langs.map((l, i) =>
      `<button class="filter-btn${i === 0 ? ' active' : ''}" data-lang="${l === 'All' ? 'all' : l}">${l}</button>`
    ).join('');
    langFilter.style.display = 'flex';

    // Render cards
    grid.innerHTML = '';
    sorted.forEach((repo, i) => {
      const card = buildRepoCard(repo);
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      grid.appendChild(card);
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 60);
    });

    // Language filter click
    langFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      langFilter.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const lang = btn.dataset.lang;
      grid.querySelectorAll('.repo-card').forEach(card => {
        card.style.display = (lang === 'all' || card.dataset.lang === lang) ? '' : 'none';
      });
    });

    // Hide skeleton, show grid
    skeletonGrid.style.display = 'none';
    grid.style.display = 'grid';

  } catch (err) {
    skeletonGrid.style.display = 'none';
    profileBar.innerHTML = '';
    grid.style.display = 'grid';
    grid.innerHTML = `
      <div class="gh-error">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p>Could not load GitHub repositories.<br><small>Check your connection or try again later.</small></p>
        <br>
        <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="display:inline-flex">
          Open GitHub Profile
        </a>
      </div>
    `;
  }
}

// Auto-load on page open
loadGitHubRepos();

// Inject fadeIn keyframe dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = '@keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }';
document.head.appendChild(styleSheet);

/* ===== TESTIMONIALS SLIDER ===== */
const inner = document.getElementById('testimonialsInner');
const dotsContainer = document.getElementById('testiDots');
const cards = document.querySelectorAll('.testi-card');
const totalSlides = Math.ceil(cards.length / 3);
let currentSlide = 0;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('div');
  dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function goToSlide(index) {
  currentSlide = index;
  // On mobile (1 card visible), shift by 100% per card
  const cardWidth = cards[0]?.offsetWidth || 0;
  const gap = 20;
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    inner.style.transform = `translateX(calc(-${index * 100}% - ${index * gap}px))`;
  } else {
    // 3 cards per slide
    inner.style.transform = `translateX(calc(-${index * 33.333}% - ${index * gap / 3}px))`;
  }
  document.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === index));
}

// Auto-advance
let testiInterval = setInterval(() => {
  const nextSlide = (currentSlide + 1) % totalSlides;
  goToSlide(nextSlide);
}, 5000);

// Pause on hover
inner.closest('.testimonials-track').addEventListener('mouseenter', () => clearInterval(testiInterval));
inner.closest('.testimonials-track').addEventListener('mouseleave', () => {
  testiInterval = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalContent = btn.innerHTML;
  btn.innerHTML = '<span>Sending...</span>';
  btn.disabled = true;

  // Simulate async send (replace with actual API call)
  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = originalContent;
    btn.disabled = false;
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1200);
});

/* ===== SMOOTH ACTIVE NAV ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'white';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => activeObserver.observe(s));

/* ===== PARALLAX ORB ===== */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (orb1) orb1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
});

/* ===== GITHUB LIVE REPOS — AUTO LOAD ON PAGE START ===== */
const GH_USER = 'Jonathaneldokusuma';
const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', PHP: '#4F5D95',
  Dart: '#00B4AB', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5',
  Java: '#b07219', Kotlin: '#A97BFF', Swift: '#F05138',
  'C++': '#f34b7d', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584',
  Ruby: '#701516', Shell: '#89e051', Vue: '#41b883', Blade: '#f7523f',
};

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)}mo ago`;
  return `${Math.floor(diff / 31536000)}y ago`;
}

function buildRepoCard(repo) {
  const langColor = LANG_COLORS[repo.language] || '#64748b';
  const topics = (repo.topics || []).slice(0, 3);
  const desc = repo.description
    ? `<p class="repo-desc">${repo.description}</p>`
    : `<p class="repo-desc empty">No description provided.</p>`;
  const lang = repo.language
    ? `<span class="repo-lang"><span class="lang-dot" style="background:${langColor}"></span>${repo.language}</span>`
    : '';
  const topicsHtml = topics.length
    ? `<div class="repo-topics">${topics.map(t => `<span class="repo-topic">${t}</span>`).join('')}</div>`
    : '';

  const card = document.createElement('div');
  card.className = 'repo-card glass-card reveal';
  card.style.animation = 'fadeIn 0.4s ease both';
  card.innerHTML = `
    <div class="repo-header">
      <span class="repo-name">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
        ${repo.name}
      </span>
      <span class="repo-visibility ${repo.private ? 'private' : 'public'}">${repo.private ? 'Private' : 'Public'}</span>
    </div>
    ${desc}
    ${topicsHtml}
    <div class="repo-meta">
      ${lang}
      <span class="repo-stat">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        ${repo.stargazers_count}
      </span>
      <span class="repo-stat">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 01-9 9"/></svg>
        ${repo.forks_count}
      </span>
      <span class="repo-updated">Updated ${timeAgo(repo.updated_at)}</span>
    </div>
    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-link">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
      View on GitHub
    </a>
  `;
  return card;
}

async function loadGitHubRepos() {
  const grid = document.getElementById('githubGrid');
  const profileBar = document.getElementById('ghProfileBar');

  try {
    // Fetch user + repos in parallel
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`, { headers: { 'Accept': 'application/vnd.github+json' } }),
      fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=30&sort=updated`, { headers: { 'Accept': 'application/vnd.github+json' } })
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error');

    const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);

    // Render profile bar
    profileBar.innerHTML = `
      <img class="gh-avatar" src="${user.avatar_url}" alt="${user.login}" />
      <div class="gh-profile-info">
        <h4>${user.name || user.login}</h4>
        <p>${user.bio || 'Full Stack Developer · App & Web Developer'}</p>
      </div>
      <div class="gh-profile-stats">
        <div class="gh-stat"><strong>${user.public_repos}</strong><span>Repos</span></div>
        <div class="gh-stat"><strong>${user.followers}</strong><span>Followers</span></div>
        <div class="gh-stat"><strong>${user.following}</strong><span>Following</span></div>
      </div>
    `;

    // Sort: stars desc, then by updated
    const sorted = repos.sort((a, b) => (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at)));

    grid.innerHTML = '';
    sorted.forEach((repo, i) => {
      const card = buildRepoCard(repo);
      card.style.animationDelay = `${i * 60}ms`;
      grid.appendChild(card);
    });

    // Re-run reveal observer on new cards
    grid.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });

    githubLoaded = true;

  } catch (err) {
    profileBar.innerHTML = '';
    grid.innerHTML = `
      <div class="gh-error">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p>Could not load GitHub repositories.<br><small>Check your connection or try again later.</small></p>
        <br>
        <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="display:inline-flex">
          Open GitHub Profile
        </a>
      </div>
    `;
  }
}
