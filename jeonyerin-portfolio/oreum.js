const RETURN_KEY = 'portfolio:return-location';
const TRANSITION_MS = 550;
const page = document.querySelector('.oreum-page');
history.scrollRestoration = 'manual';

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

function fitOreumPage() {
  const scale = Math.min(1, window.innerWidth / 1920);
  document.documentElement.style.setProperty('--oreum-scale', String(scale));
  document.documentElement.style.setProperty('--oreum-bar-height', `${90 * scale}px`);
  document.body.style.minHeight = `${10206 * scale}px`;
}

function revealAfterFonts() {
  Promise.resolve(document.fonts?.ready).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('page-entering')));
  });
}

fitOreumPage();
window.addEventListener('resize', fitOreumPage, { passive: true });
revealAfterFonts();

const character = document.querySelector('.character-art[role="button"]');
const characterText = document.querySelector('.character-text');
function toggleCharacterMessage() {
  const isVisible = character?.getAttribute('aria-expanded') === 'true';
  character?.setAttribute('aria-expanded', String(!isVisible));
  characterText?.classList.toggle('is-visible', !isVisible);
  characterText?.setAttribute('aria-hidden', String(isVisible));
}
character?.addEventListener('click', toggleCharacterMessage);
character?.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  toggleCharacterMessage();
});

document.querySelector('.back-link')?.addEventListener('click', (event) => {
  event.preventDefault();
  const link = event.currentTarget;
  const state = readReturnState();
  const matchingVisit = state && state.target === window.location.pathname && state.visitId && history.state?.portfolioReturnVisit === state.visitId;
  document.body.classList.add('page-exiting');
  window.setTimeout(() => {
    if (matchingVisit && window.history.length > 1) window.history.back();
    else window.location.assign(link.href);
  }, TRANSITION_MS);
});

document.querySelector('.back-to-top')?.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
