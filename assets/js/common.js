/**
 * PAVISE NANOTEC — Common JS
 * Shared header/footer builders, scroll effects, animations, utilities.
 * Each page sets: window.PAGE_LANG ('vi'|'kr') and window.PAGE_ID (string)
 */

/* =========================================================
   NAV CONFIG  (page id → relative href inside lang subdir)
   ========================================================= */
const NAV_PAGES = [
  { id: 'home',    href: 'index.html' },
  { id: 'about',   href: 'about.html' },
  { id: 'products',href: 'products.html' },
  { id: 'contact', href: 'contact.html' },
];

/* =========================================================
   BUILD HEADER
   ========================================================= */
function buildHeader(lang, pageId) {
  const t   = T[lang];
  const nav = t.nav;
  const hdr = document.getElementById('site-header');
  if (!hdr) return;

  const otherLang = lang === 'vi' ? 'kr' : 'vi';

  // Build nav items
  const navItems = NAV_PAGES.map(p => {
    const label = nav[p.id] || p.id;
    const active = (p.id === pageId) ? ' active' : '';
    return `<a href="${p.href}" class="nav-link${active}">${label}</a>`;
  }).join('');

  // Products submenu link (from nav)
  const productsLabel = nav['products'];

  hdr.innerHTML = `
    <div class="header-inner container">
      <a href="index.html" class="logo-wrap">
        <div class="logo-icon">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="var(--gold)" stroke-width="1.5"/>
            <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="none" stroke="var(--gold)" stroke-width="1" opacity=".5"/>
            <circle cx="18" cy="18" r="4" fill="var(--gold)"/>
          </svg>
        </div>
        <div class="logo-text">
          <span class="logo-main">PAVISE</span>
          <span class="logo-sub">${t.logoSub}</span>
        </div>
      </a>

      <nav class="nav-desktop" role="navigation">
        ${navItems}
      </nav>

      <div class="header-actions">
        <a href="../${otherLang}/${pageId === 'home' ? 'index' : pageId}.html" class="lang-switch" aria-label="Switch language">
          <span class="lang-code">${t.otherLangLabel}</span>
        </a>
        <a href="contact.html" class="btn btn-sm btn-gold header-cta">${t.headerCta || (lang === 'vi' ? 'Liên Hệ' : '문의하기')}</a>
        <button class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <nav class="nav-mobile" id="nav-mobile" aria-hidden="true">
      <div class="nav-mobile-inner">
        ${NAV_PAGES.map(p => {
          const label = nav[p.id] || p.id;
          const active = (p.id === pageId) ? ' active' : '';
          return `<a href="${p.href}" class="nav-mobile-link${active}">${label}</a>`;
        }).join('')}
        <a href="../${otherLang}/${pageId === 'home' ? 'index' : pageId}.html" class="nav-mobile-link lang-mobile">
          ${t.otherLangLabel}
        </a>
      </div>
    </nav>
  `;

  // Hamburger toggle
  const ham  = document.getElementById('hamburger');
  const mob  = document.getElementById('nav-mobile');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      const open = ham.getAttribute('aria-expanded') === 'true';
      ham.setAttribute('aria-expanded', String(!open));
      ham.classList.toggle('open', !open);
      mob.classList.toggle('open', !open);
      mob.setAttribute('aria-hidden', String(open));
    });
    // Close on nav link click
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      ham.setAttribute('aria-expanded', 'false');
      ham.classList.remove('open');
      mob.classList.remove('open');
      mob.setAttribute('aria-hidden', 'true');
    }));
  }
}

/* =========================================================
   BUILD FOOTER
   ========================================================= */
function buildFooter(lang) {
  const t  = T[lang];
  const ft = t.footer;
  const el = document.getElementById('site-footer');
  if (!el) return;

  const productLinks = PRODUCTS.map(p =>
    `<a href="product-detail.html?id=${p.id}" class="footer-link">${p[lang].name}</a>`
  ).join('');

  // data.js uses 'text' property on link objects
  const companyLinks = (ft.companyLinks || []).map(c =>
    `<a href="${c.href}" class="footer-link"${c.target ? ` target="${c.target}"` : ''}>${c.text || c.label || ''}</a>`
  ).join('');

  const supportLinks = (ft.supportLinks || []).map(s =>
    `<a href="${s.href}" class="footer-link">${s.text || s.label || ''}</a>`
  ).join('');

  // data.js uses colProducts / colCompany / colSupport
  const colProducts = ft.colProducts || ft.productsTitle || (lang === 'vi' ? 'Sản Phẩm' : '제품');
  const colCompany  = ft.colCompany  || ft.companyTitle  || (lang === 'vi' ? 'Công Ty' : '회사');
  const colSupport  = ft.colSupport  || ft.supportTitle  || (lang === 'vi' ? 'Hỗ Trợ' : '지원');

  el.innerHTML = `
    <div class="footer-body container">
      <div class="footer-brand">
        <a href="index.html" class="logo-wrap">
          <div class="logo-icon">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
              <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="var(--gold)" stroke-width="1.5"/>
              <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="none" stroke="var(--gold)" stroke-width="1" opacity=".5"/>
              <circle cx="18" cy="18" r="4" fill="var(--gold)"/>
            </svg>
          </div>
          <div class="logo-text">
            <span class="logo-main">PAVISE</span>
            <span class="logo-sub">${t.logoSub}</span>
          </div>
        </a>
        <p class="footer-tagline">${ft.desc || ft.tagline || (lang === 'vi' ? 'Công nghệ nano hàng đầu Hàn Quốc' : '대한민국 최고의 나노 기술')}</p>
        <div class="footer-socials">
          <a href="#" class="social-link" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="YouTube">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="var(--navy-deepest)"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="Zalo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect width="24" height="24" rx="5" fill="currentColor" opacity=".2"/><text x="3" y="17" font-size="11" font-weight="bold" fill="currentColor">Zalo</text></svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">${colProducts}</h4>
        <div class="footer-links">${productLinks}</div>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">${colCompany}</h4>
        <div class="footer-links">${companyLinks}</div>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">${colSupport}</h4>
        <div class="footer-links">${supportLinks}</div>
        <div class="footer-contact-quick">
          <p class="footer-phone">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
            ${ft.phone || (lang === 'vi' ? '(+84) 028 1234 5678' : '(+84) 028 1234 5678')}
          </p>
          <p class="footer-email">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            ${ft.email || 'info@pavise-vietnam.vn'}
          </p>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p class="footer-copy">${ft.copy}</p>
        <div class="footer-bottom-links">
          <a href="#">${lang === 'vi' ? 'Chính Sách Bảo Mật' : '개인정보 처리방침'}</a>
          <a href="#">${lang === 'vi' ? 'Điều Khoản Sử Dụng' : '이용약관'}</a>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   TICKER
   ========================================================= */
function buildTicker(lang) {
  const el = document.getElementById('ticker-track');
  if (!el) return;
  const items = T[lang].ticker || [];
  // Duplicate for seamless loop
  const html = [...items, ...items].map(item =>
    `<span class="ticker-item">${item}</span>`
  ).join('');
  el.innerHTML = html;
}

/* =========================================================
   SCROLL EFFECTS
   ========================================================= */
function initScrollEffects() {
  const header = document.getElementById('site-header');
  const btt    = document.getElementById('back-to-top');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 60);
    if (btt)    btt.classList.toggle('visible', y > 400);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (btt) {
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}

/* =========================================================
   REVEAL OBSERVER
   ========================================================= */
function initReveal() {
  if (!window.IntersectionObserver) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* =========================================================
   COUNTER ANIMATION
   ========================================================= */
function animateCounters() {
  if (!window.IntersectionObserver) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();
      const isFloat = String(target).includes('.');

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const val = target * ease;
        el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

/* =========================================================
   PARTICLE NETWORK (canvas — homepage hero only)
   ========================================================= */
function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');

  let W, H, particles;
  const COUNT       = 70;
  const LINK_DIST   = 140;
  const SPEED       = 0.4;
  const PARTICLE_R  = 1.8;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - .5) * SPEED,
      vy: (Math.random() - .5) * SPEED,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Links
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK_DIST) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(180,148,60,${(1 - d / LINK_DIST) * 0.35})`;
          ctx.lineWidth   = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, PARTICLE_R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(180,148,60,0.7)';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  draw();
}

/* =========================================================
   APPLICATION TABS  (homepage & about)
   ========================================================= */
function switchApp(id, btn) {
  document.querySelectorAll('.app-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.app-tab').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('app-' + id);
  if (panel) panel.classList.add('active');
  if (btn)   btn.classList.add('active');
}

function initAppTabs() {
  document.querySelectorAll('.app-tab').forEach((btn, idx) => {
    btn.addEventListener('click', () => switchApp(btn.dataset.app, btn));
    if (idx === 0) btn.classList.add('active');
  });
  const first = document.querySelector('.app-panel');
  if (first) first.classList.add('active');
}

/* =========================================================
   CONTACT FORM
   ========================================================= */
function handleSubmit(e, lang) {
  e.preventDefault();
  const form    = e.target;
  const btn     = form.querySelector('[type=submit]');
  const msgOK   = lang === 'vi' ? 'Gửi thành công! Chúng tôi sẽ liên hệ sớm.' : '성공적으로 전송되었습니다. 곧 연락드리겠습니다.';
  const msgFail = lang === 'vi' ? 'Có lỗi xảy ra. Vui lòng thử lại.' : '오류가 발생했습니다. 다시 시도해주세요.';

  btn.disabled = true;
  btn.textContent = lang === 'vi' ? 'Đang gửi...' : '전송 중...';

  // Simulate async
  setTimeout(() => {
    showToast(msgOK, 'success');
    form.reset();
    btn.disabled = false;
    btn.textContent = lang === 'vi' ? 'Gửi Tin Nhắn' : '메시지 전송';
  }, 1200);
}

function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className   = `toast toast-${type} show`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 4000);
}

/* =========================================================
   PRODUCT FILTER (products page)
   ========================================================= */
function initProductFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card[data-cat]');

  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(card => {
        const show = (cat === 'all' || card.dataset.cat === cat);
        card.style.display = show ? '' : 'none';
        if (show) card.classList.add('reveal');
      });
    });
  });
}

/* =========================================================
   MOBILE SMOOTH SCROLL for anchor links
   ========================================================= */
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const tgt = document.getElementById(id);
      if (!tgt) return;
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
      const top = tgt.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* =========================================================
   FEATURED PRODUCTS (homepage — renders 3 cards)
   ========================================================= */
function buildFeaturedProducts(lang) {
  const grid = document.getElementById('featured-products-grid');
  if (!grid) return;
  const t   = T[lang];
  const featured = PRODUCTS.slice(0, 3);
  grid.innerHTML = featured.map(p => {
    const lp = p[lang];
    return `
      <div class="product-card reveal" data-cat="${p.category}">
        <div class="product-card-icon">${p.icon}</div>
        <div class="product-card-num">${lp.num}</div>
        <h3 class="product-card-name">${lp.name}</h3>
        <p class="product-card-sub">${lp.sub}</p>
        <p class="product-card-desc">${lp.shortDesc}</p>
        <a href="product-detail.html?id=${p.id}" class="product-card-link">
          ${lang === 'vi' ? 'Xem Chi Tiết' : '자세히 보기'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
        </a>
      </div>
    `;
  }).join('');
}

/* =========================================================
   ALL PRODUCTS (products page — renders all 6 cards)
   ========================================================= */
function buildAllProducts(lang) {
  const grid = document.getElementById('all-products-grid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(p => {
    const lp = p[lang];
    return `
      <div class="product-card reveal" data-cat="${p.category}">
        <div class="product-card-icon">${p.icon}</div>
        <div class="product-card-num">${lp.num}</div>
        <h3 class="product-card-name">${lp.name}</h3>
        <p class="product-card-sub">${lp.sub}</p>
        <p class="product-card-desc">${lp.shortDesc}</p>
        <a href="product-detail.html?id=${p.id}" class="product-card-link">
          ${lang === 'vi' ? 'Xem Chi Tiết' : '자세히 보기'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
        </a>
      </div>
    `;
  }).join('');
}

/* =========================================================
   PRODUCT DETAIL PAGE
   ========================================================= */
function buildProductDetail(lang) {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id')) || 0;
  const p      = PRODUCTS[id] || PRODUCTS[0];
  const lp     = p[lang];
  const t      = T[lang].productDetail;

  // Update document title
  document.title = `${lp.name} — PAVISE NANOTEC`;

  // Breadcrumb
  const bc = document.getElementById('breadcrumb-product');
  if (bc) bc.textContent = lp.name;

  // Product name/sub/desc
  const nameEl = document.getElementById('detail-name');
  const subEl  = document.getElementById('detail-sub');
  const descEl = document.getElementById('detail-desc');
  if (nameEl) nameEl.textContent = lp.name;
  if (subEl)  subEl.textContent  = lp.sub;
  if (descEl) descEl.textContent = lp.fullDesc;

  // Icon
  const iconEl = document.getElementById('detail-icon');
  if (iconEl) iconEl.innerHTML = p.icon;

  // Product num badge
  const numEl = document.getElementById('detail-num');
  if (numEl) numEl.textContent = lp.num;

  // Specs table
  const specsBody = document.getElementById('specs-body');
  if (specsBody && lp.specs) {
    specsBody.innerHTML = lp.specs.map(([prop, val]) =>
      `<tr><td class="spec-prop">${prop}</td><td class="spec-val">${val}</td></tr>`
    ).join('');
  }

  // Features list
  const featuresList = document.getElementById('features-list');
  if (featuresList && lp.features) {
    featuresList.innerHTML = lp.features.map(f =>
      `<li class="feature-item">
        <span class="feature-check">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20,6 9,17 4,12"/></svg>
        </span>
        ${f}
      </li>`
    ).join('');
  }

  // Related products
  const relGrid = document.getElementById('related-grid');
  if (relGrid) {
    const related = PRODUCTS.filter(pr => pr.id !== p.id).slice(0, 3);
    relGrid.innerHTML = related.map(pr => {
      const lpr = pr[lang];
      return `
        <a href="product-detail.html?id=${pr.id}" class="related-card reveal">
          <div class="related-card-icon">${pr.icon}</div>
          <div class="related-card-num">${lpr.num}</div>
          <div class="related-card-name">${lpr.name}</div>
          <div class="related-card-sub">${lpr.sub}</div>
        </a>
      `;
    }).join('');
  }

  // Language switcher for detail page: keep same ?id param
  const langLinks = document.querySelectorAll('.lang-switch, .lang-mobile');
  const otherLang = lang === 'vi' ? 'kr' : 'vi';
  langLinks.forEach(a => {
    a.href = `../${otherLang}/product-detail.html?id=${id}`;
  });
}

/* =========================================================
   WHY US CARDS (homepage)
   ========================================================= */
function buildWhyCards(lang) {
  const grid = document.getElementById('why-cards-grid');
  if (!grid) return;
  const cards = T[lang].whyCards || [];
  grid.innerHTML = cards.map((c, i) => `
    <div class="why-card reveal" style="--delay:${i * 0.1}s">
      <div class="why-card-icon">${c.icon}</div>
      <h3 class="why-card-title">${c.title}</h3>
      <p class="why-card-desc">${c.desc}</p>
    </div>
  `).join('');
}

/* =========================================================
   APPLICATION TABS BUILDER (homepage & about)
   ========================================================= */
function buildAppTabs(lang) {
  const tabsEl   = document.getElementById('app-tabs');
  const panelsEl = document.getElementById('app-panels');
  if (!tabsEl || !panelsEl) return;

  // appTabs is a plain string array; appPanels use .emoji and .features
  const tabs   = T[lang].appTabs   || [];
  const panels = T[lang].appPanels || [];

  tabsEl.innerHTML = tabs.map((label, i) => `
    <button class="app-tab${i === 0 ? ' active' : ''}" data-app="${i}" onclick="switchApp('${i}', this)">
      ${label}
    </button>
  `).join('');

  panelsEl.innerHTML = panels.map((panel, i) => `
    <div class="app-panel${i === 0 ? ' active' : ''}" id="app-${i}">
      <div class="app-panel-content">
        <div class="app-panel-text">
          <h3 class="app-panel-title">${panel.title}</h3>
          <p class="app-panel-desc">${panel.desc}</p>
          <ul class="app-panel-list">
            ${(panel.features || []).map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="app-panel-visual">
          <div class="app-visual-placeholder">
            <div class="app-visual-icon">${panel.emoji || ''}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/* =========================================================
   STATS SECTION (homepage)
   ========================================================= */
function buildStats(lang) {
  const row = document.getElementById('stats-row');
  if (!row) return;
  const h = T[lang].home || {};
  // data.js stores stat labels individually; build array from them
  const stats = h.stats || [
    { num: 15,  suffix: '+', label: h.statYears     || (lang === 'vi' ? 'Năm Kinh Nghiệm'    : '년 경험') },
    { num: 50,  suffix: '+', label: h.statCountries || (lang === 'vi' ? 'Quốc Gia Xuất Khẩu' : '수출 국가') },
    { num: 500, suffix: '+', label: h.statSatisfied || (lang === 'vi' ? 'Khách Hàng Hài Lòng' : '만족 고객') },
  ];
  row.innerHTML = stats.map(s => `
    <div class="stat-item reveal">
      <div class="stat-number">
        <span data-count="${s.num}" data-suffix="${s.suffix || ''}">${s.num}${s.suffix || ''}</span>
      </div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

/* =========================================================
   CERT BADGES (homepage)
   ========================================================= */
function buildCerts(lang) {
  const row = document.getElementById('certs-row');
  if (!row) return;
  // data.js has no certs array; use hardcoded certification badges
  const certs = (T[lang].home || {}).certs || [
    { icon: '🏆', name: 'ISO 9001:2015' },
    { icon: '🔬', name: 'KOLAS' },
    { icon: '⭐', name: lang === 'vi' ? 'Tiêu Chuẩn Hàn Quốc' : '한국 품질 기준' },
    { icon: '🌱', name: 'REACH' },
    { icon: '🛡️', name: 'MIL-SPEC' },
  ];
  row.innerHTML = certs.map(c => `
    <div class="cert-badge reveal">
      <div class="cert-icon">${c.icon}</div>
      <div class="cert-name">${c.name}</div>
    </div>
  `).join('');
}

/* =========================================================
   TIMELINE (about page)
   ========================================================= */
function buildTimeline(lang) {
  const list = document.getElementById('timeline-list');
  if (!list) return;
  const items = T[lang].about?.timeline || [];
  list.innerHTML = items.map((item, i) => `
    <div class="timeline-item ${i % 2 === 0 ? 'left' : 'right'} reveal">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-year">${item.year}</div>
        <h4 class="timeline-title">${item.title}</h4>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

/* =========================================================
   VALUES GRID (about page)
   ========================================================= */
function buildValues(lang) {
  const grid = document.getElementById('values-grid');
  if (!grid) return;
  const values = T[lang].about?.values || [];
  grid.innerHTML = values.map((v, i) => `
    <div class="value-card reveal" style="--delay:${i * 0.08}s">
      <div class="value-card-icon">${v.icon}</div>
      <h3 class="value-card-title">${v.title}</h3>
      <p class="value-card-desc">${v.desc}</p>
    </div>
  `).join('');
}

/* =========================================================
   ABOUT STATS (about page)
   ========================================================= */
function buildAboutStats(lang) {
  const row = document.getElementById('about-stats-row');
  if (!row) return;
  const a = T[lang].about || {};
  // data.js stores about stats as stat1Num/stat1Label … stat4Num/stat4Label
  const raw = a.stats || [
    { num: a.stat1Num || '15+', label: a.stat1Label || '' },
    { num: a.stat2Num || '50+', label: a.stat2Label || '' },
    { num: a.stat3Num || '200+', label: a.stat3Label || '' },
    { num: a.stat4Num || '99%', label: a.stat4Label || '' },
  ].filter(s => s.label);
  row.innerHTML = raw.map(s => {
    // Parse "15+" into num=15, suffix="+"
    const m = String(s.num).match(/^(\d+\.?\d*)(.*)$/);
    const n = m ? parseFloat(m[1]) : 0;
    const sfx = m ? m[2] : '';
    return `
      <div class="stat-item reveal">
        <div class="stat-number">
          <span data-count="${n}" data-suffix="${sfx}">${s.num}</span>
        </div>
        <div class="stat-label">${s.label}</div>
      </div>
    `;
  }).join('');
}

/* =========================================================
   INIT PAGE (auto-called)
   ========================================================= */
function initPage() {
  const lang   = window.PAGE_LANG || 'vi';
  const pageId = window.PAGE_ID   || 'home';

  buildHeader(lang, pageId);
  buildFooter(lang);
  initScrollEffects();
  initReveal();
  initAnchorScroll();
  animateCounters();
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
