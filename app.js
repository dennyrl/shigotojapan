/* ==========================================================================
   Shigoto Japan — Client-side Interactivity
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    view: 'handbook',
    activeIndustry: 'all',
    searchQuery: '',
    activeEmail: 'confirm',
    lokerQuery: '',
    lokerModel: 'all',
    lokerJlpt: 'all'
  };

  // DOM References
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const viewHandbook = document.getElementById('view-handbook');
  const viewLoker = document.getElementById('view-loker');

  const industryTabsEl = document.getElementById('industry-tabs');
  const kamusGridEl = document.getElementById('kamus-grid');
  const kamusSearchEl = document.getElementById('kamus-search');
  const kamusCountEl = document.getElementById('kamus-count');

  const emailSubjectEl = document.getElementById('email-subject');
  const emailBodyEl = document.getElementById('email-body');
  const emailNoteEl = document.getElementById('email-note');
  const btnCopyEmail = document.getElementById('btn-copy-email');

  const faqListEl = document.getElementById('faq-list');

  const jobsGridEl = document.getElementById('jobs-grid');
  const lokerCountEl = document.getElementById('loker-count');
  const lokerSearchEl = document.getElementById('loker-search');
  const lokerModelEl = document.getElementById('loker-filter-model');
  const lokerJlptEl = document.getElementById('loker-filter-jlpt');

  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalDialog = document.getElementById('modal-dialog');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  // View Switching (Handbook <-> Loker Jepang)
  function switchView(nextView, scrollToTop = true) {
    state.view = nextView;
    closeMobileDrawer();

    if (nextView === 'loker') {
      viewHandbook.classList.remove('active');
      viewLoker.classList.add('active');
      document.title = 'Loker Jepang — Shigoto Japan';
    } else {
      viewLoker.classList.remove('active');
      viewHandbook.classList.add('active');
      document.title = 'Shigoto Japan : Partner Kerjamu di Perusahaan Jepang';
    }

    document.querySelectorAll('.nav-link[data-nav-view]').forEach((el) => {
      el.classList.toggle('active', el.dataset.navView === nextView);
    });

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function scrollToSection(sectionId) {
    closeMobileDrawer();
    if (state.view !== 'handbook') {
      switchView('handbook', false);
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Render Industry Tabs
  function renderIndustryTabs() {
    industryTabsEl.innerHTML = INDUSTRIES.map((ind) => {
      const isActive = ind.id === state.activeIndustry;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="ind-tab ${isActive ? 'active' : ''}"
          data-industry="${ind.id}"
          id="ind-tab-${ind.id}"
        >
          <span>${escapeHtml(ind.name)}</span>
          <span class="jp">${escapeHtml(ind.jp)}</span>
        </button>
      `;
    }).join('');
  }

  // Render Dictionary Terms
  function renderDictionary() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = DICTIONARY_TERMS.filter((item) => {
      const matchIndustry = state.activeIndustry === 'all' || item.industry === state.activeIndustry;
      if (!matchIndustry) return false;
      if (!q) return true;
      return (
        item.kanji.toLowerCase().includes(q) ||
        item.kana.toLowerCase().includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.industryLabel.toLowerCase().includes(q)
      );
    });

    kamusCountEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      kamusGridEl.innerHTML = `
        <div class="kamus-empty">
          <p style="font-weight: 700; color: var(--text-primary); margin-bottom: 0.4rem;">
            Kosakata belum ditemukan di preview ini.
          </p>
          <p style="font-size: 0.9rem; margin-bottom: 1rem;">
            Coba kata kunci lain atau ajukan request kosakata agar ditambahkan ke update berkala.
          </p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-empty-request" data-open-modal="request">
            Request Kosakata Ini
          </button>
        </div>
      `;
      return;
    }

    kamusGridEl.innerHTML = filtered
      .map(
        (term) => `
        <button type="button" class="term-card" data-term-id="${term.id}" id="term-${term.id}">
          <div class="term-card-top">
            <span class="term-cat">${escapeHtml(term.industryLabel)}</span>
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">Detail →</span>
          </div>
          <div class="term-kanji">${escapeHtml(term.kanji)}</div>
          <div class="term-reading jp">${escapeHtml(term.kana)} · ${escapeHtml(term.romaji)}</div>
          <div class="term-meaning">${escapeHtml(term.meaning)}</div>
          <div class="term-desc">${escapeHtml(term.summary)}</div>
        </button>
      `
      )
      .join('');
  }

  // Render Email Template
  function renderEmailTemplate() {
    const tpl = EMAIL_TEMPLATES[state.activeEmail];
    if (!tpl) return;
    emailSubjectEl.textContent = tpl.subject;
    emailBodyEl.textContent = tpl.body;
    emailNoteEl.textContent = tpl.note;
    document.querySelectorAll('.email-tab').forEach((btn) => {
      const isActive = btn.dataset.emailId === state.activeEmail;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  // Render FAQ Accordion
  function renderFaq() {
    faqListEl.innerHTML = FAQ_ITEMS.map(
      (item, index) => `
        <div class="faq-item ${index === 0 ? 'open' : ''}" id="faq-item-${index}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${index === 0 ? 'true' : 'false'}"
            aria-controls="faq-panel-${index}"
            data-faq-index="${index}"
          >
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </button>
          <div class="faq-answer" id="faq-panel-${index}" role="region">
            <div class="faq-answer-inner">
              <p>${escapeHtml(item.a)}</p>
            </div>
          </div>
        </div>
      `
    ).join('');
  }

  // Render Loker Jepang
  function renderJobs() {
    const q = state.lokerQuery.trim().toLowerCase();
    const filtered = JOB_LISTINGS.filter((job) => {
      const matchModel = state.lokerModel === 'all' || job.model === state.lokerModel;
      const matchJlpt = state.lokerJlpt === 'all' || job.jlpt === state.lokerJlpt;
      const matchQ =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchModel && matchJlpt && matchQ;
    });

    lokerCountEl.textContent = `Menampilkan ${filtered.length} dari ${JOB_LISTINGS.length} lowongan pilihan`;

    if (filtered.length === 0) {
      jobsGridEl.innerHTML = `
        <div class="kamus-empty" style="grid-column: 1 / -1;">
          Tidak ada lowongan yang cocok dengan filter tersebut. Coba ubah kata kunci atau level JLPT.
        </div>
      `;
      return;
    }

    jobsGridEl.innerHTML = filtered
      .map(
        (job) => `
        <button type="button" class="job-card" data-job-id="${job.id}" id="job-${job.id}">
          <div class="job-card-head">
            <div>
              <div class="job-company">${escapeHtml(job.company)}</div>
              <h3 class="job-title">${escapeHtml(job.title)}</h3>
            </div>
            <span class="job-jlpt">JLPT ${escapeHtml(job.jlpt)}</span>
          </div>
          <div class="job-tags">
            <span class="job-tag">${escapeHtml(job.type)}</span>
            <span class="job-tag">${escapeHtml(job.model)}</span>
            <span class="job-tag">${escapeHtml(job.location)}</span>
            <span class="job-tag" style="color: var(--accent); border-color: var(--accent-border); background: var(--accent-soft);">${escapeHtml(job.badge)}</span>
          </div>
          <div class="job-card-foot">
            <span class="job-salary">${escapeHtml(job.salary)}</span>
            <span class="job-date">${escapeHtml(job.posted)}</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  // Modal Controls
  function openModal(html, large = false) {
    modalContent.innerHTML = html;
    modalDialog.classList.toggle('modal-dialog--lg', large);
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openTermModal(termId) {
    const term = DICTIONARY_TERMS.find((t) => t.id === termId);
    if (!term) return;
    openModal(`
      <div class="eyebrow" style="margin-bottom: 0.4rem;">
        ${escapeHtml(term.industryLabel)}
        <span class="eyebrow-jp">専門用語</span>
      </div>
      <h3 class="modal-title jp" id="modal-title" style="font-size: 2rem;">${escapeHtml(term.kanji)}</h3>
      <p class="modal-subtitle jp" style="margin-bottom: 0.8rem;">
        ${escapeHtml(term.kana)} &nbsp;·&nbsp; <strong>${escapeHtml(term.romaji)}</strong>
      </p>
      <p style="font-size: 1.08rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">
        ${escapeHtml(term.meaning)}
      </p>
      <p style="font-size: 0.94rem; color: var(--text-secondary); line-height: 1.65;">
        ${escapeHtml(term.summary)}
      </p>
      <div class="modal-section">
        <h4>Konteks Pemakaian</h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.65;">
          ${escapeHtml(term.context)}
        </p>
      </div>
      <div class="modal-section">
        <h4>Contoh Kalimat di Tempat Kerja</h4>
        <div class="modal-example-box">
          <div class="modal-example-jp">${escapeHtml(term.exampleJp)}</div>
          <div class="modal-example-ro">${escapeHtml(term.exampleRo)}</div>
          <div class="modal-example-id">${escapeHtml(term.exampleId)}</div>
        </div>
      </div>
      <div style="margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem;">
        <button type="button" class="btn btn-dark btn-sm" id="modal-copy-term" data-copy-text="${escapeHtml(term.kanji)} (${escapeHtml(term.kana)}) - ${escapeHtml(term.meaning)}">
          Salin Kosakata
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-open-checkout="premium">
          Buka Database Penuh
        </button>
      </div>
    `);
  }

  function openJobModal(jobId) {
    const job = JOB_LISTINGS.find((j) => j.id === jobId);
    if (!job) return;
    openModal(
      `
      <div class="eyebrow" style="margin-bottom: 0.35rem;">
        ${escapeHtml(job.company)}
        <span class="badge-mini">${escapeHtml(job.badge)}</span>
      </div>
      <h3 class="modal-title" id="modal-title">${escapeHtml(job.title)}</h3>
      <div class="job-detail-meta">
        <div><span>Jenis Pekerjaan</span><strong>${escapeHtml(job.type)}</strong></div>
        <div><span>Model Kerja</span><strong>${escapeHtml(job.model)}</strong></div>
        <div><span>Lokasi</span><strong>${escapeHtml(job.location)}</strong></div>
        <div><span>Kisaran Gaji</span><strong>${escapeHtml(job.salary)}</strong></div>
        <div><span>Level Bahasa</span><strong>JLPT ${escapeHtml(job.jlpt)}</strong></div>
        <div><span>Didaftarkan</span><strong>${escapeHtml(job.posted)}</strong></div>
      </div>
      <div class="modal-section">
        <h4>Responsibilities</h4>
        <ul class="modal-list">
          ${job.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-section">
        <h4>Requirements</h4>
        <ul class="modal-list">
          ${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-section">
        <h4>Benefits</h4>
        <ul class="modal-list">
          ${job.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>
      <div style="margin-top: 1.5rem; display: flex; flex-direction: column; gap: 0.65rem;">
        <button type="button" class="btn btn-primary btn-block" id="btn-apply-job-demo">
          Lamar Pekerjaan (Demo)
        </button>
        <p style="font-size: 0.8rem; color: var(--text-muted); text-align: center;">
          *Beritahu perekrut kalau kamu dapat loker ini dari Shigoto Japan.
        </p>
      </div>
    `,
      true
    );
  }

  function openCheckoutModal(plan) {
    const isStudent = plan === 'student';
    openModal(`
      <div class="eyebrow">${isStudent ? 'Akses Pelajar*' : 'Lifetime Akses Premium'}</div>
      <h3 class="modal-title" id="modal-title">
        ${isStudent ? 'Rp 55.000 — Khusus Pelajar Aktif' : 'Rp 125.000 — Sekali Bayar Selamanya'}
      </h3>
      <p class="modal-subtitle">
        ${
          isStudent
            ? 'Masukkan data singkat untuk menyiapkan verifikasi kartu pelajar aktif (SMA/K, Universitas, Vokasi, atau LPK) ke admin.'
            : 'Dapatkan akses penuh ke database kosakata 8 bidang industri, strategi interview, Email Bisnis 101, dan update selamanya.'
        }
      </p>
      <form id="checkout-demo-form">
        <div class="form-group">
          <label class="form-label" for="co-name">Nama Lengkap</label>
          <input class="form-input" id="co-name" type="text" required placeholder="Contoh: Raka Pratama" />
        </div>
        <div class="form-group">
          <label class="form-label" for="co-email">Email Aktif</label>
          <input class="form-input" id="co-email" type="email" required placeholder="nama@email.com" />
        </div>
        ${
          isStudent
            ? `
          <div class="form-group">
            <label class="form-label" for="co-inst">Asal Sekolah / Universitas / LPK</label>
            <input class="form-input" id="co-inst" type="text" required placeholder="Contoh: Universitas Brawijaya" />
          </div>`
            : `
          <div class="form-group">
            <label class="form-label" for="co-field">Bidang Industri Saat Ini / Tujuan</label>
            <input class="form-input" id="co-field" type="text" placeholder="Contoh: Manufacturing, IT, Healthcare" />
          </div>`
        }
        <button type="submit" class="btn btn-primary btn-block" style="margin-top: 0.5rem;">
          ${isStudent ? 'Simulasikan Verifikasi Pelajar' : 'Simulasikan Pemesanan'}
        </button>
        <p style="font-size: 0.78rem; color: var(--text-muted); text-align: center; margin-top: 0.75rem;">
          Ini adalah prototipe antarmuka shigotojapan.com. Tidak ada pembayaran nyata yang diproses.
        </p>
      </form>
    `);
  }

  function openSimpleModal(type) {
    if (type === 'sample') {
      openModal(`
        <div class="eyebrow">Sample Gratis</div>
        <h3 class="modal-title" id="modal-title">Coba Sample Handbook Shigoto Japan</h3>
        <p class="modal-subtitle">
          Versi sample memuat 50 kosakata terminologi manufacturing serta checklist persiapan mencari kerja di perusahaan Jepang.
        </p>
        <ul class="modal-list" style="margin-bottom: 1.4rem;">
          <li>Terminologi dasar produksi, PPIC, Purchasing, dan Quality Control.</li>
          <li>Panduan singkat cara baca (kana &amp; romaji) untuk pemula maupun non-Japanese speaker.</li>
          <li>Checklist dokumen &amp; persiapan awal sebelum interview.</li>
        </ul>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
          <button type="button" class="btn btn-dark" id="btn-sample-jump-kamus">Jelajahi Preview Kamus</button>
          <button type="button" class="btn btn-primary" data-open-checkout="premium">Upgrade ke Premium</button>
        </div>
      `);
      return;
    }

    if (type === 'request') {
      openModal(`
        <div class="eyebrow">Update Berkala</div>
        <h3 class="modal-title" id="modal-title">Request Materi atau Kosakata</h3>
        <p class="modal-subtitle">
          Punya istilah khusus dari divisimu yang belum ada di handbook? Tuliskan usulanmu agar masuk daftar pembaruan kami.
        </p>
        <form id="request-demo-form">
          <div class="form-group">
            <label class="form-label" for="req-ind">Bidang Industri</label>
            <input class="form-input" id="req-ind" type="text" required placeholder="Contoh: Logistik / Otomotif / IT" />
          </div>
          <div class="form-group">
            <label class="form-label" for="req-topic">Daftar Kosakata atau Topik</label>
            <textarea class="form-textarea" id="req-topic" required placeholder="Contoh: Istilah audit kualitas ISO, pengiriman ekspor-impor, atau rapat harian IT..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Kirim Usulan Materi</button>
        </form>
      `);
      return;
    }

    if (type === 'contributor' || type === 'contact') {
      const isContrib = type === 'contributor';
      openModal(`
        <div class="eyebrow">${isContrib ? 'Kolaborasi' : 'Dukungan Admin'}</div>
        <h3 class="modal-title" id="modal-title">
          ${isContrib ? 'Menjadi Kontributor Shigoto Japan' : 'Hubungi Admin Shigoto Japan'}
        </h3>
        <p class="modal-subtitle">
          ${
            isContrib
              ? 'Bagikan pengalamanmu bekerja di perusahaan Jepang untuk memperkaya referensi bagi talenta Indonesia lainnya.'
              : 'Punya pertanyaan seputar akses ebook, verifikasi pelajar, atau rekomendasi loker Jepang?'
          }
        </p>
        <form id="contact-demo-form">
          <div class="form-group">
            <label class="form-label" for="ct-name">Nama</label>
            <input class="form-input" id="ct-name" type="text" required placeholder="Nama lengkapmu" />
          </div>
          <div class="form-group">
            <label class="form-label" for="ct-msg">Pesan</label>
            <textarea class="form-textarea" id="ct-msg" required placeholder="${
              isContrib
                ? 'Ceritakan bidang industri, pengalaman, dan topik yang ingin kamu kontribusikan...'
                : 'Tuliskan pertanyaanmu di sini...'
            }"></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Kirim Pesan</button>
        </form>
      `);
    }
  }

  // Copy to Clipboard Helper
  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(okMsg);
    }
  }

  // Event Listeners
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    const navViewBtn = e.target.closest('[data-nav-view]');
    if (navViewBtn) {
      e.preventDefault();
      switchView(navViewBtn.dataset.navView);
      return;
    }

    const scrollBtn = e.target.closest('[data-scroll-target]');
    if (scrollBtn) {
      e.preventDefault();
      scrollToSection(scrollBtn.dataset.scrollTarget);
      return;
    }

    const indBtn = e.target.closest('[data-industry]');
    if (indBtn) {
      state.activeIndustry = indBtn.dataset.industry;
      renderIndustryTabs();
      renderDictionary();
      return;
    }

    const termCard = e.target.closest('[data-term-id]');
    if (termCard) {
      openTermModal(termCard.dataset.termId);
      return;
    }

    const emailTab = e.target.closest('[data-email-id]');
    if (emailTab) {
      state.activeEmail = emailTab.dataset.emailId;
      renderEmailTemplate();
      return;
    }

    const faqTrigger = e.target.closest('[data-faq-index]');
    if (faqTrigger) {
      const idx = faqTrigger.dataset.faqIndex;
      const item = document.getElementById(`faq-item-${idx}`);
      const isOpen = item.classList.toggle('open');
      faqTrigger.setAttribute('aria-expanded', String(isOpen));
      return;
    }

    const jobCard = e.target.closest('[data-job-id]');
    if (jobCard) {
      openJobModal(jobCard.dataset.jobId);
      return;
    }

    const checkoutBtn = e.target.closest('[data-open-checkout]');
    if (checkoutBtn) {
      closeMobileDrawer();
      openCheckoutModal(checkoutBtn.dataset.openCheckout);
      return;
    }

    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      closeMobileDrawer();
      openSimpleModal(modalBtn.dataset.openModal);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-text]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copyText, 'Kosakata berhasil disalin!');
      return;
    }

    if (e.target.id === 'btn-sample-jump-kamus') {
      closeModal();
      scrollToSection('kamus-section');
      return;
    }

    if (e.target.id === 'btn-apply-job-demo') {
      closeModal();
      showToast('Ini adalah demo — tautan lamaran siap dihubungkan ke ATS/email.');
      return;
    }
  });

  // Search & Filters
  kamusSearchEl.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderDictionary();
  });

  btnCopyEmail.addEventListener('click', () => {
    const tpl = EMAIL_TEMPLATES[state.activeEmail];
    if (!tpl) return;
    copyText(`件名: ${tpl.subject}\n\n${tpl.body}`, 'Template email berhasil disalin!');
  });

  lokerSearchEl.addEventListener('input', (e) => {
    state.lokerQuery = e.target.value;
    renderJobs();
  });

  lokerModelEl.addEventListener('change', (e) => {
    state.lokerModel = e.target.value;
    renderJobs();
  });

  lokerJlptEl.addEventListener('change', (e) => {
    state.lokerJlpt = e.target.value;
    renderJobs();
  });

  // Modal Close & Forms
  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });

  document.addEventListener('submit', (e) => {
    if (
      e.target.id === 'checkout-demo-form' ||
      e.target.id === 'request-demo-form' ||
      e.target.id === 'contact-demo-form'
    ) {
      e.preventDefault();
      closeModal();
      const msgMap = {
        'checkout-demo-form': 'Simulasi pemesanan diterima. Siap dihubungkan ke gateway pembayaran/WhatsApp.',
        'request-demo-form': 'Terima kasih! Usulan kosakata/materi berhasil dicatat (demo).',
        'contact-demo-form': 'Pesan berhasil dikirim (demo).'
      };
      showToast(msgMap[e.target.id]);
    }
  });

  // Initial Render
  renderIndustryTabs();
  renderDictionary();
  renderEmailTemplate();
  renderFaq();
  renderJobs();
})();
