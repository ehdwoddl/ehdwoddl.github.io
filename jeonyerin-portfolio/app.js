const projects = [
  {
    id: 'oreum', title: 'oreum', year: 2026,
    description: '70만 쉬었음 청년의 새로운 시작과 사회 복귀를 돕는 앱 서비스 UX 디자인',
    image: './public/assets/oreum.jpg', category: ['UI/UX'], detailUrl: null,
  },
  {
    id: 'drawing-gangwon', title: 'DRAWING GANGWON', year: 2026,
    description: '강원도 관광 홍보를 위한 디지털 콘텐츠 디자인',
    image: './public/assets/DRAWING GANGWON.jpg', category: ['Graphic'], detailUrl: null,
  },
  {
    id: 'cue-smart-kitchen', title: 'CUE SMART KITCHEN', year: 2026,
    description: '조리 과정에 필요한 정보를 각 가전제품과 연결해 제공하는 스마트 키친 GUI 디자인',
    image: './public/assets/CUE SMART KITCHEN.jpg', category: ['UI/UX'], detailUrl: null,
  },
  {
    id: 'get-lucky', title: 'GET LUCKY', year: 2026,
    description: '유다빈밴드의 싱글 앨범 [GET LUCKY!]를 기반으로 일상 속 작은 행복과 행운을 발견하는 브랜드 캠페인 디자인.',
    image: './public/assets/GET LUCKY.jpg', category: ['Graphic'], detailUrl: null,
  },
  {
    id: 'the-power-of-real-images', title: 'THE POWER OF REAL IMAGES', year: 2026,
    description: '디지털 환경 속에서 소비되는 얼굴과 이미지, 자신이 보고 싶은 모습만을 바라보는 현대인의 시선을 실사 이미지와 타이포그래피로 표현한 포스터 디자인',
    image: './public/assets/THE POWER OF REAL IMAGES.jpg', category: ['Graphic'], detailUrl: null,
  },
  {
    id: 'shape-and-colorful-combination', title: '형태와 컬러풀 배색', year: 2026,
    description: '형태와 컬러풀 배색의 조형 원리를 탐구하고, 점·선·면의 변화와 다채로운 색채를 활용해 형태의 생성과 확장 과정을 표현한 타이포그래피 디자인',
    image: './public/assets/형태와 컬러풀 배색.jpg', category: ['Graphic'], detailUrl: null,
  },
  {
    id: 'enneagram-planet', title: 'ENNEAGRAM PLANET', year: 2025,
    description: '애니어그램 성격 유형을 9개의 행성 캐릭터로 재해석한 웹 디자인',
    image: './public/assets/ENNEAGRAM PLANET.jpg', category: ['Web'], detailUrl: null,
  },
];

// Add the future contact destinations here when they are ready.
const contactLinks = { behance: '', resumePdfPath: '' };

const grid = document.querySelector('#project-grid');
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

document.querySelectorAll('[data-scroll]').forEach((control) => {
  control.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById(control.dataset.scroll);
    if (!target) return;
    const scale = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--design-scale')) || 1;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const stickyOffset = window.innerWidth <= 767 ? 64 : 90 * scale;
    window.scrollTo({ top: Math.max(0, targetTop - stickyOffset), behavior: 'smooth' });
  });
});

// These remain visually present as in the design, without invented destinations.
document.querySelector('[data-contact="behance"]')?.setAttribute('data-ready', String(Boolean(contactLinks.behance)));
document.querySelector('[data-contact="resumePdf"]')?.setAttribute('data-ready', String(Boolean(contactLinks.resumePdfPath)));

function updateDesignScale() {
  const scale = Math.min(1, window.innerWidth / 1920);
  document.documentElement.style.setProperty('--design-scale', String(scale));
  if (window.innerWidth > 767) document.body.style.minHeight = `${6582 * scale}px`;
  else document.body.style.minHeight = '';
}
updateDesignScale();
window.addEventListener('resize', updateDesignScale, { passive: true });
