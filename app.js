document.addEventListener('DOMContentLoaded', () => {
  const data = {
    name: 'LOZADA, JHON LLOYD G.',
    about: `A 3rd-year BSIT student at Sumulong College of Arts and Sciences. I have experience in unit management and website management, and I’m eager to learn more and gain hands-on experience in the field of IT. I work well with others, pay close attention to details, and always strive for improvement.
I currently serve as the president of our SITE Department and as a member of the Media Team for the Sulong Program at Sumulong College of Arts and Sciences. I’m a student with big goals who takes education seriously and continuously works toward personal and professional growth.`,
    personalSkills: [
      'Problem Solving',
      'Communication',
      'Leadership',
      'Time Management',
      'Adaptability',
      'Teamwork',
    ],
    technicalSkills: [
      {
        category: 'Frontend',
        skills: ['HTML', 'CSS', 'JavaScript']
      },
      {
        category: 'Backend',
        skills: ['Basic Python', 'Basic JavaScript']
      },
      {
        category: 'Databases',
        skills: ['Basic Database', 'MySQL', 'Oracle', 'Microsoft SQL']
      }
    ],
    experience: [
      {
        company: '51 Talk Company',
        role: 'Data Encoder',
        period: '2023',
        location: '',
        highlights: [
          'As the IT maintenance, I maintain the schedule class and teaching calendar.',
          'Manage students’ records and data, and perform data encoding in Excel.'
        ],
        tech: []
      },
      {
        company: 'Agency VA',
        role: 'Social Media Manager',
        period: '2024 — Present',
        location: '',
        highlights: [
          'Manage social media page and websites: create announcements, update About page, and produce content.',
          'Part-time VA responsibilities across posting, content scheduling, and page maintenance.'
        ],
        tech: []
      },
      {
        company: 'LZD Computer Shop',
        role: 'IT Maintenance',
        period: '',
        location: '',
        highlights: [
          'Manage ~30 sets of computers: testing usability and functionality for the shop.',
          'Perform regular maintenance and updates of all units.'
        ],
        tech: []
      }
    ],
    certificates: [
      { title: 'Introduction to SAP and SAP Build Demonstration', src: 'cert1.jpg' },
      { title: 'From Classroom to Career: Portfolio Preparation for IT, CS and Engineering Students', src: 'cert2.jpg' },
      { title: "Mastering Full Stack Development: Building Tomorrow's Web Solutions Today", src: 'cert3.jpg' },
      { title: 'From Code to Commerce: Navigating the Path of Technopreneurship', src: 'cert4.jpg' },
      { title: 'Building the Future with AI: Insights for Aspiring IT and Engineering Professionals', src: 'cert5.jpg' }
    ]
  };

  // Brand + footer
  const heroNameEl = $('heroName');
  if (heroNameEl) {
    const words = data.name.split(' ');
    let html = '';
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      // build letters for this word
      const wordHtml = w
        .split('')
        .map((ch) => `<span class="letter">${escapeHtml(ch)}</span>`)
        .join('');
      html += `<span class="word">${wordHtml}</span>`;
      // choose separator: keep 'LLOYD G.' together using nbsp
      if (i < words.length - 1) {
        const next = words[i + 1];
        // If current word ends with a comma (e.g., 'LOZADA,'), break line
        const sep = w.endsWith(',')
          ? '<br>'
          : (w === 'LLOYD' && next.startsWith('G'))
            ? '&nbsp;'
            : ' ';
        html += sep;
      }
    }
    heroNameEl.innerHTML = html;
  }
  setText('footerName', data.name);
  setText('footerYear', new Date().getFullYear());

  // Hero / About
  setText('heroAbout', '');
  setText('aboutText', data.about);
  renderAboutInfo('aboutInfo', [
    { type: 'phone', text: '0932-421-2619' },
    { type: 'email', text: 'mongiilloyd@gmail.com' },
    { type: 'location', text: 'purok 28 zone 5 martinez cmpd. Brgy. Mahabang Parang, Angono Rizal.' },
  ]);

  // Personal skills chips removed from hero

  // Tech skills grid removed from hero

  // Technical skills cards
  renderSkillsCards('skillsCards', data.technicalSkills);

  // Experience timeline
  renderExperience('experienceTimeline', data.experience);

  // Certificates
  renderCertificates('certificatesGrid', data.certificates);

  // Active section highlighting
  setupActiveNav();

  // Contact form handler
  setupContactForm('mongiilloyd@gmail.com');

  const loader = document.getElementById('loader');
  const canvas = document.getElementById('glitchCanvas');
  let stopGlitch = () => {};
  document.body.classList.add('loading');
  if (canvas && canvas.getContext) {
    stopGlitch = startGlitch(canvas, 'LOADING');
  }
  setTimeout(() => {
    if (typeof stopGlitch === 'function') stopGlitch();
    if (loader) loader.classList.add('hide');
    document.body.classList.remove('loading');
    // Force hero to be visible immediately
    document.querySelectorAll('.hero .reveal').forEach((n) => n.classList.add('in'));
    // Then setup reveals for the rest
    setupReveals();
  }, 5000);

  // 3D flip card interactions
  const flip = document.getElementById('heroFlip');
  if (flip) {
    const toggle = () => flip.classList.toggle('is-flipped');
    flip.addEventListener('click', toggle);
    flip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  }

  // Ensure profile images load even if path differs
  setupHeroImageFallbacks();
});

function $(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text;
}

 

function renderAboutInfo(containerId, items) {
  const el = $(containerId);
  if (!el) return;
  const icons = {
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.15a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 22 16.92z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>',
    location:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  };
  el.innerHTML = items
    .map(
      (i) => `
      <li class="contact-item">
        <span class="contact-icon">${icons[i.type] || ''}</span>
        <span class="contact-text">${escapeHtml(i.text)}</span>
      </li>
    `
    )
    .join('');
}

 

function renderSkillsCards(containerId, groups) {
  const el = $(containerId);
  if (!el) return;
  const iconMap = {
    'HTML': 'HTML.jpg',
    'CSS': 'CSS.jpg',
    'JavaScript': 'JAVASCRIPT.png',
    'Basic JavaScript': 'JAVASCRIPT.png',
    'Basic Python': 'PYTHON.jpg',
    'Basic Database': 'DATABASE.jpg',
    'MySQL': 'MYSQL.jpg',
    'Oracle': 'ORACLE.jpg',
    'Microsoft SQL': 'MICROSOFTSQL.jpg',
  };
  const allSkills = Array.from(
    new Set(
      (groups || []).flatMap((g) => Array.isArray(g.skills) ? g.skills : [])
    )
  );
  el.innerHTML = `
    <div class="skills-carousel">
      <button class="skills-nav skills-nav-prev" type="button" aria-label="Previous skill">&#10094;</button>
      <div class="skills-main-wrap">
        <div class="skills-main-row">
          <div class="card skills-tilt skill-card skill-card-ghost" id="skillPrevCard" aria-hidden="true"></div>
          <div class="card skills-tilt skill-card" id="skillMainCard"></div>
          <div class="card skills-tilt skill-card skill-card-ghost" id="skillNextCard" aria-hidden="true"></div>
        </div>
        <div class="skills-tabs" role="tablist">
          ${allSkills
            .map(
              (s, idx) => `
                <button class="skill-tab" role="tab" data-skill="${escapeAttr(s)}" data-index="${idx}">
                  ${escapeHtml(s)}
                </button>
              `
            )
            .join('')}
        </div>
      </div>
      <button class="skills-nav skills-nav-next" type="button" aria-label="Next skill">&#10095;</button>
    </div>
  `;
  initSkillsCarousel(allSkills, iconMap);
}

function renderExperience(containerId, roles) {
  const el = $(containerId);
  if (!el) return;
  el.innerHTML = roles
    .map(
      (r) => `
      <li>
        <div class="item">
          <div class="item-head">
            <h3 class="role">${escapeHtml(r.role)}</h3>
            <span class="company">@ ${escapeHtml(r.company)}</span>
            <span class="period">${escapeHtml(r.period)}</span>
          </div>
          <div class="location">${escapeHtml(r.location)}</div>
          <ul>
            ${r.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
          ${r.tech && r.tech.length
            ? `<div class="tags" style="margin-top:12px;">${r.tech
                .map((t) => `<span class="tag" style="background:var(--purple-50)">${escapeHtml(t)}</span>`)
                .join('')}</div>`
            : ''}
        </div>
      </li>
    `
    )
    .join('');
}

function renderCertificates(containerId, items) {
  const el = $(containerId);
  if (!el) return;
  el.innerHTML = items
    .map((c) => {
      const hasImg = !!c.src;
      const imgUrl = hasImg ? c.src : '';
      const meta = (c.issuer || c.date)
        ? `<div class="section-text" style="margin-top:4px;">${c.issuer ? escapeHtml(c.issuer) : ''}${c.issuer && c.date ? ' • ' : ''}${c.date ? escapeHtml(c.date) : ''}</div>`
        : '';
      const link = c.link && c.link !== '#'
        ? `<a href="${escapeAttr(c.link)}" target="_blank" rel="noopener noreferrer" class="btn" style="margin-top:12px;">View Certificate</a>`
        : '';
      return `
        <div class="card cert-card" style="display:flex;flex-direction:column;">
          ${hasImg ? `<img class="cert-img" alt="${escapeAttr(c.title || 'Certificate')}" src="${escapeAttr(imgUrl)}" />` : ''}
          ${c.title ? `<h3 style="margin-top:${hasImg ? '12px' : '0'}">${escapeHtml(c.title)}</h3>` : ''}
          ${meta}
          ${link}
        </div>
      `;
    })
    .join('');
}

function setupActiveNav() {
  const sections = ['about', 'skills', 'experience', 'certificates', 'contact'];
  const links = Array.from(document.querySelectorAll('a.nav-link'));
  const map = new Map();
  links.forEach((a) => {
    const id = a.getAttribute('href').replace('#', '');
    map.set(id, a);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        const link = map.get(id);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0.01,
    }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

function setupReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReduced) {
    nodes.forEach((n) => n.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );
  nodes.forEach((n) => obs.observe(n));
}

function setupSkillsTilt() {
  const cards = Array.from(document.querySelectorAll('#skillsCards .skills-tilt'));
  if (!cards.length) return;
  cards.forEach((card) => {
    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      const rotateY = ((x - midX) / midX) * 10;
      const rotateX = -((y - midY) / midY) * 10;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    };
    const reset = () => {
      card.style.transform = '';
    };
    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', reset);
  });
}

function initSkillsCarousel(skills, iconMap) {
  const mainCard = document.getElementById('skillMainCard');
  const prevCard = document.getElementById('skillPrevCard');
  const nextCard = document.getElementById('skillNextCard');
  const tabs = Array.from(document.querySelectorAll('.skill-tab'));
  const prevBtn = document.querySelector('.skills-nav-prev');
  const nextBtn = document.querySelector('.skills-nav-next');
  if (!mainCard || !tabs.length) return;

  let index = 0;

  const render = () => {
    const total = skills.length;
    const mainSkill = skills[index];
    const prevSkill = skills[(index - 1 + total) % total];
    const nextSkill = skills[(index + 1) % total];

    const renderCard = (el, skill, idxLabel) => {
      if (!el || !skill) return;
      const src = iconMap[skill];
      const first = String(skill).trim().charAt(0) || '';
      el.innerHTML = `
        <div class="skill-top">
          <span class="skill-index">${escapeHtml(idxLabel)}</span>
          <span class="skill-label">SKILL</span>
        </div>
        <div class="skill-main">
          ${src
            ? `<img class="skill-icon" src="${escapeAttr(src)}" alt="${escapeAttr(skill)} logo" />`
            : `<div class="skill-icon skill-icon-fallback">${escapeHtml(first)}</div>`}
        </div>
        <div class="skill-name-bar">
          <span class="skill-name">${escapeHtml(skill)}</span>
        </div>
      `;
    };

    const mainIdxLabel = String(index + 1).padStart(2, '0');
    renderCard(mainCard, mainSkill, mainIdxLabel);
    renderCard(prevCard, prevSkill, String(((index - 1 + total) % total) + 1).padStart(2, '0'));
    renderCard(nextCard, nextSkill, String(((index + 1) % total) + 1).padStart(2, '0'));

    tabs.forEach((t, i) => {
      if (i === index) t.classList.add('active');
      else t.classList.remove('active');
    });

    setupSkillsTilt();
  };

  const mainRow = document.querySelector('.skills-main-row');

  const setIndex = (i, direction) => {
    const total = skills.length;
    index = (i + total) % total;
    render();

    if (!mainRow) return;
    mainRow.classList.remove('anim-next', 'anim-prev');
    // force reflow so animation can restart
    // eslint-disable-next-line no-unused-expressions
    mainRow.offsetWidth;
    mainRow.classList.add(direction === 'prev' ? 'anim-prev' : 'anim-next');
    setTimeout(() => {
      mainRow.classList.remove('anim-next', 'anim-prev');
    }, 400);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const i = Number(tab.getAttribute('data-index'));
      if (!Number.isNaN(i)) {
        const dir = i > index ? 'next' : 'prev';
        setIndex(i, dir);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => setIndex(index - 1, 'prev'));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => setIndex(index + 1, 'next'));
  }

  setIndex(0, 'next');
}

function setupContactForm(recipient) {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('contactName') || {}).value || '';
    const email = (document.getElementById('contactEmail') || {}).value || '';
    const subject = (document.getElementById('contactSubject') || {}).value || '';
    const message = (document.getElementById('contactMessage') || {}).value || '';

    if (!name || !email || !subject || !message) {
      if (status) status.textContent = 'Please complete all fields.';
      return;
    }

    const body = `From: ${name} <${email}>\n\n${message}`;
    const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (status) status.textContent = 'Opening your email app...';
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function setupHeroImageFallbacks() {
  const tryLoad = (img, candidates) => {
    if (!img) return;
    let idx = 0;
    const next = () => {
      if (idx >= candidates.length) return;
      const src = candidates[idx++];
      if (!src || src === img.src) return next();
      const probe = new Image();
      probe.onload = () => {
        img.src = src;
      };
      probe.onerror = next;
      probe.src = src;
    };
    img.addEventListener('error', next, { once: true });
  };

  // Front image
  const front = document.querySelector('#heroFlip .flip-front') || document.getElementById('heroPhoto');
  tryLoad(front, [
    'assets/images/profile.png',
    'assets/images/profile.jpg',
    'assets/profile.png',
    'assets/profile.jpg'
  ]);

  // Back image (optional)
  const back = document.querySelector('#heroFlip .flip-back');
  if (back) {
    tryLoad(back, [
      'assets/images/profile-back.jpg',
      'assets/images/profile-alt.png',
      'assets/profile-back.jpg',
      'assets/profile-alt.png'
    ]);
  }
}
function startGlitch(canvas, text) {
  const ctx = canvas.getContext('2d');
  const off = document.createElement('canvas');
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext('2d');
  const font = '700 64px Inter, Arial, sans-serif';
  function renderBase() {
    octx.clearRect(0, 0, off.width, off.height);
    octx.fillStyle = '#fff';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.font = font;
    octx.fillText(text, off.width / 2, off.height / 2);
  }
  renderBase();
  let raf = 0;
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(off, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    const dx1 = (Math.random() * 4) - 2;
    const dx2 = (Math.random() * 4) - 2;
    ctx.filter = 'hue-rotate(12deg)';
    ctx.drawImage(off, dx1 + 1, 0);
    ctx.filter = 'hue-rotate(-12deg)';
    ctx.drawImage(off, dx2 - 1, 0);
    ctx.filter = 'none';
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 6; i++) {
      const bandH = 4 + Math.random() * 20;
      const sy = Math.random() * (off.height - bandH);
      const sw = off.width;
      const jitter = (Math.random() * 16) - 8;
      ctx.drawImage(off, 0, sy, sw, bandH, jitter, sy, sw, bandH);
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
