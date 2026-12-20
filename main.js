(function () {
  const data = window.SITE_DATA;

  // Mobile Menu
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Active Nav Link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach((a) => {
    if (a.getAttribute('data-page') === currentPage) {
      a.classList.add('active');
    }
  });

  // Footer Year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Populate Statistics
  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid && data) {
    statsGrid.innerHTML = data.statistics.map(s => `
      <div class="card-soft">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-detail">${s.detail}</div>
      </div>
    `).join('');
  }

  // Populate Core Expertise
  const expGrid = document.getElementById('expertise-grid');
  if (expGrid && data) {
    expGrid.innerHTML = data.expertise.map(item => `
      <div class="card-soft" style="display:flex;gap:0.6rem;align-items:flex-start;">
        <span style="color:var(--teal);font-weight:800;">✓</span>
        <span style="font-size:0.9rem;font-weight:600;color:var(--navy);">${item}</span>
      </div>
    `).join('');
  }

  // Populate Featured Services (Home - first 4)
  const featuredServices = document.getElementById('featured-services-grid');
  if (featuredServices && data) {
    featuredServices.innerHTML = data.services.slice(0, 4).map(s => `
      <div class="card service-card">
        <span class="service-num">SERVICE ${s.id}</span>
        <h3>${s.title}</h3>
        <p>${s.shortDesc}</p>
        <a class="service-link" href="service-detail.html?slug=${encodeURIComponent(s.slug)}">Read More →</a>
      </div>
    `).join('');
  }

  // Populate All 12 Services
  const allServices = document.getElementById('all-services-grid');
  if (allServices && data) {
    allServices.innerHTML = data.services.map(s => `
      <div class="card service-card">
        <span class="service-num">SERVICE ${s.id}</span>
        <h3>${s.title}</h3>
        <p>${s.shortDesc}</p>
        <a class="service-link" href="service-detail.html?slug=${encodeURIComponent(s.slug)}">Read More →</a>
      </div>
    `).join('');
  }

  // Populate Service Detail Page
  const detailContainer = document.getElementById('service-detail-content');
  if (detailContainer && data) {
    const params = new URLSearchParams(location.search);
    const slug = params.get('slug');
    const service = data.services.find(s => s.slug === slug) || data.services[0];

    document.title = `${service.title} — Pyrolysis Engineering`;
    const bc = document.getElementById('detail-breadcrumb');
    if (bc) bc.textContent = service.title;

    detailContainer.innerHTML = `
      <span class="service-num">SERVICE ${service.id}</span>
      <h1 style="font-size:clamp(1.8rem,3.5vw,2.5rem);margin-top:0.35rem;">${service.title}</h1>
      <p style="font-size:1.05rem;color:rgba(38,55,70,0.88);max-width:780px;margin:0.75rem 0 1.5rem;">${service.intro}</p>
      <h2 style="font-size:1.25rem;margin-top:1.75rem;">Scope of Consultancy</h2>
      <ul class="checklist">
        ${service.items.map(i => `<li>${i}</li>`).join('')}
      </ul>
      <div style="margin-top:2rem;">
        <a class="btn btn-primary" href="contact.html">Enquire About This Service</a>
      </div>
    `;

    const relatedEl = document.getElementById('related-services-grid');
    if (relatedEl) {
      const related = data.services.filter(s => s.slug !== service.slug).slice(0, 3);
      relatedEl.innerHTML = related.map(s => `
        <div class="card service-card">
          <span class="service-num">SERVICE ${s.id}</span>
          <h3>${s.title}</h3>
          <p>${s.shortDesc}</p>
          <a class="service-link" href="service-detail.html?slug=${encodeURIComponent(s.slug)}">Read More →</a>
        </div>
      `).join('');
    }
  }

  // Populate Lifecycle Timeline
  const lifecycleGrid = document.getElementById('lifecycle-grid');
  if (lifecycleGrid && data) {
    lifecycleGrid.innerHTML = data.lifecycle.map(st => `
      <div class="card-soft">
        <span class="service-num">STAGE ${st.step}</span>
        <h3 style="margin-top:0.4rem;font-size:1.05rem;">${st.title}</h3>
        <p style="font-size:0.88rem;color:rgba(38,55,70,0.82);margin:0.4rem 0 0;">${st.description}</p>
      </div>
    `).join('');
  }

  // Featured Populate Lifecycle Timeline (0-3)
  const featuredLifecycleGrid = document.getElementById('featured-lifecycle-grid');
  if (featuredLifecycleGrid && data) {
    featuredLifecycleGrid.innerHTML = data.lifecycle.slice(0, 3).map(st => `
      <div class="card-soft">
        <span class="service-num">STAGE ${st.step}</span>
        <h3 style="margin-top:0.4rem;font-size:1.05rem;">${st.title}</h3>
        <p style="font-size:0.88rem;color:rgba(38,55,70,0.82);margin:0.4rem 0 0;">${st.description}</p>
      </div>
    `).join('');
  }

  // Populate Pillars
  const pillarsGrid = document.getElementById('pillars-grid');
  if (pillarsGrid && data) {
    pillarsGrid.innerHTML = data.pillars.map(p => `
      <div style="background:var(--pale-blue);padding:1rem 1.2rem;border-radius:10px;border:1px solid var(--border);font-weight:700;color:var(--navy);font-size:0.92rem;">
        ${p}
      </div>
    `).join('');
  }

  // Populate Industries
  const indGrid = document.getElementById('industries-grid');
  if (indGrid && data) {
    indGrid.innerHTML = data.industries.map(ind => `
      <div class="card-soft">
        <h3 style="font-size:1.05rem;">${ind.title}</h3>
        <p style="font-size:0.88rem;color:rgba(38,55,70,0.82);margin:0.4rem 0 0;">${ind.description}</p>
      </div>
    `).join('');
  }

  // Contact Form Validation
  const form = document.getElementById('consultation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const setErr = (id, msg) => {
        const el = document.getElementById('err-' + id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      const val = (name) => (form.elements[name]?.value || '').trim();
      setErr('fullName', val('fullName') ? '' : 'Full name is required.');
      setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')) ? '' : 'Enter a valid email address.');
      setErr('phone', /^[+\d\s()-]{7,20}$/.test(val('phone')) ? '' : 'Enter a valid phone number.');
      setErr('country', val('country') ? '' : 'Country is required.');
      setErr('message', val('message').length >= 15 ? '' : 'Please enter at least 15 characters.');
      setErr('privacyConsent', form.elements['privacyConsent']?.checked ? '' : 'Please accept the Privacy Policy.');

      const alertBox = document.getElementById('form-alert');
      if (!valid) {
        alertBox.className = 'form-alert error';
        alertBox.textContent = 'Please correct the highlighted fields and try again.';
        return;
      }

      alertBox.className = 'form-alert success';
      alertBox.textContent = ' Successfully Submitted .';
      form.reset();
    });
  }
})();
