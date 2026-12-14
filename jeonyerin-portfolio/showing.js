const RETURN_KEY = 'portfolio:return-location';
const TRANSITION_MS = 550;
const page = document.querySelector('.showing-page');

function readReturnState() {
  try {
    const state = JSON.parse(sessionStorage.getItem(RETURN_KEY) || 'null');
    return state && Date.now() - state.createdAt < 30 * 60 * 1000 ? state : null;
  } catch { return null; }
}

const visitState = readReturnState();
if (visitState?.target === window.location.pathname && visitState.visitId) {
  history.replaceState({ ...(history.state || {}), portfolioReturnVisit: visitState.visitId }, '');
}

function fitShowingPage() {
  const scale = Math.min(1, window.innerWidth / 1920);
  document.documentElement.style.setProperty('--showing-scale', String(scale));
  document.body.style.minHeight = `${Number(document.body.dataset.pageHeight) * scale}px`;
}

function reveal() {
  Promise.resolve(document.fonts?.ready).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('page-entering')));
  });
}

fitShowingPage();
reveal();
window.addEventListener('resize', fitShowingPage, { passive: true });

document.querySelector('.showing-back')?.addEventListener('click', (event) => {
  event.preventDefault();
  const link = event.currentTarget;
  const state = readReturnState();
  const matchingVisit = state && state.target === window.location.pathname && state.visitId && window.history.state?.portfolioReturnVisit === state.visitId;
  document.body.classList.add('page-exiting');
  window.setTimeout(() => {
    if (matchingVisit && window.history.length > 1) window.history.back();
    else window.location.assign(link.href);
  }, TRANSITION_MS);
});

document.querySelectorAll('.showing-top, .back-to-top').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}));
