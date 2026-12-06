// ══════════════════════════════════════════════════════════
//  app.js — Minority Bloc interactive board
// ══════════════════════════════════════════════════════════
'use strict';

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initIntroFolder();
  initHeaderNavigation();
  initEvidenceAndTvModal();
  renderCards();
  initModal();

  // Prevent scroll wheel from moving the main board viewport
  window.addEventListener('wheel', e => {
    const tvOverlay = document.getElementById('tv-overlay');
    if (tvOverlay && !tvOverlay.classList.contains('hidden')) {
      e.preventDefault();
      return;
    }
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.classList.contains('hidden') && modal.contains(e.target)) {
      return; // allow scroll inside the dossier paper
    }
    const sectionOverlay = document.getElementById('section-overlay');
    if (sectionOverlay && !sectionOverlay.classList.contains('hidden') && sectionOverlay.contains(e.target)) {
      return; // allow scroll inside About Us / Healthcare Philosophy / Contact
    }
    e.preventDefault();
  }, { passive: false });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawStrings, 100);
  });
});

/* ─────────────────────────────────────────────────────────
   HEADER NAVIGATION & RELOCATED VIEWS
───────────────────────────────────────────────────────── */
function initHeaderNavigation() {
  const navBtns = document.querySelectorAll('.header-nav-btn');
  const brandBtn = document.getElementById('header-brand-btn');
  const overlay = document.getElementById('section-overlay');
  const closeBtn = document.getElementById('section-close-btn');
  const footerBtns = document.querySelectorAll('.footer-link-btn');

  const views = {
    about: document.getElementById('view-about'),
    philosophy: document.getElementById('view-philosophy'),
    contact: document.getElementById('view-contact'),
  };

  function switchView(viewName) {
    // Update active header nav button
    navBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'board' || !views[viewName]) {
      overlay.classList.add('hidden');
      Object.values(views).forEach(v => v && v.classList.add('hidden'));
      return;
    }

    // Close member modal if open
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.classList.contains('hidden')) {
      closeModal();
    }

    // Show selected section view
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.classList.toggle('hidden', key !== viewName);
    });
    overlay.classList.remove('hidden');

    const dossier = overlay.querySelector('.section-dossier');
    if (dossier) dossier.scrollTop = 0;
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  footerBtns.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.footerView));
  });

  if (brandBtn) brandBtn.addEventListener('click', () => switchView('board'));
  if (closeBtn) closeBtn.addEventListener('click', () => switchView('board'));

  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) switchView('board');
    });
  }

  document.addEventListener('keydown', e => {
    const tvOverlay = document.getElementById('tv-overlay');
    if (tvOverlay && !tvOverlay.classList.contains('hidden')) {
      if (e.key === 'Escape') closeCassetteTvPlayer();
      return;
    }
    const lightbox = document.getElementById('evidence-lightbox');
    if (lightbox && !lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeEvidenceLightbox();
      return;
    }
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.classList.contains('hidden')) return;
    if (overlay && !overlay.classList.contains('hidden') && e.key === 'Escape') {
      switchView('board');
    }
  });

  window.switchHeaderView = switchView;
}

/* ─────────────────────────────────────────────────────────
   OPENING CASE FOLDER COVER
───────────────────────────────────────────────────────── */
function initIntroFolder() {
  const introScreen = document.getElementById('intro-screen');
  const enterBtn = document.getElementById('enter-folder-btn');
  if (!introScreen || !enterBtn) return;

  let hasOpened = false;

  function openCaseFolder() {
    if (hasOpened) return;
    hasOpened = true;
    introScreen.classList.add('is-opening');

    // Wait for the folder cover swing + fade transition, then reveal board cleanly
    setTimeout(() => {
      introScreen.classList.add('hidden');
      drawStrings();
    }, 850);
  }

  enterBtn.addEventListener('click', openCaseFolder);

  document.addEventListener('keydown', e => {
    if (hasOpened || introScreen.classList.contains('hidden')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCaseFolder();
    }
  });
}

/* ─────────────────────────────────────────────────────────
   RENDER CARDS
───────────────────────────────────────────────────────── */
function renderCards() {
  const container = document.getElementById('cards-container');
  MEMBERS.forEach((member, i) => {
    container.appendChild(buildCard(member, i));
  });
  // Wait for layout paint, then draw strings
  requestAnimationFrame(() => requestAnimationFrame(drawStrings));
}

function buildCard(member, index) {
  const card = document.createElement('div');
  card.className = 'member-card';
  card.dataset.id = member.id;
  card.style.top = member.pos.top;
  card.style.left = member.pos.left;
  card.style.setProperty('--rot', `${member.rot}deg`);
  card.style.setProperty('--delay', `${index * 0.08}s`);
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Open case file: ${member.name}`);

  // ── Thumbtack
  const tack = document.createElement('div');
  tack.className = 'thumbtack';

  // ── Photo wrapper
  const photoWrap = document.createElement('div');
  photoWrap.className = 'card-photo-wrap';

  // Gradient placeholder (always present behind photo)
  const ph = document.createElement('div');
  ph.className = 'card-ph';
  ph.style.background = `linear-gradient(140deg, ${member.bgGrad[0]}, ${member.bgGrad[1]})`;
  ph.innerHTML = `<span>${member.initial}</span><small>PHOTO</small>`;

  // Photo img — fades in over placeholder on load
  const img = document.createElement('img');
  img.className = 'card-photo';
  img.alt = member.name;
  img.loading = 'lazy';
  img.style.opacity = '0';
  img.addEventListener('load', () => {
    requestAnimationFrame(() => {
      img.style.opacity = '1';
      ph.style.display = 'none';
    });
  });
  img.addEventListener('error', () => {
    img.style.display = 'none';
  });
  img.src = member.mainPhoto; // set src after listeners

  photoWrap.appendChild(ph);
  photoWrap.appendChild(img);

  // ── Name label
  const nameEl = document.createElement('div');
  nameEl.className = 'card-name';
  nameEl.textContent = member.name;

  card.appendChild(tack);
  card.appendChild(photoWrap);
  card.appendChild(nameEl);

  // ── Interactions
  card.addEventListener('click', () => openModal(member));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(member); }
  });
  card.addEventListener('mouseenter', () => highlightStrings(member.id));
  card.addEventListener('mouseleave', resetStrings);
  card.addEventListener('focus', () => highlightStrings(member.id));
  card.addEventListener('blur', resetStrings);

  return card;
}

/* ─────────────────────────────────────────────────────────
   RED STRINGS (SVG)
───────────────────────────────────────────────────────── */
function drawStrings() {
  const svg = document.getElementById('string-layer');
  const board = document.getElementById('board');

  // Clear old paths but keep <defs>
  const defs = svg.querySelector('defs');
  while (svg.lastChild && svg.lastChild !== defs) {
    svg.removeChild(svg.lastChild);
  }

  svg.setAttribute('width', board.offsetWidth);
  svg.setAttribute('height', board.offsetHeight);

  CONNECTIONS.forEach(([idA, idB]) => {
    const a = document.querySelector(`.member-card[data-id="${idA}"]`);
    const b = document.querySelector(`.member-card[data-id="${idB}"]`);
    if (!a || !b) return;

    // Centre-top of each card (thumbtack position)
    const x1 = a.offsetLeft + a.offsetWidth / 2;
    const y1 = a.offsetTop + 10;
    const x2 = b.offsetLeft + b.offsetWidth / 2;
    const y2 = b.offsetTop + 10;

    // Quadratic bezier with natural sag
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const sag = Math.max(20, dist * 0.09);
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 + sag;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
    path.setAttribute('stroke', '#bb1515');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('opacity', '0.72');
    path.setAttribute('filter', 'url(#string-shadow)');
    path.dataset.conn = `${idA},${idB}`;

    svg.appendChild(path);
  });
}

function highlightStrings(memberId) {
  document.querySelectorAll('#string-layer path').forEach(path => {
    const connected = path.dataset.conn.split(',').includes(memberId);
    path.classList.toggle('highlighted', connected);
    path.classList.toggle('dimmed', !connected);
  });
}

function resetStrings() {
  document.querySelectorAll('#string-layer path').forEach(path => {
    path.classList.remove('highlighted', 'dimmed');
  });
}

/* ─────────────────────────────────────────────────────────
   MODAL — Multi-Page 3D Flip Dossier
───────────────────────────────────────────────────────── */
let currentMember = null;
let currentPageIndex = 0;
let isFlipping = false;

function initModal() {
  document.getElementById('modal-close').addEventListener('click', closeModal);

  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  document.addEventListener('keydown', e => {
    const tvOverlay = document.getElementById('tv-overlay');
    const lightbox = document.getElementById('evidence-lightbox');
    if ((tvOverlay && !tvOverlay.classList.contains('hidden')) || (lightbox && !lightbox.classList.contains('hidden'))) {
      return;
    }
    const modal = document.getElementById('modal-overlay');
    if (modal.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      flipNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      flipPrev();
    }
  });

  document.getElementById('folder-tab').addEventListener('click', toggleGallery);

  // Navigation buttons
  document.getElementById('btn-prev-page').addEventListener('click', flipPrev);
  document.getElementById('btn-next-page').addEventListener('click', flipNext);

  // Dog-ear corner fold click (flips to next, or loops back from the end)
  const dogear = document.querySelector('.paper-dogear');
  if (dogear) {
    dogear.addEventListener('click', () => {
      if (!currentMember) return;
      const totalPages = getTotalPages();
      if (currentPageIndex < totalPages - 1) {
        flipNext();
      } else {
        flipToPage(0, 'prev');
      }
    });
  }
}

function getTotalPages() {
  if (!currentMember) return 1;
  return 1 + (currentMember.pages ? currentMember.pages.length : 0);
}

function openModal(member) {
  currentMember = member;
  currentPageIndex = 0;
  isFlipping = false;

  const overlay = document.getElementById('modal-overlay');
  const mainImg = document.getElementById('modal-main-photo');
  const ph = document.getElementById('modal-placeholder');
  const grid = document.getElementById('gallery-grid');
  const gallery = document.getElementById('photo-gallery');
  const folderTab = document.getElementById('folder-tab');

  // ── Reset photo state
  mainImg.style.opacity = '0';
  mainImg.style.display = 'block';
  ph.style.display = 'flex';
  ph.style.background = `linear-gradient(140deg, ${member.bgGrad[0]}, ${member.bgGrad[1]})`;
  ph.innerHTML = `<span>${member.initial}</span><small>PHOTO</small>`;

  grid.innerHTML = '';
  gallery.classList.add('hidden');
  folderTab.setAttribute('aria-expanded', 'false');
  document.querySelector('.f-label').textContent = 'More Photos';

  // ── Main photo
  mainImg.onload = () => {
    requestAnimationFrame(() => {
      mainImg.style.opacity = '1';
      ph.style.display = 'none';
    });
  };
  mainImg.onerror = () => {
    mainImg.style.display = 'none';
    ph.style.display = 'flex';
  };
  mainImg.alt = member.name;
  mainImg.src = member.mainPhoto;

  // ── Gallery thumbnails
  if (member.gallery && member.gallery.length > 0) {
    folderTab.style.display = 'flex';
    member.gallery.forEach((src, i) => {
      const thumb = document.createElement('img');
      thumb.className = 'gal-thumb';
      thumb.alt = `${member.name} — photo ${i + 1}`;
      thumb.loading = 'lazy';
      thumb.addEventListener('click', () => swapPhoto(src, member.name, i + 1));
      thumb.addEventListener('error', () => {
        const p = document.createElement('div');
        p.className = 'gal-ph';
        p.textContent = `Photo ${i + 1}`;
        thumb.replaceWith(p);
      });
      thumb.src = src;
      grid.appendChild(thumb);
    });
  } else {
    folderTab.style.display = 'none';
  }

  // ── Build dossier section tabs
  buildDossierTabs();

  // ── Build nav indicator dots
  buildNavDots();

  // ── Render active sheet
  renderCurrentPage();

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function buildDossierTabs() {
  const tabsContainer = document.getElementById('dossier-tabs');
  tabsContainer.innerHTML = '';

  const totalPages = getTotalPages();

  // Tab 0: Top Secret (Cover)
  const coverTab = document.createElement('button');
  coverTab.className = 'dossier-tab-btn active';
  coverTab.setAttribute('role', 'tab');
  coverTab.textContent = '1. Top Secret';
  coverTab.addEventListener('click', () => flipToPage(0));
  tabsContainer.appendChild(coverTab);

  // Detail sheets
  if (currentMember.pages) {
    currentMember.pages.forEach((page, i) => {
      const tab = document.createElement('button');
      tab.className = 'dossier-tab-btn';
      tab.setAttribute('role', 'tab');
      tab.textContent = `${i + 2}. ${page.label || page.title}`;
      tab.addEventListener('click', () => flipToPage(i + 1));
      tabsContainer.appendChild(tab);
    });
  }
}

function buildNavDots() {
  const dotsContainer = document.getElementById('nav-dots');
  dotsContainer.innerHTML = '';

  const totalPages = getTotalPages();
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('div');
    dot.className = `nav-dot ${i === 0 ? 'active' : ''}`;
    dot.title = `Sheet ${i + 1}`;
    dot.addEventListener('click', () => flipToPage(i));
    dotsContainer.appendChild(dot);
  }
}

function renderCurrentPage() {
  if (!currentMember) return;

  const totalPages = getTotalPages();
  const paper = document.getElementById('dossier-paper');
  const stampEl = document.getElementById('modal-stamp');
  const sheetCounterEl = document.getElementById('modal-sheet-counter');
  const caseNumEl = document.getElementById('modal-case-num');
  const titleEl = document.getElementById('modal-title');
  const roleEl = document.getElementById('modal-role');
  const bioEl = document.getElementById('modal-bio');
  const listBlock = document.getElementById('modal-list-block');
  const listEl = document.getElementById('modal-list');
  const skillsBlock = document.getElementById('skills-block');
  const linksBlock = document.getElementById('links-block');
  const pageTextEl = document.getElementById('nav-page-text');

  // Sheet numbers formatting
  const curSheetStr = String(currentPageIndex + 1).padStart(2, '0');
  const totSheetStr = String(totalPages).padStart(2, '0');
  sheetCounterEl.textContent = `SHEET ${curSheetStr} / ${totSheetStr}`;
  pageTextEl.textContent = `SHEET ${currentPageIndex + 1} OF ${totalPages}`;

  if (currentPageIndex === 0) {
    // ── PAGE 0: Top Secret & Evidence Overview
    stampEl.textContent = 'TOP SECRET';
    stampEl.style.color = 'var(--stamp-red)';
    caseNumEl.textContent = currentMember.caseNum;
    titleEl.textContent = currentMember.name;
    roleEl.textContent = currentMember.role;

    // Summary bio
    const summaryText = currentMember.bio || (currentMember.pages && currentMember.pages[0] ? currentMember.pages[0].body : '');
    bioEl.textContent = summaryText;

    // List block hidden on cover
    listBlock.classList.add('hidden');
    listEl.innerHTML = '';

    // Evidence tags (Skills)
    const skillsEl = document.getElementById('modal-skills');
    skillsEl.innerHTML = '';
    currentMember.skills.forEach(skill => {
      const tag = document.createElement('span');
      tag.className = 'skill-tag';
      tag.textContent = skill;
      skillsEl.appendChild(tag);
    });
    skillsBlock.classList.remove('hidden');

    // Contact Links
    const linksEl = document.getElementById('modal-links');
    linksEl.innerHTML = '';
    if (currentMember.links && currentMember.links.length > 0) {
      linksBlock.classList.remove('hidden');
      currentMember.links.forEach(link => {
        const a = document.createElement('a');
        a.className = 'dossier-link';
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const iconSpan = document.createElement('span');
        iconSpan.className = 'social-icon-wrap';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = getSocialIconSvg(link.label, link.url);

        const textSpan = document.createElement('span');
        textSpan.textContent = link.label;

        a.appendChild(iconSpan);
        a.appendChild(textSpan);
        linksEl.appendChild(a);
      });
    } else {
      linksBlock.classList.add('hidden');
    }

    // Hide tab attachments on Top Secret cover
    document.getElementById('modal-evidence-block').classList.add('hidden');
    document.getElementById('modal-cassette-block').classList.add('hidden');

  } else {
    // ── PAGE 1..N: In-depth report sections
    const page = currentMember.pages[currentPageIndex - 1];
    stampEl.textContent = 'CLASSIFIED DOSSIER';
    stampEl.style.color = '#8b2222';
    caseNumEl.textContent = `${currentMember.caseNum} · SECTION ${currentPageIndex + 1}`;
    titleEl.textContent = page.title;
    roleEl.textContent = `${currentMember.name} — ${currentMember.role}`;
    bioEl.textContent = page.body;

    // List items (if section includes bullet evidence)
    if (page.list && page.list.length > 0) {
      listBlock.classList.remove('hidden');
      listEl.innerHTML = '';
      page.list.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listEl.appendChild(li);
      });
    } else {
      listBlock.classList.add('hidden');
      listEl.innerHTML = '';
    }

    // Hide overview blocks on detail pages
    skillsBlock.classList.add('hidden');
    linksBlock.classList.add('hidden');

    // Tab Photo Evidence Attachment
    const evidenceBlock = document.getElementById('modal-evidence-block');
    const evidenceImg = document.getElementById('modal-evidence-img');
    const evidenceLabel = document.getElementById('modal-evidence-label');
    if (page.evidenceImage) {
      evidenceLabel.textContent = `EVIDENCE EXHIBIT // ${page.title.toUpperCase()}`;
      evidenceImg.src = page.evidenceImage;
      evidenceImg.alt = `${currentMember.name} — ${page.title} Evidence`;
      evidenceBlock.classList.remove('hidden');
    } else {
      evidenceBlock.classList.add('hidden');
      evidenceImg.removeAttribute('src');
    }

    // Cassette Video Attachment (Hobbies & Talents)
    const cassetteBlock = document.getElementById('modal-cassette-block');
    const cassetteCaseTag = document.getElementById('cassette-case-tag');
    const cassetteLabelName = document.getElementById('cassette-label-name');
    if (page.cassetteVideo) {
      cassetteCaseTag.textContent = `${currentMember.caseNum} // VHS-C`;
      cassetteLabelName.textContent = `${currentMember.name.toUpperCase()} · TALENT REEL`;
      cassetteBlock.classList.remove('hidden');
    } else {
      cassetteBlock.classList.add('hidden');
    }
  }

  // Update tabs highlight
  const tabBtns = document.querySelectorAll('.dossier-tab-btn');
  tabBtns.forEach((btn, idx) => {
    const isActive = idx === currentPageIndex;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });

  // Update nav dots
  const navDots = document.querySelectorAll('.nav-dot');
  navDots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentPageIndex);
  });

  // Update buttons state
  document.getElementById('btn-prev-page').disabled = (currentPageIndex === 0);
  document.getElementById('btn-next-page').disabled = (currentPageIndex === totalPages - 1);

  // Reset scroll on paper
  paper.scrollTop = 0;
}

function flipNext() {
  const totalPages = getTotalPages();
  if (currentPageIndex < totalPages - 1) {
    flipToPage(currentPageIndex + 1, 'next');
  }
}

function flipPrev() {
  if (currentPageIndex > 0) {
    flipToPage(currentPageIndex - 1, 'prev');
  }
}

function flipToPage(targetIndex, explicitDirection) {
  if (isFlipping || targetIndex === currentPageIndex) return;
  const totalPages = getTotalPages();
  if (targetIndex < 0 || targetIndex >= totalPages) return;

  const direction = explicitDirection || (targetIndex > currentPageIndex ? 'next' : 'prev');
  isFlipping = true;

  const paper = document.getElementById('dossier-paper');

  // Clear previous animations
  paper.classList.remove('flip-next-out', 'flip-next-in', 'flip-prev-out', 'flip-prev-in');

  // Phase 1: Lift sheet and flip edge-on
  const outClass = direction === 'next' ? 'flip-next-out' : 'flip-prev-out';
  const inClass = direction === 'next' ? 'flip-next-in' : 'flip-prev-in';

  paper.classList.add(outClass);

  // Phase 2: At mid-turn (240ms), change content while page is edge-on
  setTimeout(() => {
    currentPageIndex = targetIndex;
    renderCurrentPage();

    paper.classList.remove(outClass);
    paper.classList.add(inClass);

    // Phase 3: Settle down and finish flip
    setTimeout(() => {
      paper.classList.remove(inClass);
      isFlipping = false;
    }, 320);
  }, 240);
}

function swapPhoto(src, name, index) {
  const mainImg = document.getElementById('modal-main-photo');
  const ph = document.getElementById('modal-placeholder');

  mainImg.style.opacity = '0';
  mainImg.onload = () => {
    requestAnimationFrame(() => {
      mainImg.style.opacity = '1';
      ph.style.display = 'none';
    });
  };
  mainImg.onerror = () => {
    mainImg.style.display = 'none';
    ph.style.display = 'flex';
  };
  mainImg.style.display = 'block';
  mainImg.alt = `${name} — photo ${index}`;
  mainImg.src = src;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function getSocialIconSvg(label = '', url = '') {
  const lowerLabel = label.toLowerCase();
  const lowerUrl = url.toLowerCase();

  if (lowerLabel.includes('instagram') || (!lowerLabel.includes('facebook') && lowerUrl.includes('instagram'))) {
    const gradId = `ig-grad-${Math.random().toString(36).slice(2, 7)}`;
    return `<svg class="social-icon-svg" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${gradId}" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f09433"/>
          <stop offset="25%" stop-color="#e6683c"/>
          <stop offset="50%" stop-color="#dc2743"/>
          <stop offset="75%" stop-color="#cc2366"/>
          <stop offset="100%" stop-color="#bc1888"/>
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#${gradId})"/>
      <path d="M12 6.86A5.14 5.14 0 1 0 17.14 12 5.14 5.14 0 0 0 12 6.86Zm0 8.48A3.34 3.34 0 1 1 15.34 12 3.34 3.34 0 0 1 12 15.34Zm6.54-8.68a1.2 1.2 0 1 1-1.2-1.2 1.2 1.2 0 0 1 1.2 1.2Z" fill="#fff"/>
      <path d="M16.75 3H7.25A4.25 4.25 0 0 0 3 7.25v9.5A4.25 4.25 0 0 0 7.25 21h9.5A4.25 4.25 0 0 0 21 16.75v-9.5A4.25 4.25 0 0 0 16.75 3Zm2.45 13.75a2.45 2.45 0 0 1-2.45 2.45h-9.5a2.45 2.45 0 0 1-2.45-2.45v-9.5a2.45 2.45 0 0 1 2.45-2.45h9.5a2.45 2.45 0 0 1 2.45 2.45Z" fill="#fff" opacity="0.92"/>
    </svg>`;
  }

  if (lowerLabel.includes('facebook') || lowerUrl.includes('facebook')) {
    return `<svg class="social-icon-svg" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" fill="#1877F2"/>
      <path d="M15.12 13.25l.47-3.05h-2.93V8.22c0-.83.41-1.64 1.72-1.64h1.33V3.98s-1.21-.21-2.36-.21c-2.41 0-3.98 1.46-3.98 4.1v2.33H6.7v3.05h2.67V21h3.29v-7.75h2.46Z" fill="#fff"/>
    </svg>`;
  }

  return `<svg class="social-icon-svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.59 13.41a1.996 1.996 0 0 0 2.83 0l3.59-3.59a2 2 0 1 0-2.83-2.83l-1.18 1.18M13.41 10.59a1.996 1.996 0 0 0-2.83 0l-3.59 3.59a2 2 0 1 0 2.83 2.83l1.18-1.18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function toggleGallery() {
  const gallery = document.getElementById('photo-gallery');
  const btn = document.getElementById('folder-tab');
  const label = document.querySelector('.f-label');
  const isOpen = !gallery.classList.contains('hidden');

  gallery.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!isOpen));
  label.textContent = isOpen ? 'More Photos' : 'Close Folder';
}

/* ─────────────────────────────────────────────────────────
   EVIDENCE LIGHTBOX & CASSETTE CRT TV PLAYER
───────────────────────────────────────────────────────── */
let tvLoadTimers = [];

function initEvidenceAndTvModal() {
  // Lightbox
  const evTrigger = document.getElementById('evidence-photo-trigger');
  const lbOverlay = document.getElementById('evidence-lightbox');
  const lbClose = document.getElementById('lightbox-close-btn');

  if (evTrigger) {
    evTrigger.addEventListener('click', () => {
      const page = currentMember && currentMember.pages ? currentMember.pages[currentPageIndex - 1] : null;
      if (!page || !page.evidenceImage) return;
      document.getElementById('lightbox-img').src = page.evidenceImage;
      document.getElementById('lightbox-caption').textContent = `${currentMember.name} — ${page.title}`;
      lbOverlay.classList.remove('hidden');
    });
  }
  if (lbClose) lbClose.addEventListener('click', closeEvidenceLightbox);
  if (lbOverlay) {
    lbOverlay.addEventListener('click', e => {
      if (e.target === lbOverlay) closeEvidenceLightbox();
    });
  }

  // Cassette -> CRT TV Player
  const cassetteBtn = document.getElementById('cassette-trigger-btn');
  const tvOverlay = document.getElementById('tv-overlay');
  const tvCloseBtn = document.getElementById('tv-close-btn');
  const vcrPlayBtn = document.getElementById('vcr-play-btn');
  const vcrPauseBtn = document.getElementById('vcr-pause-btn');
  const vcrEjectBtn = document.getElementById('vcr-eject-btn');
  const tvVideo = document.getElementById('tv-video');
  const vfdState = document.getElementById('vcr-vfd-state');
  const vfdTimer = document.getElementById('vcr-vfd-timer');

  if (cassetteBtn) {
    cassetteBtn.addEventListener('click', () => {
      const page = currentMember && currentMember.pages ? currentMember.pages[currentPageIndex - 1] : null;
      if (!page || !page.cassetteVideo) return;
      openCassetteTvPlayer(page.cassetteVideo, currentMember);
    });
  }

  if (tvCloseBtn) tvCloseBtn.addEventListener('click', closeCassetteTvPlayer);
  if (vcrEjectBtn) vcrEjectBtn.addEventListener('click', closeCassetteTvPlayer);
  if (tvOverlay) {
    tvOverlay.addEventListener('click', e => {
      if (e.target === tvOverlay) closeCassetteTvPlayer();
    });
  }

  if (vcrPlayBtn) {
    vcrPlayBtn.addEventListener('click', () => {
      if (tvVideo && tvVideo.src) {
        tvVideo.play().catch(() => {});
        vfdState.textContent = '► PLAY';
      }
    });
  }

  if (vcrPauseBtn) {
    vcrPauseBtn.addEventListener('click', () => {
      if (tvVideo) {
        tvVideo.pause();
        vfdState.textContent = '❚❚ PAUSE';
      }
    });
  }

  if (tvVideo) {
    tvVideo.addEventListener('timeupdate', () => {
      const sec = Math.floor(tvVideo.currentTime || 0);
      const mins = String(Math.floor(sec / 60)).padStart(2, '0');
      const rem = String(sec % 60).padStart(2, '0');
      vfdTimer.textContent = `${mins}:${rem}`;
    });
    tvVideo.addEventListener('play', () => { vfdState.textContent = '► PLAY'; });
    tvVideo.addEventListener('pause', () => {
      if (!tvOverlay.classList.contains('hidden') && tvOverlay.classList.contains('is-playing')) {
        vfdState.textContent = '❚❚ PAUSE';
      }
    });
    tvVideo.addEventListener('error', () => {
      document.getElementById('tv-error-msg').classList.remove('hidden');
      vfdState.textContent = 'ERR';
    });
  }
}

function closeEvidenceLightbox() {
  const lb = document.getElementById('evidence-lightbox');
  if (lb) lb.classList.add('hidden');
}

function openCassetteTvPlayer(videoSrc, member) {
  const tvOverlay = document.getElementById('tv-overlay');
  const tvVideo = document.getElementById('tv-video');
  const errBox = document.getElementById('tv-error-msg');
  const dlLink = document.getElementById('tv-download-link');
  const statusMsg = document.getElementById('crt-status-msg');
  const vfdState = document.getElementById('vcr-vfd-state');
  const vfdTimer = document.getElementById('vcr-vfd-timer');

  // Clear pending timers
  tvLoadTimers.forEach(t => clearTimeout(t));
  tvLoadTimers = [];

  // Set animated cassette labels
  document.getElementById('anim-cassette-tag').textContent = `${member.caseNum} // VHS-C`;
  document.getElementById('anim-cassette-title').textContent = `${member.name.toUpperCase()}`;

  // Reset video & UI states
  errBox.classList.add('hidden');
  dlLink.href = videoSrc;
  tvVideo.pause();
  tvVideo.src = videoSrc;
  tvVideo.load();

  vfdState.textContent = 'LOAD';
  vfdTimer.textContent = '00:00';
  statusMsg.textContent = 'INSERTING CASSETTE...';

  tvOverlay.classList.remove('hidden', 'is-door-open', 'is-inserting', 'is-flash', 'is-playing');

  // Phase 1: Open VCR slot flap & slide cassette in
  tvLoadTimers.push(setTimeout(() => {
    tvOverlay.classList.add('is-door-open', 'is-inserting');
  }, 100));

  // Phase 2: Flap closes, VCR reads tape
  tvLoadTimers.push(setTimeout(() => {
    tvOverlay.classList.remove('is-door-open');
    statusMsg.textContent = 'READING TAPE...';
    vfdState.textContent = 'READ';
  }, 680));

  // Phase 3: CRT Power-on beam flash & playback start
  tvLoadTimers.push(setTimeout(() => {
    tvOverlay.classList.add('is-flash', 'is-playing');
    vfdState.textContent = '► PLAY';
    tvVideo.play().catch(() => {
      // If autoplay with audio is blocked by browser policy, show controls ready to click play
      vfdState.textContent = 'READY';
    });
  }, 960));
}

function closeCassetteTvPlayer() {
  const tvOverlay = document.getElementById('tv-overlay');
  const tvVideo = document.getElementById('tv-video');
  const vfdState = document.getElementById('vcr-vfd-state');
  const statusMsg = document.getElementById('crt-status-msg');
  if (!tvOverlay || tvOverlay.classList.contains('hidden')) return;

  tvLoadTimers.forEach(t => clearTimeout(t));
  tvLoadTimers = [];

  tvVideo.pause();
  vfdState.textContent = 'EJECT';
  statusMsg.textContent = 'EJECTING CASSETTE...';
  tvOverlay.classList.remove('is-playing', 'is-flash');
  tvOverlay.classList.add('is-door-open');

  // Slide cassette back out before hiding
  setTimeout(() => {
    tvOverlay.classList.remove('is-inserting');
  }, 80);

  setTimeout(() => {
    tvOverlay.classList.add('hidden');
    tvOverlay.classList.remove('is-door-open');
    tvVideo.removeAttribute('src');
    tvVideo.load();
  }, 560);
}
