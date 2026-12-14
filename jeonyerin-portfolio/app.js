const projects = [
  {
    id: 'oreum', title: 'oreum', year: 2026,
    description: '71만 쉬었음 청년의 새로운 시작과 사회 복귀를 돕는 앱 서비스 UX 디자인',
    image: './public/assets/oreum.jpg', category: ['UI/UX'], detailUrl: null,
  },
  {
    id: 'drawing-gangwon', title: 'DRAWING GANGWON', year: 2026,
    description: '강원도 관광 홍보를 위한 디지털 콘텐츠 디자인',
    image: './public/assets/DRAWING GANGWON.jpg', category: ['WEB'], detailUrl: null,
  },
  {
    id: 'cue-smart-kitchen', title: 'CUE', year: 2026,
    description: '조리 과정에 필요한 정보를 각 가전제품과 연결해 제공하는 스마트 키친 GUI 디자인',
    image: './public/assets/CUE SMART KITCHEN.jpg', category: ['UI/UX'], detailUrl: null,
  },
  {
    id: 'get-lucky', title: 'GET LUCKY', year: 2026,
    description: '유다빈밴드의 싱글 앨범 [GET LUCKY!]를 기반으로 일상 속 작은 행복과 행운을 발견하는 브랜드 캠페인 디자인.',
    image: './public/assets/GET LUCKY.jpg', category: ['WEB'], detailUrl: null,
  },
  {
    id: 'the-power-of-real-images', title: 'THE POWER OF REAL IMAGES', year: 2026,
    description: '디지털 환경 속에서 소비되는 얼굴과 이미지, 자신이 보고 싶은 모습만을 바라보는 현대인의 시선을 실사 이미지와 타이포그래피로 표현한 포스터 디자인',
    image: './public/assets/THE POWER OF REAL IMAGES.jpg', category: ['WEB'], detailUrl: null,
  },
  {
    id: 'shape-and-colorful-combination', title: '형태와 컬러풀 배색', year: 2026,
    description: '형태와 컬러풀 배색의 조형 원리를 탐구하고, 점·선·면의 변화와 다채로운 색채를 활용해 형태의 생성과 확장 과정을 표현한 타이포그래피 디자인',
    image: './public/assets/형태와 컬러풀 배색.jpg', category: ['WEB'], detailUrl: null,
  },
  {
    id: 'enneagram-planet', title: 'ENNEAGRAM PLANET', year: 2025,
    description: '애니어그램 성격 유형을 9개의 행성 캐릭터로 재해석한 웹 디자인',
    image: './public/assets/ENNEAGRAM PLANET.jpg', category: ['WEB'], detailUrl: null,
  },
];

// Add the future contact destinations here when they are ready.
const contactLinks = { behance: '', resumePdfPath: '' };

const grid = document.querySelector('#project-grid');
const work = document.querySelector('#work');
const footer = document.querySelector('#contact');
const artboard = document.querySelector('.artboard');
const workFooterGap = 250;
const artboardBottomSpace = 50;

function updateWorkLayout() {
  if (window.innerWidth <= 767) {
    work.style.height = '';
    footer.style.top = '';
    artboard.style.height = '';
    document.body.style.minHeight = '';
    return;
  }

  // Keep the Figma spacing from the final project card to the footer.
  const workHeight = grid.offsetTop + grid.offsetHeight;
  work.style.height = `${workHeight}px`;
  footer.style.top = `${work.offsetTop + workHeight + workFooterGap}px`;

  const designHeight = footer.offsetTop + footer.offsetHeight + artboardBottomSpace;
  artboard.style.height = `${designHeight}px`;
  const scale = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--design-scale')) || 1;
  document.body.style.minHeight = `${designHeight * scale}px`;
}

for (const project of projects) {
  const card = document.createElement('article');
  card.className = 'project';
  card.dataset.projectId = project.id;
  card.dataset.categories = project.category.join(',');
  card.innerHTML = `
    <img class="project-image" src="${project.image}" alt="${project.title} project thumbnail" width="900" height="506" />
    <h3>${project.title}, ${project.year}</h3>
    <p>${project.description}</p>
  `;
  grid.append(card);
}

const filters = [...document.querySelectorAll('[data-filter]')];
filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const selectedCategory = filter.dataset.filter;
    filters.forEach((item) => {
      const selected = item === filter;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    grid.querySelectorAll('.project').forEach((card) => {
      const categories = card.dataset.categories.split(',');
      card.hidden = selectedCategory !== 'ALL' && !categories.includes(selectedCategory);
    });
    updateWorkLayout();
  });
});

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
      visibleTop = isMobile
        ? 64
        : Math.max(90 * scale, (window.innerHeight - target.getBoundingClientRect().height) / 2);
    } else if (target.id === 'about' && !isMobile) {
      const portraitHeight = target.querySelector('.portrait')?.getBoundingClientRect().height ?? 550 * scale;
      visibleTop = Math.max(90 * scale, window.innerHeight / 2 - portraitHeight / 2 + 25 * scale);
    }

    window.scrollTo({ top: Math.max(0, targetTop - visibleTop), behavior: 'smooth' });
  });
});

// These remain visually present as in the design, without invented destinations.
document.querySelector('[data-contact="behance"]')?.setAttribute('data-ready', String(Boolean(contactLinks.behance)));
document.querySelector('[data-contact="resumePdf"]')?.setAttribute('data-ready', String(Boolean(contactLinks.resumePdfPath)));

function updateDesignScale() {
  const scale = Math.min(1, window.innerWidth / 1920);
  document.documentElement.style.setProperty('--design-scale', String(scale));
  updateWorkLayout();
}
updateDesignScale();
window.addEventListener('resize', updateDesignScale, { passive: true });

