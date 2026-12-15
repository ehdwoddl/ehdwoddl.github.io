(() => {
  const logoToggle = document.querySelector('.lucky-logo-toggle');
  logoToggle?.addEventListener('click', () => {
    const showingSecond = logoToggle.getAttribute('aria-pressed') === 'true';
    logoToggle.setAttribute('aria-pressed', String(!showingSecond));
    logoToggle.classList.toggle('is-logo-two', !showingSecond);
  });

  const frame = document.querySelector('.lucky-feed-frame');
  const track = document.querySelector('.lucky-feed-track');
  if (frame && track) {
    const images = Array.from({ length: 9 }, (_, index) => `./public/assets/get-lucky/feed%20${index + 1}.jpg`);
    [...images, images[0]].forEach((src, index) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = index === images.length ? '' : `GET LUCKY! Instagram feed ${index + 1}`;
      image.setAttribute('draggable', 'false');
      track.append(image);
    });

    let position = 0;
    let timer = 0;
    let paused = false;
    const advance = () => {
      if (paused) return;
      position += 1;
      track.classList.add('is-sliding');
      track.style.transform = `translateX(-${position * 100}%)`;
      if (position === images.length) {
        window.setTimeout(() => {
          track.classList.remove('is-sliding');
          position = 0;
          track.style.transform = 'translateX(0)';
        }, 650);
      }
    };
    const play = () => { if (!timer) timer = window.setInterval(advance, 2400); };
    const stop = () => { window.clearInterval(timer); timer = 0; };
    frame.addEventListener('mouseenter', () => { paused = true; stop(); });
    frame.addEventListener('mouseleave', () => { paused = false; play(); });
    frame.addEventListener('focusin', () => { paused = true; stop(); });
    frame.addEventListener('focusout', () => { paused = false; play(); });
    play();
  }

  const videos = [...document.querySelectorAll('.lucky-video')];
  videos.forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
  });
  if (!('IntersectionObserver' in window)) {
    videos.forEach((video) => video.play().catch(() => {}));
    return;
  }
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
  }, { threshold: 0.12, rootMargin: '100px 0px' });
  videos.forEach((video) => videoObserver.observe(video));
})();
