const projects = [
  {
    id: 'oreum', title: 'oreum', year: 2026,
    description: '71만 쉬었음 청년의 새로운 시작과 사회 복귀를 돕는 앱 서비스 UX 디자인',
    image: './public/assets/oreum.jpg', category: ['UI/UX'], detailUrl: './oreum.html',
  },
  {
    id: 'drawing-gangwon', title: 'DRAWING GANGWON', year: 2026,
    description: '강원도 관광 홍보를 위한 디지털 콘텐츠 디자인',
    image: './public/assets/DRAWING GANGWON.jpg', category: ['WEB'], detailUrl: './drawing-gangwon.html',
  },
  {
    id: 'cue-smart-kitchen', title: 'CUE', year: 2026,
    description: '조리 과정에 필요한 정보를 각 가전제품과 연결해 제공하는 스마트 키친 GUI 디자인',
    image: './public/assets/CUE SMART KITCHEN.jpg', category: ['UI/UX'], detailUrl: './cue.html',
  },
  {
    id: 'get-lucky', title: 'GET LUCKY!', year: 2026,
    description: '유다빈밴드의 싱글 앨범 [GET LUCKY!]를 기반으로 일상 속 작은 행복과 행운을 발견하는 브랜드 캠페인 디자인.',
    image: './public/assets/GET LUCKY.jpg', category: ['WEB'], detailUrl: './get-lucky.html',
  },
  {
    id: 'visual-experiment', title: 'VISUAL EXPERIMENT', year: 2026,
    description: '조형 요소와 이미지, 타이포그래피를 활용해 다양한 시각적 표현 가능성을 탐구한 그래픽 디자인 프로젝트입니다.',
    image: './public/assets/VISUAL EXPERIMENT.jpg', category: ['WEB'], detailUrl: './visual-experiment.html',
  },
];

const RETURN_KEY = 'portfolio:return-location';
const WORK_ANCHOR_KEY = 'portfolio:work-anchor';
const TRANSITION_MS = 550;
const grid = document.querySelector('#project-grid');
const work = document.querySelector('#work');
const footer = document.querySelector('#contact');
const artboard = document.querySelector('.artboard');
const filters = [...document.querySelectorAll('[data-filter]')];
const initialNavigation = performance.getEntriesByType('navigation')[0]?.type;
history.scrollRestoration = 'manual';
let navigationPending = false;
let restoredAtBoot = false;
let filterTransitionTimer = null;
let filterAnimationFrame = 0;
let filterTransitionId = 0;

function revealAfterFonts() {
  Promise.resolve(document.fonts?.ready).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('page-entering')));
  });
}

function readReturnState() {
  try {
    const value = JSON.parse(sessionStorage.getItem(RETURN_KEY) || 'null');
    return value && Date.now() - value.createdAt < 30 * 60 * 1000 ? value : null;
  } catch { return null; }
}

function readWorkAnchor() {
  try {
    const anchor = JSON.parse(sessionStorage.getItem(WORK_ANCHOR_KEY) || 'null');
    return Number.isFinite(anchor?.scrollY) ? anchor : null;
  } catch { return null; }
}

function restoreScrollImmediately(scrollY) {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, scrollY);
  root.style.scrollBehavior = previousBehavior;
}

function updateWorkLayout() {
  if (window.innerWidth <= 767) {
    work.style.height = '';
    footer.style.top = '';
    artboard.style.height = '';
    document.body.style.minHeight = '';
    return;
  }
  const workHeight = grid.offsetTop + grid.offsetHeight;
  work.style.height = `${workHeight}px`;
  footer.style.top = `${work.offsetTop + workHeight + 250}px`;
  const designHeight = footer.offsetTop + footer.offsetHeight + 50;
  artboard.style.height = `${designHeight}px`;
  const scale = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--design-scale')) || 1;
  document.body.style.minHeight = `${designHeight * scale}px`;
}

function applyFilter(category, updateLayout = true) {
  const selected = filters.find((filter) => filter.dataset.filter === category) || filters[0];
  const activeFilter = filters.find((filter) => filter.classList.contains('active'));
  if (updateLayout && selected === activeFilter) return;
  filters.forEach((filter) => {
    const active = filter === selected;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  const updateVisibleCards = () => {
    grid.querySelectorAll('.project').forEach((card) => {
      const categories = card.dataset.categories.split(',');
      card.hidden = selected.dataset.filter !== 'ALL' && !categories.includes(selected.dataset.filter);
    });
  };
  if (!updateLayout) {
    updateVisibleCards();
    return;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    updateVisibleCards();
    updateWorkLayout();
    return;
  }

  const transitionId = ++filterTransitionId;
  window.clearTimeout(filterTransitionTimer);
  window.cancelAnimationFrame(filterAnimationFrame);
  grid.classList.remove('filter-transition-in');
  grid.classList.add('filter-transition-out');
  filterTransitionTimer = window.setTimeout(() => {
    if (transitionId !== filterTransitionId) return;
    updateVisibleCards();
    updateWorkLayout();
    grid.classList.remove('filter-transition-out');
    grid.classList.add('filter-transition-in');
    void grid.offsetWidth;
    filterAnimationFrame = window.requestAnimationFrame(() => {
      if (transitionId === filterTransitionId) grid.classList.remove('filter-transition-in');
    });
  }, 250);
}

function beginFadeOut(destination) {
  if (navigationPending) return;
  navigationPending = true;
  document.body.classList.add('page-exiting');
  window.setTimeout(() => window.location.assign(destination), TRANSITION_MS);
}

for (const project of projects) {
  const card = document.createElement('article');
  card.className = 'project';
  card.dataset.projectId = project.id;
  card.dataset.categories = project.category.join(',');
  const image = `<img class="project-image" src="${project.image}" alt="${project.title} project thumbnail" width="900" height="506" />`;
  const imageContent = project.comingSoon
    ? `<div class="project-image-wrap coming-soon-image">${image}<span aria-hidden="true">Coming soon</span></div>`
    : `<div class="project-image-wrap">${image}</div>`;
  const cardContent = `${imageContent}<h3>${project.title}, ${project.year}</h3><p>${project.description}</p>`;
  card.innerHTML = project.detailUrl
    ? `<a class="project-anchor" href="${project.detailUrl}" aria-label="${project.title} 프로젝트 쇼잉 페이지 열기">${cardContent}</a>`
    : cardContent;
  grid.append(card);
}

filters.forEach((filter) => filter.addEventListener('click', () => applyFilter(filter.dataset.filter)));
applyFilter('ALL', false);

// A reloaded history entry is kept invisible by the early head bootstrap until its
// content has been laid out and its saved position can be restored synchronously.
const bootReturnState = window.__portfolioRestoreState;
if (bootReturnState && initialNavigation === 'back_forward') {
  applyFilter(bootReturnState.category || 'ALL', false);
  updateDesignScale();
  restoreScrollImmediately(bootReturnState.scrollY);
  sessionStorage.removeItem(RETURN_KEY);
  document.documentElement.classList.remove('restore-main-position');
  document.body.classList.remove('page-exiting');
  document.body.classList.add('page-entering');
  restoredAtBoot = true;
  revealAfterFonts();
}

// Restore BFCache entries before showing them again. The position is set in the
// pageshow task, before a frame can paint the page at the top.
window.addEventListener('pageshow', (event) => {
  const state = readReturnState();
  if (event.persisted) {
    // BFCache keeps the old JS context alive. Clear the outbound navigation
    // guard as well as its visual state before restoring the page for clicks.
    navigationPending = false;
    if (state && state.sourcePath === window.location.pathname) {
      applyFilter(state.category || 'ALL', false);
      updateDesignScale();
      restoreScrollImmediately(state.scrollY);
      sessionStorage.removeItem(RETURN_KEY);
    }
    document.body.classList.remove('page-exiting');
    document.body.classList.add('page-entering');
    revealAfterFonts();
    return;
  }
  if (restoredAtBoot) return;
  if (!state || initialNavigation !== 'back_forward') {
    if (state && initialNavigation !== 'back_forward') sessionStorage.removeItem(RETURN_KEY);
    document.body.classList.add('page-entering');
    revealAfterFonts();
    return;
  }
});

for (const anchor of document.querySelectorAll('.project-anchor')) {
  anchor.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (navigationPending) return;
    sessionStorage.setItem(RETURN_KEY, JSON.stringify({
      scrollY: readWorkAnchor()?.scrollY ?? window.scrollY,
      category: filters.find((filter) => filter.classList.contains('active'))?.dataset.filter || 'ALL',
      target: new URL(anchor.href).pathname,
      sourcePath: window.location.pathname,
      visitId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      createdAt: Date.now(),
    }));
    beginFadeOut(anchor.href);
  });
}

document.querySelectorAll('[data-scroll]').forEach((control) => {
  control.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById(control.dataset.scroll);
    if (!target) return;
    const scale = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--design-scale')) || 1;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const isMobile = window.innerWidth <= 767;
    let visibleTop = isMobile ? 64 : 90 * scale;
    if (target.id === 'intro') {
      visibleTop = isMobile ? 64 : Math.max(90 * scale, (window.innerHeight - target.getBoundingClientRect().height) / 2);
    } else if (target.id === 'about' && !isMobile) {
      const portraitHeight = target.querySelector('.portrait')?.getBoundingClientRect().height ?? 550 * scale;
      visibleTop = Math.max(90 * scale, window.innerHeight / 2 - portraitHeight / 2 + 25 * scale);
    }
    const destination = Math.max(0, targetTop - visibleTop);
    if (target.id === 'work') {
      sessionStorage.setItem(WORK_ANCHOR_KEY, JSON.stringify({ scrollY: destination }));
    }
    window.scrollTo({ top: destination, behavior: 'smooth' });
  });
});

const copyFeedback = document.querySelector('.contact-copy-feedback');
let copyFeedbackTimer = 0;

function fallbackCopy(value) {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  return copied;
}

document.querySelectorAll('.copy-contact').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy || '';
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      } else {
        copied = fallbackCopy(value);
      }
    } catch {
      try { copied = fallbackCopy(value); } catch { copied = false; }
    }

    if (!copyFeedback) return;
    window.clearTimeout(copyFeedbackTimer);
    copyFeedback.dataset.state = copied ? 'success' : 'error';
    copyFeedback.textContent = copied ? '복사되었습니다.' : '복사하지 못했습니다.';
    copyFeedback.classList.add('is-visible');
    copyFeedbackTimer = window.setTimeout(() => copyFeedback.classList.remove('is-visible'), 2200);
  });
});

function updateDesignScale() {
  const scale = Math.min(1, window.innerWidth / 1920);
  document.documentElement.style.setProperty('--design-scale', String(scale));
  updateWorkLayout();
}
updateDesignScale();
window.addEventListener('resize', updateDesignScale, { passive: true });
