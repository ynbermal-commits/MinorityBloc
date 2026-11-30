// ══════════════════════════════════════════════════════════
//  app.js — Minority Bloc interactive board
// ══════════════════════════════════════════════════════════
'use strict';

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  initModal();

  // Prevent scroll wheel from moving the main board viewport
  window.addEventListener('wheel', e => {
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.classList.contains('hidden') && modal.contains(e.target)) {
      return; // allow scroll inside the dossier paper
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

  // Tab 0: Home / Profile
  const coverTab = document.createElement('button');
  coverTab.className = 'dossier-tab-btn active';
  coverTab.setAttribute('role', 'tab');
  coverTab.textContent = '1. Home';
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
    // ── PAGE 0: Profile & Evidence Overview
    stampEl.textContent = 'PERSON OF INTEREST';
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
        a.textContent = link.label;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        linksEl.appendChild(a);
      });
    } else {
      linksBlock.classList.add('hidden');
    }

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

function toggleGallery() {
  const gallery = document.getElementById('photo-gallery');
  const btn = document.getElementById('folder-tab');
  const label = document.querySelector('.f-label');
  const isOpen = !gallery.classList.contains('hidden');

  gallery.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!isOpen));
  label.textContent = isOpen ? 'More Photos' : 'Close Folder';
}
